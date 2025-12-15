import { ExtratoDeVida } from "./extratoDeVida.js";
import { NarradorDeAcoes } from "./narradorDeAcoes.js";
export class ApresentacaoTurno {
    static linhas = "════════════════════════════════════════════════════════════════";
    static gerarTitulo(turno) {
        return (`${this.linhas}
           ⚔️   ⚔️   ⚔️   T U R N O  ${turno} ⚔️   ⚔️   ⚔️
${this.linhas}
`);
    }
    static gerarTurno(turno, acoes, personagens) {
        let saida = "";
        saida += this.gerarTitulo(turno) + "\n";
        for (const a of acoes) {
            saida += "   " + NarradorDeAcoes.narrar(a).trim() + "\n";
        }
        saida += "\n";
        saida += ExtratoDeVida.gerarExtrato(personagens) + "\n";
        return saida;
    }
}
//# sourceMappingURL=apresentacaoTurno.js.map