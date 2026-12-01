function JettaMaxx() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Apoio", 3);
    antecedentes[2] = newCaracteristica("Sensei", 4);
    antecedentes[3] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Jetta Maxx",
        Estilo: "Silat",
        Escola: "Circo",
        Jogador: "NPC",
        Assinatura: "Levanta os braços em vitória",
        Conceito: "Trapezista",
        Cronica: "Eternal Champions",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 1,
        Manha: 2,
        Labia: 3,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 5,
        Foco: 3,
        ManobrasEspeciais: "Jump, Backflip Kick, Throw, Double Hit Kick, Flying Body Spear, Hundred Hand Slap, Wall Spring, Shock Treatment",
        Combos: "Bloqueio para Shock Treatment, Wall Spring para Fierce para Flying Body Spear (Dizzy)",
        Gloria: 5,
        Honra: 4,
        Chi: 4,
        ForcaVontade: 3,
        Saude: 20,
        Divisao: "Livre",
        Posto: 5,
        Vitorias: 19,
        Derrotas: 5,
        Empates: 6,
        KOs: 11
    };
}

const npc = calcPC(JettaMaxx());
