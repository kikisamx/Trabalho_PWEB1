import { buscarJSON } from "./api";

export const listarVereadores = () => buscarJSON("vereadores.json");
