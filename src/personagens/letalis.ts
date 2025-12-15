import type { Acao } from "../batalha/acao.js";
import { Personagem } from "./personagem.js";
import { AcaoFactory } from "../batalha/acaoFactory.js";
import { Guerreiro } from "./guerreiro.js";
import { tipoAcoes } from "../utils/tiposAcoes.js";
import { AplicacaoException } from "../utils/excecoes.js";

export class Letalis extends Personagem {
    private _ataqueLetal = 100;

    constructor(nome: string) {
        super(nome);
        super.ataque = this._ataqueLetal;
        this._tipo = "LETALIS";
    }

    override atacar(alvo: Personagem): Acao[] {
            const dano: number = this.calcularDano();
     
            try {
                const acaoLetal: Acao = AcaoFactory.criarAtaque(this, alvo, dano, tipoAcoes.AtaqueLetal);
                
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

    

    static override passiva(): string {
        return ` Passiva: 
        - Seu ataque em qualquer personagem é letal`;   
    }


}