function AkiraYuki() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Arena", 3);
    antecedentes[4] = newCaracteristica("Sensei", 5);

    return {
        Nome: "Akira Yuki",
        Estilo: "Karatê Shotokan",
        Escola: "Dojô tradicional Yuki Budokan",
        Jogador: "NPC",
        Assinatura: "Mesura honrosa formal",
        Conceito: "Instrutor de Bajiquan",
        Cronica: "Virtua Fighter 5R",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 1,
        Labia: 2,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 4,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Jump, Kippup, Throw, Power Uppercut, Double Hit Punch, Jumping Shoulder Butt, Lunging Punch, Back Roll Throw, Elbow Smash, Flying Knee Thrust, Double Dread Kick, Foot Sweep, Punch Defense, Stunning Shout",
        Combos: "Double Hit Punch para Jumping Shoulder Butt (Dizzy), Bloqueio para Back Roll Throw, Lunging Punch para Fierce para Fierce (Dizzy), Flying Knee Thrust para Double Dread Kick para Foot Sweep",
        Gloria: 5,
        Honra: 6,
        Chi: 4,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

let npc = AkiraYuki();
npc = calcPC(npc);
