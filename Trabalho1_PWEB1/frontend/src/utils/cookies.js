export const COOKIES = {
  ACEITE: "aceite_cookies",
  ULTIMA_VISITA: "ultima_visita",
  VISITAS: "contador_visitas",
  ULTIMA_PAGINA: "ultima_pagina",
  USUARIO: "usuario_lembrado",
};

export const NOMES_PAGINAS = {
  "/": "Início",
  "/camara": "A Câmara",
  "/projetos-de-lei": "Projetos de Lei",
  "/fale-conosco": "Fale Conosco",
  "/noticias": "Notícias",
  "/tesouro": "Tesouro",
  "/login": "Login",
};

export function setCookie(nome, valor, dias) {
  const segundos = dias * 24 * 60 * 60;
  document.cookie = `${nome}=${encodeURIComponent(valor)}; max-age=${segundos}; path=/; SameSite=Lax`;
}

export function getCookie(nome) {
  for (const item of document.cookie.split("; ")) {
    const [chave, valor] = item.split("=");
    if (chave === nome) return decodeURIComponent(valor);
  }
  return null;
}

export function apagarCookie(nome) {
  document.cookie = `${nome}=; max-age=0; path=/`;
}

export function cookiesAceitos() {
  return getCookie(COOKIES.ACEITE) === "sim";
}
