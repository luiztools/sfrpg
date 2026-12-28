function KarinZ3() {

    var antecedentes = [8];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Contatos", 4);
    antecedentes[4] = newCaracteristica("Fama", 3);
    antecedentes[5] = newCaracteristica("Recursos", 5);
    antecedentes[6] = newCaracteristica("Sensei", 3);
    antecedentes[7] = newCaracteristica("Staff", 5);

    var tecnicas = [];

    var karin = {
        Nome: "Karin Kanzuki",
        Estilo: "Kickboxe",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Ar de superioridade",
        Conceito: "Colegial",
        Cronica: "Street Fighter Alpha",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 1,
        Intimidacao: 2,
        Manha: 3,
        Labia: 4,
        Lideranca: 2,
        Furtividade: 1,
        Sobrevivencia: 5,
        Computador: 2,
        Investigacao: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 2,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Power Uppercut, Throw, Knee Basher, Thigh Press, Spinning Back Fist, Spinning Knuckle, Double Hit Kick, Fist Sweep, Wheel Kick, Stepping Front Kick, Elbow Smash, Punch Defense, Kick Defense, Deflecting Punch, Rekka Ken, Burn Knuckle, Widowmaker",
        Combos: "Elbow Smash para Elbow Smash (dizzy), Jab para Burn Knuckle, Short para Foot Sweep",
        Gloria: 5,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 7,
        Saude: 18,
        Divisao: "Tradicional",
        Posto: 7
    };
    return karin;
}

function KarinSF5() {

    var antecedentes = [8];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Arena", 4);
    antecedentes[3] = newCaracteristica("Contatos", 5);
    antecedentes[4] = newCaracteristica("Fama", 4);
    antecedentes[5] = newCaracteristica("Recursos", 5);
    antecedentes[6] = newCaracteristica("Sensei", 3);
    antecedentes[7] = newCaracteristica("Staff", 5);

    var tecnicas = [];

    var karin = {
        Nome: "Karin Kanzuki",
        Estilo: "Kickboxe",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Ar de superioridade",
        Conceito: "Colegial",
        Cronica: "Street Fighter 5",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 2,
        Intimidacao: 2,
        Manha: 3,
        Labia: 4,
        Lideranca: 2,
        Furtividade: 2,
        Sobrevivencia: 5,
        Computador: 2,
        Investigacao: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Power Uppercut, Throw, Knee Basher, Thigh Press, Spinning Back Fist, Spinning Knuckle, Double Hit Kick, Fist Sweep, Wheel Kick, Stepping Front Kick, Elbow Smash, Punch Defense, Kick Defense, Deflecting Punch, Rekka Ken, Burn Knuckle, Widowmaker",
        Combos: "Elbow Smash para Elbow Smash (dizzy), Jab para Burn Knuckle, Short para Foot Sweep",
        Gloria: 6,
        Honra: 4,
        Chi: 4,
        ForcaVontade: 7,
        Saude: 19,
        Divisao: "Tradicional",
        Posto: 8
    };
    return karin;
}

var npc;
if (getParameterByName('age') === 'sfa')
    npc = KarinZ3();
else
    npc = KarinSF5();

npc = calcPC(npc);