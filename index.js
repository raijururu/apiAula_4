const express = require("express");
const servidor = express();

servidor.get("/:nome", (req, res) => {
    const { nome } = req.params;
    res.status(200).json({
      mensagem:`Seja Bem vindo, ${nome}!`
    });
  });

servidor.listen(3008, () => {
  console.log("Servidor on Junior Junior, Yasmin de Novaes Nunes");
});