const { Sequelize } = require("sequelize");

// Cria a conexão com o banco de dados PostgreSQL
const sequelize = new Sequelize("crud", "postgres", "1234", {
  host: "localhost",
  dialect: "postgres",
  logging: false 
});

module.exports = sequelize;
