function Jet() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Item de Poder (Jetpack)", 3);
    antecedentes[1] = newCaracteristica("Apoio", 3);
    antecedentes[2] = newCaracteristica("Aliados", 3);

    const pericias = [];
    pericias[0] = newCaracteristica("Reparos", 2);

    return {
        Nome: "Jet",
        Estilo: "Briga",
        Escola: "Céus da cidade",
        Jogador: "NPC",
        Assinatura: "Dá uma volta no ar antes de atacar",
        Conceito: "Líder dos Jetpacks",
        Cronica: "Streets of Rage 2",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 0,
        Manha: 3,
        Labia: 0,
        LutaCega: 2,
        Conducao: 4,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 1,
        NovasPericias: pericias,
        Arena: 0,
        Computador: 1,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        ItensDePoder: {"Jetpack": "Flight"},
        ManobrasEspeciais: "Air Throw, Pile Driver, Flying Tackle, Jump",
        Combos: "Jump para Pile Driver",
        Gloria: 1,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 4,
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 4
    };
}

const npc = calcPC(Jet());
