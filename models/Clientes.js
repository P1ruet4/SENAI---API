import { DataTypes } from "sequelize";
import { sequelize } from "./banco.js";

export const Cliente = sequelize.define("clientes", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  telefone: {
    type: DataTypes.CHAR,
    allowNull: false,
  },

  status: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
});

Cliente.sync({ force: false });
