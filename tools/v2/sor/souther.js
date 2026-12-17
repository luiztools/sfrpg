function Souther() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 3);

    const armas = [];
    armas[0] = "Garra";

    return {
        Nome: "Souther",
        Estilo: "Briga",
        Escola: "Ruas da cidade",
        Jogador: "NPC",
        Assinatura: "Afia as garras",
        Conceito: "Assassino de aluguel",
        Cronica: "Streets of Rage",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 4,
        Destreza: 5,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 0,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 1,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Backflip, Jump, Wall Spring, Tumbling Attack",
        Combos: "Jump para Garra Fierce",
        Gloria: 1,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 5,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 5
    };
}

const npc = calcPC(Souther());
