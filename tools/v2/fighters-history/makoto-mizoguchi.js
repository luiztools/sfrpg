function MakotoMizoguchi() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 2);
    antecedentes[1] = newCaracteristica("Empresário", 2);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    antecedentes[4] = newCaracteristica("Sensei", 4);

    return {
        Nome: "Makoto Mizoguchi",
        Estilo: "Karatê Shotokan",
        Escola: "Família",
        Jogador: "NPC",
        Assinatura: "Marrento",
        Conceito: "Delinquente",
        Cronica: "Fighter's History",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 2,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 2,
        Esportes: 4,
        Foco: 5,
        ManobrasEspeciais: "Condensed Energy, Double Hit Kick, Dragon Punch, Elbow Smash, Fireball, Foot Sweep, Head Butt, Improved Fireball, Jump, Kippup, Power Uppercut, Spin Kick, Throw",
        Combos: "Jumping Strong para Double Hit Kick para Spin Kick (Dizzy), Elbow Smash para Power Uppercut (Dizzy)",
        Gloria: 8,
        Honra: 6,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(MakotoMizoguchi());
