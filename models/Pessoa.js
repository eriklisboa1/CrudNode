const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

// Define o modelo Pessoa
const Pessoa = sequelize.define("Pessoa", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cpf: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true

  },
  idade: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sexo: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Pessoa;
