import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <Link to="/">
        <img
          src="/imgs/Camara_PicosNOVO.png"
          alt="Camara Municipal de Picos"
          className="logo2"
        />
      </Link>

      <div className="footer-info">
        <div className="footer-redes">
          <p>Redes Sociais</p>
          <ul>
            <li>
              <a href="https://www.instagram.com/">
                <img src="/imgs/Insta.png" alt="Instagram" />
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/">
                <img src="/imgs/youtube_logo.png" alt="Youtube" />
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/">
                <img src="/imgs/2023_Facebook_icon.svg.webp" alt="Facebook" />
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-contato">
          <p>Contato:</p>
          <a href="tel:+5589987654321">
            <img src="/imgs/telefone.png" alt="Telefone" className="telefone" />
            (89) 98765-4321
          </a>
          <a href="https://www.google.com/maps/place/...">
            <img
              src="/imgs/localizacao.png"
              alt="Localização"
              className="localizacao"
            />
            Localização
          </a>
        </div>
      </div>
    </footer>
  );
}
