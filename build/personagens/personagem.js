import { AplicacaoException } from "../utils/excecoes.js";
import { tipoAcoes } from "../utils/tiposAcoes.js";
import { AcaoFactory } from "../batalha/acaoFactory.js";
export class Personagem {
<<<<<<< HEAD
=======
    static contador = 1;
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
    _id;
    _nome;
    _vida;
    _ataque;
    _historico;
    _tipo;
    constructor(nome) {
<<<<<<< HEAD
        this._id = 0;
=======
        this._id = Personagem.contador++;
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
        this._nome = nome;
        this._vida = 100;
        this._ataque = 0;
        this._historico = [];
    }
    get id() {
        return this._id;
    }
<<<<<<< HEAD
    set id(id) {
        this._id = id;
    }
=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
    get nome() {
        return this._nome;
    }
    get vida() {
        return this._vida;
    }
    get ataque() {
        return this._ataque;
    }
    get historico() {
        return this._historico;
    }
    get tipo() {
        return this._tipo;
    }
    set ataque(ataque) {
        this._ataque = ataque;
    }
    calcularDano() {
        return this._ataque;
    }
    atacar(alvo) {
        const dano = this.calcularDano();
        try {
            const acao = AcaoFactory.criarAtaque(this, alvo, dano, tipoAcoes.Ataque);
            alvo.receberDano(dano);
            this.registrarAcao(acao);
            alvo.registrarAcao(acao);
            return [acao];
        }
        catch (error) {
            if (error instanceof AplicacaoException) {
                console.error(error.message);
                throw error;
            }
            throw error;
        }
    }
    receberDano(dano) {
        if (dano >= this.vida) {
            this._vida = 0;
            return;
        }
        this._vida -= dano;
    }
    estaVivo() {
        return this.vida > 0;
    }
    registrarAcao(acao) {
        this._historico.push(acao);
    }
    static passiva() {
        return `Passiva de personagem....`;
    }
    restaurarVida() {
        this._vida = 100;
    }
}
//# sourceMappingURL=personagem.js.map