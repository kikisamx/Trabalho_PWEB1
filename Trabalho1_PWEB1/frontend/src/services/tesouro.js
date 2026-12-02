import { buscarJSON } from "./api";

export const listarTesouro = () => buscarJSON("tesouro.json");
