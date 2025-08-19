import { Router } from 'express';
import {
  listar,
  obtener,
  crear,
  actualizar,
  eliminar,
  porIdentificacion,
} from '../controllers/identificaciones.controller.js';

const router = Router();

router.get('/identificaciones', listar);
router.get('/identificaciones/por-identificacion', porIdentificacion);
router.get('/identificaciones/:id', obtener);
router.post('/identificaciones', crear);
router.put('/identificaciones/:id', actualizar);
router.patch('/identificaciones/:id', actualizar);
router.delete('/identificaciones/:id', eliminar);

export default router;
