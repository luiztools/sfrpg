function AdonisCreed() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Staff", 3);
    antecedentes[3] = newCaracteristica("Recursos", 4);
    antecedentes[4] = newCaracteristica("Fama", 3);
    antecedentes[5] = newCaracteristica("Sensei", 3);
    antecedentes[6] = newCaracteristica("Empresário", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);
    conhecimentos[1] = newCaracteristica("Finanças", 2);

    const lutador = {
        Nome: "Adonis Creed",
        Estilo: "Boxe",
        Escola: "Academia profissional na Filadélfia",
        Jogador: "NPC",
        Assinatura: "Grita para a plateia: \"Vocês viram isso?!\"",
        Conceito: "Lutador Profissional de Boxe",
        Cronica: "Creed",
        Equipe: "Nenhuma",
        Time: "Nenhum",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 2,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 3,
        Labia: 2,
        LutaCega: 2,
        Lideranca: 1,
        Conducao: 2,
        Seguranca: 2,
        Sobrevivencia: 2,
        Furtividade: 1,
        Investigacao: 2,
        Computador: 2,
        Arena: 3,
        Estilos: 3,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Power Uppercut, Deflecting Punch, Punch Defense, Brain Cracker, Lunging Punch, Haymaker, Dashing Punch, Kippup",
        Combos: "Bloqueio para Lunging Punch para Brain Cracker; Brain Cracker para Haymaker para Deflecting Punch; Dashing Punch para Punch Defense para Haymaker; Jab para Strong para Fierce; Punch Defense para Lunging Punch para Dashing Punch",
        Gloria: 4,
        Honra: 4,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 13,
        Divisao: "Tradicional",
        Posto: 4
    };
    return lutador;
}

let npc = AdonisCreed();
npc = calcPC(npc);
