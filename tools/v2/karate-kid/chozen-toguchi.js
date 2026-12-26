function ChozenToguchiKarateKid() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 4);
    const armas = ["Sai"];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Chozen Toguchi",
        Estilo: "Karatê Rindoukan",
        Escola: "Dojô Toguchi, em Okinawa",
        Jogador: "NPC",
        Assinatura: "Ajeita a faixa e encara o oponente",
        Conceito: "Rival implacável",
        Cronica: "Karatê Kid II",
        Equipe: "Dojô Toguchi",
        Time: "Dojô Toguchi",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 2,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 4,
        Foco: 1,
        ManobrasEspeciais: "Jump, Foot Sweep, Power Uppercut, Knife Hand Strike, Ax Kick, Punch Defense, Kick Defense, Haymaker",
        Combos: "Foot Sweep para Ax Kick (Dizzy), Haymaker para Knife Hand Strike",
        Gloria: 4,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Tradicional",
        Posto: 5
    };
}

function ChozenToguchiCobraKai() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 4);
    const armas = ["Sai"];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Chozen Toguchi",
        Estilo: "Karatê Rindoukan",
        Escola: "Miyagi-Dô de Okinawa",
        Jogador: "NPC",
        Assinatura: "Ajeita a faixa e encara o oponente",
        Conceito: "Sensei redimido",
        Cronica: "Cobra Kai",
        Equipe: "Miyagi-Dô",
        Time: "Miyagi-Dô",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 1,
        Labia: 2,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 1,
        Estilos: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 5,
        Foco: 4,
        ManobrasEspeciais: "Jump, Foot Sweep, Power Uppercut, Knife Hand Strike, Ax Kick, Punch Defense, Kick Defense, Deflecting Punch, Haymaker, Maka Wara, Double Hit Kick, Throw, Chi Kun Healing, Dim Mak",
        Combos: "Foot Sweep para Ax Kick (Dizzy), Deflecting Punch para Knife Hand Strike, Kick Defense para Double Hit Kick",
        Gloria: 4,
        Honra: 4,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 7
    };
}

let npc;
if (getParameterByName('age') === 'ck') npc = ChozenToguchiCobraKai();
else npc = ChozenToguchiKarateKid();
npc = calcPC(npc);
