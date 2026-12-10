function LotusMaster() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 5);
    antecedentes[1] = newCaracteristica("Fama", 4);
    antecedentes[2] = newCaracteristica("Recursos", 5);
    antecedentes[3] = newCaracteristica("Staff", 5);

    return {
        Nome: "Lotus Master",
        Estilo: "Kung Fu (Dragão)",
        Escola: "Seita do Lótus Branco",
        Jogador: "NPC",
        Assinatura: "Chamas explosivas",
        Conceito: "Líder da Seita do Lótus Branco",
        Cronica: "Martial Masters",
        Equipe: "Seita do Lótus Branco",
        Time: "Seita do Lótus Branco",
        Forca: 6,
        Destreza: 6,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 6,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 4,
        Interrogacao: 5,
        Intimidacao: 6,
        Perspicacia: 6,
        Manha: 3,
        Labia: 6,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 5,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 6,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 5,
        Bloqueio: 6,
        Apresamento: 5,
        Esportes: 6,
        Foco: 6,
        ManobrasEspeciais: "Blind, Choke Throw, Fireball, Flying Head Butt, Flying Heel Stomp, Flying Punch, Forward Slide Kick, Hyper Fist, Improved Fireball, Inferno Strike, Jump, Knife Hand Strike, Maka Wara, Power Uppercut, Regeneration, Shockwave",
        Combos: "Flying Heel Stomp para Hyper Fist para Shockwave (Dizzy), Blind para Improved Fireball para Inferno Strike (Dizzy)",
        Gloria: 10,
        Honra: 3,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10
    };
}

function TrueLotusMaster() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 5);
    antecedentes[1] = newCaracteristica("Fama", 4);
    antecedentes[2] = newCaracteristica("Recursos", 5);
    antecedentes[3] = newCaracteristica("Staff", 5);
    antecedentes[4] = newCaracteristica("Elemental (Fogo)", 5);

    return {
        Nome: "True Lotus Master",
        Estilo: "Kung Fu (Dragão)",
        Escola: "Seita do Lótus Branco",
        Jogador: "NPC",
        Assinatura: "Chamas explosivas",
        Conceito: "Verdadeiro líder da Seita do Lótus Branco",
        Cronica: "Martial Masters",
        Equipe: "Seita do Lótus Branco",
        Time: "Seita do Lótus Branco",
        Forca: 7,
        Destreza: 7,
        Vigor: 7,
        Carisma: 3,
        Manipulacao: 6,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 6,
        Raciocinio: 7,
        Prontidao: 4,
        Interrogacao: 5,
        Intimidacao: 6,
        Perspicacia: 6,
        Manha: 3,
        Labia: 6,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 5,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 6,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 7,
        Chute: 5,
        Bloqueio: 7,
        Apresamento: 5,
        Esportes: 6,
        Foco: 7,
        ManobrasEspeciais: "Blind, Choke Throw, Final Wave, Fire Strike, Fireball, Flaming Fist, Flying Head Butt, Flying Heel Stomp, Flying Punch, Forward Slide Kick, Ground Fireball, Hyper Fist, Improved Fireball, Inferno Strike, Jump, Knife Hand Strike, Levitation, Maka Wara, Power Uppercut, Push Body, Regeneration, Repeating Fireball, Shockwave",
        Combos: "Flying Heel Stomp para Hyper Fist para Shockwave (Dizzy), Blind para Improved Fireball para Inferno Strike (Dizzy)",
        Gloria: 10,
        Honra: 3,
        Chi: 12,
        ForcaVontade: 12,
        Saude: 25,
        Divisao: "Livre",
        Posto: 10
    };
}

const npc = calcPC(getParameterByName('age') === 'true-lotus' ? TrueLotusMaster() : LotusMaster());
