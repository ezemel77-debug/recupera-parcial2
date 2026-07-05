import { DataTypes } from "sequelize";
import sequelize from "./index.js";

const Evento = sequelize.define(
  "Evento",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    encargadoOrganizacion: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    fechaCelebracion: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    costoInscripcion: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    lugarSede: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    urIimagenBanner: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    reglamentoOpcional: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
  },
  {
    tableName: "eventos",
    timestamps: false,
  },
);

export default Evento;
