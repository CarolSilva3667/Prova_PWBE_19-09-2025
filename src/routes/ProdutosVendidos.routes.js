const express = require("express");
const router = express.Router();

const ProdutosVendidoscontroller = require("../controllers/ProdutosVendidos.controllers");

router.get("/registro/:id",ProdutosVendidoscontroller.buscar);
router.delete("/registro/:id",ProdutosVendidoscontroller.apagar);
router.patch("/registro/:id",ProdutosVendidoscontroller.alterar);
router.post("/registro",ProdutosVendidoscontroller.cadastrar);

module.exports = router;
