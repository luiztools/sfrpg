function GeninMatador() {
    const antecedentes = [];

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 2);

    const armas = [];
    armas[0] = "Shuriken";

    const npc = {
        Nome: "Genin Matador",
        Estilo: "Ninjitsu Espanhol",
        Escola: "Dojô de Vega",
        Jogador: "NPC",
        Assinatura: "Golpe de Misericórdia",
        Conceito: "Ninja Espanhol",
        Equipe: "Shadaloo",
        Time: "Nenhum",
        Forca: 2,
        Destreza: 3,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 1,
        Manha: 0,
        Labia: 2,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Slide Kick, Jump, Backflip Kick",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 2,
        Saude: 8,
        Divisao: "Duelistas",
        Posto: 1
    };
    return npc;
}

function ChuninMatador() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Sensei", 3);
    antecedentes[1] = newCaracteristica("Apoio", 1);
    antecedentes[2] = newCaracteristica("Aliados", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 2);

    const armas = [];
    armas[0] = "Faca";

    const npc = {
        Nome: "Chunin Matador",
        Estilo: "Ninjitsu Espanhol",
        Escola: "Dojô de Vega",
        Jogador: "NPC",
        Assinatura: "Golpe de Misericórdia",
        Conceito: "Ninja Espanhol",
        Equipe: "Shadaloo",
        Time: "Nenhum",
        Forca: 2,
        Destreza: 3,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 0,
        Labia: 2,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Slide Kick, Jump, Backflip Kick",
        Combos: "Bloqueio para Slide Kick",
        Gloria: 1,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 2,
        Saude: 8,
        Divisao: "Duelistas",
        Posto: 1
    };
    return npc;
}

function JoninMatador() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Sensei", 4);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Aliados", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 3);

    const armas = [];
    armas[0] = "Faca";

    const npc = {
        Nome: "Jonin Matador",
        Estilo: "Ninjitsu Espanhol",
        Escola: "Dojô de Vega",
        Jogador: "NPC",
        Assinatura: "Golpe de Misericórdia",
        Conceito: "Ninja Espanhol",
        Equipe: "Shadaloo",
        Time: "Nenhum",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 0,
        Labia: 2,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Slide Kick, Jump, Backflip Kick",
        Combos: "Bloqueio para Slide Kick, Bloqueio para Faca Fierce",
        Gloria: 2,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 2,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 2
    };
    return npc;
}

let npc;

if (getParameterByName('age') === 'chunin')
    npc = calcPC(ChuninMatador());
else if (getParameterByName('age') === 'jonin')
    npc = calcPC(JoninMatador());
else
    npc = calcPC(GeninMatador());