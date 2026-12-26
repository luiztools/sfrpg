function Carlem() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Contatos", 1);

    return {
        Nome: "Carlem",
        Estilo: "Karatê Shotokan",
        Escola: "Dojô de Duke",
        Jogador: "NPC",
        Assinatura: "Chute médio, a \"Perna da Morte\"",
        Conceito: "Gigante guardião do esconderijo",
        Cronica: "Super Double Dragon (1992)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 7,
        Destreza: 5,
        Vigor: 7,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 1,
        Labia: 0,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 3,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 4,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 6,
        Bloqueio: 6,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Power Kick, Double Dread Kick, Double Hit Kick, Maka Wara, Throw, Foot Sweep, Jump",
        Combos: "Short para Power Kick, Double Hit Kick para Foot Sweep",
        Gloria: 4,
        Honra: 1,
        Chi: 5,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(Carlem());
