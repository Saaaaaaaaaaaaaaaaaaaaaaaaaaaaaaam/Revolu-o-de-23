document.addEventListener("DOMContentLoaded", () => {
  const btnTema = document.getElementById("btn-tema");
  const body = document.body;

  if (btnTema) {
    btnTema.addEventListener("click", () => {
      body.classList.toggle("dark");

      // Atualiza o texto do botão
      if (body.classList.contains("dark")) {
        btnTema.textContent = "☀️ Mudar Tema";
      } else {
        btnTema.textContent = "🌙 Mudar Tema";
      }
    });
  }
});
