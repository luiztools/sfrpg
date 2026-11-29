function HannahDundee() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Apoio", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 1);
    tecnicas[1] = newCaracteristica("Armas de Fogo", 2);

    return {
        Nome: "Hannah Dundee",
        Estilo: "Wu Shu",
        Escola: "Particular",
        Jogador: "NPC",
        Assinatura: "Salta e levanta os braços",
        Conceito: "Diplomata e exploradora",
        Cronica: "Cadillacs & Dinossauros",
        Forca: 2,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 3,
        Intimidacao: 0,
        Perspicacia: 1,
        Manha: 1,
        Labia: 2,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 1,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 5,
        Foco: 0,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Knee Basher, Jump, Backflip, Throw, Wall Spring, Flying Knee Thrust, Light Feet, Double Hit Kick, Cartwheel Kick, Roundabout Kick, Tumbling Attack",
        Combos: "Movimento para Flying Knee Thrust (Dizzy), Movimento para Jumping Forward (Dizzy), Throw para Tumbling Attack (Dizzy)",
        Gloria: 4,
        Honra: 5,
        Chi: 3,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8,
        Vitorias: 25,
        Derrotas: 5,
        Empates: 10,
        KOs: 18
    };
}

const npc = calcPC(HannahDundee());
