import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { lerLocal, salvarLocal } from "../utils/armazenamento";

const MIN = 80;
const MAX = 140;
const PASSO = 10;

export default function Header({ busca, setBusca }) {
  const [tema, setTema] = useState(() => {
    try {
      return localStorage.getItem("tema") || "claro";
    } catch {
      return "claro";
    }
  });
  const [tamanho, setTamanho] = useState(() => {
    const t = lerLocal("tamanho_fonte", 100);
    return typeof t === "number" ? t : 100;
  });

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    try {
      localStorage.setItem("tema", tema);
    } catch {
      /* ignora */
    }
  }, [tema]);

  useEffect(() => {
    document.documentElement.style.fontSize = `${tamanho}%`;
    salvarLocal("tamanho_fonte", tamanho);
  }, [tamanho]);

  const alterar = (delta) =>
    setTamanho((t) => Math.min(MAX, Math.max(MIN, t + delta)));

  return (
    <header>
      <nav>
        <ul>
          <li>
            <Link to="/">
              <img
                src="/imgs/Camara_PicosNOVO.png"
                alt="Camara de Picos"
                className="logo"
              />
            </Link>
          </li>
          <li>
            <Link to="/camara">A Câmara</Link>
          </li>
          <li>
            <Link to="/projetos-de-lei">Projetos de Lei</Link>
          </li>
          <li>
            <Link to="/fale-conosco">Fale Conosco</Link>
          </li>
          <li>
            <Link to="/noticias">Notícias</Link>
          </li>
          <li>
            <Link to="/tesouro">Tesouro</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
        </ul>
      </nav>

      <form
        role="search"
        className="busca"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="search"
          name="pesquisa"
          placeholder="Pesquisar"
          aria-label="Pesquisar"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <button type="submit">
          <img
            src="/imgs/lupa.png"
            alt="Lupa de pesquisa"
            className="lupapesquisa"
          />
        </button>
        <img
          className="tema"
          src="/imgs/dia.png"
          alt="Alternar tema"
          onClick={() => setTema((t) => (t === "escuro" ? "claro" : "escuro"))}
        />
        <div
          className="controle-fonte"
          role="group"
          aria-label="Tamanho da fonte"
        >
          <button
            type="button"
            aria-label="Diminuir fonte"
            disabled={tamanho <= MIN}
            onClick={() => alterar(-PASSO)}
          >
            A-
          </button>
          <button
            type="button"
            aria-label="Aumentar fonte"
            disabled={tamanho >= MAX}
            onClick={() => alterar(PASSO)}
          >
            A+
          </button>
        </div>
      </form>

      <div className="libras">
        <p>Acessibilidade</p>
        <img src="/imgs/libras.png" alt="" />
      </div>
    </header>
  );
}
