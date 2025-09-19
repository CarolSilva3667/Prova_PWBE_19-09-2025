const Clientes = require("../data/CadastroClientes.data");

const listar = (req, res) => {
    res.status(200).send(Clientes).end();
};

const buscar = (req, res) => {
    const CPFClientes = req.params.CPF;

    var user = "não encontrado";

    Clientes.forEach((Clientes, index) => {
        if(Clientes.CPF === CPFClientes){
            user = Clientes;
        }
    });

    res.send(user).end();
};

const cadastrar = (req, res) => {
    const novoCliente = req.body;
    Clientes.push(novoCliente);
    res.status(201).send("Cadastro realizado com sucesso!");
};

const apagar = (req, res) => {
    const CPFClientes = req.params.CPF;

    var indice = -1;

    Clientes.forEach((Clientes, index) => {
        if(Clientes.CPF === CPFClientes) {
            indice = index;
        }
    });

    if(indice === -1) {
        res.status(404).end();
    }
    else {
        Clientes.splice(indice, 1);
        res.status(204).end();
    }
};

const alterar = (req, res) => {
    const CadastroClientes = req.body;

    Clientes.forEach((Clientes, index) => {
        if(Clientes.CPF === CPFClientes) {
            clientes[index] = cadastroalterado;
            encontrei = true;
        }
    });

        if(encontrei === false) {
        res.status(404).end();
    }
    else {
        res.status(201).end();
    }
};

const atualizar = (req, res) => {
    const CPFClientes = req.params.CPF;
    const novosdados = req.body;

    var indice = -1;

    Clientes.forEach((Clientes, index) => {
        if(Clientes.CPF === CPFClientes) indice = index;
    });

    if(indice === -1) {
        res.status(404).end();
    }
    else {
        Object.keys(novosdados).forEach((key) => {
        Clientes[indice][key] = novosdados[key];
    });
    res.status(204).end();
    }

};

module.exports = {
    listar,
    buscar,
    cadastrar,
    apagar,
    alterar,
    atualizar
};