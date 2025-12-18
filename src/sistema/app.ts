import { Validador } from "../utils/validador.js";
import { Jogo } from "./jogo.js";
import { cadastroPersonagem } from "./cadastroPersonagem.js";
import { filtroAcoes } from "./filtro.js";
import { Listagem } from "./listagem.js";
import { BatalhaController } from "./batalhaController.js";
import { LimparTela } from "../utils/limparTela.js";
import { GerenciaDeReplay } from "./gerenciaDeReplay.js";
import { Tela } from "../utils/tela.js";
<<<<<<< HEAD
import { AplicacaoException } from "../utils/excecoes.js";
=======
>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177


class App {
    private _jogo: Jogo;
    private _cadastroPersonagem: cadastroPersonagem;
    private _batalhaController: BatalhaController;

    constructor() {
        this._jogo = new Jogo();
        this._cadastroPersonagem = new cadastroPersonagem(this._jogo);
        this._batalhaController = new BatalhaController(this._jogo);
    }

    menu(): void {
<<<<<<< HEAD
        let opcao: number = 0;

        do {
            try {
                Tela.titulo("        MENU");
                Tela.alinhar("1 - Iniciar batalha");
                Tela.alinhar("2 - Listar tipos de personagens");
                Tela.alinhar("3 - Listar Personagens");
                Tela.alinhar("4 - Cadastrar Personagem");
                Tela.alinhar("5 - Listar batalhas");
                Tela.alinhar("6 - Replay de batalha");
                Tela.alinhar("7 - Filtrar ações por personagem");
                Tela.alinhar("8 - Sair\n");

                opcao = Validador.lerNumero("Insira sua opção: ");
                LimparTela.limpar();
                switch (opcao) {
                    case 1:
                        this._batalhaController.iniciarBatalha();
                        break;
                    case 2:
                        Listagem.ListarTiposDePersonagens(this._jogo.tiposDePersonagem);
                        break;
                    case 3:
                        Listagem.listarPersonagens(this._jogo.personagens);
                        break;
                    case 4:
                        this._cadastroPersonagem.executar();
                        break;
                    case 5:
                        Listagem.listarBatalhas(this._jogo.batalhas); 
                        break;
                    case 6:
                        GerenciaDeReplay.executar(this._jogo.batalhas);
                        break; 
                    case 7:
                        filtroAcoes.executar(this._jogo);
                        break;  
                    case 8:
                        console.log("Saindo...");
                        this._jogo.fecharJogo();
                        return;      
                    default: 
                        console.log("Opção inválida!");
                        break;                 
                }
            }

            catch (erro: any) {
                if (erro instanceof AplicacaoException) {
                    Tela.erro(erro.message);
                }
                else {
                    console.log("Erro inesperado.");
                }
            }    

=======
        let opcao: number;
        do {
            Tela.titulo("        MENU");
            Tela.alinhar("1 - Iniciar batalha");
            Tela.alinhar("2 - Listar tipos de personagens");
            Tela.alinhar("3 - Listar Personagens");
            Tela.alinhar("4 - Cadastrar Personagem");
            Tela.alinhar("5 - Listar batalhas");
            Tela.alinhar("6 - Replay de batalha");
            Tela.alinhar("7 - Filtrar ações por personagem");
            Tela.alinhar("8 - Sair\n");

            opcao = Validador.lerNumero("Insira sua opção: ");
            LimparTela.limpar();
            switch (opcao) {
                case 1:
                    this._batalhaController.iniciarBatalha();
                    break;
                case 2:
                    Listagem.ListarTiposDePersonagens(this._jogo.tiposDePersonagem);
                    break;
                case 3:
                    Listagem.listarPersonagens(this._jogo.personagens);
                    break;
                case 4:
                    this._cadastroPersonagem.executar();
                    break;
                case 5:
                    Listagem.listarBatalhas(this._jogo.batalhas); 
                    break;
                case 6:
                    GerenciaDeReplay.executar(this._jogo.batalhas);
                    break; 
                case 7:
                    filtroAcoes.executar(this._jogo);
                    break;  
                case 8:
                    console.log("Saindo...");
                    this._jogo.fecharJogo();
                    return;      
                default: 
                    console.log("Opção inválida!");
                    break;                 
            }

>>>>>>> f01e5824f4a4399afab2471581f3e964d618b177
            LimparTela.enterLimpar("Enter para voltar...");

        } while (opcao != 8);
    }
}


let app = new App();
app.menu();




