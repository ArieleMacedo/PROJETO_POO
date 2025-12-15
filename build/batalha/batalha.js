import { Acao } from "./acao.js";
import { PersonagemNaoEncontradoPeloIdException, PersonagemNomeDuplicadoException, AplicacaoException, PersonagemNaoEncontradoPeloNomeException, NenhumVencedorAindaException, BatalhaSemVencedorException } from "../utils/excecoes.js";
import PromptSync from "prompt-sync";
const input = PromptSync();
export class Batalha {
    static contador = 1;
    _id;
    _personagens;
    _acoes;
    _vencedor;
    _contadorAcoes;
    _turnosReplay;
    _vidaRestanteGanhador;
    constructor() {
        this._id = Batalha.contador++;
        this._personagens = [];
        this._acoes = [];
        this._contadorAcoes = 1;
        this._turnosReplay = [];
    }
    get vencedor() {
        return this._vencedor;
    }
    get id() {
        return this._id;
    }
    get vidaRestanteGanhador() {
        return this._vidaRestanteGanhador;
    }
    set vidaRestanteGanhador(vida) {
        this._vidaRestanteGanhador = vida;
    }
    set vencedor(vencedor) {
        this._vencedor = vencedor;
    }
    adicionarPersonagem(p) {
        const nomeJaExiste = this._personagens.some(per => per.nome == p.nome);
        if (nomeJaExiste) {
            throw new PersonagemNomeDuplicadoException(p.nome);
        }
        this._personagens.push(p);
    }
    consultarPersonagemPeloId(id) {
        let personagemExiste = this._personagens.find(p => p.id == id);
        if (personagemExiste)
            return personagemExiste;
        throw new PersonagemNaoEncontradoPeloIdException(id);
    }
    consultarPersonagemPeloNome(nome) {
        const personagemExiste = this._personagens.find(per => per.nome == nome);
        if (personagemExiste)
            return personagemExiste;
        throw new PersonagemNaoEncontradoPeloNomeException(nome);
    }
    turno(atacanteId, defensorId) {
        try {
            const atacante = this.consultarPersonagemPeloId(atacanteId);
            const defensor = this.consultarPersonagemPeloId(defensorId);
            const acoes = atacante.atacar(defensor);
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
    listarPersonagens() {
        return [...this._personagens];
    }
    listarPersonagensVivos() {
        return this._personagens.filter(per => per.estaVivo());
    }
    listarAcoes() {
        return [...this._acoes];
    }
    verificarVencedor() {
        const qtdVivos = this.listarPersonagensVivos().length;
        if (qtdVivos == 1) {
            this.vencedor = this.listarPersonagensVivos()[0];
            this._vidaRestanteGanhador = this.vencedor.vida;
            return this.vencedor;
        }
        else if (qtdVivos > 1)
            throw new NenhumVencedorAindaException();
        throw new BatalhaSemVencedorException();
    }
    registrarAcao(acao) {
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
    static fromJSON(obj, personagens) {
        const batalha = new Batalha();
        batalha._id = obj.id;
        batalha._vidaRestanteGanhador = obj.vidaRestanteGanhador;
        if (Array.isArray(obj.personagensIds)) {
            obj.personagensIds.forEach((id) => {
                const p = personagens.get(id);
                if (p)
                    batalha._personagens.push(p);
            });
        }
        obj.acoes.forEach((a) => {
            const origem = personagens.get(a.origemId);
            const alvo = personagens.get(a.alvoId);
            if (!origem || !alvo) {
                throw new Error("Personagem não encontrado ao carregar batalha");
            }
            const acao = Acao.fromJSON(a, origem, alvo);
            batalha.registrarAcao(acao);
        });
        if (Array.isArray(obj.replay)) {
            obj.replay.forEach((texto) => batalha._turnosReplay.push(texto));
        }
        if (obj.vencedorId != null) {
            const vencedor = personagens.get(obj.vencedorId);
            if (vencedor) {
                batalha._vencedor = vencedor;
            }
        }
        return batalha;
    }
    restaurarVidaDosPersonagens() {
        this._personagens.forEach(p => p.restaurarVida());
    }
    obterReplay() {
        return this._turnosReplay;
    }
    adicionarResumoTurno(resumoTurno) {
        this._turnosReplay.push(resumoTurno);
    }
}
//# sourceMappingURL=batalha.js.map