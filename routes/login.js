const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const { refreshTokens } = require('./refresh');
require('dotenv');

router.post('/', async (req, res) => {
    const {email, senha} = req.body;

    try{
        const user =  await db.getUserByEmail(email);
        const userStatus = user.status;

        if(!user){ //se usuario não existir
            return res.status(401).json({message: "Usuário não encontrado", type:"error"});
        }

        const senhaValida = await bcrypt.compare(senha, user.senha);

        if(!senhaValida){
            return res.status(401).json({message: "Senha inválida", type: "error"});
        }
        
        if(userStatus != 'ativo'){
            return res.status(401).json({message: "Aguarde a aprovação do síndico para entrar no sistema", type: "error"})
        }

        const payload = {user: user.email, id: user.id, condominio_id: user.condominio_id ,nome: user.nome, tipo: user.tipo};


        const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "2h"});
        const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "7d"});

        refreshTokens.push(refreshToken)

        return res.json({
            message: "Login efetuado com sucesso",
            type:"success",
            tipo: user.tipo,
            accessToken,
            refreshToken
        })

    } catch(err) {
        console.error(err)
        return res.status(500).json({message: "erro interno no servidor", type:"error"})
    }
    
})

module.exports = router;