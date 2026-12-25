function HannahDundee() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Apoio", 3);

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
        Manipulacao: 1,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 0,
        Perspicacia: 1,
        Manha: 1,
        Labia: 2,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 1,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 2,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Knee Basher, Jump, Backflip, Throw, Wall Spring, Flying Knee Thrust, Light Feet, Double Hit Kick, Cartwheel Kick, Roundabout Kick",
        Combos: "Movimento para Flying Knee Thrust (Dizzy), Movimento para Jumping Forward (Dizzy), Throw para Roundabout Kick (Dizzy)",
        Gloria: 3,
        Honra: 5,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 15,
        Divisao: "Livre",
        Posto: 4,
        Vitorias: 25,
        Derrotas: 5,
        Empates: 10,
        KOs: 18
    };
}

const npc = calcPC(HannahDundee());
