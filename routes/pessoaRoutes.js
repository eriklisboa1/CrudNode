const express = require("express");
const router = express.Router();
const pessoaController = require("../controllers/pessoaController");

// Rotas CRUD
router.post("/", pessoaController.criarPessoa);
router.get("/", pessoaController.listarPessoas);
router.get("/:id", pessoaController.buscarPessoa);
router.put("/:id", pessoaController.atualizarPessoa);
router.delete("/:id", pessoaController.deletarPessoa);

module.exports = router;
