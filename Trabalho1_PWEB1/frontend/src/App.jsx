import { Routes, Route, Link } from "react-router-dom";
import Layout from "./components/Layout";
import AdminLayout from "./components/AdminLayout";
import Home from "./pages/Home";
import Noticias from "./pages/Noticias";
import Camara from "./pages/Camara";
import ProjetosDeLei from "./pages/ProjetosDeLei";
import FaleConosco from "./pages/FaleConosco";
import Tesouro from "./pages/Tesouro";
import Login from "./pages/Login";
import CadastroNoticias from "./pages/admin/CadastroNoticias";
import CadastroVereadores from "./pages/admin/CadastroVereadores";
import CadastroTesouro from "./pages/admin/CadastroTesouro";

function NaoEncontrada() {
  return (
    <main className="container">
      <h1>Página não encontrada</h1>
      <p>
        <Link to="/">Voltar ao início</Link>
      </p>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/camara" element={<Camara />} />
        <Route path="/projetos-de-lei" element={<ProjetosDeLei />} />
        <Route path="/fale-conosco" element={<FaleConosco />} />
        <Route path="/tesouro" element={<Tesouro />} />
        <Route path="/login" element={<Login />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route path="noticias" element={<CadastroNoticias />} />
          <Route path="vereadores" element={<CadastroVereadores />} />
          <Route path="tesouro" element={<CadastroTesouro />} />
        </Route>

        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  );
}
