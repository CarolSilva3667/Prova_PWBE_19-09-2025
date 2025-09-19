const express = require("express");
const router = express.Router();

const RegistroPedidoscontrollers = require("../controllers/RegistroPedidos.controllers");

router.get("/pedidos",RegistroPedidoscontrollers.listar);
router.get("/pedidos/:id",RegistroPedidoscontrollers.buscar);
router.patch("/pedido/:id",RegistroPedidoscontrollers.alterar);
router.post("/pedido",RegistroPedidoscontrollers.cadastrar);


module.exports = router;
