import type { Personagem } from "../personagens/personagem.js";
import { tipoAcoes } from "../utils/tiposAcoes.js";
import { PersonagemMortoException, PersonagemContraEleMesmoException } from "../utils/excecoes.js";

export class Acao {
    private _id: number;
    private _origem: Personagem;
    private _alvo: Personagem;
    private _descricao: tipoAcoes;
    private _valorDano: number;
    private _dataHora: Date;

    constructor(origem: Personagem, alvo: Personagem, descricao: tipoAcoes, valorDano: number) {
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

    get origem(): Personagem {
        return this._origem;
    }

    get alvo(): Personagem {
        return this._alvo;
    }

    get dano(): number {
        return this._valorDano;
    }

    set id(id: number) {
        this._id = id;
    }

    private setarDescricao(): void {
        if ((this._origem as any).constructor.name == "Arqueiro" && this._valorDano == this._origem.ataque * 3) {
            this._descricao = tipoAcoes.AtaqueMultiplo;
        }
    }

    get descricao(): tipoAcoes {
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


    static fromJSON(
        obj: any,
        origem: Personagem,
        alvo: Personagem
    ): Acao {
        const acao = new Acao(
            origem,
            alvo,
            obj.descricao,
            obj.valorDano
        );

        (acao as any)._id = obj.id;
        (acao as any)._dataHora = new Date(obj.dataHora);

        return acao;
    }

}


