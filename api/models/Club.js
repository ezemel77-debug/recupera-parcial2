import { DataTypes } from 'sequelize';
import sequelize from './index.js';

const Club = sequelize.define(
  'Club',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    direccion: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    telefonoContacto: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    capacidadSocios: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    disciplinaPrincipal: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    urIimagenLogo: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    historiaResumida: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
  },
  {
    tableName: 'clubes',
    timestamps: false,
  }
);

export default Club;
