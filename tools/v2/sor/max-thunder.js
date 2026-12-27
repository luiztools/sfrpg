function MaxThunder() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Max Thunder",
        Estilo: "Wrestling",
        Escola: "Ringues de luta-livre profissional",
        Jogador: "NPC",
        Assinatura: "Ergue os braços e grita",
        Conceito: "Lutador de luta-livre profissional",
        Cronica: "Streets of Rage 2",
        Time: "Streets of Rage",
        Forca: 5,
        Destreza: 3,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 0,
        Labia: 2,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Head Butt, Knee Basher, Suplex, Sleeper, Hyper Tackle, Throw",
        Combos: "Knee Basher para Head Butt",
        Gloria: 2,
        Honra: 2,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 13,
        Divisao: "Livre",
        Posto: 4
    };
}

function MaxSoR4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Fama", 5);
    antecedentes[2] = newCaracteristica("Recursos", 4);

    return {
        Nome: "Max Thunder",
        Estilo: "Wrestling",
        Escola: "Ringues de luta-livre profissional",
        Jogador: "NPC",
        Assinatura: "Ergue os braços e grita",
        Conceito: "Lutador aposentado, hipnotizado pelos gêmeos Y",
        Cronica: "Streets of Rage 4",
        Time: "Streets of Rage",
        Forca: 5,
        Destreza: 3,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 1,
        Labia: 4,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 5,
        Computador: 0,
        Investigacao: 0,
        Medicina: 2,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Head Butt, Knee Basher, Suplex, Sleeper, Hyper Tackle, Throw, Spinning Clothesline, Bear Hug, Back Breaker, Grappling Defense, Jump, Dive Kick, Wall Spring",
        Combos: "Knee Basher para Head Butt, Bloqueio para Head Butt, Strong para Spinning Clothesline",
        Gloria: 2,
        Honra: 2,
        Chi: 1,
        ForcaVontade: 9,
        Saude: 16,
        Divisao: "Livre",
        Posto: 5
    };
}

let npc;
if (getParameterByName('age') === 'sor4')
    npc = MaxSoR4();
else
    npc = MaxThunder();

npc = calcPC(npc);
