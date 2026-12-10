function SasquatchDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Aliados", 5);
    antecedentes[3] = newCaracteristica("Híbrido Animal (Pé-grande)", 4);
    antecedentes[4] = newCaracteristica("Recursos", 1);
    antecedentes[5] = newCaracteristica("Sensei", 4);
    antecedentes[6] = newCaracteristica("Elemental (Gelo)", 5);
    
    const talentos = [];
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 4);

    return {
        Nome: "Sasquatch",
        Estilo: "Wrestling (Glimae)",
        Escola: "Líder Squatch",
        Jogador: "NPC",
        Assinatura: "Levanta os braços",
        Conceito: "Espião",
        Cronica: "Darkstalkers",
        Forca: 7,
        Destreza: 4,
        Vigor: 6,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 6,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 3,
        Manha: 1,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 6,
        Seguranca: 0,
        Furtividade: 6,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 3,
        Misterios: 4,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 5,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 6,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Drunken Monkey Roll, Ice Blast, Dankukyaku, Lightning Leg, Wall, Elemental Rage, Turn Punch, Improved Ice Blast, Ice Ground, Hyper Tackle, Jump, Throw, Back Breaker, Bite, Power Uppercut, Pile Driver, Toughskin, Stone, Aurora Execution",
        Combos: "Jab para Pile Driver; Jumping Strong para Ice Ground para Improved Ice Blast (Dizzy); Strong para Bear Hug; Ice Blast para Fierce para Back Breaker",
        Gloria: 4,
        Honra: 7,
        Chi: 8,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

const npc = calcPC(SasquatchDS());