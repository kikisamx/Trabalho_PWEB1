import { useOutletContext } from "react-router-dom";
import InfoVisita from "../components/InfoVisita";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listarNoticias } from "../services/noticias";
import "../css/style.css";

function emPares(lista) {
  const pares = [];
  for (let i = 0; i < lista.length; i += 2) {
    pares.push(lista.slice(i, i + 2));
  }
  return pares;
}

export default function Home() {
  const { aceite, anterior } = useOutletContext();
  const [noticias, setNoticias] = useState([]);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    listarNoticias()
      .then((dados) => setNoticias(dados.slice(0, 5)))
      .catch((e) => setErro(e.message));
  }, []);

  const itens = [...noticias, { id: "mais" }];

  return (
    <main className="container">
      <h1>Câmara Municipal de Vereadores de Picos</h1>
      <InfoVisita aceite={aceite} anterior={anterior} />
      <section>
        <h2>Sobre a Câmara</h2>
        <p>
          A Câmara Municipal de Picos é o órgão responsável por representar os
          cidadãos e elaborar leis que atendem às necessidades do município.
          Aqui você encontra informações sobre os vereadores, sessões e serviços
          oferecidos à população.
        </p>
      </section>

      <section className="caixaNoticias">
        <h2>Notícias</h2>

        {erro && (
          <p role="alert">Não foi possível carregar as notícias: {erro}</p>
        )}

        {emPares(itens).map((par, i) => (
          <div className="noticias row g-4" key={i}>
            {par.map((n) =>
              n.id === "mais" ? (
                <article className="noticia card h-100" key="mais">
                  <img src="/imgs/maisnoticias.jpg" alt="Mais Notícias" />
                  <h3>
                    <Link to="/noticias">Saiba Mais...</Link>
                  </h3>
                </article>
              ) : (
                <article className="noticia card h-100" key={n.id}>
                  <img src={n.imagem} alt={n.titulo} />
                  <h3>{n.titulo}</h3>
                  <p>{n.texto}</p>
                  <Link to="/noticias">Leia mais</Link>
                </article>
              ),
            )}
          </div>
        ))}
      </section>

      <Link to="/fale-conosco">
        <img
          src="/imgs/faleconosco.jpg"
          alt="Banner Fale Conosco - clique para entrar em contato"
        />
      </Link>
    </main>
  );
}
