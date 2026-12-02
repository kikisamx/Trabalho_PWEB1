import { useRef } from "react";

const MAX = 500 * 1024;

export default function CampoFoto({ valor, onChange, onErro }) {
  const ref = useRef(null);

  function limpar() {
    onChange("");
    if (ref.current) ref.current.value = "";
  }

  function escolher(e) {
    const arquivo = e.target.files[0];
    if (!arquivo) return limpar();

    if (!arquivo.type.startsWith("image/")) {
      onErro("Escolha um arquivo de imagem.");
      return limpar();
    }
    if (arquivo.size > MAX) {
      onErro("A foto passa de 500 KB. Escolha uma menor.");
      return limpar();
    }

    const leitor = new FileReader();
    leitor.onload = () => {
      onChange(leitor.result);
      onErro("");
    };
    leitor.readAsDataURL(arquivo);
  }

  return (
    <>
      <label htmlFor="foto">Foto (máx. 500 KB)</label>
      <input
        ref={ref}
        className="form-control"
        type="file"
        id="foto"
        name="foto"
        accept="image/*"
        onChange={escolher}
      />
      {valor && (
        <img
          className="previa-foto"
          src={valor}
          alt="Prévia da foto escolhida"
        />
      )}
    </>
  );
}
