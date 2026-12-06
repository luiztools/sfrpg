function Executioner() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 1);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Executioner",
        Estilo: "Wrestling",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Ajeita o capuz negro de carrasco",
        Conceito: "Carrasco mascarado",
        Cronica: "Pit-Fighter",
        Forca: 5,
        Destreza: 2,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 2,
        Labia: 0,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 1,
        Bloqueio: 1,
        Apresamento: 4,
        Esportes: 1,
        Foco: 0,
        ManobrasEspeciais: "Head Butt, Bear Hug, Hyper Tackle, Throw, Jump",
        Combos: "",
        Gloria: 2,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 10,
        Divisao: "Livre",
        Posto: 1
    };
}

const npc = calcPC(Executioner());
