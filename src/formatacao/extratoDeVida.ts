import type { Personagem } from "../personagens/personagem.js";


const red = "\x1b[31m";
const yellow = "\x1b[33m";
const green = "\x1b[32m";
const reset = "\x1b[0m";

export class ExtratoDeVida {

    static gerarExtrato(personagens: Personagem[]): string {
        let saida = "";
        saida += "    ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓\n";
        saida += "    ┃          STATUS DA BATALHA           ┃\n";
        saida += "    ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛\n";


        personagens.forEach(p => {

            let cor = green;
            if (p.vida <= 50) cor = yellow;
            if (p.vida <= 25) cor = red;

            const total = 25;
            const filled = Math.round((p.vida / 100) * total);
            const bar = "█".repeat(filled) + "░".repeat(total - filled);

            const nome = p.nome.toUpperCase().padEnd(12);

            saida+=`\n    ${nome}\n`;
            saida+=`    HP: ${cor}${bar}${reset} (${p.vida}/100)\n`;

        });

        saida+="\n   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";

        return saida;
    }
}
