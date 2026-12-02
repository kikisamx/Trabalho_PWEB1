import { COOKIES, setCookie } from "../utils/cookies";

export default function CookieBanner({ aceite, onEscolher }) {
  if (aceite !== null) return null;

  function escolher(valor) {
    setCookie(COOKIES.ACEITE, valor, 365);
    onEscolher(valor);
  }

  return (
    <div className="banner-cookies" role="region" aria-label="Aviso de cookies">
      <p>
        Este site usa cookies para lembrar suas preferências, como a data da sua
        última visita e o seu usuário no login. Você aceita?
      </p>
      <div className="banner-botoes">
        <button type="button" onClick={() => escolher("sim")}>
          Aceitar
        </button>
        <button type="button" onClick={() => escolher("nao")}>
          Recusar
        </button>
      </div>
    </div>
  );
}
