import { Acao } from "../batalha/acao.js";
import { tipoAcoes } from "../utils/tiposAcoes.js";
import { Mago } from "../personagens/mago.js";
import { Guerreiro } from "../personagens/guerreiro.js";
import { Arqueiro } from "../personagens/arqueiro.js";
export class NarradorDeAcoes {
    eMago = "🧙‍♂️✨";
    eGuerreiro = "🛡️⚔️";
    eArqueiro = "🏹🌲";
    eDano = "💥";
    narrar(acao) {
        const origem = acao.origem;
        const alvo = acao.alvo;
        const nomeDaOrigem = origem.nome;
        const nomeDoAlvo = alvo.nome;
        const dano = acao.dano;
        if (origem instanceof Mago) {
            if (alvo instanceof Guerreiro) {
                return `${this.eMago} ${nomeDaOrigem} lança magia em ${this.eGuerreiro}  ${nomeDoAlvo}, ignorando sua defesa\n\n${this.eDano}Dano: ${dano}\n`;
            }
            if (alvo instanceof Arqueiro) {
                return `preciso ver ainda um mago atacando arqueiro\n${this.eDano}Dano: ${dano}\n`;
            }
            if (alvo instanceof Mago) {
                if (acao.descricao == tipoAcoes.AutoDano) {
                    return `${this.eMago} ${nomeDaOrigem} sofre o custo da magia\nAutodano: ${dano}\n`;
                }
                return `preciso ver mago com mago\nDano: ${dano}\n`;
            }
        }
        if (origem instanceof Guerreiro) {
            if (alvo instanceof Arqueiro) {
                return `${this.eGuerreiro}  ${nomeDaOrigem} ataca ${nomeDoAlvo} com sua espada\n${this.eDano} Dano: ${dano}\n`;
            }
            if (alvo instanceof Mago) {
                return `ver ainda um guerreiro atacando um mago\n${this.eDano} Dano: ${dano}\n`;
            }
            if (alvo instanceof Guerreiro) {
                return `ver guerreiro com guerreiro\n${this.eDano} Dano: ${dano}\n`;
            }
        }
        if (origem instanceof Arqueiro) {
            if (alvo instanceof Arqueiro) {
                return `Ver arqueiro com arqueiro\n${this.eDano} Dano: ${dano}\n`;
            }
            if (alvo instanceof Mago) {
                if (acao.descricao == tipoAcoes.AtaqueMultiplo) {
                    return `${this.eMago} ${nomeDaOrigem} ativa ataque múltiplo contra ${nomeDoAlvo}\n${this.eDano} Dano: ${origem.ataque} x 3 = ${dano}\n`;
                }
                return `${this.eMago} ${nomeDaOrigem} dispara flecha em ${nomeDoAlvo} (ataque simples)\n${this.eDano} Dano: ${dano}\n`;
            }
            if (alvo instanceof Guerreiro) {
                return `Ver ainda um arqueiro atacando guerriero\n${this.eDano} Dano: ${dano}\n`;
            }
        }
        return "";
    }
}
//# sourceMappingURL=narradorDeAcoes.js.map