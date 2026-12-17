function RickyConlan() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Staff", 4);
    antecedentes[2] = newCaracteristica("Recursos", 4);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Arena", 2);
    antecedentes[5] = newCaracteristica("Empresário", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    const lutador = {
        Nome: "Ricky Conlan",
        Estilo: "Boxe",
        Escola: "Academia profissional em Liverpool",
        Jogador: "NPC",
        Assinatura: "Zomba do adversário com um sorriso enquanto se exibe",
        Conceito: "Lutador Profissional de Boxe",
        Cronica: "Creed",
        Equipe: "Nenhuma",
        Time: "Nenhum",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 2,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 2,
        Labia: 2,
        LutaCega: 2,
        Lideranca: 2,
        Conducao: 1,
        Seguranca: 1,
        Sobrevivencia: 1,
        Furtividade: 2,
        Investigacao: 3,
        Computador: 2,
        Arena: 2,
        Estilos: 3,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 1,
        ManobrasEspeciais: "Power Uppercut, Head Butt, Deflecting Punch, Punch Defense, Brain Cracker, Turn Punch, Haymaker",
        Combos: "Jab para Strong para Turn Punch; Jab para Deflecting Punch para Haymaker; Brain Cracker para Turn Punch; Jab para Fierce para Haymaker",
        Gloria: 6,
        Honra: 5,
        Chi: 1,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 5
    };
    return lutador;
}

let npc = RickyConlan();
npc = calcPC(npc);
