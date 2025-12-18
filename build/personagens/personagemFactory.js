import { Guerreiro } from "./guerreiro.js";
import { Mago } from "./mago.js";
import { Arqueiro } from "./arqueiro.js";
import { Personagem } from "./personagem.js";
<<<<<<< HEAD
import { Letalis } from "./letalis.js";
=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
export class PersonagemFactory {
    static fromJSON(p) {
        switch (p.tipo) {
            case "GUERREIRO": return new Guerreiro(p.nome);
            case "MAGO": return new Mago(p.nome);
            case "ARQUEIRO": return new Arqueiro(p.nome);
<<<<<<< HEAD
            case "LETALIS": return new Letalis(p.nome);
=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
            default: throw new Error("Tipo desconhecido: " + p.tipo);
        }
    }
}
//# sourceMappingURL=personagemFactory.js.map