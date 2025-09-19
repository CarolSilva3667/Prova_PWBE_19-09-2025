const express = require("express");
const cors = require("cors");

CadastroClientesRouter = require("./src/routes/CadastroClientes.routes");
ProdutosVendidosRouter = require("./src/routes/ProdutosVendidos.routes");
RegistroPedidosRouter = require("./src/routes/RegistroPedidos.routes");

const app = express();

app.use(express.json());
app.use(cors());

app.use(CadastroClientesRouter);
app.use(ProdutosVendidosRouter);
app.use(RegistroPedidosRouter);

app.listen(3000,() => {
    console.log("Servidor online na porta 3000");
});