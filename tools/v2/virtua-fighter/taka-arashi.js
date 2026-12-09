function TakaArashi() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Sensei", 3);
    antecedentes[2] = newCaracteristica("Arena", 2);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    antecedentes[4] = newCaracteristica("Fama", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Taka-Arashi",
        Estilo: "Sumô",
        Escola: "Dojô tradicional",
        Jogador: "NPC",
        Assinatura: "Agachamento tradicional do sumô",
        Conceito: "Rikishi",
        Cronica: "Virtua Fighter 5R",
        Forca: 6,
        Destreza: 3,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 2,
        Labia: 2,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 4,
        Computador: 2,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 4,
        Foco: 2,
        ManobrasEspeciais: "Jump, Throw, Buffalo Punch, Back Breaker, Bear Hug, Power Uppercut, Air Smash, Head Butt, Face Slam, Flying Tackle, Jumping Shoulder Butt, Push Body, Double Hit Kick, Toughskin, Esquives",
        Combos: "Strong para Strong para Buffalo Punch (Dizzy), Flying Tackle para Back Breaker para Air Smash (Dizzy), Jab para Push Body para Jumping Shoulder Butt (Dizzy), Esquives para Flying Tackle, Bloqueio para Forward para Bear Hug",
        Gloria: 6,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

function TakaArashiVF3() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Sensei", 3);
    antecedentes[2] = newCaracteristica("Arena", 2);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    antecedentes[4] = newCaracteristica("Fama", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Taka-Arashi",
        Estilo: "Sumô",
        Escola: "Dojô tradicional",
        Jogador: "NPC",
        Assinatura: "Agachamento tradicional do sumô",
        Conceito: "Rikishi",
        Cronica: "Virtua Fighter",
        Forca: 6,
        Destreza: 3,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 2,
        Labia: 2,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 4,
        Computador: 2,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 4,
        Foco: 2,
        ManobrasEspeciais: "Jump, Throw, Buffalo Punch, Back Breaker, Bear Hug, Power Uppercut, Air Smash, Head Butt, Face Slam, Flying Tackle, Jumping Shoulder Butt, Push Body, Double Hit Kick, Toughskin, Esquives",
        Combos: "Strong para Strong para Buffalo Punch (Dizzy), Flying Tackle para Back Breaker para Air Smash (Dizzy), Jab para Push Body para Jumping Shoulder Butt (Dizzy), Esquives para Flying Tackle",
        Gloria: 5,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 9,
        Saude: 18,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc;
if (getParameterByName('age') === 'vf3' || getParameterByName('age') === 'vf2' || getParameterByName('age') === 'vf1') npc = TakaArashiVF3();
else npc = TakaArashi();
npc = calcPC(npc);
