function Buzz() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Buzz",
        Estilo: "Wrestling",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Flexiona os músculos",
        Conceito: "Ex-lutador de luta-livre profissional",
        Cronica: "Pit-Fighter",
        Forca: 5,
        Destreza: 2,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 1,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 2,
        Labia: 2,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 1,
        Bloqueio: 1,
        Apresamento: 4,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Head Butt, Pile Driver, Throw, Jump, Air Smash",
        Combos: "",
        Gloria: 3,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 10,
        Divisao: "Livre",
        Posto: 1
    };
}

const npc = calcPC(Buzz());
