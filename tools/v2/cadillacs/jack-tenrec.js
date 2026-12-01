function JackTenrec() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Mascote", 4);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Arena", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 2);

    return {
        Nome: "Jack Tenrec",
        Estilo: "Forças Especiais",
        Escola: "Polícia (Ranger)",
        Jogador: "NPC",
        Assinatura: "Soca para cima",
        Conceito: "Mecânico",
        Cronica: "Cadillacs & Dinossauros",
        Forca: 4,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 0,
        Manha: 1,
        Labia: 2,
        LutaCega: 0,
        Conducao: 5,
        Lideranca: 4,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 1,
        Computador: 1,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 2,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Triple Strike, Ducking Fierce, Jump, Kippup, Punch Defense, Power Uppercut, Arm Wrist Lock, Spinning Back Fist, Throw, Slide Kick, Dashing Clothesline, Spinning Clothesline, Turbo Spinning Clothesline",
        Combos: "Movimento para Slide Kick (Dizzy), Jab para Fierce para Power Uppercut (Dizzy)",
        Gloria: 4,
        Honra: 5,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 20,
        Divisao: "Livre",
        Posto: 6,
        Vitorias: 29,
        Derrotas: 5,
        Empates: 6,
        KOs: 18
    };
}

const npc = calcPC(JackTenrec());
