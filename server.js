const express = require("express");
const app = express();
const sequelize = require("./config/database");
const pessoaRoutes = require("./routes/pessoaRoutes");

app.use(express.json()); // permite JSON no corpo da requisição
app.use("/pessoas", pessoaRoutes); // rota base

// Sincroniza com o banco de dados e inicia o servidor
sequelize.sync().then(() => {
  console.log("Banco sincronizado com sucesso!");
  app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
});
