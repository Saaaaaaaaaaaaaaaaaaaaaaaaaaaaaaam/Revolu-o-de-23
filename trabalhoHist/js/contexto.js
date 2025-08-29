document.addEventListener("DOMContentLoaded", () => {
  const btnTema = document.getElementById("btn-tema");
  const body = document.body;

  if (btnTema) {
    btnTema.addEventListener("click", () => {
      body.classList.toggle("dark");
      btnTema.textContent = body.classList.contains("dark")
        ? "☀️ Mudar Tema"
        : "🌙 Mudar Tema";
    });
  }
});
