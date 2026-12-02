import { useEffect, useState } from "react";
import { listarTesouro } from "../services/tesouro";
import { lerLista } from "../utils/lista";
import {
  CHAVE_TESOURO,
  calcularResumo,
  dataBR,
  moeda,
  ehReceita,
} from "../utils/tesouro";

export default function Tesouro() {
  const [lancamentos, setLancamentos] = useState([]);
  const [filtro, setFiltro] = useState("todos");
  const [erro, setErro] = useState(null);

  useEffect(() => {
    listarTesouro()
      .then((dados) => setLancamentos([...dados, ...lerLista(CHAVE_TESOURO)]))
      .catch((e) => setErro(e.message));
  }, []);

  const resumo = calcularResumo(lancamentos);

  const visiveis = lancamentos
    .filter((l) => filtro === "todos" || l.tipo.toLowerCase() === filtro)
    .sort((a, b) => b.data.localeCompare(a.data));

  return (
    <main className="container">
      <h1>Tesouro</h1>
      <p>Receitas e despesas da Câmara Municipal de Picos.</p>

      {erro && <p role="alert">Não foi possível carregar os dados: {erro}</p>}

      <section className="resumo-tesouro">
        <div className="resumo-item">
          <span>Receitas</span>
          <strong className="positivo">{moeda(resumo.receitas)}</strong>
        </div>
        <div className="resumo-item">
          <span>Despesas</span>
          <strong className="negativo">{moeda(resumo.despesas)}</strong>
        </div>
        <div className="resumo-item">
          <span>Saldo</span>
          <strong className={resumo.saldo < 0 ? "negativo" : "positivo"}>
            {moeda(resumo.saldo)}
          </strong>
        </div>
      </section>

      <section>
        <h2>Lançamentos</h2>

        <div className="filtro-noticias">
          <label htmlFor="filtro-tipo">Exibir: </label>
          <select
            id="filtro-tipo"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          >
            <option value="todos">Todos</option>
            <option value="receita">Só receitas</option>
            <option value="despesa">Só despesas</option>
          </select>
        </div>

        <div className="tabela-rolavel">
          <table className="tabela-tesouro">
            <thead>
              <tr>
                <th>Data</th>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Tipo</th>
                <th>Valor</th>
              </tr>
            </thead>
            <tbody>
              {visiveis.map((l, i) => (
                <tr key={l.id ?? i} className={`tipo-${l.tipo.toLowerCase()}`}>
                  <td>{dataBR(l.data)}</td>
                  <td>{l.descricao}</td>
                  <td>{l.categoria ?? "—"}</td>
                  <td>{ehReceita(l) ? "Receita" : "Despesa"}</td>
                  <td className="valor">{moeda(l.valor)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {visiveis.length === 0 && !erro && (
          <p>Nenhum lançamento cadastrado ainda.</p>
        )}
      </section>
    </main>
  );
}
