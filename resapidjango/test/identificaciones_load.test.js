// tests/identificaciones_load.test.js
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend, Rate } from 'k6/metrics';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8000/api';
const RPS_SLEEP = __ENV.RPS_SLEEP ? parseFloat(__ENV.RPS_SLEEP) : 0.2; // 5 req/seg aprox

export const getTrend = new Trend('get_identificaciones_duration');
export const createTrend = new Trend('post_identificaciones_duration');
export const httpErrors = new Rate('http_errors');

export const options = {
  thresholds: {
    http_req_failed: ['rate<0.01'],                     // <1% errores
    http_req_duration: ['p(95)<500'],                   // 95% < 500ms
    get_identificaciones_duration: ['p(95)<400'],
    post_identificaciones_duration: ['p(95)<700'],
  },
  scenarios: {
    // Smoke corto para validar que todo responde
    smoke: {
      executor: 'per-vu-iterations',
      exec: 'smoke',
      vus: 1,
      iterations: 1,
      maxDuration: '30s',
      startTime: '0s',
    },
    // Carga escalonada
    ramp: {
      executor: 'ramping-vus',
      exec: 'ramp',
      startVUs: 0,
      stages: [
        { duration: '1m', target: 20 },  // sube a 20 VUs
        { duration: '2m', target: 50 },  // sube a 50 VUs
        { duration: '2m', target: 50 },  // sostén
        { duration: '1m', target: 0 },   // baja
      ],
      gracefulRampDown: '30s',
      startTime: '5s',
    },
  },
};

export function smoke() {
  const res = http.get(`${BASE_URL}/identificaciones/`);
  getTrend.add(res.timings.duration);
  const ok = check(res, {
    '200 OK': (r) => r.status === 200,
    'retorna json': (r) => r.headers['Content-Type']?.includes('application/json'),
  });
  if (!ok) httpErrors.add(1);
}

export function ramp() {
  // 1) GET con filtros
  const q = http.get(`${BASE_URL}/identificaciones/?nombres=JUAN`);
  getTrend.add(q.timings.duration);
  check(q, { 'GET 200': (r) => r.status === 200 }) || httpErrors.add(1);

  // 2) Endpoint específico por identificacion (atajo)
  const id = '0500109608';
  const byId = http.get(`${BASE_URL}/identificaciones/por-identificacion/?q=${id}`);
  check(byId, { 'por-identificacion 200/404': (r) => r.status === 200 || r.status === 404 });

  // 3) (Opcional) POST para probar escritura
  const payload = JSON.stringify({
    identificacion: `TEST${Math.floor(Math.random()*1e9)}`,
    nombres: 'CARGA K6',
    clase: 'NATURAL',
    itoken: 'abc123',
  });
  const headers = { 'Content-Type': 'application/json' };
  const post = http.post(`${BASE_URL}/identificaciones/`, payload, { headers });
  createTrend.add(post.timings.duration);
  check(post, { 'POST 201/400': (r) => [201,400].includes(r.status) }) || httpErrors.add(1);

  sleep(RPS_SLEEP);
}
