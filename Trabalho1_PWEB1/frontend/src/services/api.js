export async function buscarJSON(arquivo) {
  const resposta = await fetch(`/data/${arquivo}`);
  if (!resposta.ok) {
    throw new Error(`Erro ao carregar ${arquivo}: ${resposta.status}`);
  }
  return resposta.json();
}
