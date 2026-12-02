import { Navigate, NavLink, Outlet, useNavigate } from "react-router-dom";
import "../css/cadastroNoticias.css";

export default function AdminLayout() {
  const navigate = useNavigate();

  if (sessionStorage.getItem("admin_logado") !== "true") {
    return <Navigate to="/login" replace />;
  }

  function sair() {
    sessionStorage.removeItem("admin_logado");
    sessionStorage.removeItem("admin_usuario");
    navigate("/login");
  }

  return (
    <main className="container">
      <div className="painel-topo">
        <h1>Painel Administrativo</h1>
        <p>Logado como {sessionStorage.getItem("admin_usuario") || "admin"}</p>
        <button type="button" onClick={sair}>
          Sair
        </button>
      </div>

      <div className="menu-admin">
        <NavLink to="/admin/noticias">Notícias</NavLink>
        <NavLink to="/admin/vereadores">Vereadores</NavLink>
        <NavLink to="/admin/tesouro">Tesouro</NavLink>
      </div>

      <Outlet />
    </main>
  );
}
