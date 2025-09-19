const Registro = require("../data/RegistroPedidos.data");

const listar = (req, res) => {
    res.send(Registro).end();
};


const buscar = (req, res) => {
    const Quantidade = req.params.qtd;

    var compra = "";

    Registro.forEach((Registro, index) => {
        if (Registro.Quantidade === Quantidade) {
            compra = Registro;
        }
    });

    if(compra === "") compra = "produto não comprado";
    
    res.send(compra).end();
};

const cadastrar = (req, res) => {
    const Registro = req.body;
    Registro.push(Registro);
    res.status(201).send("Registro cadastrado com Sucesso").end();
}

    const alterar = (req, res) => {
        const Registro = req.params.status;
        const registroatualizado = req.body;

        var indice = -1;

        Registro.forEach((Registro, index) => {
            if(Registro.status === status){
                indice = index;
            }
        });

        if(indice === -1){
            res.status(404).end();
        } else {
            Object.keys(registroatualizado).forEach((key) => {
                pedidos[indice][key] = registroatualizado[key];
            });

            res.status(200).end();
        }

    };

module.exports = {
    listar,
    buscar,
    cadastrar,
    alterar
};