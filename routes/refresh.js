const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Array que vai armazenar todos os refresh tokens válidos
const refreshTokens = []; 

router.post('/', (req, res) => {
    const { token } = req.body;

    if (!token) {
        return res.status(401).json({ message: "Refresh token não enviado" });
    }

    if (!refreshTokens.includes(token)) {
        return res.status(403).json({ message: "Refresh token inválido" });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Refresh token expirado ou inválido" });
        }

        // Gerar novo access token
        const payload = { email: user.email, id: user.id, nome: user.nome };
        const newAccessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "2m" });

        return res.json({
            message: "Novo token gerado com sucesso",
            accessToken: newAccessToken
        });
    });
});

module.exports = { router, refreshTokens };
