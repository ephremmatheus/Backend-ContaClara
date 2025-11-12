const express = require('express');
const verificaAcesso = require('../middleware/verificaAcesso');
const { verificarToken } = require('../middleware/verificaToken');
const db = require('../db');
const router = express.Router();
require("dotenv");

router.get("/", verificarToken, async (req, res) => {
    //nome do usuario, tipo de usuario 
    const condominio = await db.getCondominio(req.user.condominio_id)
    res.json({nome: req.user.nome, nivelAcesso: req.user.tipo, codigo: condominio.codigo})
})

module.exports = router;