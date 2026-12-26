function Hong() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Aliados", 2);
    antecedentes[4] = newCaracteristica("Arena", 2);

    return {
        Nome: "Hong",
        Estilo: "Kung Fu",
        Escola: "Taikyoku Kongou Ken",
        Jogador: "NPC",
        Assinatura: "Giro borboleta",
        Conceito: "Mestre de Kung Fu de Chinatown",
        Cronica: "Double Dragon Advance",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 2,
        Labia: 1,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 5,
        Foco: 2,
        ManobrasEspeciais: "Hurricane Kick, Flying Kick, Foot Sweep, Backflip, Jump",
        Combos: "Jump para Flying Kick, Foot Sweep para Hurricane Kick, Jump para Hurricane Kick",
        Gloria: 4,
        Honra: 2,
        Chi: 5,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Livre",
        Posto: 4
    };
}

function Huang() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Aliados", 2);
    antecedentes[4] = newCaracteristica("Arena", 2);

    return {
        Nome: "Huang",
        Estilo: "Kung Fu",
        Escola: "Taikyoku Kongou Ken",
        Jogador: "NPC",
        Assinatura: "Golpes de palma do tigre",
        Conceito: "Mestre de Kung Fu de Chinatown",
        Cronica: "Double Dragon Advance",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 2,
        Labia: 1,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 5,
        Foco: 2,
        ManobrasEspeciais: "Hurricane Kick, Hundred Hand Slap, Foot Sweep, Backflip, Jump",
        Combos: "Foot Sweep para Hundred Hand Slap, Jump para Hurricane Kick",
        Gloria: 4,
        Honra: 2,
        Chi: 5,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Livre",
        Posto: 4
    };
}

let npc;
const age = getParameterByName('age');
if (age === 'huang')
    npc = Huang();
else
    npc = Hong();

npc = calcPC(npc);
