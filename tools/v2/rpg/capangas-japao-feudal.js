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

function Yakuza() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 1);
    const armas = [];
    armas[0] = "Faca";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Yakuza",
        Estilo: "Briga",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Líder de gangue",
        Cronica: "",
        Forca: 2,
        Destreza: 3,
        Vigor: 2,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 0,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 2,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 1,
        Chute: 0,
        Bloqueio: 2,
        Apresamento: 1,
        Esportes: 1,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Power Uppercut",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 4,
        Saude: 6,
        Divisao: "Duelistas",
        Posto: 1
    };
}

function YakuzaPorrete() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 1);
    const armas = [];
    armas[0] = "Clava";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Yakuza (porrete)",
        Estilo: "Briga",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Líder de gangue",
        Cronica: "",
        Forca: 2,
        Destreza: 2,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 0,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 1,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 0,
        Chute: 1,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 1,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Brain Cracker",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 4,
        Saude: 7,
        Divisao: "Duelistas",
        Posto: 1
    };
}

function Ashigaru() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 2);
    const armas = [];
    armas[0] = "Lança";
    armas[1] = "Tatami";

    return {
        Nome: "Guerreiro Ashigaru",
        Estilo: "Sojutsu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Soldado",
        Cronica: "",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 1,
        Labia: 0,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Foot Sweep, Double Hit Punch, Weapon Defense",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 8,
        Divisao: "Duelistas",
        Posto: 1
    };
}

function AgenteDaLei() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 2);
    const armas = [];
    armas[0] = "Jitte";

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

function AgenteDoXogunato() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 3);
    const armas = [];
    armas[0] = "Katana";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Agente do Xogunato",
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

function Samurai() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 3);
    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Kikko";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Samurai (Bushi)",
        Estilo: "Kenjutsu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Guerreiro Samurai",
        Cronica: "",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 0,
        Labia: 1,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 1,
        Chute: 0,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Deflecting Weapon, Brain Cracker, Weapon Defense",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 9,
        Divisao: "Duelistas",
        Posto: 2
    };
}

function SamuraiArqueiro() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arco", 3);
    tecnicas[1] = newCaracteristica("Faca", 2);
    const armas = [];
    armas[0] = "Yumi";
    armas[1] = "Wakizashi";
    armas[2] = "Tatami";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Samurai Arqueiro (Bushi)",
        Estilo: "Kyujutsu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Guerreiro Samurai",
        Cronica: "",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 0,
        Labia: 1,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 0,
        Chute: 1,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Esquives, Displacement, Double Hit Punch",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 9,
        Divisao: "Duelistas",
        Posto: 2
    };
}

function SamuraiNobre() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 3);
    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Wakizashi";
    armas[2] = "Karuta";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);

    return {
        Nome: "Samurai Nobre",
        Estilo: "Kenjutsu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Samurai de Linhagem principal",
        Cronica: "",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 0,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 0,
        Labia: 0,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 0,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Double Hit Punch, Jump, Ax Kick, Spinning Back Fist",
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

function Assassino() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arco", 3);
    tecnicas[1] = newCaracteristica("Chicote", 3);
    const armas = [];
    armas[0] = "Arco Curto";
    armas[1] = "Kusari";

    return {
        Nome: "Assassino Profissional",
        Estilo: "Ninjitsu (Kyujutsu)",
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
    armas[0] = "Kunai";
    armas[1] = "Kunai Arremessada";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);

    return {
        Nome: "Infiltrado",
        Estilo: "Ninjitsu",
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
        Estilo: "Ninjitsu",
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

function Ronin() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 3);
    const armas = [];
    armas[0] = "Katana";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Ronin",
        Estilo: "Kenjutsu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Ex-Samurai",
        Cronica: "",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 2,
        Labia: 0,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 0,
        Chute: 0,
        Bloqueio: 2,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Double Hit Punch, Brain Cracker, Esquives, Weapon Defense",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 3
    };
}

function RoninZanbatou() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 3);
    const armas = [];
    armas[0] = "Zanbatou";
    armas[1] = "Tatami";

    return {
        Nome: "Ronin (zanbatou)",
        Estilo: "Kenjutsu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Ex-Samurai",
        Cronica: "",
        Forca: 4,
        Destreza: 3,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 2,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Buffalo Punch, Spinning Back Fist, Triple Strike, Spinning Knuckle",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 3
    };
}

function RoninNaginata() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 3);
    const armas = [];
    armas[0] = "Naginata";
    armas[1] = "Kikko";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);

    return {
        Nome: "Ronin (naginata)",
        Estilo: "Sojutsu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Ex-Samurai",
        Cronica: "",
        Forca: 3,
        Destreza: 3,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 1,
        Labia: 1,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 1,
        Chute: 0,
        Bloqueio: 3,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Foot Sweep, Deflecting Weapon, Lunging Punch, Weapon Defense",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 3
    };
}

function Brutamonte() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 3);
    const armas = [];
    armas[0] = "Tetsu-bo Longo";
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

function Genin() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 2);
    tecnicas[1] = newCaracteristica("Arremesso", 2);
    const armas = [];
    armas[0] = "Kunai";
    armas[1] = "Shuriken";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Shinobi (Genin)",
        Estilo: "Ninjitsu",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Ninja",
        Cronica: "",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 1,
        Manha: 2,
        Labia: 2,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 0,
        Chute: 0,
        Bloqueio: 2,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Wall Spring, Kippup",
        Combos: "Bloqueio para Jumping Shuriken",
        Gloria: 0,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 7,
        Saude: 7,
        Divisao: "Duelistas",
        Posto: 2
    };
}

function Jonin() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 3);
    tecnicas[1] = newCaracteristica("To", 3);
    const armas = [];
    armas[0] = "Ninjato";
    armas[1] = "Shuriken";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);

    return {
        Nome: "Shinobi (Jonin)",
        Estilo: "Ninjitsu (Bukijutsu)",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Ninja",
        Cronica: "",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 0,
        Perspicacia: 2,
        Manha: 3,
        Labia: 2,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 2,
        Chute: 0,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 2,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Lunging Punch, Double Hit Punch, Speed Of The Mongoose",
        Combos: "Shuriken para Shuriken",
        Gloria: 0,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Duelistas",
        Posto: 3
    };
}

let npc;
if (getParameterByName('age') === 'yakuza') npc = Yakuza();
else if (getParameterByName('age') === 'yakuza-porrete') npc = YakuzaPorrete();
else if (getParameterByName('age') === 'ashigaru') npc = Ashigaru();
else if (getParameterByName('age') === 'agente-da-lei') npc = AgenteDaLei();
else if (getParameterByName('age') === 'agente-do-xogunato') npc = AgenteDoXogunato();
else if (getParameterByName('age') === 'samurai') npc = Samurai();
else if (getParameterByName('age') === 'samurai-arqueiro') npc = SamuraiArqueiro();
else if (getParameterByName('age') === 'samurai-nobre') npc = SamuraiNobre();
else if (getParameterByName('age') === 'assassino') npc = Assassino();
else if (getParameterByName('age') === 'infiltrado') npc = Infiltrado();
else if (getParameterByName('age') === 'espiao') npc = Espiao();
else if (getParameterByName('age') === 'ronin') npc = Ronin();
else if (getParameterByName('age') === 'ronin-zanbatou') npc = RoninZanbatou();
else if (getParameterByName('age') === 'ronin-naginata') npc = RoninNaginata();
else if (getParameterByName('age') === 'brutamonte') npc = Brutamonte();
else if (getParameterByName('age') === 'genin') npc = Genin();
else if (getParameterByName('age') === 'jonin') npc = Jonin();
else npc = Valentao();
npc = calcPC(npc);
