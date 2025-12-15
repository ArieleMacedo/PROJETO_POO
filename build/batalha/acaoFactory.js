import { Acao } from "./acao.js";
import { tipoAcoes } from "../utils/tiposAcoes.js";
export class AcaoFactory {
    static criarAtaque(origem, alvo, dano, tipoDeAtaque) {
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
//# sourceMappingURL=acaoFactory.js.map