function AxelStone() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Contatos", 3);

    return {
        Nome: "Axel Stone",
        Estilo: "Jeet Kune Dô",
        Escola: "As ruas e fliperamas",
        Jogador: "NPC",
        Assinatura: "Levanta o braço",
        Conceito: "Ex-policial",
        Cronica: "Streets of Rage",
        Time: "Streets of Rage",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 2,
        Labia: 2,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 1,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Flying Knee Thrust, Head Butt, Knee Basher, Tiger Knee, Triple Strike, Jump",
        Combos: "Knee Basher para Head Butt (Dizzy)",
        Gloria: 2,
        Honra: 1,
        Chi: 1,
        ForcaVontade: 10,
        Saude: 12,
        Divisao: "Livre",
        Posto: 4
    };
}

function RoboAxel() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 4);

    return {
        Nome: "Robô Axel",
        Estilo: "Jeet Kune Dô",
        Escola: "Laboratórios de Dr. Dahm",
        Jogador: "NPC",
        Assinatura: "Levanta o braço",
        Conceito: "Cópia robótica de Axel Stone",
        Cronica: "Streets of Rage 3",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 6,
        Destreza: 4,
        Vigor: 6,
        Carisma: 1,
        Manipulacao: 1,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 0,
        Labia: 0,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Dragon Punch, Flying Knee Thrust, Head Butt, Knee Basher, Suplex, Jump",
        Combos: "Knee Basher para Head Butt (Dizzy), Jab para Dragon Punch",
        Gloria: 1,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 5,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 5
    };
}

function AxelSoR4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Contatos", 3);

    return {
        Nome: "Axel Stone",
        Estilo: "Jeet Kune Dô",
        Escola: "As ruas e fliperamas",
        Jogador: "NPC",
        Assinatura: "Levanta o braço",
        Conceito: "Ex-policial que voltou do isolamento",
        Cronica: "Streets of Rage 4",
        Time: "Streets of Rage",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 3,
        Labia: 3,
        LutaCega: 2,
        Conducao: 3,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 2,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 1,
        ManobrasEspeciais: "Flying Knee Thrust, Head Butt, Knee Basher, Tiger Knee, Triple Strike, Jump, Power Uppercut, Dragon Punch, Dashing Punch, Dashing Uppercut, Spinning Clothesline, Dive Kick",
        Combos: "Knee Basher para Head Butt (Dizzy), Bloqueio para Flying Knee Thrust, Jab para Dashing Uppercut para Dragon Punch",
        Gloria: 3,
        Honra: 2,
        Chi: 2,
        ForcaVontade: 10,
        Saude: 14,
        Divisao: "Livre",
        Posto: 8
    };
}

let npc;
if (getParameterByName('age') === 'robo')
    npc = RoboAxel();
else if (getParameterByName('age') === 'sor4')
    npc = AxelSoR4();
else
    npc = AxelStone();

npc = calcPC(npc);
