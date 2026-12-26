function LadyOkada() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Apoio", 3);
    antecedentes[2] = newCaracteristica("Staff", 3);
    antecedentes[3] = newCaracteristica("Contatos", 3);
    antecedentes[4] = newCaracteristica("Fama", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Rose Okada",
        Estilo: "Kenjutsu",
        Escola: "Clã Okada",
        Jogador: "NPC",
        Assinatura: "Katana sobre o ombro",
        Conceito: "Oyabun do clã Okada",
        Cronica: "Double Dragon Gaiden (2023)",
        Equipe: "Okada",
        Time: "Okada",
        Forca: 3,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 5,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 1,
        Esportes: 4,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Air Blast, Spinning Knuckle, Spinning Back Fist, Foot Sweep, Jump",
        Combos: "Foot Sweep para Spinning Knuckle",
        Gloria: 4,
        Honra: 5,
        Chi: 5,
        ForcaVontade: 7,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 6
    };
}

const npc = calcPC(LadyOkada());
