function Trident() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Staff", 3);
    antecedentes[1] = newCaracteristica("Sensei", 3);
    antecedentes[2] = newCaracteristica("Apoio", 4);
    antecedentes[3] = newCaracteristica("Híbrido Animal (Peixe)", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 3);

    const armas = [];
    armas[0] = "Katar";

    return {
        Nome: "Trident",
        Estilo: "Capoeira",
        Escola: "Exército Atlante",
        Jogador: "NPC",
        Assinatura: "Levanta o braço com gancho",
        Conceito: "Gladiador",
        Cronica: "Eternal Champions",
        Forca: 4,
        Destreza: 4,
        Vigor: 2,
        Carisma: 2,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 1,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 3,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 4,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Fin Slash, Fireball, Thigh Press, Foot Sweep, Head Butt, Power Uppercut, Double Hit Kick, Forward Flip Knee, Kick Roll, Rolling Attack",
        Combos: "Thigh Press para Rolling Attack, Bloqueio para Power Uppercut para Forward Flip Knee (Dizzy)",
        Gloria: 5,
        Honra: 4,
        Chi: 2,
        ForcaVontade: 5,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 6,
        Vitorias: 22,
        Derrotas: 4,
        Empates: 5,
        KOs: 16
    };
}

const npc = calcPC(Trident());
