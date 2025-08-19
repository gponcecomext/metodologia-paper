import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../db.js';

class RegistroCivilIdentificacion extends Model {}

RegistroCivilIdentificacion.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
    },
    identificacion: {
      type: DataTypes.STRING(15),
      unique: true,
      allowNull: false,
    },
    nombres: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    clase: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    itoken: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    // Notas:
    // La tabla ya tiene columnas fecha_creacion y ultimo_cambio (DATETIME).
    // Las mapeamos con timestamps personalizados:
  },
  {
    sequelize,
    modelName: 'RegistroCivilIdentificacion',
    tableName: 'registro_civil_identificacion',
    timestamps: true,
    createdAt: 'fecha_creacion',
    updatedAt: 'ultimo_cambio',
    underscored: false,
    freezeTableName: true,
  }
);

export default RegistroCivilIdentificacion;
