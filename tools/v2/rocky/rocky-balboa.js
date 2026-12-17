function RockyBalboa() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Fama", 4);
    antecedentes[3] = newCaracteristica("Arena", 2);
    antecedentes[4] = newCaracteristica("Sensei", 3);
    antecedentes[5] = newCaracteristica("Staff", 3);
    antecedentes[6] = newCaracteristica("Recursos", 3);

    const lutador = {
        Nome: "Rocky Balboa",
        Estilo: "Boxe",
        Escola: "Mighty Mick's Gym",
        Jogador: "NPC",
        Assinatura: "Ergue um dos braços, em dúvida, enquanto olha preocupado para o oponente caído",
        Conceito: "Lutador Profissional de Boxe",
        Cronica: "Rocky",
        Equipe: "Mighty Mick's Gym",
        Time: "Nenhum",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Lideranca: 2,
        Seguranca: 1,
        Sobrevivencia: 1,
        Furtividade: 1,
        Investigacao: 3,
        Medicina: 1,
        Arena: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 3,
        Foco: 2,
        ManobrasEspeciais: "Power Uppercut, Lunging Punch, Deflecting Punch, Punch Defense, Toughskin, Brain Cracker, Haymaker",
        Combos: "Bloqueio para Haymaker; Jab para Brain Cracker para Fierce; Deflecting Punch para Deflecting Punch para Haymaker; Punch Defense para Fierce; Punch Defense para Lunging Punch",
        Gloria: 7,
        Honra: 6,
        Chi: 4,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 5
    };
    return lutador;
}

let npc = RockyBalboa();
npc = calcPC(npc);
