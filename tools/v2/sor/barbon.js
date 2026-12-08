function Barbon() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Recursos", 3);
    antecedentes[2] = newCaracteristica("Aliados", 2);

    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 3);

    return {
        Nome: "Barbon",
        Estilo: "Kickboxe",
        Escola: "Brigas no próprio bar",
        Jogador: "NPC",
        Assinatura: "Tira o colete antes de lutar",
        Conceito: "Dono de bar",
        Cronica: "Streets of Rage 2",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 5,
        Destreza: 4,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 2,
        NovosTalentos: talentos,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Knee Basher, Flying Knee Thrust, Spinning Back Fist, Grappling Defense, Throw",
        Combos: "Strong para Roundhouse, Knee Basher para Spinning Back Fist",
        Gloria: 2,
        Honra: 1,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Livre",
        Posto: 4
    };
}

function BarbonSoR4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Recursos", 3);
    antecedentes[2] = newCaracteristica("Aliados", 2);

    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 4);

    return {
        Nome: "Barbon",
        Estilo: "Kickboxe",
        Escola: "Brigas no próprio bar",
        Jogador: "NPC",
        Assinatura: "Tira o colete antes de lutar",
        Conceito: "Dono de bar",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 6,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 4,
        Labia: 3,
        NovosTalentos: talentos,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 4,
        Computador: 1,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 1,
        ManobrasEspeciais: "Knee Basher, Flying Knee Thrust, Spinning Back Fist, Grappling Defense, Throw, Double Hit Kick, Lightning Leg",
        Combos: "Strong para Roundhouse, Knee Basher para Spinning Back Fist, Bloqueio para Knee Basher, Forward para Lightning Leg",
        Gloria: 3,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 18,
        Divisao: "Livre",
        Posto: 6
    };
}

let npc;
if (getParameterByName('age') === 'sor4')
    npc = BarbonSoR4();
else
    npc = Barbon();

npc = calcPC(npc);
