function Willy() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Recursos", 4);
    antecedentes[3] = newCaracteristica("Staff", 4);
    antecedentes[4] = newCaracteristica("Fama", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 5);

    const armas = [];
    armas[0] = "Metralhadora Pequena";

    return {
        Nome: "Willy",
        Estilo: "Briga",
        Escola: "Ruas de Nova York",
        Jogador: "NPC",
        Assinatura: "Metralhadora na mão",
        Conceito: "Chefão dos Shadow Warriors",
        Cronica: "Double Dragon (1987)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 4,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 4,
        Labia: 3,
        LutaCega: 2,
        Conducao: 3,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 1,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Power Uppercut, Double Hit Punch, Head Butt, Spinning Back Fist, Foot Sweep, Throw, Jump",
        Combos: "Double Hit Punch para Power Uppercut, Throw para Throw",
        Gloria: 5,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 8,
        Saude: 15,
        Divisao: "Livre",
        Posto: 5
    };
}

const npc = calcPC(Willy());
