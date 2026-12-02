import { useState } from "react";
import CampoFoto from "../../components/CampoFoto";
import { lerLista, salvarLista } from "../../utils/lista";
import { lerLocal, salvarLocal } from "../../utils/armazenamento";

const CHAVE = "vereadores_cadastrados";

export default function CadastroVereadores() {
  const [lista, setLista] = useState(() => lerLista(CHAVE));
  const [nome, setNome] = useState("");
  const [cargo, setCargo] = useState("");
  const [email, setEmail] = useState("");
  const [biografia, setBiografia] = useState("");
  const [foto, setFoto] = useState("");
  const [fotoKey, setFotoKey] = useState(0);
  const [mensagem, setMensagem] = useState("");

  function cadastrar(e) {
    e.preventDefault();
    const mail = email.trim().toLowerCase();

    if (!nome.trim() || !cargo.trim() || !mail || !biografia.trim()) {
      return setMensagem("Preencha nome, cargo, e-mail e biografia.");
    }
    if (lista.some((v) => v.email === mail)) {
      return setMensagem("Já existe um vereador cadastrado com esse e-mail.");
    }

    const nova = [
      ...lista,
      {
        id: `v${Date.now()}`,
        nome: nome.trim(),
        cargo: cargo.trim(),
        email: mail,
        biografia: biografia.trim(),
        imagem: foto,
      },
    ];
    if (!salvarLista(CHAVE, nova)) {
      return setMensagem(
        "Sem espaço no navegador. Use uma foto menor ou exclua cadastros antigos.",
      );
    }

    setLista(nova);
    setNome("");
    setCargo("");
    setEmail("");
    setBiografia("");
    setFoto("");
    setFotoKey((k) => k + 1);
    setMensagem("Vereador cadastrado com sucesso!");
  }

  function excluir(id) {
    const removido = lista.find((v) => v.id === id);
    const nova = lista.filter((v) => v.id !== id);
    salvarLista(CHAVE, nova);
    setLista(nova);
    if (removido) {
      salvarLocal(
        "vereadores_favoritos",
        lerLocal("vereadores_favoritos", []).filter(
          (x) => x !== removido.email,
        ),
      );
    }
  }

  return (
    <>
      <form className="form-noticia card shadow-sm" onSubmit={cadastrar}>
        <h2>Cadastrar vereador ou membro da equipe</h2>

        <label htmlFor="nome">Nome</label>
        <input
          className="form-control"
          type="text"
          id="nome"
          maxLength={80}
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <label htmlFor="cargo">Cargo</label>
        <input
          className="form-control"
          type="text"
          id="cargo"
          maxLength={80}
          placeholder="Ex.: Vereador, Ouvidora"
          value={cargo}
          onChange={(e) => setCargo(e.target.value)}
          required
        />

        <label htmlFor="email">E-mail</label>
        <input
          className="form-control"
          type="email"
          id="email"
          maxLength={120}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="biografia">Biografia</label>
        <textarea
          className="form-control"
          id="biografia"
          rows={6}
          maxLength={1000}
          value={biografia}
          onChange={(e) => setBiografia(e.target.value)}
          required
        />
        <small>{biografia.length}/1000</small>

        <CampoFoto
          key={fotoKey}
          valor={foto}
          onChange={setFoto}
          onErro={setMensagem}
        />

        <button type="submit">Cadastrar</button>
        <p className="mensagem-cadastro" role="status">
          {mensagem}
        </p>
      </form>

      <section className="lista-cadastradas">
        <h2>Vereadores cadastrados</h2>
        <ul>
          {lista.length === 0 && <li>Nenhum vereador cadastrado ainda.</li>}
          {lista.map((v) => (
            <li key={v.id}>
              <strong>{v.nome}</strong>
              <span className="data-noticia">{v.cargo}</span>
              {v.imagem && (
                <img
                  className="foto-noticia"
                  src={v.imagem}
                  alt={`Foto de ${v.nome}`}
                />
              )}
              <p>{v.email}</p>
              <p>{v.biografia}</p>
              <button type="button" onClick={() => excluir(v.id)}>
                Excluir
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
