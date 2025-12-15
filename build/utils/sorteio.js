function sorteio(maximo) {
    return Math.floor(Math.random() * maximo);
}
export function escolherAtacanteDefensor(persongensVivos) {
    const qtdVivos = persongensVivos.length;
    const atacanteIndex = sorteio(qtdVivos);
    let defensorIndex = sorteio(qtdVivos);
    while (atacanteIndex == defensorIndex) {
        defensorIndex = sorteio(qtdVivos);
    }
    const atacante = persongensVivos[atacanteIndex];
    const defensor = persongensVivos[defensorIndex];
    return [atacante, defensor];
}
//# sourceMappingURL=sorteio.js.map