export class GerenciadorNomes {
    _personagens;
    constructor(personagens) {
        this._personagens = personagens;
    }
    ehNomeDuplicado(nome) {
        return this._personagens.some(p => p.nome.toLowerCase() == nome.toLowerCase());
    }
}
//# sourceMappingURL=gerenciadores.js.map