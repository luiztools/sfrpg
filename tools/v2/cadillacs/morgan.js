function Morgan() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Recursos", 2);
    antecedentes[2] = newCaracteristica("Fama", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 5);

    const armas = [];
    armas[0] = "Uzi";

    return {
        Nome: "Morgan",
        Estilo: "Jeet Kune Dô",
        Escola: "Mercadores Negros",
        Jogador: "NPC",
        Assinatura: "Atira para o alto",
        Conceito: "Braço direito do Dr. Fessenden",
        Cronica: "Cadillacs & Dinossauros",
        Equipe: "Mercadores Negros",
        Time: "Mercadores Negros",
        Forca: 2,
        Destreza: 5,
        Vigor: 3,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 2,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 1,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 0,
        Esportes: 5,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Kippup, Jump, Foot Sweep, Backflip, Light Feet, Wall Spring, Punch Defense, Rolling Attack, Musical Accompaniment, Jumping Shoulder Butt",
        Combos: "Movimento para Uzi (Dizzy)",
        Gloria: 4,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

function Morgue() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Recursos", 2);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Híbrido Animal", 5);

    return {
        Nome: "Morgue",
        Estilo: "Jeet Kune Dô",
        Escola: "Mercadores Negros",
        Jogador: "NPC",
        Assinatura: "Atira para o alto",
        Conceito: "Híbrido dinossauro (paquicefalossauro)",
        Cronica: "Cadillacs & Dinossauros",
        Equipe: "Mercadores Negros",
        Time: "Mercadores Negros",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 2,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 2,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 5,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 1,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 0,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Head Butt, Head Butt Hold, Hyper Tackle, Claw",
        Combos: "",
        Gloria: 4,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 2,
        Saude: 18,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc;
const age = getParameterByName('age');
if (age === 'morgan') npc = Morgan();
else if (age === 'morgue') npc = Morgue();
else npc = Morgan();
npc = calcPC(npc);
