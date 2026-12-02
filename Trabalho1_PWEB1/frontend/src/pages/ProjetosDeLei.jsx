import { useEffect, useState } from "react";
import { listarProjetos } from "../services/projetos";
import "../css/projetosDeLei.css";

const CORES = {
  Aprovado: "text-bg-success",
  "Em tramitação": "text-bg-warning",
  "Em análise": "text-bg-info",
  Rejeitado: "text-bg-danger",
  Arquivado: "text-bg-secondary",
};

function formatarData(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ProjetosDeLei() {
  const [projetos, setProjetos] = useState([]);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    listarProjetos()
      .then(setProjetos)
      .catch((e) => setErro(e.message));
  }, []);

  return (
    <main>
      <h1>Projetos de lei</h1>

      {erro && (
        <p role="alert">Não foi possível carregar os projetos: {erro}</p>
      )}

      {projetos.map((p) => (
        <div className="cardProjeto" key={p.id}>
          <h3>{p.titulo}</h3>
          <p>
            {p.oficio} - Picos Piauí{" "}
            <time dateTime={p.data}>{formatarData(p.data)}</time>
          </p>
          <hr />
          <div className="cardIcones">
            <span
              className={`status badge ${CORES[p.status] ?? "text-bg-secondary"}`}
            >
              {p.status}
            </span>
            <a href="#">
              Arquivo
              <img src="/imgs/pdf.png" alt="Arquivo do projeto de lei" />
            </a>
          </div>
        </div>
      ))}
    </main>
  );
}
