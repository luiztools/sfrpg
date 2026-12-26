function Valentao() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 1);
    const armas = [];
    armas[0] = "Faca";

    return {
        Nome: "Valentão",
        Estilo: "Briga",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Membro de Gangue",
        Cronica: "",
        Forca: 3,
        Destreza: 2,
        Vigor: 2,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 0,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 1,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 0,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 1,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 3,
        Saude: 5,
        Divisao: "Duelistas",
        Posto: 1
    };
}

function AgenteDaLei() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 2);
    const armas = [];
    armas[0] = "Bastão Curto";

    return {
        Nome: "Agente da Lei",
        Estilo: "Jiu Jitsu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Oficial da Lei na Cidade",
        Cronica: "",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 1,
        Interrogacao: 2,
        Intimidacao: 0,
        Perspicacia: 0,
        Manha: 1,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 0,
        Bloqueio: 2,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Throw",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 5,
        Saude: 7,
        Divisao: "Duelistas",
        Posto: 1
    };
}

function AgenteDaCoroa() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 3);
    const armas = [];
    armas[0] = "Sabre";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Agente da Coroa",
        Estilo: "Kenjutsu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Oficial do Governo",
        Cronica: "",
        Forca: 3,
        Destreza: 3,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 0,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Double Hit Punch, Buffalo Punch",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 2
    };
}

function Assassino() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arco", 3);
    tecnicas[1] = newCaracteristica("Chicote", 3);
    const armas = [];
    armas[0] = "Arco Curto";
    armas[1] = "Corrente";

    return {
        Nome: "Assassino Profissional",
        Estilo: "Medieval Europeu (Kyujutsu)",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Mercenário",
        Cronica: "",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 0,
        Manha: 1,
        Labia: 2,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 0,
        Bloqueio: 0,
        Apresamento: 2,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Neck Choke, Esquives, Jump, Throw, Double Hit Punch",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 7,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 3
    };
}

function Infiltrado() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 4);
    tecnicas[1] = newCaracteristica("Arremesso", 3);
    const armas = [];
    armas[0] = "Faca";
    armas[1] = "Faca Arremessada";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);

    return {
        Nome: "Infiltrado",
        Estilo: "Medieval Europeu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Agente secreto",
        Cronica: "",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 2,
        Labia: 4,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 0,
        Chute: 0,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Wall Spring, Sleeper, Backflip",
        Combos: "Bloqueio para Jumping Kunai",
        Gloria: 0,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 7,
        Saude: 7,
        Divisao: "Duelistas",
        Posto: 2
    };
}

function Espiao() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 3);
    tecnicas[1] = newCaracteristica("Faca", 3);
    const armas = [];
    armas[0] = "Faca";
    armas[1] = "Zarabatana";
    armas[2] = "Fukumibari";
    armas[3] = "Metsubishi";
    armas[4] = "Tetsubishi";

    return {
        Nome: "Espião",
        Estilo: "Medieval Europeu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Sorrateiro",
        Cronica: "",
        Forca: 2,
        Destreza: 4,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 0,
        Perspicacia: 0,
        Manha: 3,
        Labia: 3,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 0,
        Bloqueio: 3,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Lunging Punch, Double Hit Punch",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 6,
        Divisao: "Duelistas",
        Posto: 2
    };
}

function Brutamonte() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 3);
    const armas = [];
    armas[0] = "Calva Grande";
    armas[1] = "Tatami";

    return {
        Nome: "Brutamonte",
        Estilo: "Medieval Europeu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Gigante nada dócil",
        Cronica: "",
        Forca: 5,
        Destreza: 2,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 1,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 0,
        Bloqueio: 0,
        Apresamento: 3,
        Esportes: 1,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Face Slam, Wounded Knee, Bear Hug",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 1
    };
}

function Arqueiro() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Aliados", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arco", 2);

    const armas = [];
    armas[0] = "Arco Curto";

    return {
        Nome: "Arqueiro",
        Estilo: "Kyujutsu",
        Escola: "Exército Real",
        Jogador: "NPC",
        Assinatura: "Arqueiros em bando",
        Conceito: "Arqueiro Medieval",
        Cronica: "",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 1,
        Manha: 1,
        Labia: 0,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Foot Sweep, Jump",
        Combos: "",
        Gloria: 1,
        Honra: 1,
        Chi: 1,
        ForcaVontade: 3,
        Saude: 9,
        Divisao: "Duelistas",
        Posto: 2
    };
}

function Lanceiro() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Aliados", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 2);
    tecnicas[1] = newCaracteristica("Arremesso", 2);

    const armas = [];
    armas[0] = "Lança";
    armas[1] = "Lança Arremessada";

    return {
        Nome: "Lanceiro",
        Estilo: "Sojutsu",
        Escola: "Exército Real",
        Jogador: "NPC",
        Assinatura: "Lanceiros em bando",
        Conceito: "Lanceiro Medieval",
        Cronica: "",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 1,
        Manha: 1,
        Labia: 0,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Foot Sweep, Jump",
        Combos: "",
        Gloria: 1,
        Honra: 1,
        Chi: 1,
        ForcaVontade: 3,
        Saude: 9,
        Divisao: "Duelistas",
        Posto: 2
    };
}

let npc;

if (getParameterByName('age') === 'agente-da-lei') npc = AgenteDaLei();
else if (getParameterByName('age') === 'arqueiro') npc = Arqueiro();
else if (getParameterByName('age') === 'lanceiro') npc = Lanceiro();
else if (getParameterByName('age') === 'agente-da-coroa') npc = AgenteDaCoroa();
else if (getParameterByName('age') === 'assassino') npc = Assassino();
else if (getParameterByName('age') === 'infiltrado') npc = Infiltrado();
else if (getParameterByName('age') === 'espiao') npc = Espiao();
else if (getParameterByName('age') === 'brutamonte') npc = Brutamonte();
else npc = Valentao();
npc = calcPC(npc);
