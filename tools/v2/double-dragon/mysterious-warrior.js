function MysteriousWarrior() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Recursos", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);

    return {
        Nome: "Raymond Cromwell",
        Estilo: "Soul Power",
        Escola: "Gensatsuken",
        Jogador: "NPC",
        Assinatura: "Cria ilusões e invoca o Doppelganger",
        Conceito: "Sucessor do Gensatsuken",
        Cronica: "Double Dragon II (NES, 1990)",
        Equipe: "Shadow Warriors",
        Time: "Five Emperors",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 2,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 4,
        Foco: 5,
        ManobrasEspeciais: "Ashura Senku, Soul Illusion, Fireball, Mind Control, Dragon Punch, Hurricane Kick, Flying Kick, Double Hit Kick, Elbow Smash, Foot Sweep, Jump",
        Combos: "Jump para Flying Kick, Double Hit Kick para Hurricane Kick, Fireball para Fireball",
        Gloria: 4,
        Honra: 3,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 19,
        Divisao: "Livre",
        Posto: 8
    };
}

function Doppelganger() {
    const antecedentes = [];

    return {
        Nome: "Doppelganger",
        Estilo: "Jeet Kune Dô",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Variável",
        Conceito: "Sombra invocada pelo Mysterious Warrior",
        Cronica: "Double Dragon II (1988)",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 0,
        Manipulacao: 0,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 5,
        ManobrasEspeciais: "",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc;
const age = getParameterByName('age');
if (age === 'doppelganger')
    npc = Doppelganger();
else
    npc = MysteriousWarrior();

npc = calcPC(npc);
