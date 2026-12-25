function Ayumi() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Herança de Clã", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 2);

    const armas = [];
    armas[0] = "Shuriken";
    armas[1] = "Bomba de Fumaça";

    return {
        Nome: "Ayumi",
        Estilo: "Ninjitsu",
        Escola: "Clã ninja de aluguel",
        Jogador: "NPC",
        Assinatura: "Some atrás da fumaça e lança shurikens",
        Conceito: "Kunoichi contratada pelos Renegades",
        Cronica: "Double Dragon IV (2017)",
        Equipe: "Renegades",
        Time: "Renegades",
        Forca: 2,
        Destreza: 4,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 1,
        Esportes: 3,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Flying Kick, Jump",
        Combos: "",
        Gloria: 1,
        Honra: 1,
        Chi: 5,
        ForcaVontade: 3,
        Saude: 9,
        Divisao: "Duelistas",
        Posto: 2
    };
}

const npc = calcPC(Ayumi());
