function LucyGGS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 5);
    antecedentes[1] = newCaracteristica("Contatos", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 5);
    tecnicas[1] = newCaracteristica("Armas de Fogo", 4);

    const armas = [];
    armas[0] = "Chicote de Aço";
    armas[1] = "Pistola Pesada";

    return {
        Nome: "Lucy",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "O monofio e os quickhacks",
        Conceito: "Netrunner de Night City",
        Cronica: "Guilty Gear -Strive-",
        Forca: 3,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 4,
        Labia: 3,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 5,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 8,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Backflip, Kippup, Wall Spring, Slide Kick, Foot Sweep, Dive Kick, Power Uppercut, Spinning Clothesline, Accuracy, Throw, Air Throw, Shock Treatment, Lightning Bolt, Musical Accompaniment, Power Up",
        Combos: "Slide Kick para Power Uppercut (Dizzy), Strong para Shock Treatment",
        Gloria: 3,
        Honra: 3,
        Chi: 7,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8,
    };
}

const npc = calcPC(LucyGGS());
