function ChengFu() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Sensei", 4);

    return {
        Nome: "Cheng Fu",
        Estilo: "Kung Fu (Punho Bêbado)",
        Escola: "Hong Kong",
        Jogador: "NPC",
        Assinatura: "Bebe um gole de cachaça",
        Conceito: "Mestre Chinês",
        Cronica: "Double Dragon",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 6,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 5,
        Manha: 5,
        Labia: 5,
        LutaCega: 4,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 2,
        Investigacao: 4,
        Medicina: 4,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Double Hit Punch, Head Butt, Hundred Hand Slap, Rekka Ken, Monkey Grab Punch, Backflip Kick, Double Hit Kick, Flying Thrust Kick, Foot Sweep, Spinning Foot Sweep, Throw, Hair Throw, Drunken Monkey Roll, Jump, Kippup, Wall Spring, Musical Accompaniment",
        Combos: "Monkey Grab Punch para Double Hit Punch para Hundred Hand Slap, Hundred Hand Slap para Hundred Hand Slap para Flying Thrust Kick (Dizzy), Jumping Forward para Spinning Foot Sweep para Flying Thrust Kick (Dizzy), Drunken Monkey Roll para Hair Throw",
        Gloria: 6,
        Honra: 9,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(ChengFu());
