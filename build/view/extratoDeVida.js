// Cores ANSI
const red = "\x1b[31m";
const yellow = "\x1b[33m";
const green = "\x1b[32m";
const reset = "\x1b[0m";
export class ExtratoDeVida {
    static mostrar(personagens) {
        console.log("\n┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓");
        console.log("┃             STATUS DA BATALHA        ┃");
        console.log("┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛");
        personagens.forEach(p => {
            // cor baseada no estado
            let cor = green;
            if (p.vida <= 50)
                cor = yellow;
            if (p.vida <= 25)
                cor = red;
            // barra de vida estilo RPG
            const total = 25;
            const filled = Math.round((p.vida / 100) * total);
            const bar = "█".repeat(filled) + "░".repeat(total - filled);
            // nome alinhado tipo jogo
            const nome = p.nome.toUpperCase().padEnd(12);
            console.log(`\n ${nome}`);
            console.log(` HP: ${cor}${bar}${reset} (${p.vida}/100)`);
        });
        console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
    }
}
//# sourceMappingURL=extratoDeVida.js.map