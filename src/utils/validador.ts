import PromptSync from "prompt-sync";

const input = PromptSync({sigint:true});


export class Validador {
    
    static lerNumero(mensagem: string): number {
        let entrada = input(mensagem);
        let numero = Number(entrada);

        while (isNaN(numero)) {
            console.log(`\nEntrada inválida!\nO valor inserido deve ser um número, entretanto você inseriu "${entrada}".\n`);

            entrada = input(mensagem);
            numero = Number(entrada);
        }
        return numero;
    }

    static lerTextoNaoVazio(mensagem: string): string {
        let entrada = input(mensagem).trim();

        while (entrada == "") {
            console.log("\nEntrada inválida!\nVocê inseriu uma entrada vazia!\n");

            entrada = input(mensagem).trim();
        }
        return entrada;
    }

    static lerNumInteiro(mensagem: string): number {
        let numero = this.lerNumero(mensagem);

        while (!Number.isInteger(numero)) {
            console.log("\nEntrada inválida!\nO valor inserido deve ser um número inteiro!\n");

            numero = this.lerNumero(mensagem);
        }
        return numero;
    }

    static lerNumLimiteMinMax(mensagem: string, limiteMin: number, limiteMax: number): number {
        let numero = this.lerNumInteiro(mensagem);

        while (numero < limiteMin || numero > limiteMax) {
            console.log(`\nEntrada inválida!\nO valor inserido deve estar entre ${limiteMin} e ${limiteMax}!\n`);

            numero = this.lerNumInteiro(mensagem);
        }
        
        return numero;
    }

    static lerNumLimiteMin(mensagem: string, limiteMin: number): number {
        let numero = this.lerNumInteiro(mensagem);

        while (numero < limiteMin) {
            console.log(`\nEntrada inválida!\nO valor inserido deve ser maior ou igual a ${limiteMin}!\n`);

            numero = this.lerNumInteiro(mensagem);
        }
        
        return numero;
    }
}