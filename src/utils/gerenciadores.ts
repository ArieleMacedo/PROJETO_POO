import type { Personagem } from "../personagens/personagem.js";
export class GerenciadorNomes {
    private _personagens: Personagem[];

    constructor(personagens: Personagem[]) {
        this._personagens = personagens;
    }

    ehNomeDuplicado(nome: string): boolean {
        return this._personagens.some(p => p.nome.toLowerCase() == nome.toLowerCase());
    }
}

