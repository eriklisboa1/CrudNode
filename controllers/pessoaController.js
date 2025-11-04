const Pessoa = require("../models/Pessoa");

// Criar pessoa
// Criar pessoa
exports.criarPessoa = async (req, res) => {
  try {
    const pessoa = await Pessoa.create(req.body);
    console.log("✅ Pessoa cadastrada com sucesso!");
    res.status(201).json({
      message: "Pessoa cadastrada com sucesso!",
      data: pessoa
    });
  } 
  catch (error) {
    // 🔍 Se for erro de duplicidade (unique constraint)
    if (error.name === "SequelizeUniqueConstraintError") {
      console.warn("⚠️ CPF duplicado detectado!");
      return res.status(400).json({
        message: "CPF já está cadastrado no sistema."
      });
    }

    // 🔍 Outros tipos de erro (ex: validação, conexão etc.)
    console.error("❌ Erro ao cadastrar pessoa:", error);
    res.status(500).json({
      message: "Erro ao cadastrar pessoa.",
      error: error.message
    });
  }
};


// Listar todas as pessoas
exports.listarPessoas = async (req, res) => {
  try {
    const pessoas = await Pessoa.findAll();
    console.log("📋 Listando todas as pessoas");
    res.json({
      message: "Lista de pessoas carregada com sucesso",
      data: pessoas
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Buscar pessoa por ID
exports.buscarPessoa = async (req, res) => {
  try {
    const pessoa = await Pessoa.findByPk(req.params.id);
    if (!pessoa) {
      console.log("⚠️ Pessoa não encontrada");
      return res.status(404).json({ message: "Pessoa não encontrada" });
    }
    console.log(`✅ Pessoa ${pessoa.nome} encontrada`);
    res.json({
      message: "Pessoa encontrada com sucesso",
      data: pessoa
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Atualizar pessoa
exports.atualizarPessoa = async (req, res) => {
  try {
    const pessoa = await Pessoa.findByPk(req.params.id);
    if (!pessoa) {
      console.log("⚠️ Pessoa não encontrada para atualização");
      return res.status(404).json({ message: "Pessoa não encontrada" });
    }

    await pessoa.update(req.body);
    console.log(`🔄 Pessoa ${pessoa.nome} atualizada com sucesso!`);
    res.json({
      message: "Pessoa atualizada com sucesso!",
      data: pessoa
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Deletar pessoa
exports.deletarPessoa = async (req, res) => {
  try {
    const pessoa = await Pessoa.findByPk(req.params.id);
    if (!pessoa) {
      console.log("⚠️ Pessoa não encontrada para exclusão");
      return res.status(404).json({ message: "Pessoa não encontrada" });
    }

    await pessoa.destroy();
    console.log(`🗑️ Pessoa ${pessoa.nome} removida com sucesso!`);
    res.json({ message: "Pessoa removida com sucesso!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
