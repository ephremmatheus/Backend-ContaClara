function verificaAcesso(req, res, next) {
    console.log(req.user.tipo)
  if (req.user.tipo !== "sindico") {
    return res.status(403).json({ error: "Acesso restrito aos síndicos" });
  }
  next();
}

module.exports = {verificaAcesso};