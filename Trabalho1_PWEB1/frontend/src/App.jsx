import { useEffect, useRef, useState } from "react";
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import "./App.css";

import logo from "../../imgs/Camara_PicosNOVO.png";
import searchIcon from "../../imgs/lupa.png";
import themeIcon from "../../imgs/dia.png";
import librasIcon from "../../imgs/libras.png";
import instagramIcon from "../../imgs/Insta.png";
import youtubeIcon from "../../imgs/youtube_logo.png";
import facebookIcon from "../../imgs/2023_Facebook_icon.svg.webp";
import phoneIcon from "../../imgs/telefone.png";
import locationIcon from "../../imgs/localizacao.png";
import indexHtml from "../../html/index.html?raw";
import camaraHtml from "../../html/camara.html?raw";
import noticiasHtml from "../../html/noticias.html?raw";
import projetosHtml from "../../html/projetosDeLei.html?raw";
import tesouroHtml from "../../html/Tesouro.html?raw";
import faleConoscoHtml from "../../html/faleconosco.html?raw";
import cadastroNoticiasHtml from "../../html/cadastroNoticias.html?raw";
import cadastroVereadoresHtml from "../../html/cadastroVereadores.html?raw";
import cadastroTesouroHtml from "../../html/cadastroTesouro.html?raw";
import homeStyles from "../../css/style.css?url";
import newsStyles from "../../css/noticias.css?url";
import chamberStyles from "../../css/camara.css?url";
import projectsStyles from "../../css/projetosDeLei.css?url";
import contactStyles from "../../css/faleconosco.css?url";
import loginStyles from "../../css/login.css?url";
import adminStyles from "../../css/cadastroNoticias.css?url";

const legacyScripts = import.meta.glob("../../js/*.js", {
  eager: true,
  query: "?raw",
  import: "default",
});

const routeStyles = {
  "/": homeStyles,
  "/noticias": newsStyles,
  "/camara": chamberStyles,
  "/projetos": projectsStyles,
  "/fale-conosco": contactStyles,
  "/login": loginStyles,
  "/cadastro-noticias": adminStyles,
  "/cadastro-vereadores": adminStyles,
  "/cadastro-tesouro": adminStyles,
};

const routeLabels = {
  "/": "Início",
  "/camara": "A Câmara",
  "/projetos": "Projetos de Lei",
  "/fale-conosco": "Fale Conosco",
  "/noticias": "Notícias",
  "/tesouro": "Tesouro",
  "/login": "Login",
  "/cadastro-noticias": "Painel Administrativo",
  "/cadastro-vereadores": "Painel Administrativo",
  "/cadastro-tesouro": "Painel Administrativo",
};

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok)
    throw new Error(`Erro ${response.status} ao carregar ${url}`);
  return response.json();
}

const imageModules = import.meta.glob(
  "../../imgs/**/*.{png,jpg,jpeg,webp,ico}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const imageUrls = Object.fromEntries(
  Object.entries(imageModules).map(([path, url]) => [
    `/imgs/${path.split("/imgs/")[1]}`,
    url,
  ]),
);

function formatLongDate(value) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Data inválida recebida da API: ${value}`);
  }
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatShortDate(value) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Data inválida recebida da API: ${value}`);
  }
  return date.toLocaleDateString("pt-BR");
}

function updateNewsFromJson(container, records) {
  if (!Array.isArray(records)) {
    throw new Error("A resposta de notícias precisa ser uma lista.");
  }

  const cards = Array.from(
    container.querySelectorAll(".noticia-item, .caixaNoticias .noticia"),
  );

  records.forEach((news) => {
    if (
      !news ||
      (typeof news.id !== "string" && typeof news.id !== "number") ||
      typeof news.titulo !== "string" ||
      typeof news.data !== "string" ||
      typeof news.imagem !== "string" ||
      typeof news.texto !== "string"
    ) {
      throw new Error("A resposta de notícias contém um registro inválido.");
    }

    const imageUrl = imageUrls[news.imagem];
    if (!imageUrl) {
      throw new Error(`Imagem de notícia não encontrada: ${news.imagem}`);
    }

    const card = cards.find(
      (item) =>
        item.dataset.id === String(news.id) ||
        item.querySelector("img")?.getAttribute("src") === imageUrl,
    );
    if (!card) {
      throw new Error(`Card não encontrado para a notícia "${news.titulo}".`);
    }

    card.dataset.id = String(news.id);
    const heading =
      card.querySelector(".noticia-texto h2 a") ||
      card.querySelector(".noticia-texto h2") ||
      card.querySelector("h3 a") ||
      card.querySelector("h3");
    if (heading) heading.textContent = news.titulo;

    const image = card.querySelector("img");
    if (image) image.alt = news.titulo;

    const time = card.querySelector("time");
    if (time) {
      time.dateTime = news.data;
      time.textContent = formatShortDate(news.data);
    }

    const paragraph = card.querySelector(".noticia-texto p");
    if (paragraph) paragraph.textContent = news.texto;
  });
}

function updateProjectsFromJson(container, records) {
  if (!Array.isArray(records)) {
    throw new Error("A resposta de projetos precisa ser uma lista.");
  }

  const cards = Array.from(container.querySelectorAll(".cardProjeto"));
  const statusClasses = {
    Aprovado: "text-bg-success",
    "Em tramitação": "text-bg-warning",
    "Em análise": "text-bg-info",
    Rejeitado: "text-bg-danger",
    Arquivado: "text-bg-secondary",
  };

  records.forEach((project) => {
    if (
      !project ||
      (typeof project.id !== "string" && typeof project.id !== "number") ||
      typeof project.titulo !== "string" ||
      typeof project.status !== "string" ||
      typeof project.oficio !== "string" ||
      typeof project.data !== "string"
    ) {
      throw new Error("A resposta de projetos contém um registro inválido.");
    }

    const card = cards.find(
      (item) =>
        item.dataset.id === String(project.id) ||
        item.querySelector("h3")?.textContent.trim() === project.titulo,
    );
    if (!card) {
      throw new Error(
        `Card não encontrado para o projeto "${project.titulo}".`,
      );
    }

    card.dataset.id = String(project.id);
    card.querySelector("h3").textContent = project.titulo;

    const status = card.querySelector(".status");
    if (status) {
      status.className = `status badge ${statusClasses[project.status] || "text-bg-secondary"}`;
      status.textContent = project.status;
    }

    const time = card.querySelector("time");
    if (time) {
      time.dateTime = project.data;
      time.textContent = formatLongDate(project.data);
    }

    const oficio = Array.from(card.querySelectorAll("p")).find((paragraph) =>
      paragraph.textContent.includes("OFICIO"),
    );
    if (oficio?.firstChild) {
      oficio.firstChild.textContent = `${project.oficio} - Picos Piauí `;
    }
  });
}

function seedTreasuryFromJson(records) {
  if (!Array.isArray(records)) {
    throw new Error("A resposta do tesouro precisa ser uma lista.");
  }

  const seedKey = "tesouro_json_carregado";
  if (localStorage.getItem(seedKey) === "true") return;

  const storageKey = "tesouro_lancamentos";
  let savedRecords;
  try {
    savedRecords = JSON.parse(localStorage.getItem(storageKey) || "[]");
  } catch {
    throw new Error("Não foi possível ler os lançamentos salvos do tesouro.");
  }
  if (!Array.isArray(savedRecords)) {
    throw new Error("Os lançamentos salvos do tesouro têm formato inválido.");
  }

  const initialRecords = records.map((record, index) => {
    if (
      !record ||
      typeof record.descricao !== "string" ||
      typeof record.tipo !== "string" ||
      !Number.isFinite(Number(record.valor)) ||
      typeof record.data !== "string"
    ) {
      throw new Error("A resposta do tesouro contém um registro inválido.");
    }

    const tipo = record.tipo.toLowerCase();
    if (tipo !== "receita" && tipo !== "despesa") {
      throw new Error(`Tipo de lançamento inválido: ${record.tipo}`);
    }

    return {
      id: `json-tesouro-${record.data}-${index}`,
      descricao: record.descricao,
      tipo,
      categoria: record.categoria || "Geral",
      valor: Number(record.valor),
      data: record.data,
    };
  });

  const savedIds = new Set(
    savedRecords
      .filter((record) => record && record.id != null)
      .map((record) => String(record.id)),
  );
  const newRecords = initialRecords.filter(
    (record) => !savedIds.has(String(record.id)),
  );

  localStorage.setItem(
    storageKey,
    JSON.stringify([...savedRecords, ...newRecords]),
  );
  localStorage.setItem(seedKey, "true");
}

function applyFetchedData(container, dataUrl, data) {
  if (dataUrl === "/data/noticias.json") {
    updateNewsFromJson(container, data);
  } else if (dataUrl === "/data/projetos.json") {
    updateProjectsFromJson(container, data);
  } else if (dataUrl === "/data/tesouro.json") {
    seedTreasuryFromJson(data);
  }
}

function showPageError(container, error) {
  const alert = document.createElement("p");
  alert.setAttribute("role", "alert");
  alert.textContent =
    error instanceof Error ? error.message : "Erro ao carregar os dados.";
  container.prepend(alert);
}

const routeByHtml = {
  "index.html": "/",
  "camara.html": "/camara",
  "projetosDeLei.html": "/projetos",
  "faleconosco.html": "/fale-conosco",
  "noticias.html": "/noticias",
  "tesouro.html": "/tesouro",
  "Tesouro.html": "/tesouro",
  "login.html": "/login",
  "cadastroNoticias.html": "/cadastro-noticias",
  "cadastroVereadores.html": "/cadastro-vereadores",
  "cadastroTesouro.html": "/cadastro-tesouro",
};

function StaticHtmlPage({ html, dataUrl }) {
  const containerRef = useRef(null);
  const scriptsRan = useRef(false);
  const navigate = useNavigate();
  const [dataLoad, setDataLoad] = useState(() => ({
    status: dataUrl ? "loading" : "ready",
  }));

  useEffect(() => {
    if (!dataUrl) return undefined;

    let active = true;
    fetchJson(dataUrl)
      .then((data) => {
        if (active) setDataLoad({ status: "loaded", data });
      })
      .catch((error) => {
        if (active) setDataLoad({ status: "error", error });
      });

    return () => {
      active = false;
    };
  }, [dataUrl]);

  useEffect(() => {
    if (scriptsRan.current || (dataUrl && dataLoad.status === "loading")) {
      return undefined;
    }
    scriptsRan.current = true;

    const container = containerRef.current;
    if (!container) throw new Error("O conteúdo da página não foi montado.");

    if (dataLoad.status === "loaded") {
      try {
        applyFetchedData(container, dataUrl, dataLoad.data);
      } catch (error) {
        showPageError(container, error);
      }
    } else if (dataLoad.status === "error") {
      showPageError(container, dataLoad.error);
    }

    const parsedHtml = new DOMParser().parseFromString(html, "text/html");
    const scripts = parsedHtml.querySelectorAll("script[src]");
    initializeLegacyBase();

    const pageCode = Array.from(scripts)
      .map((script) => script.getAttribute("src").split("/").pop())
      .filter(
        (name) =>
          ![
            "cookies.js",
            "tema.js",
            "armazenamento.js",
            "preferencias.js",
            "login.js",
          ].includes(name),
      )
      .map((name) => {
        let code = legacyScripts[`../../js/${name}`];
        if (!code) throw new Error(`Script não encontrado: ${name}`);
        code = code.replace(
          /window\.location\.href = "login\.html";/g,
          'window.history.pushState({}, "", "/login"); window.dispatchEvent(new PopStateEvent("popstate"));',
        );
        return code;
      });

    if (pageCode.length) {
      const pageScript = document.createElement("script");
      pageScript.textContent = `(() => {\n${pageCode.join("\n")}\n})();`;
      document.body.appendChild(pageScript);
      pageScript.remove();
    }

    return undefined;
  }, [dataLoad, dataUrl, html]);

  const htmlDocument = new DOMParser().parseFromString(html, "text/html");
  const main = htmlDocument.querySelector("main");
  if (!main) return null;

  main.querySelectorAll("img").forEach((image) => {
    const src = image.getAttribute("src");
    if (src?.startsWith("../imgs/")) {
      const key = src.replace("../", "");
      image.setAttribute("src", imageUrls[`/${key}`] || src);
    }
  });

  main.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === "#" || href?.startsWith("http") || href?.startsWith("mailto"))
      return;
    if (href?.startsWith("../imgs/")) return;
    if (routeByHtml[href]) {
      link.setAttribute("href", routeByHtml[href]);
      link.setAttribute("data-spa-link", "");
    }
  });

  return (
    <div
      className="page-content"
      ref={containerRef}
      onClick={(event) => {
        const anchor = event.target.closest("a[data-spa-link]");
        if (!anchor) return;
        event.preventDefault();
        navigate(anchor.getAttribute("href"));
      }}
      dangerouslySetInnerHTML={{ __html: main.outerHTML }}
    />
  );
}

function readCookie(name) {
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${name}=`));
  return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : null;
}

function writeCookie(name, value, days) {
  document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${days * 24 * 60 * 60}; path=/; SameSite=Lax`;
}

function initializeLegacyBase() {
  if (window.__legacyBaseInitialized) return;
  const baseCode = [
    legacyScripts["../../js/armazenamento.js"],
    legacyScripts["../../js/preferencias.js"],
  ].join("\n");
  const baseScript = document.createElement("script");
  baseScript.textContent = baseCode;
  document.body.appendChild(baseScript);
  baseScript.remove();
  window.__legacyBaseInitialized = true;
}

function Layout({ children }) {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(
    () => localStorage.getItem("tema") || "claro",
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [cookieChoice, setCookieChoice] = useState(() =>
    readCookie("aceite_cookies"),
  );

  useEffect(() => {
    initializeLegacyBase();
  }, []);

  useEffect(() => {
    const stylesheet = routeStyles[pathname];
    if (!stylesheet) return undefined;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = stylesheet;
    document.head.appendChild(link);
    return () => link.remove();
  }, [pathname]);

  useEffect(() => {
    document.documentElement.dataset.tema = theme;
    localStorage.setItem("tema", theme);
  }, [theme]);

  useEffect(() => {
    if (cookieChoice !== "sim") return;

    const painelVisita = document.getElementById("info-visita");
    const textoVisita = document.getElementById("texto-visita");
    const textoPagina = document.getElementById("texto-ultima-pagina");
    const ultimaPagina = readCookie("ultima_pagina");

    if (sessionStorage.getItem("visita_registrada") !== "true") {
      const ultimaVisita = readCookie("ultima_visita");
      const visitas = (Number(readCookie("contador_visitas")) || 0) + 1;
      if (textoVisita) {
        textoVisita.textContent = ultimaVisita
          ? `Bem-vindo de volta! Sua última visita foi em ${ultimaVisita}. Esta é a sua visita número ${visitas}.`
          : "Bem-vindo ao site da Câmara Municipal de Picos! Esta é a sua primeira visita.";
        painelVisita.hidden = false;
      }
      writeCookie(
        "ultima_visita",
        new Date().toLocaleString("pt-BR", {
          dateStyle: "short",
          timeStyle: "short",
        }),
        365,
      );
      writeCookie("contador_visitas", String(visitas), 365);
      sessionStorage.setItem("visita_registrada", "true");
    }

    if (textoPagina && ultimaPagina && ultimaPagina !== pathname) {
      const destino = routeLabels[ultimaPagina]
        ? ultimaPagina
        : routeByHtml[ultimaPagina];
      if (destino && routeLabels[destino]) {
        textoPagina.textContent = "Continuar de onde parou: ";
        const link = document.createElement("a");
        link.href = destino;
        link.dataset.spaLink = "";
        link.textContent = routeLabels[destino];
        textoPagina.appendChild(link);
        textoPagina.hidden = false;
      }
    }

    writeCookie("ultima_pagina", pathname, 30);
  }, [cookieChoice, pathname]);

  function handleSearch(event) {
    event.preventDefault();
  }

  return (
    <>
      <header>
        <nav aria-label="Navegação principal">
          <ul>
            <li>
              <Link to="/" aria-label="Página inicial">
                <img src={logo} alt="Câmara de Picos" className="logo" />
              </Link>
            </li>
            <li>
              <Link to="/camara">A Câmara</Link>
            </li>
            <li>
              <Link to="/projetos">Projetos de Lei</Link>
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
        <form role="search" className="busca" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Pesquisar"
            aria-label="Pesquisar"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <button type="submit" aria-label="Buscar">
            <img src={searchIcon} alt="" className="lupapesquisa" />
          </button>
          <button
            type="button"
            className="tema-botao"
            aria-label="Alternar tema"
            onClick={() => setTheme(theme === "escuro" ? "claro" : "escuro")}
          >
            <img src={themeIcon} alt="" className="tema" />
          </button>
        </form>
        <aside className="libras" aria-label="Acessibilidade">
          <p>Acessibilidade</p>
          <img src={librasIcon} alt="Acessibilidade em Libras" />
        </aside>
      </header>

      {children}

      <footer>
        <Link to="/" aria-label="Página inicial">
          <img src={logo} alt="Câmara Municipal de Picos" className="logo2" />
        </Link>
        <div className="footer-info">
          <div className="footer-redes">
            <p>Redes Sociais</p>
            <ul>
              <li>
                <a href="https://www.instagram.com/" aria-label="Instagram">
                  <img src={instagramIcon} alt="" />
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/" aria-label="YouTube">
                  <img src={youtubeIcon} alt="" />
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/" aria-label="Facebook">
                  <img src={facebookIcon} alt="" />
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-contato">
            <p>Contato:</p>
            <a href="tel:+5589987654321">
              <img src={phoneIcon} alt="" className="telefone" /> (89)
              98765-4321
            </a>
            <a href="https://www.google.com/maps/place/Picos">
              <img src={locationIcon} alt="" className="localizacao" />{" "}
              Localização
            </a>
          </div>
        </div>
        <button
          type="button"
          className="cookie-settings"
          onClick={() => {
            writeCookie("aceite_cookies", "", -1);
            setCookieChoice(null);
          }}
        >
          Configurar cookies
        </button>
      </footer>

      {cookieChoice === null && (
        <div
          className="banner-cookies"
          role="region"
          aria-label="Aviso de cookies"
        >
          <p>
            Este site usa cookies para lembrar suas preferências e visitas. Você
            aceita?
          </p>
          <div className="banner-botoes">
            <button
              type="button"
              onClick={() => {
                writeCookie("aceite_cookies", "sim", 365);
                setCookieChoice("sim");
              }}
            >
              Aceitar
            </button>
            <button
              type="button"
              onClick={() => {
                writeCookie("aceite_cookies", "nao", 365);
                setCookieChoice("nao");
              }}
            >
              Recusar
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function HomePage() {
  return (
    <StaticHtmlPage key="home" html={indexHtml} dataUrl="/data/noticias.json" />
  );
}

function NewsPage() {
  return (
    <StaticHtmlPage
      key="news"
      html={noticiasHtml}
      dataUrl="/data/noticias.json"
    />
  );
}

function ChamberPage() {
  return <StaticHtmlPage html={camaraHtml} />;
}

function ProjectsPage() {
  return (
    <StaticHtmlPage
      key="projects"
      html={projetosHtml}
      dataUrl="/data/projetos.json"
    />
  );
}

function TreasuryPage() {
  return (
    <StaticHtmlPage
      key="treasury"
      html={tesouroHtml}
      dataUrl="/data/tesouro.json"
    />
  );
}

function ContactPage() {
  return <StaticHtmlPage html={faleConoscoHtml} />;
}

function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [usuario, setUsuario] = useState(
    () => readCookie("usuario_lembrado") || "",
  );
  const [lembrar, setLembrar] = useState(() =>
    Boolean(readCookie("usuario_lembrado")),
  );

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const usuarioInformado = data.get("usuario").trim();
    const senha = data.get("senha");

    if (usuarioInformado === "admin" && senha === "123456") {
      if (lembrar && readCookie("aceite_cookies") === "sim") {
        writeCookie("usuario_lembrado", usuarioInformado, 30);
      } else {
        writeCookie("usuario_lembrado", "", -1);
      }
      sessionStorage.setItem("admin_logado", "true");
      sessionStorage.setItem("admin_usuario", usuarioInformado);
      navigate("/cadastro-noticias");
    } else {
      setError("Usuário ou senha incorretos.");
    }
  }

  return (
    <main className="container">
      <form
        className="login card shadow-sm"
        id="form-login"
        onSubmit={handleSubmit}
      >
        <label>
          Usuário
          <input
            className="form-control"
            id="usuario"
            name="usuario"
            value={usuario}
            onChange={(event) => setUsuario(event.target.value)}
            required
          />
        </label>
        <label>
          Senha
          <input
            className="form-control"
            id="senha"
            name="senha"
            type="password"
            required
          />
        </label>
        <div className="lembrar">
          <input
            type="checkbox"
            id="lembrar"
            name="lembrar"
            checked={lembrar}
            onChange={(event) => setLembrar(event.target.checked)}
          />
          <label htmlFor="lembrar">Lembrar meu usuário</label>
        </div>
        <button type="submit">Entrar</button>
        <p id="mensagem-login" className="mensagem-login" role="status">
          {error}
        </p>
      </form>
    </main>
  );
}

function AdminPage() {
  const navigate = useNavigate();
  if (sessionStorage.getItem("admin_logado") !== "true")
    return <Navigate to="/login" replace />;
  return (
    <main className="container">
      <h1>Painel Administrativo</h1>
      <p>Logado como {sessionStorage.getItem("admin_usuario") || "admin"}.</p>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => {
          sessionStorage.clear();
          navigate("/login");
        }}
      >
        Sair
      </button>
    </main>
  );
}

function ProtectedStaticPage({ html }) {
  if (sessionStorage.getItem("admin_logado") !== "true")
    return <Navigate to="/login" replace />;
  return <StaticHtmlPage html={html} />;
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/camara" element={<ChamberPage />} />
        <Route path="/projetos" element={<ProjectsPage />} />
        <Route path="/noticias" element={<NewsPage />} />
        <Route path="/tesouro" element={<TreasuryPage />} />
        <Route path="/fale-conosco" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/painel" element={<AdminPage />} />
        <Route
          path="/cadastro-noticias"
          element={<ProtectedStaticPage html={cadastroNoticiasHtml} />}
        />
        <Route
          path="/cadastro-vereadores"
          element={<ProtectedStaticPage html={cadastroVereadoresHtml} />}
        />
        <Route
          path="/cadastro-tesouro"
          element={<ProtectedStaticPage html={cadastroTesouroHtml} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
