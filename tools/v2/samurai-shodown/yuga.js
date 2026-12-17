function Yuga() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Arena", 5);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Recursos", 5);

    return {
        Nome: "Yuga",
        Estilo: "Soul Power",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Gargalhada demoníaca e Chamas.",
        Conceito: "Manifestação de Makai, Feiticeiro(a)",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 7,
        Manipulacao: 7,
        Aparencia: 5,
        Percepcao: 7,
        Inteligencia: 8,
        Raciocinio: 7,
        Prontidao: 5,
        Interrogacao: 5,
        Intimidacao: 5,
        Perspicacia: 7,
        Manha: 2,
        Labia: 7,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 7,
        Seguranca: 3,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 7,
        Misterios: 7,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 7,
        Apresamento: 4,
        Esportes: 7,
        Foco: 8,
        ManobrasEspeciais: "Jump, Kippup, Fireball, Improved Fireball, Inferno Strike, Yoga Teleport, Levitation, Air Throw, Missile Reflection, Energy Reflection, Shock Treatment, Psychic Vise, Mind Control, Psychic Rage, Blind, Extendible Limbs, Psycho Shield, Regeneration, Balance, Flight, Telepathy, Mind Reading, Cobra Charm, Entrancing Cobra, Deaths Visage, Sakki, Ghost Form, San He, Head Butt, Buffalo Punch, Throw",
        Combos: "Fierce para Head Butt, Buffalo Punch para Throw, Fierce para Fierce (Dizzy)",
        Gloria: 10,
        Honra: 1,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10
    };
}

function Gandara() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Criatura Sobrenatural", 3);

    return {
        Nome: "Gandara",
        Estilo: "Jeet Kune Dô",
        Escola: "Força bruta",
        Jogador: "NPC",
        Assinatura: "Gargalhada demoníaca e Chamas.",
        Conceito: "Manifestação de Makai, Feiticeiro(a)",
        Cronica: "Samurai Shodown",
        Forca: 8,
        Destreza: 2,
        Vigor: 7,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 1,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 0,
        Bloqueio: 0,
        Apresamento: 3,
        Esportes: 2,
        Foco: 3,
        ManobrasEspeciais: "Bite, Buffalo Punch, Head Bite, Air Smash, Toughskin, Head Butt, Bear Hug, Throw",
        Combos: "Fierce para Head Butt, Buffalo Punch para Throw, Fierce para Fierce (Dizzy)",
        Gloria: 3,
        Honra: 0,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 4
    };
}

let npc;
if (getParameterByName('age') === 'gandara') npc = Gandara();
else npc = Yuga();
npc = calcPC(npc);
