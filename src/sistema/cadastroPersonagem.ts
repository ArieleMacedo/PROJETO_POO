import type { Jogo } from "./jogo.js";
import { Tela } from "../utils/tela.js";
import { Validador } from "../utils/validador.js";
import { Personagem } from "../personagens/personagem.js";
import { LimparTela } from "../utils/limparTela.js";

export class cadastroPersonagem {
    private jogo: Jogo;

    constructor(jogo: Jogo) {
        this.jogo = jogo;
    }

    executar(): void {
        Tela.titulo("CADASTRO DE PERSONAGEM");

        const classeEscolhida = this.escolherTipoPersonagem();
<<<<<<< HEAD

=======
        console.log("");
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177

        const nome = this.lerNome();
        console.log("\n");

        const novoPersonagem = new classeEscolhida(nome);
<<<<<<< HEAD
        console.log(novoPersonagem);

=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177

        this.inserir(novoPersonagem);
    }

    private escolherTipoPersonagem(): any {
        Tela.subtitulo("Tipos de personagem");

        this.jogo.tiposDePersonagem.forEach((tipo, i) => {
            Tela.linha();
            console.log(`${i+1} - ${tipo.nome}\n`);
            console.log(tipo.classe.passiva());
            console.log("");
        });

        Tela.linha();
        console.log("\n");

        const indice = Validador.lerNumLimiteMinMax("Escolha o tipo: ", 1, this.jogo.tiposDePersonagem.length) - 1;

        return this.jogo.tiposDePersonagem[indice]?.classe;
    }

    private lerNome(): string {
        return Validador.lerTextoNaoVazio("Insira o nome: ");
    }

    private inserir(personagem: Personagem): void {
        try {
            this.jogo.inserirPersonagem(personagem);
            LimparTela.limpar();
            Tela.sucesso("Personagem cadastrado com sucesso.");
        }

        catch (erro) {
            LimparTela.limpar();
            Tela.erro((erro as Error).message);
<<<<<<< HEAD
=======
            Personagem.contador--;
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
        }
    }

}