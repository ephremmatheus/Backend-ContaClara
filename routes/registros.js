const express = require('express');
const { verificarToken } = require('../middleware/verificaToken');
const db = require("../db");
const verificaAcesso = require('../middleware/verificaAcesso');
const router = express.Router();

router.get('/:ano/:mes', verificarToken, async (req, res) => {
  try {
    const { ano, mes } = req.params;
    const condominioId = req.user.condominio_id;

    const resultado = await db.registrosDetalhados(condominioId, ano, mes);
    res.json(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar detalhes do mês' });
  }
});

router.get('/', verificarToken, async (req, res) => {
  try {
    const condominioId = req.user.condominio_id;
    const resultado = await db.registros(condominioId);
    res.json(resultado);
  } catch (error) {
    res.status(500).json({error});
  }
});

module.exports = router;