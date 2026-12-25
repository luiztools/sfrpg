function JimMackey() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Jim Mackey",
        Estilo: "Briga",
        Escola: "Ruas da cidade",
        Jogador: "NPC",
        Assinatura: "Joelhada voadora",
        Conceito: "Comandante dos Neo Shadow Warriors",
        Cronica: "Double Dragon III (1990)",
        Equipe: "Neo Shadow Warriors",
        Time: "Neo Shadow Warriors",
        Forca: 6,
        Destreza: 4,
        Vigor: 6,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 2,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 2,
        Labia: 1,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Flying Knee Thrust, Power Uppercut, Head Butt, Buffalo Punch, Throw, Suplex, Foot Sweep, Jump",
        Combos: "Jump para Flying Knee Thrust, Power Uppercut para Head Butt, Throw para Suplex",
        Gloria: 3,
        Honra: 1,
        Chi: 2,
        ForcaVontade: 7,
        Saude: 18,
        Divisao: "Livre",
        Posto: 5
    };
}

const npc = calcPC(JimMackey());
