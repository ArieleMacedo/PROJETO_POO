import PromptSync from "prompt-sync";
const input = PromptSync({ sigint: true });
export class Validador {
    static lerNumero(mensagem) {
        let entrada = input(mensagem);
        let numero = Number(entrada);
        while (isNaN(numero)) {
            console.log(`\nEntrada inválida!\nO valor inserido deve ser um número, entretanto você inseriu "${entrada}".\n`);
            entrada = input(mensagem);
            numero = Number(entrada);
        }
        return numero;
    }
    static lerTextoNaoVazio(mensagem) {
        let entrada = input(mensagem).trim();
        while (entrada == "") {
            console.log("\nEntrada inválida!\nVocê inseriu uma entrada vazia!\n");
            entrada = input(mensagem).trim();
        }
        return entrada;
    }
    static lerNumInteiro(mensagem) {
        let numero = this.lerNumero(mensagem);
        while (!Number.isInteger(numero)) {
            console.log("\nEntrada inválida!\nO valor inserido deve ser um número inteiro!\n");
            numero = this.lerNumero(mensagem);
        }
        return numero;
    }
    static lerNumLimiteMinMax(mensagem, limiteMin, limiteMax) {
        let numero = this.lerNumInteiro(mensagem);
        while (numero < limiteMin || numero > limiteMax) {
            console.log(`\nEntrada inválida!\nO valor inserido deve estar entre ${limiteMin} e ${limiteMax}!\n`);
            numero = this.lerNumInteiro(mensagem);
        }
        return numero;
    }
    static lerNumLimiteMin(mensagem, limiteMin) {
        let numero = this.lerNumInteiro(mensagem);
        while (numero < limiteMin) {
            console.log(`\nEntrada inválida!\nO valor inserido deve ser maior ou igual a ${limiteMin}!\n`);
            numero = this.lerNumInteiro(mensagem);
        }
        return numero;
    }
}
//# sourceMappingURL=validador.js.map