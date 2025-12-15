import { Arqueiro } from "./arqueiro.js";
import { Acao } from "../batalha/acao.js";
import { Personagem } from "./personagem.js";
import { tipoAcoes } from "../utils/tiposAcoes.js";
import { Guerreiro } from "./guerreiro.js";
import { AplicacaoException } from "../utils/excecoes.js";
import { AcaoFactory } from "../batalha/acaoFactory.js";
export class Mago extends Personagem {
    _autoDano;
    constructor(nome) {
        super(nome);
        super.ataque = 30;
        this._autoDano = 10;
        this._tipo = "MAGO";
    }
    calcularDano(alvo) {
        if (alvo && alvo instanceof Arqueiro)
            return this.ataque * 2;
        return this.ataque;
    }
    atacar(alvo) {
        const dano = this.calcularDano(alvo);
        try {
            const acaoMagia = AcaoFactory.criarAtaque(this, alvo, dano, tipoAcoes.Magia);
            if (alvo instanceof Guerreiro) {
                Personagem.prototype.receberDano.call(alvo, dano);
            }
            else {
                alvo.receberDano(dano);
            }
            this.registrarAcao(acaoMagia);
            alvo.registrarAcao(acaoMagia);
            const acaoAutoDano = AcaoFactory.criarAtaque(this, this, this._autoDano, tipoAcoes.AutoDano);
            this.receberDano(this._autoDano);
            this.registrarAcao(acaoAutoDano);
            return [acaoMagia, acaoAutoDano];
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
        - Seu ataque ignora defesa dos guerreiros
        - Causa dano com valor dobrado nos arqueiros
        - Cada ataque consome 10 pontos de vida no próprio mago`;
    }
}
//# sourceMappingURL=mago.js.map