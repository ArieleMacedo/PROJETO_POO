import { Guerreiro } from "../personagens/guerreiro.js";
import { Mago } from "../personagens/mago.js";
import { Arqueiro } from "../personagens/arqueiro.js";
import type { Personagem } from "../personagens/personagem.js";
import { Letalis } from "../personagens/letalis.js";

export interface TipoPersonagem {
    nome: string;
    classe: typeof Personagem;
}

export const TiposPersonagem: TipoPersonagem[] = [
    { nome: "Guerreiro", classe: Guerreiro },
    { nome: "Mago", classe: Mago },
    { nome: "Arqueiro", classe: Arqueiro },
    { nome: "Letalis", classe: Letalis },
];
