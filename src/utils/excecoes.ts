export class AplicacaoException extends Error {
    constructor(message: string) {
        super(message);
        this.name = "AplicacaoException";
    }
}

export class PersonagemContraEleMesmoException extends AplicacaoException {
    constructor(nome: string) {
        super(`O personagem "${nome}" não pode executar uma ação contra ele mesmo.`);
        this.name = "PersonagemContraEleMesmoException";
    }
}

export class PersonagemMortoException extends AplicacaoException {
    constructor(nome: string) {
        super(`O personagem "${nome}" não pode executar ações porque está morto.`);
        this.name = "PersonagemMortoException";
    }
}

export class PersonagemNomeDuplicadoException extends AplicacaoException {
    constructor(nome: string) {
        super(`Já exite um personagem com o nome "${nome}".`);
        this.name = "PersonagemNomeDuplicadoException";
    }
}


export class PersonagemNaoEncontradoPeloIdException extends AplicacaoException {
    constructor(id: number) {
        super(`Personagem de ID: ${id} não encontrado.`);
        this.name = "PersonagemNaoEncontradoPeloIdException";
    }
}

export class BatalhaNaoEncontradoPeloIdException extends AplicacaoException {
    constructor(id: number) {
        super(`Batalha de ID: ${id} não encontrado.`);
        this.name = "BatalhaNaoEncontradoPeloIdException";
    }
}


export class PersonagemNaoEncontradoPeloNomeException extends AplicacaoException {
    constructor(nome: string) {
        super(`Personagem de nome: ${nome} não encotrado.`);
        this.name = "PersonagemNaoEncontradoPeloNomeException";
    }
}

export class NenhumVencedorAindaException extends AplicacaoException {
    constructor() {
        super("");
        this.name = "NenhumVencedorAindaException";
    }
}


export class BatalhaSemVencedorException extends AplicacaoException {
    constructor() {
        super("");
        this.name = "BatalhaSemVencedorException";
    }
}

export class qtdInsufienteDePersonagensException extends AplicacaoException {
    constructor() {
        super("Quantidade insuficiente de personagens.");
        this.name = "qtdInsufienteDePersonagensException";
    }
}

export class ErroDesconhecidoException extends Error {
    constructor() {
        super("Erro desconhecido. Entre em contato com o suporte.");
        this.name = "ErroDesconhecidoException";
    }
}






