function Kato() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 1);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Kato",
        Estilo: "Karatê Rindoukan",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Luvas pretas",
        Conceito: "Faixa-preta terceiro dan",
        Cronica: "Pit-Fighter",
        Forca: 3,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 1,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 3,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Spinning Back Fist, Throw, Jump, Dive Kick, Double Hit Kick, Foot Sweep",
        Combos: "Jab para Strong para Fierce (Dizzy)",
        Gloria: 1,
        Honra: 2,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Livre",
        Posto: 2
    };
}

const npc = calcPC(Kato());
