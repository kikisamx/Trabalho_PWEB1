import { buscarJSON } from "./api";

export const listarProjetos = () => buscarJSON("projetos.json");
