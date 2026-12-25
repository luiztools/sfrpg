function Abore() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Staff", 3);

    return {
        Nome: "Abore",
        Estilo: "Briga",
        Escola: "Ruas da cidade",
        Jogador: "NPC",
        Assinatura: "Golpes de mão e ombrada",
        Conceito: "Músculo dos Shadow Warriors",
        Cronica: "Double Dragon 2",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 6,
        Destreza: 2,
        Vigor: 6,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 1,
        Manha: 3,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Knife Hand Strike, Power Uppercut, Head Butt, Hyper Tackle, Foot Sweep",
        Combos: "Knife Hand Strike para Power Uppercut, Movimento para Hyper Tackle",
        Gloria: 4,
        Honra: 1,
        Chi: 2,
        ForcaVontade: 8,
        Saude: 19,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(Abore());
