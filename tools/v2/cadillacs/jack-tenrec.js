function JackTenrec() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Mascote", 4);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);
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
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 1,
        Labia: 1,
        LutaCega: 0,
        Conducao: 4,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 1,
        Computador: 1,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Triple Strike, Ducking Fierce, Jump, Kippup, Punch Defense, Power Uppercut, Arm Wrist Lock, Spinning Back Fist, Throw, Slide Kick, Hyper Tackle, Spinning Clothesline",
        Combos: "Movimento para Slide Kick (Dizzy), Jab para Fierce para Power Uppercut (Dizzy)",
        Gloria: 3,
        Honra: 5,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 14,
        Divisao: "Livre",
        Posto: 4,
        Vitorias: 29,
        Derrotas: 5,
        Empates: 6,
        KOs: 18
    };
}

const npc = calcPC(JackTenrec());
