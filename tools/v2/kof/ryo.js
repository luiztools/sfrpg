function RyoKoF() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Sensei", 3);
    antecedentes[3] = newCaracteristica("Mascote", 1);
    antecedentes[4] = newCaracteristica("Fama", 3);

    const personagem = {
        Nome: "Ryo Sakazaki",
        Estilo: "Karatê Rindoukan",
        Escola: "Dojô Sakazaki",
        Jogador: "NPC",
        Assinatura: "Cumprimento oriental",
        Conceito: "Estudante",
        Cronica: "King of Fighters",
        Equipe: "Clã Sakazaki",
        Time: "Art of Fighting Team",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 1,
        Labia: 1,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 3,
        Foco: 5,
        ManobrasEspeciais: "Punch Defense, Kick Defense, Hyper Fist, Power Uppercut, Throw, Fireball, Dragon Punch, Jump, Kippup, Hurricane Kick, Flying Fireball, Breakfall, Tameshiwari, Foot Sweep, Improved Fireball, Triple Strike",
        Combos: "Power Uppercut para Fireball; Foot Sweep para Throw para Improved Fireball (Dizzy); Power Uppercut para Dragon Punch; Short para Short para Foot Sweep (Dizzy); Jab para Strong para Power Uppercut (Dizzy); Movimento para Hyper Fist para Dragon Punch (dizzy); Bloqueio para Improved Fireball; Bloqueio para Hyper Fist; Bloqueio para Dragon Punch",
        Gloria: 6,
        Honra: 9,
        Chi: 8,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9
    };
    return personagem;
}

function RyoAoF() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Sensei", 3);
    antecedentes[3] = newCaracteristica("Mascote", 1);
    antecedentes[4] = newCaracteristica("Fama", 2);

    const personagem = {
        Nome: "Ryo Sakazaki",
        Estilo: "Karatê Rindoukan",
        Escola: "Dojô Sakazaki",
        Jogador: "NPC",
        Assinatura: "Cumprimento oriental",
        Conceito: "Estudante",
        Cronica: "Art of Fighting",
        Equipe: "Clã Sakazaki",
        Time: "Art of Fighting Team",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 1,
        Labia: 1,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 3,
        Foco: 5,
        ManobrasEspeciais: "Punch Defense, Kick Defense, Hyper Fist, Power Uppercut, Throw, Fireball, Dragon Punch, Jump, Kippup, Hurricane Kick, Flying Fireball, Breakfall, Tameshiwari, Foot Sweep, Improved Fireball, Triple Strike",
        Combos: "Power Uppercut para Fireball; Foot Sweep para Throw para Improved Fireball (Dizzy); Power Uppercut para Dragon Punch; Short para Short para Foot Sweep (Dizzy); Jab para Strong para Power Uppercut (Dizzy); Movimento para Hyper Fist para Dragon Punch (dizzy)",
        Gloria: 5,
        Honra: 8,
        Chi: 7,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Livre",
        Posto: 8
    };
    return personagem;
}

let npc;
if (getParameterByName('age') === 'aof')
    npc = RyoAoF();
else
    npc = RyoKoF();

npc = calcPC(npc);