function Dan() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Arena", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    antecedentes[4] = newCaracteristica("Fúria Assassina (SnH)", 1);

    const talentos = [];
    talentos[0] = newCaracteristica("Instrução", 1);

    const dan = {
        Nome: "Dan Hibiki",
        Estilo: "Karatê Shotokan",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Ironiza o oponente",
        Conceito: "Lutador Vingativo",
        Cronica: "Street Fighter 5",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 1,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 0,
        Perspicacia: 2,
        Manha: 2,
        Labia: 3,
        NovosTalentos: talentos,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Jump, Foot Sweep, Throw, Air Throw, Power Uppercut, Dragon Punch, Dankukyaku, Energy Ball, Triple Strike",
        Combos: "Power Uppercut para Dragon Punch (dizzy), Power Uppercut para Energy Ball (dizzy), Energy Ball para Dankukyaku",
        Gloria: 2,
        Honra: 6,
        Chi: 5,
        ForcaVontade: 7,
        Saude: 17,
        Divisao: "Estilo Livre",
        Posto: 6
    };
    return dan;
}

let npc;
npc = Dan();
npc = calcPC(npc);