import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import { sequelize } from './db.js';
import './models/RegistroCivilIdentificacion.js';

const port = process.env.PORT || 3000;

(async () => {
  try {
    // Si quieres que compruebe el esquema existente sin tocarlo:
    await sequelize.authenticate();
    // Si quieres crear la tabla si falta (no destruye nada):
    // await sequelize.sync(); // opcional

    app.listen(port, () => {
      console.log(`API escuchando en http://localhost:${port}/api`);
    });
  } catch (e) {
    console.error('Error iniciando:', e);
    process.exit(1);
  }
})();
