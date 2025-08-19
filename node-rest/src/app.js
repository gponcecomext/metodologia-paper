import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import routes from './routes/identificaciones.routes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/api', routes);

export default app;
