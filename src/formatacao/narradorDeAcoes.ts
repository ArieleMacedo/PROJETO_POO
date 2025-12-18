

import { Acao } from "../batalha/acao.js";
import { tipoAcoes } from "../utils/tiposAcoes.js";
import { Mago } from "../personagens/mago.js";
import { Guerreiro } from "../personagens/guerreiro.js";
import { Arqueiro } from "../personagens/arqueiro.js";
<<<<<<< HEAD
import { Letalis } from "../personagens/letalis.js";
=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
import type { Personagem } from "../personagens/personagem.js";



<<<<<<< HEAD

=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
export class NarradorDeAcoes {
    private static eMago = "🧙‍♂️✨"
    private static eGuerreiro = "🛡️⚔️"
    private static eArqueiro = "🏹🌲"
<<<<<<< HEAD
    private static eLetalis = "morte";
=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
    private static eDano = "💥";


    static narrar(acao: Acao): string {
        const origem = acao.origem;
        const alvo = acao.alvo;
        const nomeDaOrigem = origem.nome;
        const nomeDoAlvo = alvo.nome;
        const dano = acao.dano;
        let saida = "";

        if (origem instanceof Mago) {
        
            if (alvo instanceof Guerreiro) {
                saida+= `   ${this.eMago} ${nomeDaOrigem} lança magia em ${this.eGuerreiro}  ${nomeDoAlvo}, ignorando sua defesa
                \n   ${this.eDano}Dano: ${dano}\n`;
            }

            if (alvo instanceof Arqueiro) {
                saida+= `   ${this.eMago} ${nomeDaOrigem} lança magia dupla em ${this.eArqueiro} ${nomeDoAlvo}
                \n   ${this.eDano}Dano: ${origem.ataque} x 2 = ${dano}\n`;
            }

            if (alvo instanceof Mago) {
                if (acao.descricao == tipoAcoes.AutoDano) {
                    saida+= `   ${this.eMago} ${nomeDaOrigem} sofre o custo da magia
                    \n    Autodano: ${dano}\n`;
                }
                else {
                    saida+= `   ${this.eMago} ${nomeDaOrigem} lança magia em ${this.eMago} ${nomeDoAlvo}
                    \n   ${this.eDano}Dano: ${dano}\n`;
<<<<<<< HEAD
                }                
            }

            if (alvo instanceof Letalis) {
                saida+= `   ${this.eMago} ${nomeDaOrigem} lança magia em ${this.eLetalis}  ${nomeDoAlvo}
                \n   ${this.eDano}Dano: ${dano}\n`;
=======
                }

                
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
            }
        }


<<<<<<< HEAD

=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
        if (origem instanceof Guerreiro) {
            saida+= `   ${this.eGuerreiro}  ${nomeDaOrigem} ataca ${this.escolherEmoji(alvo)} ${nomeDoAlvo} com sua espada
            \n   ${this.eDano} Dano: ${dano}\n`;   
        }

<<<<<<< HEAD


=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
        if (origem instanceof Arqueiro) {
            const tipoDeAtaque = acao.descricao;

            if (tipoDeAtaque == tipoAcoes.AtaqueMultiplo) {
                saida+= `   ${this.eArqueiro} ${nomeDaOrigem} ativa ataque múltiplo contra ${this.escolherEmoji(alvo)} ${nomeDoAlvo}
                \n   ${this.eDano} Dano: ${origem.ataque} x 3 = ${dano}\n`;
            }
            else{
            saida+= `   ${this.eArqueiro} ${nomeDaOrigem} dispara flecha em ${this.escolherEmoji(alvo)} ${nomeDoAlvo} (ataque simples)
            \n   ${this.eDano} Dano: ${dano}\n`; 
        }
    }

<<<<<<< HEAD

        if (origem instanceof Letalis) {
            saida+= `   ${this.eGuerreiro}  ${nomeDaOrigem} lança ataque letal contra ${this.escolherEmoji(alvo)} ${nomeDoAlvo}
            \n   ${this.eDano} Dano: ${dano}\n`; 

        }

=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
        return saida;
    }

    static escolherEmoji(personagem: Personagem): string {
        if (personagem instanceof Arqueiro) {
            return this.eArqueiro;
        } 
        else if (personagem instanceof Mago) {
            return this.eMago;
        }
<<<<<<< HEAD
        else if (personagem instanceof Guerreiro) {
            return this.eGuerreiro;
        }
        else if (personagem instanceof Letalis) {
            return this.eLetalis;
        }
        return "sem emoji";
=======
        else {
            return this.eGuerreiro;
        }
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
    }



}

