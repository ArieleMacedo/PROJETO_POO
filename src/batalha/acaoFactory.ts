import { Acao } from "./acao.js";
import { tipoAcoes } from "../utils/tiposAcoes.js";
import type { Personagem } from "../personagens/personagem.js";

export class AcaoFactory {

    static criarAtaque(origem: Personagem, alvo: Personagem, dano: number, tipoDeAtaque: tipoAcoes): Acao {
        try {
            const acao = new Acao(origem, alvo, tipoDeAtaque, dano);
            return acao;
        }
        
        catch (error) {
            if (error instanceof Error) {
                throw error;
            }

            throw error;
        }
    }
}
