import { Personagem } from "./personagem.js";

export class Arqueiro extends Personagem{
    private _ataqueMultiplo: number;

    constructor(nome: string) {
        super(nome);
<<<<<<< HEAD
        super.ataque = 20;
=======
        super.ataque = 15;
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
        this._ataqueMultiplo = 3;
        this._tipo = "ARQUEIRO";
    }

    protected calcularDano(): number {
        const ativouMultiplo = Math.random() < 0.5;
        return ativouMultiplo? this.ataque * this._ataqueMultiplo : this.ataque;
    }  
    
    static override passiva(): string {
        return `  Passiva: 
        - Possui um atributo ataque múltiplo
        - Ao atacar, possui 50% de chance de realizar um ataque múltiplo`;
    }
}