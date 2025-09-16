function criarElementos() {
  const div = document.getElementById("conteudo");

  const p = document.createElement("p");
  p.textContent = "Este é um parágrafo.";
  div.appendChild(p);

  const ul = document.createElement("ul");
  ["Item 1", "Item 2", "Item 3"].forEach(texto => {
    const li = document.createElement("li");
    li.textContent = texto;
    ul.appendChild(li);
  });
  div.appendChild(ul);

  const link = document.createElement("a");
  link.href = "https://www.example.com";
  link.textContent = "Visite o site";
  div.appendChild(link);

  const tabela = document.createElement("table");
  tabela.border = "1";
  const linha = tabela.insertRow();
  linha.insertCell().textContent = "Nome";
  linha.insertCell().textContent = "Idade";
  const linha2 = tabela.insertRow();
  linha2.insertCell().textContent = "Ana";
  linha2.insertCell().textContent = "25";
  div.appendChild(tabela);
}
