import { useEffect, useState } from "react";
import { lerSessao, salvarSessao, removerSessao } from "../utils/armazenamento";
import "../css/faleconosco.css";

const VAZIO = { nome: "", email: "", assunto: "", mensagem: "" };

export default function FaleConosco() {
  const [campos, setCampos] = useState(() => ({
    ...VAZIO,
    ...lerSessao("rascunho_fale_conosco", {}),
  }));
  const [enviado, setEnviado] = useState(false);

  useEffect(() => {
    salvarSessao("rascunho_fale_conosco", campos);
  }, [campos]);

  const mudar = (e) =>
    setCampos((c) => ({ ...c, [e.target.name]: e.target.value }));

  function enviar(e) {
    e.preventDefault();
    removerSessao("rascunho_fale_conosco");
    setCampos(VAZIO);
    setEnviado(true);
  }

  return (
    <main className="container">
      <h1>Fale Conosco</h1>

      <section>
        <h2>Envie sua mensagem</h2>
        <form className="contato" onSubmit={enviar}>
          <label htmlFor="nome">Nome</label>
          <input
            className="form-control"
            type="text"
            id="nome"
            name="nome"
            value={campos.nome}
            onChange={mudar}
            required
          />

          <label htmlFor="email">E-mail</label>
          <input
            className="form-control"
            type="email"
            id="email"
            name="email"
            value={campos.email}
            onChange={mudar}
            required
          />

          <label htmlFor="assunto">Assunto</label>
          <input
            className="form-control"
            type="text"
            id="assunto"
            name="assunto"
            value={campos.assunto}
            onChange={mudar}
          />

          <label htmlFor="mensagem">Mensagem</label>
          <textarea
            className="form-control"
            id="mensagem"
            name="mensagem"
            rows="5"
            value={campos.mensagem}
            onChange={mudar}
            required
          />

          <button type="submit">Enviar</button>
          {enviado && (
            <p className="mensagem-envio" role="status">
              Mensagem enviada com sucesso! Obrigado pelo contato.
            </p>
          )}
        </form>
      </section>

      <section>
        <h2>Outras formas de contato</h2>
        <p>
          Telefone: <a href="tel:+5589987654321">(89) 98765-4321</a>
        </p>
        <p>Endereço: Av. Fictícia, 123 - Centro, Picos - PI</p>
        <p>Horário de funcionamento: 07:30 às 13:30</p>
      </section>
    </main>
  );
}
