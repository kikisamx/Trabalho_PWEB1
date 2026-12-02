export function lerLista(chave) {
  try {
    const v = JSON.parse(localStorage.getItem(chave));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function salvarLista(chave, lista) {
  try {
    localStorage.setItem(chave, JSON.stringify(lista));
    return true;
  } catch {
    return false;
  }
}
