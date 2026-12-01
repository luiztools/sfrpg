function ChinWo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Chin Wo",
        Estilo: "Kung Fu",
        Escola: "Exército Imperial da China",
        Jogador: "NPC",
        Assinatura: "Rolamento de costas",
        Conceito: "Médico Acupunturista",
        Cronica: "Eternal Champions",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 3,
        Prontidao: 5,
        Interrogacao: 4,
        Intimidacao: 0,
        Perspicacia: 0,
        Manha: 3,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 4,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 5,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 4,
        Foco: 4,
        ManobrasEspeciais: "Jump, Fireball, Cartwheel Kick, Monkey Grab Punch, Drunken Monkey Roll, Zen No Mind, Backflip Kick, Deflecting Punch, Punch Defense",
        Combos: "Bloqueio para Backflip Kick para Fireball (Dizzy), Punch Defense para Monkey Grab Punch",
        Gloria: 2,
        Honra: 6,
        Chi: 4,
        ForcaVontade: 3,
        Saude: 20,
        Divisao: "Livre",
        Posto: 5,
        Vitorias: 23,
        Derrotas: 3,
        Empates: 4,
        KOs: 16
    };
}

const npc = calcPC(ChinWo());
