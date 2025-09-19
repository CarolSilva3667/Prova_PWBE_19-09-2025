const express = require("express");
const router = express.Router();

const CadastroClientes = require("../controllers/CadastroClientes.controllers");

router.get("/Clientes/:cpf", CadastroClientes.buscar);
router.post("/Cliente",CadastroClientes.cadastrar);

module.exports = router;
