function MrY() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Aliados", 3);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Finanças", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 4);

    const armas = [];
    armas[0] = "Uzi";
    armas[1] = "Granada";
    armas[2] = "Bazuca";

    return {
        Nome: "Mr. Y",
        Estilo: "Forças Especiais",
        Escola: "Treinamento particular do Sindicato",
        Jogador: "NPC",
        Assinatura: "Ri e engatilha a submetralhadora",
        Conceito: "Herdeiro do Sindicato",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 4,
        Labia: 4,
        LutaCega: 1,
        Conducao: 3,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 3,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
        Soco: 4,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Power Uppercut, Knee Basher, Elbow Smash, Back Roll Throw, Throw, Kippup, Jump",
        Combos: "Knee Basher para Back Roll Throw, Jab para Elbow Smash",
        Gloria: 5,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

function MsY() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Aliados", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Rapier";

    return {
        Nome: "Ms. Y",
        Estilo: "Kenjutsu",
        Escola: "Treinamento particular do Sindicato",
        Jogador: "NPC",
        Assinatura: "Faz a espada estalar de eletricidade",
        Conceito: "Herdeira do Sindicato",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 5,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 4,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 2,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Dashing Blade, Hirazuki, Power Uppercut, Hundred Hand Slap, Psychokinetic Channeling, Weapon Defense, Knee Basher, Throw, Jump",
        Combos: "Rapier Strong para Dashing Blade, Knee Basher para Rapier Fierce",
        Gloria: 5,
        Honra: 1,
        Chi: 5,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
const age = getParameterByName('age');
if (age === 'ms-y')
    npc = MsY();
else
    npc = MrY();

npc = calcPC(npc);
