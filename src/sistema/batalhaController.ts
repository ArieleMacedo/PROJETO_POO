
import type { Personagem } from "../personagens/personagem.js";
import { Tela } from "../utils/tela.js";
import { Validador } from "../utils/validador.js";
import type { Jogo } from "./jogo.js";
<<<<<<< HEAD
import { AplicacaoException } from "../utils/excecoes.js";
=======
import { qtdInsufienteDePersonagensException } from "../utils/excecoes.js";
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
import { LimparTela } from "../utils/limparTela.js";

export class BatalhaController {
    private jogo: Jogo;

    constructor(jogo: Jogo) {
        this.jogo = jogo;
    }

    iniciarBatalha(): void {
        const limiteMin = 2;

        if (this.jogo.personagens.length < limiteMin) {
            Tela.erro("Operação cancelada.\nQuantidade insuficiente de personagens para iniciar batalha.");
            return;
        }

<<<<<<< HEAD
        const qtdJogadores = Validador.lerNumLimiteMin("Insira a quantidade de jogadores: ", limiteMin);
=======
        const qtdJogadores = Validador.lerNumLimiteMin("Insira a quantidade de jogadores: ", 2);
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177

        if (qtdJogadores > this.jogo.personagens.length) {
            LimparTela.limpar();
            Tela.erro(`Operação cancelada.\n\nVocê deseja iniciar a batalha com ${qtdJogadores} personagens, entretanto só existem ${this.jogo.personagens.length} cadastrados no log do jogo.`);
            console.log("\nVolte e insira mais personagens");
            return;
        } 

        const personagensEscolhidos = this.escolherPersonagens(qtdJogadores);

        try {
            LimparTela.limpar();
            this.jogo.realizarBatalha(personagensEscolhidos);
        }

        catch (erro) {
<<<<<<< HEAD
            if (erro instanceof AplicacaoException) {
=======
            if (erro instanceof qtdInsufienteDePersonagensException) {
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
                Tela.erro(erro.message);
            }
            else {
                Tela.erro("Erro inesperado ao iniciar a batalha.")
            }
        }      
}

    private escolherPersonagens(qtdJogadores: number): Personagem[] {
        const personagensSelecionados: Personagem[] = [];
        const personagensDisponiveis = [...this.jogo.personagens];

        for (let i = 1; i <= qtdJogadores; i++) {
            LimparTela.limpar();
            Tela.titulo(`SELEÇÃO DO ${i} PERSONAGEM`);
            personagensDisponiveis.forEach((p, index) => console.log(`                       ${index + 1} - ${p.nome} - ${p.constructor.name}\n`));
            console.log("");
            const escolha = Validador.lerNumLimiteMinMax(`Escolha um personagem: `, 1, personagensDisponiveis.length);

            personagensSelecionados.push(personagensDisponiveis[escolha-1]!);
            personagensDisponiveis.splice(escolha - 1, 1);
        }

        return personagensSelecionados;
    }

}

