import { Personagem } from "./personagem.js";
import { AcaoFactory } from "../batalha/acaoFactory.js";
import { Guerreiro } from "./guerreiro.js";
import { tipoAcoes } from "../utils/tiposAcoes.js";
import { AplicacaoException } from "../utils/excecoes.js";
export class Letalis extends Personagem {
    _ataqueLetal = 100;
    constructor(nome) {
        super(nome);
        super.ataque = this._ataqueLetal;
        this._tipo = "LETALIS";
    }
    atacar(alvo) {
        const dano = this.calcularDano();
        try {
            const acaoLetal = AcaoFactory.criarAtaque(this, alvo, dano, tipoAcoes.AtaqueLetal);
            if (alvo instanceof Guerreiro) {
                Personagem.prototype.receberDano.call(alvo, dano);
            }
            else {
                alvo.receberDano(dano);
            }
            this.registrarAcao(acaoLetal);
            alvo.registrarAcao(acaoLetal);
            return [acaoLetal];
        }
        catch (error) {
            if (error instanceof AplicacaoException) {
                console.error(error.message);
                throw error;
            }
            throw error;
        }
    }
    static passiva() {
        return ` Passiva: 
        - Seu ataque em qualquer personagem é letal`;
    }
}
//# sourceMappingURL=letalis.js.map