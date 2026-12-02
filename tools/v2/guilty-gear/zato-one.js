function ZatoOneGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Staff", 5);
    antecedentes[3] = newCaracteristica("Fama", 1);
    antecedentes[4] = newCaracteristica("Criatura Sobrenatural", 2);

    return {
        Nome: "Zato-One",
        Estilo: "Silat",
        Escola: "Guilda dos Assassinos",
        Jogador: "NPC",
        Assinatura: "Sombra",
        Conceito: "Líder da Guilda dos Assassinos",
        Cronica: "Guilty Gear",
        Forca: 4,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 6,
        Aparencia: 4,
        Percepcao: 8,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 8,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 6,
        Labia: 4,
        LutaCega: 8,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 6,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 0,
        Investigacao: 2,
        Medicina: 4,
        Misterios: 4,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 6,
        ManobrasEspeciais: "Foot Sweep, Sonic Boom, Yoga Teleport, Psychokinetic Channeling, Jump, Power Up",
        Gloria: 3,
        Honra: 1,
        Chi: 10,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 6
    };
}

const npc = calcPC(ZatoOneGG());
