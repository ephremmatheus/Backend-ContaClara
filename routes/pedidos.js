const express = require('express');
const { verificarToken } = require('../middleware/verificaToken');

const db = require("../db");
const { verificaAcesso } = require('../middleware/verificaAcesso');
const router = express.Router();

router.get("/", verificarToken, async (req, res) => {
    const condominioId = req.user.condominio_id;
    const  result  = await db.pedidoAcesso(condominioId);
    res.json([result]);
})

router.post("/", verificarToken, async (req, res) => {
  try {
    const { resposta, usuario_id } = req.body;
    console.log("Status recebido:", resposta, "Usuário:", usuario_id);
    // Atualiza o status do pedido pelo usuário
    const result = await db.tratarPedido(resposta.trim(), usuario_id);

    return res.json({result: result, success: true, message: "Pedido atualizado com sucesso"});
  } catch (error) {
    console.error("Erro ao tratar pedido:", error);
    return res.status(500).json({ error: "Erro interno no servidor" });
  }
});


module.exports = router;
