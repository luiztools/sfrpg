function RilaBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Híbrido Animal", 2);
    antecedentes[2] = newCaracteristica("Mascote", 2);
    antecedentes[3] = newCaracteristica("Aliados", 2);

    return {
        Nome: "Rila Estancia",
        Estilo: "Capoeira",
        Jogador: "NPC",
        Assinatura: "Garras e presas",
        Conceito: "Mulher selvagem",
        Cronica: "Breakers",
        Forca: 6,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 6,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 0,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 6,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 4,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 0,
        ManobrasEspeciais: "Ducking Fierce, Dashing Punch, Dashing Uppercut, Spinning Clothesline, Foot Sweep, Backflip Kick, Forward Backflip Kick, Flying Heel Stomp, Throw, Jump, Rolling Attack, Vertical Rolling Attack, Claw, Pounce, Head Bite, Beast Roll",
        Combos: "Movimento para Dashing Uppercut; Movimento para Flying Heel Stomp para Backflip Kick; Claw para Ducking Fierce para Dashing Punch (Dizzy); Jumping Jab para Claw para Spinning Clothesline (Dizzy); Jumping Short para Foot Sweep para Forward Backflip Kick (Dizzy); Pounce para Head Bite",
        Gloria: 8,
        Honra: 5,
        Chi: 2,
        ForcaVontade: 9,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(RilaBreakers());
