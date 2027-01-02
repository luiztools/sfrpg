function BiffSlamkovich() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    antecedentes[4] = newCaracteristica("Sensei", 5);
    antecedentes[5] = newCaracteristica("Staff", 1);

    return {
        Nome: "Biff Slamkovich",
        Estilo: "Wrestling",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Posa de cara fechada, com os punhos cerrados, e não sorri para a torcida",
        Conceito: "Lutador de elite russo",
        Cronica: "Slam Masters",
        Equipe: "CWA",
        Time: "Hyper Cannons",
        Forca: 4,
        Destreza: 3,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 1,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 3,
        Foco: 3,
        ManobrasEspeciais: "Jump, Power Uppercut, Hyper Fist, Sonic Boom, Wheel Kick, Throw, Argentine Back Breaker, Suplex, Back Breaker, Pile Driver, Air Smash",
        Combos: "Jab para Hyper Fist",
        Gloria: 4,
        Honra: 6,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 12,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(BiffSlamkovich());
