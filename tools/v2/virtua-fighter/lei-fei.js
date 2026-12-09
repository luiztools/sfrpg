function LeiFei() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Sensei", 4);
    antecedentes[3] = newCaracteristica("Arena", 3);

    return {
        Nome: "Lei-Fei",
        Estilo: "Kung Fu",
        Escola: "Monastério Shaolin do Norte",
        Jogador: "NPC",
        Assinatura: "Pernas arqueadas e palma da mão para a frente",
        Conceito: "Monge",
        Cronica: "Virtua Fighter 5R",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 0,
        Labia: 1,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Jump, Throw, Rekka Ken, Double Hit Kick, Stepping Front Kick, Foot Sweep, Kippup, Spinning Back Fist, Handstand Kick, Kick Defense, Monkey Grab Punch, Zen No Mind, Esquives",
        Combos: "Short para Strong para Handstand Kick, Kick Defense para Foot Sweep para Roundhouse (Dizzy), Jab para Monkey Grab Punch para Throw (Dizzy), Jab para Strong para Rekka Ken, Esquives para Spinning Back Fist para Rekka Ken, Esquives para Stepping Front Kick",
        Gloria: 5,
        Honra: 5,
        Chi: 4,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

function LeiFeiVF4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Sensei", 4);
    antecedentes[3] = newCaracteristica("Arena", 3);

    return {
        Nome: "Lei-Fei",
        Estilo: "Kung Fu",
        Escola: "Monastério Shaolin do Norte",
        Jogador: "NPC",
        Assinatura: "Pernas arqueadas e palma da mão para a frente",
        Conceito: "Monge",
        Cronica: "Virtua Fighter 4E",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 0,
        Labia: 1,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 3,
        ManobrasEspeciais: "Jump, Throw, Rekka Ken, Double Hit Kick, Stepping Front Kick, Foot Sweep, Kippup, Spinning Back Fist, Handstand Kick, Kick Defense, Monkey Grab Punch, Zen No Mind, Esquives",
        Combos: "Short para Strong para Handstand Kick, Kick Defense para Foot Sweep para Roundhouse (Dizzy), Jab para Monkey Grab Punch para Throw (Dizzy), Jab para Strong para Rekka Ken, Esquives para Spinning Back Fist para Rekka Ken",
        Gloria: 4,
        Honra: 4,
        Chi: 4,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Livre",
        Posto: 6
    };
}

let npc;
if (getParameterByName('age') === 'vf4') npc = LeiFeiVF4();
else npc = LeiFei();
npc = calcPC(npc);
