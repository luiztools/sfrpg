function Escorpiao() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 2);
    antecedentes[1] = newCaracteristica("Recursos", 4);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Arena", 2);
    antecedentes[4] = newCaracteristica("Aliados", 3);

    return {
        Nome: "Escorpião",
        Estilo: "Kung Fu (Escorpião)",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Saudação ocidental",
        Conceito: "Bon-vivant",
        Cronica: "Martial Masters",
        Equipe: "Seita do Lótus Branco",
        Time: "Seita do Lótus Branco",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 5,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 4,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 5,
        Labia: 5,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 4,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 5,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 3,
        ManobrasEspeciais: "Backflip, Cobra Charm, Double Hit Kick, Foot Sweep, Handstand Kick, Jump, Kick Defense, Kippup, Lightning Leg, Spinning Back Fist, Spinning Foot Sweep, Throw, Tumbling Attack, Wall Spring",
        Combos: "Double Hit Kick para Handstand Kick para Lightning Leg (Dizzy), Wall Spring para Tumbling Attack para Spinning Foot Sweep (Dizzy)",
        Gloria: 7,
        Honra: 3,
        Chi: 5,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(Escorpiao());
