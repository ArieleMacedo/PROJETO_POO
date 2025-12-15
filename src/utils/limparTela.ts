import PromptSync from "prompt-sync";

const input = PromptSync({sigint: true})

export class LimparTela {

    static limpar(): void {
        process.stdout.write('\x1Bc');
    }
    
    static enterLimpar(msg: string): void {
        console.log("\n");
        input(msg);
        this.limpar();
    }

}