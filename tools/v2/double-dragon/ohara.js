function OHara() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Aliados", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 2);

    const armas = [];
    armas[0] = "Barril";
    armas[1] = "Pedra";

    return {
        Nome: "O'Hara",
        Estilo: "Briga",
        Escola: "Ruas da cidade",
        Jogador: "NPC",
        Assinatura: "Levanta e arremessa o que estiver pela frente",
        Conceito: "Brutamontes dos Shadow Warriors",
        Cronica: "Double Dragon 2",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 5,
        Destreza: 3,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 2,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Power Uppercut, Head Butt, Foot Sweep, Jump",
        Combos: "Movimento para Power Uppercut",
        Gloria: 2,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Livre",
        Posto: 2
    };
}

const npc = calcPC(OHara());
