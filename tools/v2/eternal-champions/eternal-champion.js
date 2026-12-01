function EternalChampion() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Arena", 5);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 5);
    antecedentes[4] = newCaracteristica("Criatura Sobrenatural", 5);

    return {
        Nome: "Eternal Champion",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Cruza os braços",
        Conceito: "Guardião do Tempo",
        Cronica: "Eternal Champions",
        Forca: 6,
        Destreza: 6,
        Vigor: 7,
        Carisma: 4,
        Manipulacao: 6,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 5,
        Computador: 3,
        Investigacao: 0,
        Medicina: 4,
        Misterios: 5,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 5,
        ManobrasEspeciais: "Jump, Throw, Dragon Punch, Ghost Form, Dragon Kick, Spinning Foot Sweep, Diving Hawk, Lightning Leg, Brain Cracker, San He, Repeating Fireball, Psychokinetic Channeling, Ice Blast, Regeneration, Shrouded Moon, Reaping Palm, Fireball, Foot Sweep",
        Combos: "Ice Blast para Repeating Fireball (Dizzy), Bloqueio para Ghost Form para Regeneration, Bloqueio para Throw",
        Gloria: 7,
        Honra: 4,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10,
        Vitorias: 63,
        Derrotas: 2,
        Empates: 3,
        KOs: 47
    };
}

function DarkChampion() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Arena", 5);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 5);
    antecedentes[4] = newCaracteristica("Elemental (Todos)", 5);
    antecedentes[5] = newCaracteristica("Criatura Sobrenatural", 5);

    return {
        Nome: "Dark Champion",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Gargalhada maligna",
        Conceito: "Campeão das Trevas",
        Cronica: "Eternal Champions: Challenge from the Dark Side",
        Forca: 6,
        Destreza: 6,
        Vigor: 7,
        Carisma: 4,
        Manipulacao: 6,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 5,
        Computador: 3,
        Investigacao: 0,
        Medicina: 4,
        Misterios: 5,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 5,
        ManobrasEspeciais: "Jump, Throw, Tornado Throw, Ghost Form, Shockwave, Brain Cracker, San He, Fireball, Final Wave, Ice Blast, Improved Ice Blast, Shock Treatment, Lightning Bolt, Energy Ball, Sonic Hurricane, Heat Wave, Inferno Strike, Psychokinetic Channeling, Regeneration, Shrouded Moon, Reaping Palm, Foot Sweep",
        Combos: "Ice Blast para Lightning Bolt (Dizzy), Bloqueio para Ghost Form para Regeneration, Shockwave para Final Wave",
        Gloria: 7,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10,
        Vitorias: 63,
        Derrotas: 2,
        Empates: 3,
        KOs: 47
    };
}

const npc = calcPC(getParameterByName('age') === 'dark' ? DarkChampion() : EternalChampion());
