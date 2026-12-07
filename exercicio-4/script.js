
const produtos = [
    {
        nome: "Notebook",
        categoria: "Eletrônicos",
        preco: 3499.90
    },
    {
        nome: "Camiseta",
        categoria: "Vestuário",
        preco: 49.90
    },
    {
        nome: "Cafeteira",
        categoria: "Casa",
        preco: 199.90
    },
    {
        nome: "Mouse",
        categoria: "Eletrônicos",
        preco: 89.90
    },
    {
        nome: "Calça Jeans",
        categoria: "Vestuário",
        preco: 129.90
    },
    {
        nome: "Liquidificador",
        categoria: "Casa",
        preco: 159.90
    }
];

// FUNÇÃO PARA MOSTRAR OS PRODUTOS

function mostrarProdutos(lista) {
    const container = document.getElementById("listaProdutos");

    container.innerHTML = "";

    if (lista.length === 0) {
        container.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    lista.forEach(function(produto) {
        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <h2>${produto.nome}</h2>
            <p>Categoria: ${produto.categoria}</p>
            <p>Preço: R$ ${produto.preco.toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })}</p>
        `;

        container.appendChild(card);
    });
}

// EXIBIR OS PRODUTOS

mostrarProdutos(produtos);

// CRIAR FILTRO DE CATEGORIAS

const filtroCategoria = document.getElementById("filtroCategoria");

const categorias = [...new Set(produtos.map(function(produto) {
    return produto.categoria;
}))];

categorias.forEach(function(categoria) {
    const opcao = document.createElement("option");

    opcao.value = categoria;
    opcao.textContent = categoria;

    filtroCategoria.appendChild(opcao);
});

// FILTRAR POR CATEGORIA

filtroCategoria.addEventListener("change", function() {
    const categoriaSelecionada = filtroCategoria.value;

    const produtosFiltrados = categoriaSelecionada === "todos"
        ? produtos
        : produtos.filter(function(produto) {
            return produto.categoria === categoriaSelecionada;
        });

    mostrarProdutos(produtosFiltrados);
});

// BUSCAR PRODUTOS PELO NOME

const campoBusca = document.getElementById("campoBusca");

campoBusca.addEventListener("input", function() {
    const textoDigitado = campoBusca.value.toLowerCase();

    const categoriaSelecionada = filtroCategoria.value;

    const produtosFiltrados = produtos.filter(function(produto) {
        const nomeCorresponde = produto.nome.toLowerCase().includes(textoDigitado);

        const categoriaCorresponde = categoriaSelecionada === "todos" ||
            produto.categoria === categoriaSelecionada;

        return nomeCorresponde && categoriaCorresponde;
    });

    mostrarProdutos(produtosFiltrados);
});
