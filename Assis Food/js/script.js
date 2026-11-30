const produtos = {
  entradas: [
    { nome: "Batata rústica", descricao: "Batatas rústicas com tempero da casa.", preco: "R$ 14,00", imagem: "img/batata-rustica.png", alt: "Batatas rústicas servidas em uma travessa" },
    { nome: "Batata frita", descricao: "Porção de batata frita, crocante por fora.", preco: "R$ 12,00", imagem: "img/batata-frita.png", alt: "Porção de batatas fritas em uma cesta" }
  ],
  pratos: [
    { nome: "Clássico Assis", descricao: "Pão, hambúrguer, queijo, alface, tomate e molho rosé.", preco: "R$ 28,00", imagem: "img/burger-classico.jpg", alt: "Hambúrguer com queijo, alface e tomate" },
    { nome: "Hambúrguer da casa", descricao: "Pão, carne grelhada, queijo, folhas e molho especial da casa.", preco: "R$ 32,00", imagem: "img/burger-batata.jpg", alt: "Dois hambúrgueres artesanais sobre uma tábua" }
  ],
  bebidas: [
    { nome: "Coquetel cítrico", descricao: "Bebida gelada com frutas cítricas.", preco: "R$ 15,00", imagem: "img/bebida.jpg", alt: "Coquetel cítrico com fatia de limão" },
    { nome: "Coquetel de limão", descricao: "Coquetel refrescante com limão.", preco: "R$ 16,00", imagem: "img/coquetel-limao.png", alt: "Coquetel com limão e hortelã" }
  ],
  sobremesas: [
    { nome: "Brownie com sorvete", descricao: "Brownie de chocolate com sorvete e calda.", preco: "R$ 15,00", imagem: "img/brownie-sorvete.jpg", alt: "Brownie com sorvete e calda" },
    { nome: "Bolo de chocolate", descricao: "Fatia de bolo com cobertura de chocolate.", preco: "R$ 12,00", imagem: "img/bolo-chocolate.jpg", alt: "Bolo de chocolate com cobertura" }
  ]
};

const avisoBoasVindas = document.getElementById("aviso-boas-vindas");

if (avisoBoasVindas) {
  setTimeout(function () {
    avisoBoasVindas.hidden = true;
  }, 4000);
}

const botaoHorario = document.getElementById("botao-horario");
const horarioFuncionamento = document.getElementById("horario-funcionamento");

if (botaoHorario && horarioFuncionamento) {
  botaoHorario.addEventListener("click", function () {
    horarioFuncionamento.hidden = !horarioFuncionamento.hidden;
    botaoHorario.setAttribute("aria-expanded", String(!horarioFuncionamento.hidden));
    botaoHorario.textContent = horarioFuncionamento.hidden
      ? "Ver horário de funcionamento"
      : "Esconder horário de funcionamento";
  });
}

const botoesCategoria = document.querySelectorAll(".botao-categoria");
const tabelaProdutos = document.getElementById("produtos-cardapio");
const legendaCardapio = document.getElementById("legenda-cardapio");
const mensagemCategoria = document.getElementById("mensagem-categoria");

function mostrarProdutos(categoria, botao) {
  const nomesCategorias = {
    entradas: "Entradas",
    pratos: "Pratos principais",
    bebidas: "Bebidas",
    sobremesas: "Sobremesas"
  };

  legendaCardapio.textContent = nomesCategorias[categoria] + " do Assis Food";
  mensagemCategoria.textContent = "Opções de " + nomesCategorias[categoria].toLowerCase() + ".";
  tabelaProdutos.innerHTML = produtos[categoria].map(function (produto) {
    return "<tr><td>" + produto.nome + "</td><td>" + produto.descricao +
      "</td><td>" + produto.preco + "</td><td><img src=\"" + produto.imagem +
      "\" alt=\"" + produto.alt + "\"></td></tr>";
  }).join("");

  botoesCategoria.forEach(function (item) {
    item.setAttribute("aria-pressed", String(item === botao));
  });
}

botoesCategoria.forEach(function (botao) {
  botao.addEventListener("click", function () {
    mostrarProdutos(botao.dataset.categoria, botao);
  });
});

if (botoesCategoria.length > 0) {
  mostrarProdutos("entradas", botoesCategoria[0]);
}

const formulario = document.getElementById("form-contato");
const confirmacao = document.getElementById("confirmacao");

if (formulario && confirmacao) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const camposObrigatorios = formulario.querySelectorAll("[required]");
    for (const campo of camposObrigatorios) {
      if (campo.value.trim() === "") {
        confirmacao.textContent = "Preencha todos os campos.";
        campo.focus();
        return;
      }
    }

    const email = document.getElementById("email");
    if (!email.checkValidity()) {
      confirmacao.textContent = "Confira o endereço de e-mail.";
      email.focus();
      return;
    }

    confirmacao.textContent = "Mensagem registrada. Obrigado pelo contato!";
    formulario.reset();
  });
}
