export const CHAVE_TESOURO = "tesouro_lancamentos";

export const moeda = (v) =>
  Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const dataBR = (iso) => iso.split("-").reverse().join("/");

export const ehReceita = (l) => l.tipo.toLowerCase() === "receita";

export function calcularResumo(lista) {
  let receitas = 0;
  let despesas = 0;
  lista.forEach((l) => {
    const centavos = Math.round(l.valor * 100);
    if (ehReceita(l)) receitas += centavos;
    else despesas += centavos;
  });
  return {
    receitas: receitas / 100,
    despesas: despesas / 100,
    saldo: (receitas - despesas) / 100,
  };
}
