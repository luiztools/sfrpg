function BillyLee() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Recursos", 3);
    antecedentes[5] = newCaracteristica("Sensei", 4);

    return {
        Nome: "Billy Lee",
        Estilo: "Karatê Shotokan",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Olhar determinado",
        Conceito: "Gêmeo de Azul",
        Cronica: "Double Dragon",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 3,
        Labia: 3,
        LutaCega: 4,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 2,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 4,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        ManobrasEspeciais: "Double Hit Punch, Power Uppercut, Dragon Punch, Dashing Punch, Flaming Dragon Punch, Triple Strike, Double Hit Kick, Air Hurricane Kick, Hurricane Kick, Foot Sweep, Spinning Foot Sweep, Maka Wara, Throw, Back Roll Throw, Jump, Kippup, Fireball, Improved Fireball",
        Combos: "Dashing Punch para Dashing Punch para Dashing Punch (Dizzy), Double Hit Punch para Foot Sweep para Dashing Punch (Dizzy), Jumping Forward para Foot Sweep para Dragon Punch (Dizzy), Improved Fireball para Flaming Dragon Punch (Dizzy)",
        Gloria: 8,
        Honra: 10,
        Chi: 9,
        ForcaVontade: 9,
        Saude: 18,
        Divisao: "Livre",
        Posto: 9
    };
}

function BillyLee87() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);

    return {
        Nome: "Billy Lee",
        Estilo: "Karatê Shotokan",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Olhar determinado",
        Conceito: "Gêmeo de Azul",
        Cronica: "Double Dragon (1987)",
        Forca: 4,
        Destreza: 5,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Elbow Smash, Flying Kick, Hurricane Kick, Foot Sweep, Throw, Jump",
        Combos: "Jump para Flying Kick, Elbow Smash para Foot Sweep",
        Gloria: 3,
        Honra: 5,
        Chi: 3,
        ForcaVontade: 5,
        Saude: 13,
        Divisao: "Livre",
        Posto: 4
    };
}

let npc;
const age = getParameterByName('age');
if (age === 'dd87')
    npc = BillyLee87();
else
    npc = BillyLee();

npc = calcPC(npc);
