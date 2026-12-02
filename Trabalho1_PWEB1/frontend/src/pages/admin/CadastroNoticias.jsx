import { useState } from "react";
import CampoFoto from "../../components/CampoFoto";
import { lerLista, salvarLista } from "../../utils/lista";
import { lerLocal, salvarLocal } from "../../utils/armazenamento";

const CHAVE = "noticias_cadastradas";
const dataBR = (iso) => iso.split("-").reverse().join("/");

function linkValido(texto) {
  try {
    const u = new URL(texto);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export default function CadastroNoticias() {
  const [lista, setLista] = useState(() => lerLista(CHAVE));
  const [titulo, setTitulo] = useState("");
  const [data, setData] = useState("");
  const [texto, setTexto] = useState("");
  const [link, setLink] = useState("");
  const [foto, setFoto] = useState("");
  const [fotoKey, setFotoKey] = useState(0);
  const [mensagem, setMensagem] = useState("");

  function cadastrar(e) {
    e.preventDefault();
    if (!titulo.trim() || !data || !texto.trim()) {
      return setMensagem("Preencha título, data e notícia.");
    }
    if (link.trim() && !linkValido(link.trim())) {
      return setMensagem("O link precisa começar com http:// ou https://");
    }

    const nova = [
      {
        id: `c${Date.now()}`,
        titulo: titulo.trim(),
        data,
        texto: texto.trim(),
        imagem: foto,
        link: link.trim(),
      },
      ...lista,
    ];
    if (!salvarLista(CHAVE, nova)) {
      return setMensagem(
        "Sem espaço no navegador. Use uma foto menor ou exclua notícias antigas.",
      );
    }

    setLista(nova);
    setTitulo("");
    setData("");
    setTexto("");
    setLink("");
    setFoto("");
    setFotoKey((k) => k + 1);
    setMensagem("Notícia cadastrada com sucesso!");
  }

  function excluir(id) {
    const nova = lista.filter((n) => n.id !== id);
    salvarLista(CHAVE, nova);
    setLista(nova);
    ["noticias_favoritas", "noticias_lidas"].forEach((chave) =>
      salvarLocal(
        chave,
        lerLocal(chave, []).filter((x) => x !== id),
      ),
    );
  }

  return (
    <>
      <form className="form-noticia card shadow-sm" onSubmit={cadastrar}>
        <h2>Cadastrar notícia</h2>

        <label htmlFor="titulo">Título</label>
        <input
          className="form-control"
          type="text"
          id="titulo"
          maxLength={120}
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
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

        <label htmlFor="texto">Notícia</label>
        <textarea
          className="form-control"
          id="texto"
          rows={6}
          maxLength={1000}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          required
        />
        <small>{texto.length}/1000</small>

        <CampoFoto
          key={fotoKey}
          valor={foto}
          onChange={setFoto}
          onErro={setMensagem}
        />

        <label htmlFor="link">Link (opcional)</label>
        <input
          className="form-control"
          type="url"
          id="link"
          placeholder="https://exemplo.com/materia"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />

        <button type="submit">Cadastrar</button>
        <p className="mensagem-cadastro" role="status">
          {mensagem}
        </p>
      </form>

      <section className="lista-cadastradas">
        <h2>Notícias cadastradas</h2>
        <ul>
          {lista.length === 0 && <li>Nenhuma notícia cadastrada ainda.</li>}
          {lista.map((n) => (
            <li key={n.id}>
              <strong>{n.titulo}</strong>
              <span className="data-noticia">{dataBR(n.data)}</span>
              {n.imagem && (
                <img
                  className="foto-noticia"
                  src={n.imagem}
                  alt={`Foto da notícia: ${n.titulo}`}
                />
              )}
              <p>{n.texto}</p>
              {n.link && (
                <a href={n.link} target="_blank" rel="noopener noreferrer">
                  Saiba mais
                </a>
              )}
              <button type="button" onClick={() => excluir(n.id)}>
                Excluir
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
