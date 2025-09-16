let carrinho = [];

function atualizarCarrinho() {
  const ul = document.getElementById("carrinho");
  ul.innerHTML = "";
  carrinho.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${item}`;
    ul.appendChild(li);
  });
}

function adicionarItem() {
  const item = document.getElementById("item").value;
  if (item) {
    carrinho.push(item);
    atualizarCarrinho();
    document.getElementById("item").value = "";
  }
}

function removerItem() {
  carrinho.pop();
  atualizarCarrinho();
}
