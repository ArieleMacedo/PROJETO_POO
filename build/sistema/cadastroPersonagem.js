import { Tela } from "../utils/tela.js";
import { Validador } from "../utils/validador.js";
import { Personagem } from "../personagens/personagem.js";
import { LimparTela } from "../utils/limparTela.js";
export class cadastroPersonagem {
    jogo;
    constructor(jogo) {
        this.jogo = jogo;
    }
    executar() {
        Tela.titulo("CADASTRO DE PERSONAGEM");
        const classeEscolhida = this.escolherTipoPersonagem();
<<<<<<< HEAD
        const nome = this.lerNome();
        console.log("\n");
        const novoPersonagem = new classeEscolhida(nome);
        console.log(novoPersonagem);
=======
        console.log("");
        const nome = this.lerNome();
        console.log("\n");
        const novoPersonagem = new classeEscolhida(nome);
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
        this.inserir(novoPersonagem);
    }
    escolherTipoPersonagem() {
        Tela.subtitulo("Tipos de personagem");
        this.jogo.tiposDePersonagem.forEach((tipo, i) => {
            Tela.linha();
            console.log(`${i + 1} - ${tipo.nome}\n`);
            console.log(tipo.classe.passiva());
            console.log("");
        });
        Tela.linha();
        console.log("\n");
        const indice = Validador.lerNumLimiteMinMax("Escolha o tipo: ", 1, this.jogo.tiposDePersonagem.length) - 1;
        return this.jogo.tiposDePersonagem[indice]?.classe;
    }
    lerNome() {
        return Validador.lerTextoNaoVazio("Insira o nome: ");
    }
    inserir(personagem) {
        try {
            this.jogo.inserirPersonagem(personagem);
            LimparTela.limpar();
            Tela.sucesso("Personagem cadastrado com sucesso.");
        }
        catch (erro) {
            LimparTela.limpar();
            Tela.erro(erro.message);
<<<<<<< HEAD
=======
            Personagem.contador--;
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
        }
    }
}
//# sourceMappingURL=cadastroPersonagem.js.map