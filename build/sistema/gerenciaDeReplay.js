import { Validador } from "../utils/validador.js";
import { Batalha } from "../batalha/batalha.js";
import { Tela } from "../utils/tela.js";
import { ApresentacaoVencedor } from "../formatacao/apresentacaoVencedor.js";
import { Listagem } from "../sistema/listagem.js";
import { LimparTela } from "../utils/limparTela.js";
const linhas = "════════════════════════════════════════════════════════";
const blue = "\x1b[34m";
const purple = "\x1b[35m";
const reset = "\x1b[0m";
export class GerenciaDeReplay {
    static executar(batalhas) {
        if (batalhas.length == 0) {
            Tela.erro("Nenhuma batalha cadastrada ainda.");
            return;
        }
        Listagem.listarBatalhas(batalhas);
        const idBatalha = Validador.lerNumInteiro("Insira o ID da batalha que deseja ver o replay: ");
        const batalha = batalhas.find((b) => b.id == idBatalha);
        console.log("\n");
        if (batalha) {
            LimparTela.limpar();
            this.replayBatalha(batalha);
        }
        else {
            Tela.erro("Batalha não encontrada");
        }
    }
    static inicioDoReplay() {
        return `
${blue}${linhas}
           🎥  I N Í C I O   D O   R E P L A Y
${linhas}${reset}
`;
    }
    static fimDoReplay() {
        return `
${blue}${linhas}
           🎥  F I M   D O   R E P L A Y
${linhas}${reset}
`;
    }
    static replayBatalha(batalha) {
        console.log(this.inicioDoReplay());
        batalha.obterReplay().forEach((texto) => console.log(texto));
        if (batalha.vencedor) {
            console.log(ApresentacaoVencedor.comVencedor(batalha.vencedor.nome, batalha.vidaRestanteGanhador));
        }
        else {
            console.log(ApresentacaoVencedor.semVencedor());
        }
        console.log(this.fimDoReplay());
    }
}
//# sourceMappingURL=gerenciaDeReplay.js.map