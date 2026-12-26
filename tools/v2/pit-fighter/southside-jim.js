function SouthsideJim() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 1);

    return {
        Nome: "Southside Jim",
        Estilo: "Kickboxe",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Passa a língua na lâmina da faca",
        Conceito: "Malandro de rua",
        Cronica: "Pit-Fighter",
        Forca: 3,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 1,
        Manha: 3,
        Labia: 2,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Haymaker, Foot Sweep, Throw, Jump, Spinning Back Fist, Double Hit Kick",
        Combos: "Jab para Haymaker",
        Gloria: 2,
        Honra: 1,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Livre",
        Posto: 1
    };
}

const npc = calcPC(SouthsideJim());
