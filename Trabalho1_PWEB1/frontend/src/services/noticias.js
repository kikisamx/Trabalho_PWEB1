import { buscarJSON } from "./api";

export const listarNoticias = () => buscarJSON("noticias.json");
