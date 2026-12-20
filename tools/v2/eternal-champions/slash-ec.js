function SlashEC() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Híbrido Animal", 4);
    antecedentes[1] = newCaracteristica("Mascote", 4);
    antecedentes[2] = newCaracteristica("Aliados", 1);
    antecedentes[3] = newCaracteristica("Arena", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 4);

    const armas = [];
    armas[0] = "Clava";

    return {
        Nome: "Slash",
        Estilo: "Luta-Livre Nativo Americana",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Chama para a luta",
        Conceito: "Homem da Pré-História",
        Cronica: "Eternal Champions",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 1,
        Inteligencia: 1,
        Raciocinio: 2,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 0,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Drunken Monkey Roll, Buffalo Punch, Maka Wara, Bear Hug, Head Butt, Air Smash, Pile Driver, Claw, Shockwave, Bite",
        Combos: "Bloqueio para Bastão Fierce, Bloqueio para Shockwave para Buffalo Punch (Dizzy)",
        Gloria: 5,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 13,
        Divisao: "Duelistas",
        Posto: 4,
        Vitorias: 19,
        Derrotas: 5,
        Empates: 6,
        KOs: 13
    };
}

const npc = calcPC(SlashEC());
