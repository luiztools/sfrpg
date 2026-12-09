function PaiChan() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Fama", 4);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Arena", 2);

    return {
        Nome: "Pai Chan",
        Estilo: "Kung Fu",
        Escola: "Dojô familiar",
        Jogador: "NPC",
        Assinatura: "Faz uma reverência",
        Conceito: "Atriz de filmes de artes marciais",
        Cronica: "Virtua Fighter 5R",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 3,
        Labia: 4,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 4,
        Seguranca: 3,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 4,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 3,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 5,
        Foco: 0,
        ManobrasEspeciais: "Jump, Kippup, Throw, Backflip Kick, Rekka Ken, Foot Sweep, Double Hit Kick, Power Uppercut, Ax Kick, Monkey Grab Punch, Hair Throw, Forward Flip Knee, Suplex, Deflecting Punch, Punch Defense, Esquives",
        Combos: "Strong para Forward para Ax Kick (Dizzy), Monkey Grab Punch para Forward Flip Knee para Rekka Ken, Deflecting Punch para Backflip Kick para Foot Sweep, Jab para Strong para Rekka Ken (Dizzy), Esquives para Ax Kick para Rekka Ken",
        Gloria: 5,
        Honra: 5,
        Chi: 4,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

let npc = PaiChan();
npc = calcPC(npc);
