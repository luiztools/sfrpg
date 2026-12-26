function KliffUndersnGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 3);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Fama", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 4);

    const armas = [];
    armas[0] = "Zanryutou";

    return {
        Nome: "Kliff Undersn",
        Estilo: "Forças Especiais (Kenjutsu)",
        Escola: "Ordem Sacra de Cavaleiros da Luz",
        Jogador: "NPC",
        Assinatura: "Baixinho de barba branca com uma espada gigante",
        Conceito: "Cavaleiro da Luz veterano",
        Equipe: "Sacred Order",
        Time: "Sacred Order",
        Cronica: "Guilty Gear",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 6,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 6,
        Perspicacia: 3,
        Manha: 3,
        Labia: 2,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 6,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 3,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Sonic Boom, Jump, Hundred Hand Slap, Power Uppercut, Flying Body Spear, Power Up",
        Gloria: 7,
        Honra: 8,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(KliffUndersnGG());
