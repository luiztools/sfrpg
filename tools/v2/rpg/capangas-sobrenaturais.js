function Stoneman() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 2);
    antecedentes[1] = newCaracteristica("Aliados", 1);

    return {
        Nome: "Stoneman",
        Estilo: "Briga",
        Escola: "Guardião das Pedras",
        Jogador: "NPC",
        Assinatura: "Dispara os punhos de pedra",
        Conceito: "Guardião de pedra da pirâmide",
        Cronica: "Double Dragon III (1990)",
        Forca: 4,
        Destreza: 3,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 1,
        Aparencia: 1,
        Percepcao: 2,
        Inteligencia: 1,
        Raciocinio: 1,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 0,
        Labia: 0,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Power Uppercut, Jump",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 3,
        Saude: 8,
        Divisao: "Livre",
        Posto: 1
    };
}

function Woodman() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 2);
    antecedentes[1] = newCaracteristica("Aliados", 1);

    return {
        Nome: "Woodman",
        Estilo: "Briga",
        Escola: "Guardião das Pedras",
        Jogador: "NPC",
        Assinatura: "Braços de cipó",
        Conceito: "Criatura da floresta encantada",
        Cronica: "Double Dragon III (1990)",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 1,
        Manipulacao: 1,
        Aparencia: 1,
        Percepcao: 2,
        Inteligencia: 1,
        Raciocinio: 1,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 0,
        Manha: 0,
        Labia: 0,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 2,
        Foco: 4,
        ManobrasEspeciais: "Extendible Limbs, Foot Sweep, Jump",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 3,
        Saude: 8,
        Divisao: "Livre",
        Posto: 1
    };
}

function Mummy() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 3);
    antecedentes[1] = newCaracteristica("Aliados", 2);

    return {
        Nome: "Mummy",
        Estilo: "Briga",
        Escola: "Tumba",
        Jogador: "NPC",
        Assinatura: "Agarra com as faixas",
        Conceito: "Múmia guardiã da tumba",
        Cronica: "Double Dragon III (1990)",
        Forca: 6,
        Destreza: 3,
        Vigor: 6,
        Carisma: 1,
        Manipulacao: 1,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 0,
        Manha: 0,
        Labia: 0,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 3,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 6,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Claw, Bear Hug, Choke Throw, Throw, Suplex, Pile Driver, Siberian Bear Crusher, Back Breaker, Neck Choke, Jump",
        Combos: "Throw para Bear Hug, Suplex para Pile Driver",
        Gloria: 0,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 7
    };
}

let npc;
const age = getParameterByName('age');
if (age === 'woodman')
    npc = Woodman();
else if (age === 'mummy')
    npc = Mummy();
else
    npc = Stoneman();

npc = calcPC(npc);
