import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { COOKIES, NOMES_PAGINAS, getCookie, setCookie } from "../utils/cookies";

export default function InfoVisita({ aceite, anterior }) {
  const [texto, setTexto] = useState("");
  const feito = useRef(false);

  useEffect(() => {
    if (aceite !== "sim" || feito.current) return;
    feito.current = true;

    const ultima = getCookie(COOKIES.ULTIMA_VISITA);
    const visitas = (Number(getCookie(COOKIES.VISITAS)) || 0) + 1;

    setTexto(
      ultima
        ? `Bem-vindo de volta! Sua última visita foi em ${ultima}. Esta é a sua visita número ${visitas}.`
        : "Bem-vindo ao site da Câmara Municipal de Picos! Esta é a sua primeira visita.",
    );

    const agora = new Date().toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
    setCookie(COOKIES.ULTIMA_VISITA, agora, 365);
    setCookie(COOKIES.VISITAS, visitas, 365);
  }, [aceite]);

  if (!texto) return null;

  return (
    <div className="info-visita" role="status">
      <p>{texto}</p>
      {anterior && NOMES_PAGINAS[anterior] && (
        <p>
          Continuar de onde parou:{" "}
          <Link to={anterior}>{NOMES_PAGINAS[anterior]}</Link>
        </p>
      )}
    </div>
  );
}
