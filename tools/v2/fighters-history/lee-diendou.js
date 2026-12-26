function LeeDiendou() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Sensei", 4);

    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 2);
    talentos[1] = newCaracteristica("Instrução", 2);

    return {
        Nome: "Lee Diendou",
        Estilo: "Kung Fu",
        Escola: "Dojô Gentoku",
        Jogador: "NPC",
        Assinatura: "Pose de batalha",
        Conceito: "Estudante focado",
        Cronica: "Fighter's History",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 0,
        Labia: 1,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        NovosTalentos: talentos,
        ManobrasEspeciais: "Dashing Punch, Dragon Punch, Flying Thrust Kick, Foot Sweep, Jump, Kippup, Power Uppercut, Reaping Palm, Rekka Ken, Throw",
        Combos: "Dashing Punch para Rekka Ken (Dizzy)",
        Gloria: 7,
        Honra: 7,
        Chi: 4,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(LeeDiendou());
