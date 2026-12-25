function BradBurns() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Arena", 1);
    antecedentes[4] = newCaracteristica("Fama", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 2);

    return {
        Nome: "Brad Burns",
        Estilo: "Thai Kickboxe",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Joelhada no ar",
        Conceito: "Lutador profissional",
        Cronica: "Virtua Fighter 5R",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 1,
        Labia: 4,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 2,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Elbow Smash, Ducking Fierce, Punch Defense, Double Hit Knee, Power Uppercut, Knee Basher, Tiger Knee, Wounded Knee, Foot Sweep, Esquives",
        Combos: "Punch Defense para Elbow Smash para Elbow Smash (Dizzy), Esquives para Tiger Knee, Wounded Knee para Double Hit Knee para Roundhouse (Dizzy), Esquives para Jab para Ducking Fierce (Dizzy), Punch Defense para Strong para Knee Basher",
        Gloria: 6,
        Honra: 4,
        Chi: 2,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

function BradBurnsVF4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Arena", 1);
    antecedentes[4] = newCaracteristica("Fama", 2);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 2);

    return {
        Nome: "Brad Burns",
        Estilo: "Thai Kickboxe",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Joelhada no ar",
        Conceito: "Lutador profissional",
        Cronica: "Virtua Fighter 4E",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 1,
        Labia: 4,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 2,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Elbow Smash, Ducking Fierce, Punch Defense, Double Hit Knee, Power Uppercut, Knee Basher, Tiger Knee, Wounded Knee, Foot Sweep, Esquives",
        Combos: "Punch Defense para Elbow Smash para Elbow Smash (Dizzy), Esquives para Tiger Knee, Wounded Knee para Double Hit Knee para Roundhouse (Dizzy), Esquives para Jab para Ducking Fierce (Dizzy)",
        Gloria: 5,
        Honra: 3,
        Chi: 2,
        ForcaVontade: 9,
        Saude: 17,
        Divisao: "Livre",
        Posto: 6
    };
}

let npc;
if (getParameterByName('age') === 'vf4') npc = BradBurnsVF4();
else npc = BradBurns();
npc = calcPC(npc);
