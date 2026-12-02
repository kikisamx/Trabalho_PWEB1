export const normalizar = (t) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export const combina = (busca, ...campos) =>
  normalizar(campos.join(" ")).includes(normalizar(busca));
