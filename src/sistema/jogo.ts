import type { Acao } from "../batalha/acao.js";
import { Batalha } from "../batalha/batalha.js";
import { BatalhaNaoEncontradoPeloIdException, BatalhaSemVencedorException, NenhumVencedorAindaException, PersonagemNaoEncontradoPeloIdException, PersonagemNomeDuplicadoException, qtdInsufienteDePersonagensException } from "../utils/excecoes.js";
import { GerenciadorNomes } from "../utils/gerenciadores.js";
import { carregarBatalhas, carregarPersonagens, salvarBatalhas, salvarPersonagens } from "../utils/persistencia.js";
import type { Personagem } from "../personagens/personagem.js";
import { NarradorDeAcoes } from "../formatacao/narradorDeAcoes.js";
import { LimparTela } from "../utils/limparTela.js";
import PromptSync from "prompt-sync";

const input = PromptSync({sigint:true});

import { escolherAtacanteDefensor } from "../utils/sorteio.js";
import { TiposPersonagem, type TipoPersonagem } from "../utils/tiposPersonagens.js";
import { ApresentacaoTurno } from "../formatacao/apresentacaoTurno.js";
import { ApresentacaoVencedor } from "../formatacao/apresentacaoVencedor.js";
import { Tela } from "../utils/tela.js";

<<<<<<< HEAD

=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
const limiteMinDeJogadores = 2;

export class Jogo {
    private _personagens: Personagem[] = [];
    private _batalhas: Batalha[];
    private _gerenciadorNomes: GerenciadorNomes;
    private _tiposDePersonagem: TipoPersonagem[];
    private _narradorDeAcoes: NarradorDeAcoes;
<<<<<<< HEAD
    private _contadorPersonagem = 1;
=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
    
    constructor() {
        this._personagens = carregarPersonagens();
        this._batalhas = carregarBatalhas(this._personagens);
        this._gerenciadorNomes = new GerenciadorNomes(this._personagens);
        this._tiposDePersonagem = TiposPersonagem;
        this._narradorDeAcoes = new NarradorDeAcoes();
<<<<<<< HEAD
        this.atualizarContadorPersonagens();
=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
    }

    inserirPersonagem(personagem: Personagem): void {
        if (this._gerenciadorNomes.ehNomeDuplicado(personagem.nome)) {
            throw new PersonagemNomeDuplicadoException(personagem.nome);
        }

<<<<<<< HEAD
        personagem.id = this._contadorPersonagem;
        this._personagens.push(personagem);
        this._contadorPersonagem++;
=======
        this._personagens.push(personagem);
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
    }

    get personagens(): readonly Personagem[] {
        return [...this._personagens];
    }

    get batalhas(): Batalha[] {
        return this._batalhas;
    }

    salvarPersonagens(): void {
        salvarPersonagens(this._personagens);
    }

    salvarBatalhas(): void {
        salvarBatalhas(this._batalhas);
    }

    fecharJogo(): void {
        this.salvarPersonagens();
        this.salvarBatalhas();
    }

    get tiposDePersonagem(): TipoPersonagem[] {
        return this._tiposDePersonagem;
    }

    realizarBatalha(personagensEscolhidos: Personagem[]): void {
        if (personagensEscolhidos.length < limiteMinDeJogadores) throw new qtdInsufienteDePersonagensException(); // limite mínimo é 2

        const batalha = new Batalha();
        let contador = 1;
        let atacante: Personagem, defensor: Personagem;
        let acoes: Acao[];

        try {
            personagensEscolhidos.forEach(per => batalha.adicionarPersonagem(per));

            Tela.titulo("INICIANDO BATALHA");

            while (!batalha.vencedor) {
            
                const sorteados = escolherAtacanteDefensor(batalha.listarPersonagensVivos());

                atacante = sorteados[0]!;
                defensor = sorteados[1]!;
                
                acoes = batalha.turno(atacante.id, defensor.id);

                let textoTurno = ApresentacaoTurno.gerarTurno(contador++, acoes, personagensEscolhidos);
                console.log(textoTurno);

                batalha.adicionarResumoTurno(textoTurno);

                try {
                    const vencedor = batalha.verificarVencedor();

                    if (vencedor) {
                        console.log(ApresentacaoVencedor.comVencedor(vencedor.nome, vencedor.vida));
                        batalha.restaurarVidaDosPersonagens();
                        this._batalhas.push(batalha);
                        return;
                    }
                }

                catch (error) {
                    if (error instanceof BatalhaSemVencedorException) {
                        console.log(ApresentacaoVencedor.semVencedor());
                        batalha.restaurarVidaDosPersonagens();
                        this._batalhas.push(batalha);
                        return;
                    }
                    else if (error instanceof NenhumVencedorAindaException) {
                        LimparTela.enterLimpar("Enter para próximo turno...")
                        continue;
                    }
                }
            }

        }
        catch (error) {
            if (error instanceof Error) {
                throw error;
            }
        }

    }

    consultarPersonagemPeloId(idDoPersonagem: number): Personagem {
        const personagemEncontrado = this._personagens.find(p => p.id == idDoPersonagem);

        if (personagemEncontrado) return personagemEncontrado;

        throw new PersonagemNaoEncontradoPeloIdException(idDoPersonagem);
    }

    consultarBatalhaPeloId(idDaBatalha: number): Batalha {
        const batalhaEncontrada = this._batalhas.find(b => b.id == idDaBatalha);

        if (batalhaEncontrada) return batalhaEncontrada;

        throw new BatalhaNaoEncontradoPeloIdException(idDaBatalha);
    }

<<<<<<< HEAD
    private atualizarContadorPersonagens(): void {
    let maiorId = 0;

    for (const p of this._personagens) {
        if (p.id > maiorId) {
            maiorId = p.id;
        }
    }

    this._contadorPersonagem = maiorId + 1;
    }


=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
    
}
