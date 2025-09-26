// Produtos com imagens online
const produtos = [
  { id: 1, nome: "Cadeira Moderna", preco: 499.00, img: "https://images.unsplash.com/photo-1616627562439-efdd3e299a20?w=600" },
  { id: 2, nome: "Sofá Confort", preco: 2199.00, img: "https://images.unsplash.com/photo-1616628182647-682c5a46f9fb?w=600" },
  { id: 3, nome: "Mesa de Jantar", preco: 1299.00, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600" },
  { id: 4, nome: "Poltrona Luxo", preco: 899.00, img: "https://images.unsplash.com/photo-1582582494700-9d59f7e6f3a2?w=600" },
  { id: 5, nome: "Estante de Madeira", preco: 1599.00, img: "https://images.unsplash.com/photo-1582582423309-20f3d34898fc?w=600" }
];

let carrinho = [];

// Renderizar produtos
const lista = document.getElementById("lista-produtos");
produtos.forEach(prod => {
  const div = document.createElement("div");
  div.classList.add("produto");
  div.innerHTML = `
    <img src="${prod.img}" alt="${prod.nome}">
    <h3>${prod.nome}</h3>
    <p>R$ ${prod.preco.toFixed(2)}</p>
    <button class="btn" onclick="adicionarCarrinho(${prod.id})">Adicionar</button>
  `;
  lista.appendChild(div);
});

// Adicionar ao carrinho
function adicionarCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  carrinho.push(produto);
  document.getElementById("cart-count").innerText = carrinho.length;
  atualizarCarrinho();
}

// Atualizar carrinho
function atualizarCarrinho() {
  const divCarrinho = document.getElementById("carrinho");
  divCarrinho.innerHTML = "";
  if (carrinho.length === 0) {
    divCarrinho.innerHTML = "<p>Carrinho vazio</p>";
    return;
  }

  carrinho.forEach(item => {
    const p = document.createElement("p");
    p.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`;
    divCarrinho.appendChild(p);
  });

  const total = carrinho.reduce((soma, item) => soma + item.preco, 0);
  const totalEl = document.createElement("h3");
  totalEl.textContent = `Total: R$ ${total.toFixed(2)}`;
  divCarrinho.appendChild(totalEl);
}

// Finalizar compra
function finalizarCompra() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }
  const metodo = document.querySelector('input[name="pagamento"]:checked').value;
  alert(`Compra finalizada com ${metodo.toUpperCase()}! Obrigado pela preferência.`);
  carrinho = [];
  document.getElementById("cart-count").innerText = "0";
  atualizarCarrinho();
}

// Scroll suave
function rolarPara(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}
