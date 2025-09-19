const Produtos = require("../data/ProdutosVendidos.data");

const buscar = (req, res) => {
    const id = req.params.id;

    var Quantidade = "";

    Produtos.forEach((Produtos, index) => {
        if (Produtos.id === id) {
            Quantidade = Produtos;
        }
    });

    if(Quantidade === "") Quantidade = "Nao encontrado";
    
    res.send(Quantidade).end();
};


const cadastrar = (req, res) => {
    const data = req.body;
    Produtos.push(data);
    res.status(201).send("Produto cadastrado com Sucesso!").end();
}

const apagar = (req, res) => {
    const id = req.params.id;
    var indice = -1;
    Produtos.forEach((Produtos, index) => {
        if(Produtos.id === id){
            indice = index;
        }
    });

    if(indice === -1){
        res.status(404).end();
    }else {
        Produtos.splice(indice, 1);
        res.status(200).end();
    }

};

    const alterar = (req, res) => {
        const id = req.params.id;
        const Quantidade = req.body;

        var indice = -1;
        Produtos.forEach((Produtos, index) => {
            if(Produtos.id === id){
                indice = index;
            }
        });

        if(indice === -1){
            res.status(404).end();
        } else {
            Object.keys(Quantidade).forEach((key) => {
                Produtos[indice] [key]= Quantidade;(key);
            });

            res.status(200).end();
        }

    };

module.exports = {
    buscar,
    cadastrar,
    apagar, 
    alterar
};
