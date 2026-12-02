import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { listarNoticias } from "../services/noticias";
import {
  lerLocal,
  salvarLocal,
  lerSessao,
  salvarSessao,
} from "../utils/armazenamento";
import { combina } from "../utils/busca";
import "../css/noticias.css";

const dataBR = (iso) => iso.split("-").reverse().join("/");

export default function Noticias() {
  const { busca } = useOutletContext();
  const [noticias, setNoticias] = useState([]);
  const [erro, setErro] = useState(null);
  const [favoritas, setFavoritas] = useState(() =>
    lerLocal("noticias_favoritas", []),
  );
  const [lidas, setLidas] = useState(() => lerLocal("noticias_lidas", []));
  const [modo, setModo] = useState(() => {
    const m = lerSessao("filtro_noticias", "recentes");
    return ["recentes", "antigas", "favoritas"].includes(m) ? m : "recentes";
  });

  useEffect(() => {
    listarNoticias()
      .then((dados) => {
        const cadastradas = lerLocal("noticias_cadastradas", []);
        setNoticias([
          ...dados,
          ...(Array.isArray(cadastradas) ? cadastradas : []),
        ]);
      })
      .catch((e) => setErro(e.message));
  }, []);

  useEffect(() => salvarLocal("noticias_favoritas", favoritas), [favoritas]);
  useEffect(() => salvarLocal("noticias_lidas", lidas), [lidas]);
  useEffect(() => salvarSessao("filtro_noticias", modo), [modo]);

  const alternarFavorita = (id) =>
    setFavoritas((f) =>
      f.includes(id) ? f.filter((x) => x !== id) : [...f, id],
    );

  const marcarLida = (e, id) => {
    e.preventDefault();
    setLidas((l) => (l.includes(id) ? l : [...l, id]));
  };

  const visiveis = noticias
    .filter((n) => modo !== "favoritas" || favoritas.includes(n.id))
    .filter((n) => combina(busca, n.titulo, n.texto, dataBR(n.data)))
    .sort((a, b) =>
      modo === "antigas"
        ? a.data.localeCompare(b.data)
        : b.data.localeCompare(a.data),
    );

  return (
    <main className="container">
      <h1>Notícias</h1>

      {erro && (
        <p role="alert">Não foi possível carregar as notícias: {erro}</p>
      )}

      <div className="filtro-noticias">
        <label htmlFor="ordenar-noticias">Exibir: </label>
        <select
          id="ordenar-noticias"
          value={modo}
          onChange={(e) => setModo(e.target.value)}
        >
          <option value="recentes">Mais recentes</option>
          <option value="antigas">Mais antigas</option>
          <option value="favoritas">Só favoritas</option>
        </select>
      </div>

      <div className="lista-noticias">
        {visiveis.map((n) => {
          const fav = favoritas.includes(n.id);
          const lida = lidas.includes(n.id);
          return (
            <article
              className={`noticia-item card${lida ? " lida" : ""}`}
              key={n.id}
            >
              {n.imagem && <img src={n.imagem} alt={n.titulo} />}
              <div className="noticia-texto">
                <button
                  type="button"
                  className="btn-favorito"
                  aria-pressed={fav}
                  onClick={() => alternarFavorita(n.id)}
                >
                  {fav ? "♥ Favorita" : "♡ Favoritar"}
                </button>
                {lida && <span className="selo-lida">Lida</span>}
                <time className="data-noticia" dateTime={n.data}>
                  {dataBR(n.data)}
                </time>
                <h2>
                  <a href="#" onClick={(e) => marcarLida(e, n.id)}>
                    {n.titulo}
                  </a>
                </h2>
                <p>{n.texto}</p>
                {n.link && (
                  <a href={n.link} target="_blank" rel="noopener noreferrer">
                    Saiba mais
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {modo === "favoritas" && visiveis.length === 0 && (
        <p>Você ainda não favoritou nenhuma notícia.</p>
      )}
      {busca && visiveis.length === 0 && modo !== "favoritas" && (
        <p>Nenhum resultado encontrado</p>
      )}
    </main>
  );
}
