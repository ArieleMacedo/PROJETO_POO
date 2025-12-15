import type { Personagem } from "../personagens/personagem.js";
import { Tela } from "../utils/tela.js";
import type { TipoPersonagem } from "../utils/tiposPersonagens.js";
import { Batalha } from "../batalha/batalha.js";

export class Listagem {
    static ListarTiposDePersonagens(tiposDePersonagem: TipoPersonagem[]) {
        Tela.titulo("TIPOS DE PERSONAGENS");

        tiposDePersonagem.forEach((tipo, i) => {
            Tela.linha();
            console.log(` ${i + 1} - ${tipo.nome}\n`);
            console.log(tipo.classe.passiva());
            console.log("");
        });

        Tela.linha();
    }

    static listarPersonagens(personagem: readonly Personagem[]) {
        Tela.titulo("     PERSONAGENS");

        if (personagem.length == 0) {
            console.log("Ainda não existe personagens cadastrados.");
            return;
        }

        personagem.forEach((per, index) => {
            console.log(`                     ${index + 1} - Nome: ${per.nome} - Tipo: ${per.constructor.name}\n\n`);
        })

    }

    static listarBatalhas(batalhas: Batalha[]): void {
        if (batalhas.length == 0) {
            Tela.erro("Nenhuma batalha cadastrada ainda.");
            return;
        }

        Tela.titulo("📜 BATALHAS SALVAS");
    
        batalhas.forEach(b => {
            let nomeVencedor = b.vencedor ? b.vencedor.nome : "Sem vencedor";

            const espaco = b.id < 10 ? "  " : " ";

            console.log(`                          ${b.id}${espaco}| Vencedor: ${nomeVencedor}\n\n`);
        });
    }
}









