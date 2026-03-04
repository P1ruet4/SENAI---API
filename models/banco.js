import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("db_clientes", "root", "usbw", {
  host: "localhost",
  dialect: "mysql",
});

sequelize
  .authenticate()
  .then(function () {
    console.log("BANCO DE DADOS CONECTADO COM SUCESSO!!!");
  })

  .catch(function (error) {
    console.log("ERRO AO CONECTAR O BANCO: " + error);
  });
