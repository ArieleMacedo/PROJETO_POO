import { Guerreiro } from "./guerreiro.js";
import { Mago } from "./mago.js";
import { Arqueiro } from "./arqueiro.js";
import { Personagem } from "./personagem.js";
import { Letalis } from "./letalis.js";
export class PersonagemFactory {
    static fromJSON(p) {
        switch (p.tipo) {
            case "GUERREIRO": return new Guerreiro(p.nome);
            case "MAGO": return new Mago(p.nome);
            case "ARQUEIRO": return new Arqueiro(p.nome);
            case "LETALIS": return new Letalis(p.nome);
            default: throw new Error("Tipo desconhecido: " + p.tipo);
        }
    }
}
//# sourceMappingURL=personagemFactory.js.map