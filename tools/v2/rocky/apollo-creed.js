function ApolloCreed() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Fama", 4);
    antecedentes[3] = newCaracteristica("Arena", 3);
    antecedentes[4] = newCaracteristica("Staff", 5);
    antecedentes[5] = newCaracteristica("Recursos", 4);
    antecedentes[6] = newCaracteristica("Empresário", 4);

    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 2);
    talentos[1] = newCaracteristica("Instrução", 2);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    const pericias = [];
    pericias[0] = newCaracteristica("Publicidade", 4);

    const lutador = {
        Nome: "Apollo Creed",
        Estilo: "Boxe",
        Escola: "Academia profissional em Los Angeles",
        Jogador: "NPC",
        Assinatura: "Avança pelo ringue saltitando e gritando e mostra os músculos",
        Conceito: "Lutador Profissional de Boxe",
        Cronica: "Rocky",
        Equipe: "Nenhuma",
        Time: "Nenhum",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 3,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 3,
        Labia: 4,
        LutaCega: 2,
        Lideranca: 4,
        Conducao: 1,
        Seguranca: 2,
        Sobrevivencia: 1,
        Investigacao: 2,
        Arena: 3,
        Estilos: 3,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        Soco: 5,
        Chute: 0,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Power Uppercut, Lunging Punch, Punch Defense, Deflecting Punch, Hyper Fist, Light Feet, Rekka Ken",
        Combos: "Rekka Ken para Hyper Fist para Rekka Ken; Jab para Lunging Punch para Deflecting Punch; Bloqueio para Strong; Jab para Strong para Rekka Ken; Bloqueio para Jab",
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

let npc = ApolloCreed();
npc = calcPC(npc);
