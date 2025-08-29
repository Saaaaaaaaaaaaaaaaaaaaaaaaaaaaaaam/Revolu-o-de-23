// Script simples para futuramente adicionar interatividade
document.addEventListener("DOMContentLoaded", () => {
  console.log("Página inicial carregada!");
});

document.addEventListener("DOMContentLoaded", () => {
  const btnTema = document.getElementById("btn-tema");
  const body = document.body;

  btnTema.addEventListener("click", () => {
    body.classList.toggle("dark");

    // Muda o ícone do botão
    if (body.classList.contains("dark")) {
      btnTema.textContent = "☀️ Mudar Tema";
    } else {
      btnTema.textContent = "🌙 Mudar Tema";
    }
  });
});
