function mostrarResultado() {
  const nome = document.getElementById("nome").value;
  document.getElementById("resultado").textContent = `Olá, ${nome}!`;
}

document.getElementById("btn").addEventListener("click", mostrarResultado);

document.getElementById("nome").addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    mostrarResultado();
  }
});
