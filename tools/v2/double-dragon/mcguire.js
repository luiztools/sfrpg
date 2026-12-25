function McGuire() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    return {
        Nome: "McGuire",
        Estilo: "Briga",
        Escola: "Ruas da cidade",
        Jogador: "NPC",
        Assinatura: "Apara os golpes com a barriga",
        Conceito: "Brutamontes com cara de palhaço",
        Cronica: "Super Double Dragon (1992)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 7,
        Destreza: 5,
        Vigor: 8,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 1,
        Manha: 3,
        Labia: 0,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 3,
        Bloqueio: 6,
        Apresamento: 5,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Rolling Attack, Maka Wara, Head Butt, Power Uppercut, Throw, Jump",
        Combos: "Jab para Head Butt, Power Uppercut para Throw",
        Gloria: 3,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(McGuire());
