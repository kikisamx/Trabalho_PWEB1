import { useState } from "react";
import { lerLista, salvarLista } from "../../utils/lista";
import {
  CHAVE_TESOURO,
  calcularResumo,
  dataBR,
  moeda,
  ehReceita,
} from "../../utils/tesouro";

export default function CadastroTesouro() {
  const [lista, setLista] = useState(() => lerLista(CHAVE_TESOURO));
  const [descricao, setDescricao] = useState("");
  const [tipo, setTipo] = useState("receita");
  const [categoria, setCategoria] = useState("");
  const [valor, setValor] = useState("");
  const [data, setData] = useState("");
  const [mensagem, setMensagem] = useState("");

  const resumo = calcularResumo(lista);

  function cadastrar(e) {
    e.preventDefault();
    const v = Math.round(Number(valor) * 100) / 100;

    if (!descricao.trim() || !categoria.trim() || !data) {
      return setMensagem("Preencha descrição, categoria e data.");
    }
    if (!(v > 0)) return setMensagem("Informe um valor maior que zero.");

    const nova = [
      {
        id: `t${Date.now()}`,
        descricao: descricao.trim(),
        tipo,
        categoria: categoria.trim(),
        valor: v,
        data,
      },
      ...lista,
    ];
    if (!salvarLista(CHAVE_TESOURO, nova)) {
      return setMensagem(
        "Sem espaço no navegador. Exclua lançamentos antigos.",
      );
    }

    setLista(nova);
    setDescricao("");
    setCategoria("");
    setValor("");
    setData("");
    setTipo("receita");
    setMensagem("Lançamento cadastrado com sucesso!");
  }

  function excluir(id) {
    const nova = lista.filter((l) => l.id !== id);
    salvarLista(CHAVE_TESOURO, nova);
    setLista(nova);
  }

  return (
    <>
      <form className="form-noticia card shadow-sm" onSubmit={cadastrar}>
        <h2>Cadastrar receita ou despesa</h2>

        <label htmlFor="descricao">Descrição</label>
        <input
          className="form-control"
          type="text"
          id="descricao"
          maxLength={120}
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
        />

        <label htmlFor="tipo">Tipo</label>
        <select
          className="form-select"
          id="tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="receita">Receita</option>
          <option value="despesa">Despesa</option>
        </select>

        <label htmlFor="categoria">Categoria</label>
        <input
          className="form-control"
          type="text"
          id="categoria"
          maxLength={60}
          list="categorias-sugeridas"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          required
        />
        <datalist id="categorias-sugeridas">
          <option value="Repasse do Executivo" />
          <option value="Folha de pagamento" />
          <option value="Material de consumo" />
          <option value="Manutenção" />
          <option value="Serviços de terceiros" />
        </datalist>

        <label htmlFor="valor">Valor (R$)</label>
        <input
          className="form-control"
          type="number"
          id="valor"
          min="0.01"
          step="0.01"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          required
        />

        <label htmlFor="data">Data</label>
        <input
          className="form-control"
          type="date"
          id="data"
          value={data}
          onChange={(e) => setData(e.target.value)}
          required
        />

        <button type="submit">Cadastrar</button>
        <p className="mensagem-cadastro" role="status">
          {mensagem}
        </p>
      </form>

      <section className="lista-cadastradas">
        <h2>Lançamentos cadastrados</h2>
        <p className="resumo-admin">
          Receitas: {moeda(resumo.receitas)} | Despesas:{" "}
          {moeda(resumo.despesas)} | Saldo: {moeda(resumo.saldo)}
        </p>
        <ul>
          {lista.length === 0 && <li>Nenhum lançamento cadastrado ainda.</li>}
          {lista.map((l) => (
            <li key={l.id}>
              <strong>{l.descricao}</strong>
              <span className="data-noticia">{dataBR(l.data)}</span>
              <p>
                {ehReceita(l) ? "Receita" : "Despesa"} - {l.categoria} -{" "}
                {moeda(l.valor)}
              </p>
              <button type="button" onClick={() => excluir(l.id)}>
                Excluir
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
