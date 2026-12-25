function ChinSinmei() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Chin Sinmei",
        Estilo: "Tai Chi Chuan",
        Escola: "Mestres na China",
        Jogador: "NPC",
        Assinatura: "Aperta a cabeça com as duas mãos",
        Conceito: "Mestre de Tai Chi Chuan, irmão de Seimei e Taimei",
        Cronica: "Double Dragon III (1990)",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 3,
        Foco: 2,
        ManobrasEspeciais: "Ear Pop, Head Butt, Throw, Back Roll Throw, Suplex, Foot Sweep, Jump",
        Combos: "Foot Sweep para Ear Pop, Throw para Back Roll Throw",
        Gloria: 3,
        Honra: 4,
        Chi: 7,
        ForcaVontade: 6,
        Saude: 18,
        Divisao: "Livre",
        Posto: 5
    };
}

function ChinSeimei() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Aliados", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 4);

    const armas = [];
    armas[0] = "Bagh Nakh";

    return {
        Nome: "Chin Seimei",
        Estilo: "Tai Chi Chuan",
        Escola: "Mestre na China",
        Jogador: "NPC",
        Assinatura: "Palmadas poderosas",
        Conceito: "Mestre de Tai Chi Chuan",
        Cronica: "Double Dragon III (NES, 1991)",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 1,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Reaping Palm, Hurricane Kick, Foot Sweep, Throw, Jump",
        Combos: "Reaping Palm para Foot Sweep, Jump para Hurricane Kick",
        Gloria: 4,
        Honra: 4,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 6
    };
}

function ChinTaimei() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Aliados", 2);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Recursos", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 3);

    const armas = [];
    armas[0] = "Bastão Curto";

    return {
        Nome: "Chin Taimei",
        Estilo: "Kung Fu (Bojutsu)",
        Escola: "Mestre na China",
        Jogador: "NPC",
        Assinatura: "Gira e chuta",
        Conceito: "Mestre de Kung Fu dos Shadow Warriors",
        Cronica: "Double Dragon 2",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 3,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 1,
        Labia: 1,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 1,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Double Hit Kick, Flying Kick, Dive Kick, Spinning Back Fist, Foot Sweep, Jump",
        Combos: "Jump para Flying Kick, Double Hit Kick para Spinning Back Fist, Foot Sweep para Double Hit Kick",
        Gloria: 3,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 5,
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 5
    };
}

let npc;
const age = getParameterByName('age');
if (age === 'seimei')
    npc = ChinSeimei();
else if (age === 'taimei')
    npc = ChinTaimei();
else
    npc = ChinSinmei();

npc = calcPC(npc);
