export class ApresentacaoVencedor {
    static linhas = "════════════════════════════════════════════════════════";
    static comVencedor(nomeVencedor, vidaRestante) {
        return `
${this.linhas}
                🏆  V E N C E D O R
${this.linhas}

        👑 ${nomeVencedor.toUpperCase()}
        ❤️ Vida restante: ${vidaRestante}

${this.linhas}
`;
    }
    static semVencedor() {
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
//# sourceMappingURL=apresentacaoVencedor.js.map