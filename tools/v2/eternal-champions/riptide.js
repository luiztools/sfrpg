function Riptide() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Elemental (Ar)", 5);
    antecedentes[1] = newCaracteristica("Recursos", 4);
    antecedentes[2] = newCaracteristica("Fama", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 2);

    const armas = [];
    armas[0] = "Faca";

    return {
        Nome: "Riptide",
        Estilo: "Karatê Shotokan",
        Escola: "Particular",
        Jogador: "NPC",
        Assinatura: "Levanta o punho fechado acima da cabeça",
        Conceito: "Pirata",
        Cronica: "Eternal Champions",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 3,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Foot Sweep, Double Hit Kick, Missile Reflection, Energy Reflection, Wall Spring, Triple Strike, Power Uppercut, Elemental Stride, Throw",
        Combos: "Elemental Stride para Triple Strike (Dizzy), Bloqueio para Double Hit Kick para Power Uppercut (Dizzy)",
        Gloria: 6,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 6,
        Vitorias: 23,
        Derrotas: 2,
        Empates: 5,
        KOs: 15
    };
}

const npc = calcPC(Riptide());
