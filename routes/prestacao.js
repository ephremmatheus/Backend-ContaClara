const express = require('express');
const { verificarToken } = require('../middleware/verificaToken');
const { verificaAcesso } = require("../middleware/verificaAcesso");
const db = require("../db")
const router = express.Router();

router.get('/',verificarToken, (req, res) => {
    res.json()
})

/*CRIAR PRESTAÇÃO */
router.post('/', verificarToken, async (req, res) => {
    try {
        const { receitas, despesas } = req.body;

        // Verifica se veio algo
        if ((!receitas || receitas.length === 0) && (!despesas || despesas.length === 0)) {
            return res.status(400).json({ message: "Nenhuma prestação informada." });
        }

        // Combina receitas e despesas em um só array
        const todasPrestacoes = [
            ...(receitas || []),
            ...(despesas || [])
        ];

        // Monta os inserts e aguarda todos
        const resultados = await Promise.all(
            todasPrestacoes.map(async (p) => {
                const prestacao = {
                    tipo: p.tipo,
                    descricao: p.descricao,
                    valor: p.valor,
                    data: p.dia
                        ? new Date(new Date().getFullYear(), new Date().getMonth(), p.dia) // gera a data do dia informado
                        : new Date(),
                    userId: req.user.id,
                    condominioId: req.user.condominio_id
                };
                return await db.criarPrestacao(prestacao);
            })
        );

        res.status(201).json({
            message: "Prestações salvas com sucesso!",
            resultados
        });

    } catch (err) {
        console.error("Erro ao salvar prestações:", err);
        res.status(500).json({
            message: "Erro interno ao salvar prestações.",
            error: err.message
        });
    }
});


module.exports = router;