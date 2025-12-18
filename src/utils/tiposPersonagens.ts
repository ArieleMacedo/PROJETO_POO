import { Guerreiro } from "../personagens/guerreiro.js";
import { Mago } from "../personagens/mago.js";
import { Arqueiro } from "../personagens/arqueiro.js";
import type { Personagem } from "../personagens/personagem.js";
<<<<<<< HEAD
import { Letalis } from "../personagens/letalis.js";
=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177

export interface TipoPersonagem {
    nome: string;
    classe: typeof Personagem;
}

export const TiposPersonagem: TipoPersonagem[] = [
    { nome: "Guerreiro", classe: Guerreiro },
    { nome: "Mago", classe: Mago },
<<<<<<< HEAD
    { nome: "Arqueiro", classe: Arqueiro },
    { nome: "Letalis", classe: Letalis },
=======
    { nome: "Arqueiro", classe: Arqueiro }
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
];
