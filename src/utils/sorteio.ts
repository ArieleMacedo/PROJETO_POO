import type { Personagem } from "../personagens/personagem.js";

function sorteio(maximo: number): number {
    return Math.floor(Math.random() * maximo);
}

export function escolherAtacanteDefensor(persongensVivos: readonly Personagem[]): Personagem[] {
    const qtdVivos = persongensVivos.length;

    const atacanteIndex = sorteio(qtdVivos);

    let defensorIndex = sorteio(qtdVivos);

    while (atacanteIndex == defensorIndex) {
        defensorIndex = sorteio(qtdVivos);
    }

    const atacante = persongensVivos[atacanteIndex]!;
    const defensor = persongensVivos[defensorIndex]!;

    return [atacante, defensor];
}





