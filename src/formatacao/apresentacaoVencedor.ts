export class ApresentacaoVencedor {

    private static linhas = "════════════════════════════════════════════════════════";

    static comVencedor(nomeVencedor: string, vidaRestante: number): string {
        return `
${this.linhas}
                🏆  V E N C E D O R
${this.linhas}

        👑 ${nomeVencedor.toUpperCase()}
        ❤️ Vida restante: ${vidaRestante}

${this.linhas}
`;
    }


    static semVencedor(): string {
        return `
${this.linhas}
                ⚠️  S E M   V E N C E D O R
${this.linhas}

        A batalha terminou sem vencedores.
        Todos os personagens foram derrotados.

${this.linhas}
`;
    }

}
