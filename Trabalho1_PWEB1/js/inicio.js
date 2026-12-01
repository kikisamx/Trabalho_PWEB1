(function () {
  const link = document.querySelector(
    '.caixaNoticias .noticia h3 a[href="noticias.html"], .caixaNoticias .noticia h3 a[href="/noticias"]'
  );
  const card = link && link.closest(".noticia");
  if (!card) return;

  card.classList.add("com-fechar");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "fechar-card";
  btn.textContent = "×";
  btn.setAttribute("aria-label", "Fechar o card Saiba Mais");
  card.appendChild(btn);

  const restoreButton = document.createElement("button");
  restoreButton.type = "button";
  restoreButton.className = "restaurar-card";
  restoreButton.textContent = "Desfazer";
  restoreButton.hidden = true;
  card.closest(".caixaNoticias").after(restoreButton);

  btn.addEventListener("click", () => {
    card.classList.add("oculto-js");
    restoreButton.hidden = false;
  });

  restoreButton.addEventListener("click", () => {
    card.classList.remove("oculto-js");
    restoreButton.hidden = true;
  });
})();
