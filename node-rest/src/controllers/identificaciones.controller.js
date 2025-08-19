import RegistroCivilIdentificacion from '../models/RegistroCivilIdentificacion.js';
import { Op } from 'sequelize';

export const listar = async (req, res) => {
  try {
    const { identificacion, nombres, clase, page = 1, pageSize = 20 } = req.query;
    const where = {};
    if (identificacion) where.identificacion = identificacion;
    if (nombres) where.nombres = { [Op.substring]: nombres }; // icontains-like
    if (clase) where.clase = clase;

    const limit = Math.min(parseInt(pageSize, 10) || 20, 100);
    const offset = (parseInt(page, 10) - 1) * limit;

    const { rows, count } = await RegistroCivilIdentificacion.findAndCountAll({
      where,
      order: [['fecha_creacion', 'DESC']],
      limit,
      offset,
    });

    res.json({ results: rows, count, page: Number(page), pageSize: limit });
  } catch (e) {
    console.error(e);
    res.status(500).json({ detail: 'Error listando' });
  }
};

export const obtener = async (req, res) => {
  try {
    const obj = await RegistroCivilIdentificacion.findByPk(req.params.id);
    if (!obj) return res.status(404).json({ detail: 'No encontrado' });
    res.json(obj);
  } catch (e) {
    console.error(e);
    res.status(500).json({ detail: 'Error obteniendo' });
  }
};

export const crear = async (req, res) => {
  try {
    const obj = await RegistroCivilIdentificacion.create(req.body);
    res.status(201).json(obj);
  } catch (e) {
    console.error(e);
    // conflicto por unique(identificacion)
    if (e.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ detail: 'identificacion ya existe' });
    }
    res.status(400).json({ detail: 'Error creando', error: e.message });
  }
};

export const actualizar = async (req, res) => {
  try {
    const obj = await RegistroCivilIdentificacion.findByPk(req.params.id);
    if (!obj) return res.status(404).json({ detail: 'No encontrado' });
    await obj.update(req.body);
    res.json(obj);
  } catch (e) {
    console.error(e);
    res.status(400).json({ detail: 'Error actualizando' });
  }
};

export const eliminar = async (req, res) => {
  try {
    const obj = await RegistroCivilIdentificacion.findByPk(req.params.id);
    if (!obj) return res.status(404).json({ detail: 'No encontrado' });
    await obj.destroy();
    res.status(204).send();
  } catch (e) {
    console.error(e);
    res.status(400).json({ detail: 'Error eliminando' });
  }
};

export const porIdentificacion = async (req, res) => {
  try {
    const q = req.query.q;
    if (!q) return res.status(400).json({ detail: 'Falta parámetro q' });
    const obj = await RegistroCivilIdentificacion.findOne({ where: { identificacion: q } });
    if (!obj) return res.status(404).json({ detail: 'No encontrado' });
    res.json(obj);
  } catch (e) {
    console.error(e);
    res.status(500).json({ detail: 'Error consultando' });
  }
};
