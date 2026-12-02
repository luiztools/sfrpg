function NoFace() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 2);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 4);
    tecnicas[1] = newCaracteristica("Arremesso", 3);
    const armas = [];
    armas[0] = "Lança-Chamas";
    armas[1] = "Molotov";

    const personagem = {
        Nome: "No Face",
        Estilo: "Forças Especiais",
        Jogador: "NPC",
        Assinatura: "Bota fogo",
        Conceito: "Piromaníaco",
        Cronica: "MK Special Forces",
        Equipe: "Black Dragon",
        Time: "Black Dragon",
        Forca: 4,
        Destreza: 3,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 2,
        Inteligencia: 5,
        Raciocinio: 4,
        Prontidao: 4,
        Intimidacao: 5,
        Perspicacia: 4,
        Labia: 3,
        LutaCega: 5,
        Lideranca: 1,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 3,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 0,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 2,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Head Butt, Foot Sweep, Brain Cracker, Jump",
        Combos: "Jab para Jab para Foot Sweep (Dizzy); Foot Sweep para Forward para Lança-Chamas (Dizzy); Lança-Chamas para Brain Cracker (Dizzy);",
        Gloria: 5,
        Honra: 1,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 6
    };
    return personagem;
}

let npc = calcPC(NoFace());