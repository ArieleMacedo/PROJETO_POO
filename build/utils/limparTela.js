import PromptSync from "prompt-sync";
const input = PromptSync({ sigint: true });
export class LimparTela {
    static limpar() {
        process.stdout.write('\x1Bc');
    }
    static enterLimpar(msg) {
        console.log("\n");
        input(msg);
        this.limpar();
    }
}
//# sourceMappingURL=limparTela.js.map