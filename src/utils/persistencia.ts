import { writeFileSync, readFileSync, existsSync } from "fs";

import { Personagem } from "../personagens/personagem.js";
import { PersonagemFactory } from "../personagens/personagemFactory.js";
import { Batalha } from "../batalha/batalha.js";

const ARQ_PERSONAGENS = "personagens.json";
const ARQ_BATALHAS = "batalhas.json";

export function salvarPersonagens(personagens: Personagem[]): void {
    const json = JSON.stringify(
        personagens.map(p => ({
            id: p.id,
            nome: p.nome,
            vida: p.vida,
            tipo: p.tipo
        })),
        null,
        4
    );

    writeFileSync(ARQ_PERSONAGENS, json, "utf-8");
}

export function carregarPersonagens(): Personagem[] {
    if (!existsSync(ARQ_PERSONAGENS)) return [];

    const dados = readFileSync(ARQ_PERSONAGENS, "utf-8").trim();
    if (!dados) return [];

    const objs = JSON.parse(dados);

    const personagens = objs.map((p: any) => {
        const personagem = PersonagemFactory.fromJSON(p);

        (personagem as any)._id = p.id;
        (personagem as any)._vida = p.vida;

        return personagem;
    });

    return personagens;
}

export function salvarBatalhas(batalhas: Batalha[]): void {
    const json = JSON.stringify(
        batalhas.map(b => b.toJSON()),
        null,
        4
    );

    writeFileSync(ARQ_BATALHAS, json, "utf-8");
}

export function carregarBatalhas(personagens: Personagem[]): Batalha[] {
    if (!existsSync(ARQ_BATALHAS)) return [];

    const dados = readFileSync(ARQ_BATALHAS, "utf-8").trim();
    if (!dados) return [];

    const objs = JSON.parse(dados);

    const mapa = new Map<number, Personagem>();
    personagens.forEach(p => mapa.set(p.id, p));

    return objs.map((b: any) => Batalha.fromJSON(b, mapa));
}

























