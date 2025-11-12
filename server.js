//dependencias
const express = require('express');
const app = express();
const path = require('path');
const mysql = require('mysql2/promise');

require('dotenv').config();

const connection = process.env.CONNECTION_STRING;
const client = mysql.createPool(connection);
const cors = require("cors");



app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());

//rotas
const loginRoute = require('./routes/login.js');
const prestacaoRoute = require('./routes/prestacao.js');
const registerRoute = require('./routes/register.js');
const registrosRoute = require('./routes/registros.js')
// const refreshRoute = require('./routes/refresh.js')
const systemRoute = require("./routes/system.js");
const pedidoRoute = require("./routes/pedidos.js");

app.use('/login', loginRoute);
//temporario
const {router: refreshRouter} = require("./routes/refresh.js")
app.use('/refresh', refreshRouter);


app.use('/prestacao', prestacaoRoute);
app.use('/registros', registrosRoute);
app.use('/register', registerRoute);
app.use('/system', systemRoute);
app.use('/pedidos', pedidoRoute);
app.post("/guest", (req, res) => {
  const token = jwt.sign({ user: "guest", role: "guest" }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
});


app.listen(3001, () => {
    console.log('http://localhost:3001');
})
