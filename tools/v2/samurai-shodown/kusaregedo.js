function Kusaregedo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 5);
    antecedentes[1] = newCaracteristica("Mascote", 4);

    return {
        Nome: "Kusaregedo",
        Estilo: "Jeet Kune Dô",
        Escola: "Apetite",
        Jogador: "NPC",
        Assinatura: "“Bom apetite hehehe”",
        Conceito: "Yokai Gaki",
        Cronica: "Samurai Shodown",
        Forca: 7,
        Destreza: 2,
        Vigor: 7,
        Carisma: 4,
        Manipulacao: 1,
        Aparencia: 4,
        Percepcao: 6,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 6,
        Perspicacia: 2,
        Manha: 2,
        Labia: 2,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 4,
        Misterios: 6,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 6,
        Esportes: 3,
        Foco: 6,
        ManobrasEspeciais: "Head Bite, Tearing Bite, Ripping Bite, Bite, Air Smash, Leech, Regeneration, Claw, Jump, Sonic Boom, Stomach Pump, Head Butt, Shock Treatment, Drunken Monkey Roll, Acid Breath, Entrancing Cobra",
        Combos: "Claw para Head Butt para Entrancing Cobra, Drunken Monkey Roll para Ripping Bite para Tearing Bite, Bite para Shock Treatment para Claw (Dizzy), Sonic Boom para Jumping Claw para Stomach Pump",
        Gloria: 7,
        Honra: 3,
        Chi: 9,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = Kusaregedo();
npc = calcPC(npc);
