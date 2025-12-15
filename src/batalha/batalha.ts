import type { Personagem } from "../personagens/personagem.js";
import { Acao } from "./acao.js";
import { PersonagemNaoEncontradoPeloIdException, PersonagemNomeDuplicadoException, AplicacaoException, PersonagemNaoEncontradoPeloNomeException, NenhumVencedorAindaException, BatalhaSemVencedorException } from "../utils/excecoes.js";
import PromptSync from "prompt-sync";

const input = PromptSync();

export class Batalha {
    private static contador: number = 1;
    private _id: number;
    private _personagens: Personagem[];
    private _acoes: Acao[];
    private _vencedor?: Personagem;
    private _contadorAcoes: number;
    private _turnosReplay: string[];
    private _vidaRestanteGanhador?: number;

    constructor() {
        this._id = Batalha.contador++;
        this._personagens = [];
        this._acoes = [];
        this._contadorAcoes = 1;
        this._turnosReplay = [];
    }

    get vencedor(): Personagem | undefined {
        return this._vencedor;
    }

    get id(): number {
        return this._id;
    }


    get vidaRestanteGanhador(): number | undefined {
        return this._vidaRestanteGanhador;
    }

    set vidaRestanteGanhador(vida: number) {
        this._vidaRestanteGanhador = vida;
    }

    private set vencedor(vencedor: Personagem) {
        this._vencedor = vencedor;
    }

    adicionarPersonagem(p: Personagem): void {
        const nomeJaExiste = this._personagens.some(per => per.nome == p.nome);

        if (nomeJaExiste) {
            throw new PersonagemNomeDuplicadoException(p.nome);
        }

        this._personagens.push(p);
    }

    consultarPersonagemPeloId(id: number): Personagem {
        let personagemExiste = this._personagens.find(p => p.id == id);

        if (personagemExiste) return personagemExiste;

        throw new PersonagemNaoEncontradoPeloIdException(id);
    }

    consultarPersonagemPeloNome(nome: string): Personagem {
        const personagemExiste = this._personagens.find(per => per.nome == nome);

        if (personagemExiste) return personagemExiste;

        throw new PersonagemNaoEncontradoPeloNomeException(nome);
    }
    
    turno(atacanteId: number, defensorId: number): Acao[] {
        try {
            const atacante: Personagem = this.consultarPersonagemPeloId(atacanteId);
            const defensor: Personagem = this.consultarPersonagemPeloId(defensorId);

            const acoes: Acao[] = atacante.atacar(defensor);

            acoes.forEach(acao => this.registrarAcao(acao));

            return acoes;
        }

        catch (error) {
            if (error instanceof AplicacaoException) {
                console.error(error.message);
                throw error;
            }

            throw error;
        }
    }

    listarPersonagens(): readonly Personagem[] {
        return [...this._personagens];
    }

    listarPersonagensVivos(): readonly Personagem[] {
        return this._personagens.filter(per => per.estaVivo());
    }

    listarAcoes(): readonly Acao[] {
        return [...this._acoes];
    }

    verificarVencedor(): Personagem {
        const qtdVivos = this.listarPersonagensVivos().length;

        if (qtdVivos == 1) {
            this.vencedor = this.listarPersonagensVivos()[0]!;
            this._vidaRestanteGanhador = this.vencedor.vida;
            return this.vencedor;
        }

        else if (qtdVivos > 1) throw new NenhumVencedorAindaException();

        throw new BatalhaSemVencedorException();
    } 

    registrarAcao(acao: Acao) {
        acao.id = this._contadorAcoes++;
        this._acoes.push(acao);
    }

    toJSON() {
        return {
            id: this._id,
            personagensIds: this._personagens.map(p => p.id),
            vencedorId: this._vencedor?.id ?? null,
            acoes: this._acoes.map(a => a.toJSON()),
            replay: this._turnosReplay,
            vidaRestanteGanhador: this._vidaRestanteGanhador ?? null
        };
    }

    static fromJSON(
        obj: any,
        personagens: Map<number, Personagem>
    ): Batalha {
        const batalha = new Batalha();

        (batalha as any)._id = obj.id;
        (batalha as any)._vidaRestanteGanhador = obj.vidaRestanteGanhador;

        if (Array.isArray(obj.personagensIds)) {
            obj.personagensIds.forEach((id: number) => {
                const p = personagens.get(id);
                if (p) batalha._personagens.push(p);
            });
        }

        obj.acoes.forEach((a: any) => {
            const origem = personagens.get(a.origemId);
            const alvo = personagens.get(a.alvoId);

            if (!origem || !alvo) {
                throw new Error("Personagem não encontrado ao carregar batalha");
            }

            const acao = Acao.fromJSON(a, origem, alvo);
            batalha.registrarAcao(acao);
        });

        if (Array.isArray(obj.replay)) {
            obj.replay.forEach((texto: string) => batalha._turnosReplay.push(texto));
        }

        if (obj.vencedorId != null) {
            const vencedor = personagens.get(obj.vencedorId);

            if (vencedor) {
                batalha._vencedor = vencedor;
            }
        }

        return batalha;
    }

    restaurarVidaDosPersonagens(): void {
        this._personagens.forEach(p => p.restaurarVida());
    }

    obterReplay(): string[] {
        return this._turnosReplay;
    }

    adicionarResumoTurno(resumoTurno: string): void {
        this._turnosReplay.push(resumoTurno);
    }

}




