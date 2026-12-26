function AxlLowGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 1);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Aliados", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 5);

    const armas = [];
    armas[0] = "Kusarigama";

    return {
        Nome: "Axl Low",
        Estilo: "Kickboxe",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Anacronismo",
        Conceito: "Vítima da \"Síndrome de Alice\"",
        Cronica: "Guilty Gear -Strive-",
        Forca: 6,
        Destreza: 5,
        Vigor: 6,
        Carisma: 5,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 4,
        Labia: 2,
        LutaCega: 1,
        Conducao: 3,
        Lideranca: 2,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 1,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Throw, Suplex, Chi Push, Psychokinetic Channeling, Buffalo Punch, Foot Sweep, Power Up",
        Gloria: 3,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 6,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 7
    };
}

function AxlLowGGGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 1);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Aliados", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 5);

    const armas = [];
    armas[0] = "Kusarigama";

    return {
        Nome: "Axl Low",
        Estilo: "Kickboxe",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Anacronismo",
        Conceito: "Vítima da \"Síndrome de Alice\"",
        Cronica: "Guilty Gear",
        Forca: 6,
        Destreza: 5,
        Vigor: 6,
        Carisma: 5,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 4,
        Labia: 2,
        LutaCega: 1,
        Conducao: 3,
        Lideranca: 2,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 1,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 3,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Throw, Suplex, Chi Push, Psychokinetic Channeling, Buffalo Punch, Foot Sweep, Power Up",
        Gloria: 3,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 6
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = AxlLowGGGG1();
else npc = AxlLowGG();
npc = calcPC(npc);
