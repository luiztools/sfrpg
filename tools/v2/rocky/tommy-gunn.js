function TommyGunn() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Staff", 3);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Empresário", 3);

    const lutador = {
        Nome: "Tommy Gunn",
        Estilo: "Boxe",
        Escola: "Academia profissional em Oklahoma",
        Jogador: "NPC",
        Assinatura: "Provoca o adversário a brigar em qualquer hora e lugar",
        Conceito: "Lutador Profissional de Boxe",
        Cronica: "Rocky V",
        Equipe: "Nenhuma",
        Time: "Nenhum",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 2,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 2,
        Labia: 1,
        LutaCega: 2,
        Lideranca: 1,
        Conducao: 2,
        Seguranca: 2,
        Sobrevivencia: 1,
        Furtividade: 2,
        Investigacao: 2,
        Arena: 3,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Jump, Power Uppercut, Lunging Punch, Deflecting Punch, Punch Defense, Brain Cracker, Haymaker, Widowmaker",
        Combos: "Bloqueio para Haymaker; Jab para Brain Cracker para Fierce; Deflecting Punch para Deflecting Punch para Haymaker; Punch Defense para Fierce; Punch Defense para Brain Cracker",
        Gloria: 5,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 13,
        Divisao: "Tradicional",
        Posto: 4
    };
    return lutador;
}

let npc = TommyGunn();
npc = calcPC(npc);
