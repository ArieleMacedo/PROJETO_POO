import { tipoAcoes } from "../utils/tiposAcoes.js";
import { PersonagemMortoException, PersonagemContraEleMesmoException } from "../utils/excecoes.js";
export class Acao {
    _id;
    _origem;
    _alvo;
    _descricao;
    _valorDano;
    _dataHora;
    constructor(origem, alvo, descricao, valorDano) {
        this._descricao = descricao;
        if (!origem.estaVivo()) {
            throw new PersonagemMortoException(origem.nome);
        }
        if (!alvo.estaVivo()) {
            throw new PersonagemMortoException(alvo.nome);
        }
        if (descricao != tipoAcoes.AutoDano && origem.id == alvo.id) {
            throw new PersonagemContraEleMesmoException(origem.nome);
        }
        this._id = 0;
        this._origem = origem;
        this._alvo = alvo;
        this._valorDano = valorDano;
        this._dataHora = new Date();
        this.setarDescricao();
    }
    get origem() {
        return this._origem;
    }
    get alvo() {
        return this._alvo;
    }
    get dano() {
        return this._valorDano;
    }
    set id(id) {
        this._id = id;
    }
    setarDescricao() {
        if (this._origem.constructor.name == "Arqueiro" && this._valorDano == this._origem.ataque * 3) {
            this._descricao = tipoAcoes.AtaqueMultiplo;
        }
    }
    get descricao() {
        return this._descricao;
    }
    toJSON() {
        return {
            id: this._id,
            origemId: this._origem.id,
            alvoId: this._alvo.id,
            descricao: this._descricao,
            valorDano: this._valorDano,
            dataHora: this._dataHora,
        };
    }
    static fromJSON(obj, origem, alvo) {
        const acao = new Acao(origem, alvo, obj.descricao, obj.valorDano);
        acao._id = obj.id;
        acao._dataHora = new Date(obj.dataHora);
        return acao;
    }
}
//# sourceMappingURL=acao.js.map