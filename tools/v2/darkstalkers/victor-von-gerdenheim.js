function VictorDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 4);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Recursos", 1);
    antecedentes[4] = newCaracteristica("Contatos", 4);
    
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 2);

    return {
        Nome: "Victor von Gerdenheim",
        Estilo: "Wrestling",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Eletricidade percorrendo",
        Conceito: "Construto",
        Cronica: "Darkstalkers",
        Forca: 8,
        Destreza: 3,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 1,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 3,
        Manha: 2,
        Labia: 1,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 5,
        Arena: 2,
        Computador: 2,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 2,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
        Soco: 5,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Shock Treatment, Double Hit Kick, Dashing Punch, Air Throw, Power Uppercut, Spinning Back Fist, Wounded Knee, Foot Sweep, Psychokinetic Channeling, Power Up, Power Bomb, Spinning Clothesline, Flying Knee Thrust, Head Butt, Elemental Rage, Storm Hammer, Shockwave",
        Combos: "Forward para Fierce para Power Uppercut (Dizzy); Wounded Knee para Dashing Punch para Elemental Rage; Spinning Back Fist para Shock Treatment; Jab para Forward para Elemental Rage",
        Gloria: 4,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

const npc = calcPC(VictorDS());