function Geegus() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Cibernético", 5);
    antecedentes[2] = newCaracteristica("Fama", 3);

    return {
        Nome: "Geegus",
        Estilo: "Jeet Kune Dô",
        Jogador: "NPC",
        Assinatura: "Assume a forma do adversário",
        Conceito: "Alienígena de metal líquido",
        Cronica: "World Heroes",
        Forca: 4,
        Destreza: 4,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 0,
        Labia: 1,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Dragon Kick, Power Uppercut, Dragon Punch, Extendible Limbs, Fireball, Hurricane Kick, Jump, Kippup, Metamorphose, Spinning Clothesline, Throw, Toughskin",
        Combos: "Jumping Fierce para Fierce para Dragon Punch (Dizzy), Fireball para Hurricane Kick, Jumping Roundhouse para Dragon Kick (Dizzy)",
        Gloria: 5,
        Honra: 0,
        Chi: 7,
        ForcaVontade: 6,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 7
    };
}

function NeoGeegus() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Cibernético", 5);
    antecedentes[2] = newCaracteristica("Fama", 3);

    return {
        Nome: "Neo Geegus",
        Estilo: "Jeet Kune Dô",
        Jogador: "NPC",
        Assinatura: "Assume a forma do adversário",
        Conceito: "Alienígena de metal líquido",
        Cronica: "World Heroes 2",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 0,
        Labia: 1,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 0,
        ManobrasEspeciais: "Dragon Kick, Power Uppercut, Dragon Punch, Elemental Explosion, Extendible Limbs, Fireball, Hurricane Kick, Jump, Kippup, Metamorphose, Regeneration, Spinning Clothesline, Throw, Toughskin",
        Combos: "Jumping Fierce para Fierce para Dragon Punch (Dizzy), Fireball para Hurricane Kick, Jumping Roundhouse para Dragon Kick (Dizzy), Fierce para Elemental Explosion",
        Gloria: 6,
        Honra: 0,
        Chi: 7,
        ForcaVontade: 8,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
if (getParameterByName('age') === 'neo') npc = NeoGeegus();
else npc = Geegus();
npc = calcPC(npc);
