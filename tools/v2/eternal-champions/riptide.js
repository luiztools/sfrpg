function Riptide() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Elemental (Ar)", 5);
    antecedentes[1] = newCaracteristica("Recursos", 4);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Staff", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 2);

    const armas = [];
    armas[0] = "Faca";

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 2);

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
        Perspicacia: 2,
        Manha: 3,
        Labia: 2,
        LutaCega: 0,
        Conducao: 4,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 3,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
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
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 5,
        Vitorias: 23,
        Derrotas: 2,
        Empates: 5,
        KOs: 15
    };
}

const npc = calcPC(Riptide());
