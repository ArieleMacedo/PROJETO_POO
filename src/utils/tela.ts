// export class Tela {

//     static titulo(texto: string): void {
//         console.log("\n                 ═══════════════════════════════════════════");
//         console.log(`                           ${texto}   `);
//         console.log("                 ═══════════════════════════════════════════\n");
//     }

//     static subtitulo(txt: string) {
//         console.log(`\n                ----------- ${txt} -----------\n`);
//     }

//     static linha() {
//         console.log("------------------------------------------------------------------------------------");
//     }

//     static sucesso(msg: string) {
//         console.log(`✔️  ${msg}`);
//     }

//     static erro(msg: string) {
//         console.log(`❌  ${msg}`);
//     }
// }


// export class Tela {

//     private static RESET = "\x1b[0m";
//     private static AZUL = "\x1b[34m";
//     private static VERDE = "\x1b[32m";
//     private static VERMELHO = "\x1b[31m";
//     private static AMARELO = "\x1b[33m";
//     private static MAGENTA = "\x1b[35m";
//     private static CIANO = "\x1b[36m";
//     private static NEGRITO = "\x1b[1m";

//     static titulo(texto: string): void {
//         console.log(`\n${this.AZUL}${this.NEGRITO}                 ═══════════════════════════════════════════`);
//         console.log(`                           ${texto}`);
//         console.log(`                 ═══════════════════════════════════════════${this.RESET}\n`);
//     }

//     static subtitulo(txt: string): void {
//         console.log(`\n${this.CIANO}${this.NEGRITO}                ----------- ${txt} -----------${this.RESET}\n`);
//     }

//     static linha(): void {
//         console.log(`${this.MAGENTA}------------------------------------------------------------------------------------${this.RESET}`);
//     }

//     static sucesso(msg: string): void {
//         console.log(`${this.VERDE}✔️  ${msg}${this.RESET}`);
//     }

//     static erro(msg: string): void {
//         console.log(`${this.VERMELHO}❌  ${msg}${this.RESET}`);
//     }
// }

export class Tela {

    // Reset
    private static RESET = "\x1b[0m";

    // Cores (neon / diferentes)
    private static ROXO = "\x1b[38;5;93m";
    private static LARANJA = "\x1b[38;5;208m";
    private static VERDE_NEON = "\x1b[38;5;46m";
    private static VERMELHO_NEON = "\x1b[38;5;196m";
    private static AZUL_NEON = "\x1b[38;5;51m";
    private static CINZA = "\x1b[38;5;245m";

    // Estilos
    private static NEGRITO = "\x1b[1m";

    static titulo(texto: string): void {
        console.log(`
${this.ROXO}${this.NEGRITO}
               ╔══════════════════════════════════════════╗
               ║          ${texto.padEnd(32)}║
               ╚══════════════════════════════════════════╝
${this.RESET}`);
    }

    static subtitulo(texto: string): void {
        console.log(`
${this.AZUL_NEON}${this.NEGRITO}
>>> ${texto}
${this.RESET}`);
    }

    static linha(): void {
        console.log(`${this.CINZA}----------------------------------------------${this.RESET}`);
    }

    static sucesso(msg: string): void {
        console.log(`${this.VERDE_NEON}✔ ${msg}${this.RESET}`);
    }

    static erro(msg: string): void {
        console.log(`${this.VERMELHO_NEON}✖ ${msg}${this.RESET}`);
    }

    // static aviso(msg: string): void {
    //     console.log(`${this.LARANJA}⚠ ${msg}${this.RESET}`);
    // }

    static alinhar(msg: string): void {
        console.log(`                   ${msg}`);
    }
}
