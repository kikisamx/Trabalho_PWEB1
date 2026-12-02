import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  COOKIES,
  apagarCookie,
  cookiesAceitos,
  getCookie,
  setCookie,
} from "../utils/cookies";
import "../css/login.css";

const CREDENCIAIS = { usuario: "admin", senha: "123456" };

export default function Login() {
  const navigate = useNavigate();
  const salvo = getCookie(COOKIES.USUARIO);
  const [usuario, setUsuario] = useState(salvo || "");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(Boolean(salvo));
  const [mensagem, setMensagem] = useState("");

  function entrar(e) {
    e.preventDefault();
    const nome = usuario.trim();

    if (nome !== CREDENCIAIS.usuario || senha !== CREDENCIAIS.senha) {
      setMensagem("Usuário ou senha incorretos.");
      return;
    }

    if (lembrar && cookiesAceitos()) setCookie(COOKIES.USUARIO, nome, 30);
    else if (!lembrar) apagarCookie(COOKIES.USUARIO);

    sessionStorage.setItem("admin_logado", "true");
    sessionStorage.setItem("admin_usuario", nome);
    navigate("/admin/noticias");
  }

  return (
    <main className="container">
      <form className="login card shadow-sm" onSubmit={entrar}>
        <label htmlFor="usuario">Usuário</label>
        <input
          className="form-control"
          type="text"
          id="usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />

        <label htmlFor="senha">Senha</label>
        <input
          className="form-control"
          type="password"
          id="senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <div className="lembrar">
          <input
            type="checkbox"
            id="lembrar"
            checked={lembrar}
            onChange={(e) => setLembrar(e.target.checked)}
          />
          <label htmlFor="lembrar">Lembrar meu usuário</label>
        </div>

        <button type="submit">Entrar</button>
        <p className="mensagem-login" role="status">
          {mensagem}
        </p>
      </form>
    </main>
  );
}
