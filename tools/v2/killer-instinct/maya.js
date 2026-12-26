function MayaKI() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Artefato (Temperança)", 1);
    antecedentes[4] = newCaracteristica("Artefato (Vingança)", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 4);

    const armas = [];
    armas[0] = "Kris";
    armas[1] = "Faca Arremessada";

    const ficha = {
        Nome: "Maya",
        Estilo: "Maculelê",
        Escola: "Guarda Noturna",
        Jogador: "NPC",
        Assinatura: "Cruza as adagas diante do rosto",
        Conceito: "Caçadora de monstros",
        Cronica: "Killer Instinct",
        Equipe: "A Aliança",
        Time: "Guarda Noturna",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 3,
        Labia: 1,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 2,
        Computador: 0,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 5,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Jump, Throw, Kippup, Power Uppercut, Hundred Hand Slap, Backflip Kick, Tumbling Attack, Weapon Defense, Deflecting Weapon, Slide Kick, Backflip",
        Combos: "Faca Jab para Power Uppercut (Dizzy); Tumbling Attack para Hundred Hand Slap; Slide Kick para Backflip Kick (Dizzy)",
        Gloria: 5,
        Honra: 7,
        Chi: 5,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
    return ficha;
}

const npc = calcPC(MayaKI());
