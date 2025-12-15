import type { Acao } from "../batalha/acao.js";
import type { Personagem } from "../personagens/personagem.js";
import { ExtratoDeVida } from "./extratoDeVida.js";
import { NarradorDeAcoes } from "./narradorDeAcoes.js";


export class ApresentacaoTurno {
    private static linhas = "════════════════════════════════════════════════════════════════";

    static gerarTitulo(turno: number): string {
        return (
`${this.linhas}
           ⚔️   ⚔️   ⚔️   T U R N O  ${turno} ⚔️   ⚔️   ⚔️
${this.linhas}
`
        );
    }

    static gerarTurno(turno: number, acoes: Acao[], personagens: Personagem[]): string {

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


