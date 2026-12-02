import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { listarVereadores } from "../services/vereadores";
import { lerLocal, salvarLocal } from "../utils/armazenamento";
import { combina } from "../utils/busca";
import "../css/camara.css";

export default function Camara() {
  const { busca } = useOutletContext();
  const [vereadores, setVereadores] = useState([]);
  const [erro, setErro] = useState(null);
  const [favoritos, setFavoritos] = useState(() =>
    lerLocal("vereadores_favoritos", []),
  );

  useEffect(() => {
    listarVereadores()
      .then((dados) => {
        const cad = lerLocal("vereadores_cadastrados", []);
        const extras = (Array.isArray(cad) ? cad : []).map((v) => ({
          id: v.id,
          nome: v.nome,
          cargo: v.cargo.toUpperCase(),
          foto: v.imagem,
          email: v.email,
          biografia: v.biografia,
        }));
        setVereadores([...dados, ...extras]);
      })
      .catch((e) => setErro(e.message));
  }, []);

  useEffect(() => salvarLocal("vereadores_favoritos", favoritos), [favoritos]);

  const alternar = (email) =>
    setFavoritos((f) =>
      f.includes(email) ? f.filter((x) => x !== email) : [...f, email],
    );

  const visiveis = vereadores.filter((v) =>
    combina(busca, v.nome, v.cargo, v.biografia, v.email),
  );

  return (
    <main className="container">
      <h1>Vereadores e Equipe</h1>

      {erro && (
        <p role="alert">Não foi possível carregar os vereadores: {erro}</p>
      )}

      {visiveis.map((v) => {
        const fav = favoritos.includes(v.email);
        return (
          <div className={`vereador card${fav ? " favorito" : ""}`} key={v.id}>
            <div className="info">
              {v.foto && <img src={v.foto} alt={v.nome} />}
              <h2>
                {v.nome} ({v.cargo})
              </h2>
              <button
                type="button"
                className="btn-favorito"
                aria-pressed={fav}
                onClick={() => alternar(v.email)}
              >
                {fav ? "★ Favorito" : "☆ Favoritar"}
              </button>
            </div>

            <h3>Biografia:</h3>
            <p>{v.biografia}</p>

            <h3>Email:</h3>
            <p>
              <a href={`mailto:${v.email}`}>{v.email}</a>
            </p>
          </div>
        );
      })}

      {busca && visiveis.length === 0 && <p>Nenhum resultado encontrado</p>}
    </main>
  );
}
