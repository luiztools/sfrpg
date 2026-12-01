function RavenGindhar() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Raven Gindhar",
        Estilo: "Tae Kwon Dô",
        Escola: "Particular",
        Jogador: "NPC",
        Assinatura: "Faz um desenho tribal no rosto",
        Conceito: "Sacerdotisa e Curandeira Vodu",
        Cronica: "Eternal Champions",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 2,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 2,
        Manha: 0,
        Labia: 1,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 5,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 5,
        Foco: 3,
        ManobrasEspeciais: "Jump, Double Hit Kick, Kick Defense, Knee Basher, Great Wall Of China, Foot Sweep, Throw, Stunning Shout, Dive Kick, Second Impact, Leech",
        Combos: "Second Impact para Foot Sweep (Dizzy), Bloqueio para Great Wall Of China (Dizzy)",
        Gloria: 3,
        Honra: 6,
        Chi: 6,
        ForcaVontade: 4,
        Saude: 20,
        Divisao: "Livre",
        Posto: 4,
        Vitorias: 28,
        Derrotas: 3,
        Empates: 4,
        KOs: 19
    };
}

const npc = calcPC(RavenGindhar());
