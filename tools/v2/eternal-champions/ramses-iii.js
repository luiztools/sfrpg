function RamsesIII() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Arena", 5);
    antecedentes[2] = newCaracteristica("Aliados", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Mangual", 3);

    const armas = [];
    armas[0] = "Nunchaku";

    return {
        Nome: "Ramsés III",
        Estilo: "Kung Fu",
        Escola: "Exército Imperial",
        Jogador: "NPC",
        Assinatura: "Cruza os braços",
        Conceito: "Faraó",
        Cronica: "Eternal Champions",
        Forca: 4,
        Destreza: 3,
        Vigor: 3,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 0,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 2,
        Labia: 4,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 0,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 1,
        Esportes: 2,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Hundred Shots, Maka Wara, Cartwheel Kick, Hundred Hand Slap, Foot Sweep, Throw, Fireball",
        Combos: "Cartwheel Kick para Hundred Hand Slap (Dizzy), Bloqueio para Throw para Fireball (Dizzy)",
        Gloria: 4,
        Honra: 5,
        Chi: 4,
        ForcaVontade: 3,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 6,
        Vitorias: 21,
        Derrotas: 4,
        Empates: 5,
        KOs: 12
    };
}

const npc = calcPC(RamsesIII());
