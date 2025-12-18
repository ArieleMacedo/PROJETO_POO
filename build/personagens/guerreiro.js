import { Personagem } from "./personagem.js";
export class Guerreiro extends Personagem {
    _defesa;
    constructor(nome) {
        super(nome);
<<<<<<< HEAD
        super.ataque = 22;
=======
        super.ataque = 25;
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
        this._defesa = 15;
        this._tipo = "GUERREIRO";
    }
    calcularDano() {
        if (this.vida < 30)
            return Math.floor(this.ataque + (0.3 * this.ataque));
        return this.ataque;
    }
    receberDano(dano) {
        if (dano < this._defesa)
            return;
        super.receberDano(dano - this._defesa);
    }
    static passiva() {
        return ` Passiva: 
        - Causa +30% a mais de dano no ataque quando a vida estiver abaixo de 30%
        - Caso receba um ataque menor que seu valor de ataque, não receberá o dano
        - Possui um atributo defesa
        - Ao ser atacado o valor do ataque do inimigo é subtraído do valor de defesa`;
    }
}
//# sourceMappingURL=guerreiro.js.map