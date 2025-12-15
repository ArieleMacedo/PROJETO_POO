import { AplicacaoException } from "../utils/excecoes.js";
import { tipoAcoes } from "../utils/tiposAcoes.js";
import { AcaoFactory } from "../batalha/acaoFactory.js";
import type { Acao } from "../batalha/acao.js";


export class Personagem {
    private _id: number;
    private _nome: string;
    private _vida: number;
    private _ataque: number;
    private _historico: Acao[];
    protected _tipo!: string;

    constructor(nome: string) {
        this._id = 0;
        this._nome = nome;
        this._vida = 100;
        this._ataque = 0;
        this._historico = [];
    }

    get id(): number {
        return this._id;
    }

    set id(id: number) {
        this._id = id;
    }

    get nome(): string {
        return this._nome;
    }

    get vida(): number {
        return this._vida;
    }

    get ataque(): number {
        return this._ataque;
    }

    get historico(): readonly Acao[] {
        return this._historico;
    }

    get tipo(): string {
        return this._tipo;
    }

    protected set ataque(ataque: number) {
        this._ataque = ataque;
    }

    protected calcularDano(): number {
        return this._ataque;
    }

    atacar(alvo: Personagem): Acao[] {
        const dano: number = this.calcularDano();
        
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

    receberDano(dano: number): void {
        if (dano >= this.vida) {
            this._vida = 0;
            return;
        }

        this._vida-=dano;
    }

    estaVivo(): boolean {
        return this.vida > 0;
    }

    registrarAcao(acao: Acao): void {
        this._historico.push(acao);
    }

    static passiva(): string {
        return `Passiva de personagem....`;
    }

    restaurarVida(): void {
        this._vida = 100;
    }

}