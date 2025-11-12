const jwt = require('jsonwebtoken');
require("dotenv");

function verificarToken(req, res ,next){
  const authHeaders = req.headers['authorization'];
  const token = authHeaders && authHeaders.split(" ")[1];
  if(token == null) return res.sendStatus(401);

  try{
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if(err) return res.sendStatus(403);

    req.user = user;
    next()
    ;
  })
  }catch(err){
    return res.sendStatus(403);
  }
}


module.exports = {verificarToken}