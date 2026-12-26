function Steve() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 4);
    antecedentes[1] = newCaracteristica("Recursos", 2);
    antecedentes[2] = newCaracteristica("Apoio", 3);
    antecedentes[3] = newCaracteristica("Aliados", 1);

    return {
        Nome: "Steve",
        Estilo: "Tae Kwon Dô",
        Escola: "Mestre de artes marciais",
        Jogador: "NPC",
        Assinatura: "Luta de terno",
        Conceito: "Assassino de boas maneiras e informante",
        Cronica: "Super Double Dragon (1992)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 5,
        Destreza: 6,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 1,
        Esportes: 5,
        Foco: 1,
        ManobrasEspeciais: "Double Hit Punch, Double Hit Kick, Double Dread Kick, Flying Kick, Foot Sweep, Jump",
        Combos: "Jump para Flying Kick, Double Hit Punch para Foot Sweep",
        Gloria: 3,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 16,
        Divisao: "Livre",
        Posto: 5
    };
}

const npc = calcPC(Steve());
