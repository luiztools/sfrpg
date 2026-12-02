function LashTerhune() {
    const antecedentes = [];

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 3);

    const armas = [];
    armas[0] = "Maça-Estrela";

    return {
        Nome: "Lash Terhune",
        Estilo: "Sanbo",
        Escola: "Mercadores Negros",
        Jogador: "NPC",
        Assinatura: "Balança a corda com pedregulho, como um pêndulo",
        Conceito: "Brutamontes",
        Cronica: "Cadillacs & Dinossauros",
        Equipe: "Mercadores Negros",
        Time: "Mercadores Negros",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 1,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 0,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Air Throw, Siberian Suplex, Jump, Bear Hug, Suplex, Throw",
        Combos: "Movimento para Maça-Estrela Fierce",
        Gloria: 1,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 12,
        Divisao: "Duelistas",
        Posto: 4
    };
}

const npc = calcPC(LashTerhune());
