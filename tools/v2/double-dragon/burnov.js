function Burnov() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 4);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    antecedentes[4] = newCaracteristica("Staff", 2);

    return {
        Nome: "Burnov",
        Estilo: "Sanbo",
        Escola: "Particular",
        Jogador: "NPC",
        Assinatura: "Levanta os braços e grita",
        Conceito: "Bomba Humana",
        Cronica: "Double Dragon",
        Forca: 5,
        Destreza: 4,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 2,
        Labia: 3,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 5,
        Computador: 1,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 5,
        Foco: 5,
        ManobrasEspeciais: "Double Hit Punch, Head Butt, Power Uppercut, Spinning Back Fist, Foot Sweep, Spinning Foot Sweep, Throw, Back Breaker, Bear Hug, Suplex, Jump, Air Smash, Flying Head Butt",
        Combos: "Double Hit Punch para Head Butt para Flying Head Butt (Dizzy), Flying Head Butt para Flying Head Butt para Flying Head Butt (Dizzy), Bloqueio para Back Breaker para Air Smash, Fierce para Head Butt para Flying Head Butt",
        Gloria: 10,
        Honra: 1,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

function Burnov88() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    antecedentes[4] = newCaracteristica("Staff", 2);

    return {
        Nome: "Burnov",
        Estilo: "Sanbo",
        Escola: "Particular",
        Jogador: "NPC",
        Assinatura: "Levanta os braços e grita",
        Conceito: "Bomba Humana",
        Cronica: "Double Dragon 2",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 2,
        Labia: 2,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Double Hit Punch, Head Butt, Head Butt Grab Attack, Power Uppercut, Throw, Bear Hug, Suplex, Jump, Air Smash",
        Combos: "Double Hit Punch para Head Butt Grab Attack, Bloqueio para Suplex",
        Gloria: 6,
        Honra: 1,
        Chi: 2,
        ForcaVontade: 7,
        Saude: 17,
        Divisao: "Livre",
        Posto: 4
    };
}

let npc;
const age = getParameterByName('age');
if (age === 'dd88')
    npc = Burnov88();
else
    npc = Burnov();

npc = calcPC(npc);
