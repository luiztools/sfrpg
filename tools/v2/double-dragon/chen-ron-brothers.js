function ChenRonFu() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Apoio", 2);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Chen Ron Fu",
        Estilo: "Kung Fu",
        Escola: "Dojô de Duke, em Chinatown",
        Jogador: "NPC",
        Assinatura: "Agarra o chute e torce a perna",
        Conceito: "Mestre de Kung Fu, o gêmeo dos chutes",
        Cronica: "Super Double Dragon (1992)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Double Hit Kick, Reverse Frontal Kick, Flying Kick, Kick Defense, Back Roll Throw, Foot Sweep, Jump",
        Combos: "Jump para Flying Kick, Double Hit Kick para Foot Sweep, Short para Back Roll Throw",
        Gloria: 3,
        Honra: 2,
        Chi: 5,
        ForcaVontade: 6,
        Saude: 17,
        Divisao: "Livre",
        Posto: 6
    };
}

function ChenRonPyo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Apoio", 2);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Chen Ron Pyo",
        Estilo: "Kung Fu",
        Escola: "Dojô de Duke, em Chinatown",
        Jogador: "NPC",
        Assinatura: "Cicatriz sobre o olho direito",
        Conceito: "Mestre de Kung Fu, o gêmeo dos socos",
        Cronica: "Super Double Dragon (1992)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Double Hit Punch, Power Uppercut, Triple Strike, Flying Kick, Kick Defense, Back Roll Throw, Foot Sweep, Jump",
        Combos: "Jab para Power Uppercut, Double Hit Punch para Foot Sweep, Jab para Back Roll Throw",
        Gloria: 3,
        Honra: 2,
        Chi: 5,
        ForcaVontade: 6,
        Saude: 17,
        Divisao: "Livre",
        Posto: 6
    };
}

let npc;
if (getParameterByName('age') === 'pyo')
    npc = ChenRonPyo();
else
    npc = ChenRonFu();

npc = calcPC(npc);
