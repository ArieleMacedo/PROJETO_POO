import { AplicacaoException, PersonagemNaoEncontradoPeloIdException } from "../utils/excecoes.js";
import { Validador } from "../utils/validador.js";
import type { Jogo } from "./jogo.js";
import { Tela } from "../utils/tela.js";
import { Personagem } from "../personagens/personagem.js";
import type { Batalha } from "../batalha/batalha.js";
import type { Acao } from "../batalha/acao.js";
import { NarradorDeAcoes } from "../formatacao/narradorDeAcoes.js";
import { LimparTela } from "../utils/limparTela.js";

export class filtroAcoes {
    
    static executar(jogo: Jogo): void {
        Tela.titulo("    FILTRO DE AÇÕES");

        const idDoPersonagem = Validador.lerNumInteiro("Id do personagem: ");

        try {
            const personagem = jogo.consultarPersonagemPeloId(idDoPersonagem);
            console.log("");
            const idDaBatalha = Validador.lerNumInteiro("Id da batalha: ");
            const batalha = jogo.consultarBatalhaPeloId(idDaBatalha);

            try {
                batalha.consultarPersonagemPeloId(idDoPersonagem);
                const acoesDoPersonagem = this.filtrarAcoesPorPersonagem(personagem, batalha);

                if (acoesDoPersonagem.length == 0) {
                    LimparTela.limpar();
                    console.log("O personagem não chegou a participar de nenhuma ação.");
                    return;
                }
                
                LimparTela.limpar();
                Tela.titulo(`    AÇÕES DE ${personagem.nome.toUpperCase()}`);
                acoesDoPersonagem.forEach(a => {
                    console.log(NarradorDeAcoes.narrar(a));
                    console.log("----------------------------------------------------------------");
                });
            }

            catch (erro) {
                if (erro instanceof PersonagemNaoEncontradoPeloIdException) {
                    LimparTela.limpar();
                    Tela.erro("Esse personagem não participou dessa batalha");
                }
            }
        }

        catch (erro) {
            if (erro instanceof AplicacaoException) {
                LimparTela.limpar();
                Tela.erro(erro.message);
            }
        }
    }

    static filtrarAcoesPorPersonagem(personagem: Personagem, batalha: Batalha): Acao[] {
        return batalha.listarAcoes().filter(a => a.origem == personagem || a.alvo == personagem);
    }
    

}