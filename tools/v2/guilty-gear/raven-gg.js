function RavenGG2() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 3);
    antecedentes[1] = newCaracteristica("Aliados", 4);
    antecedentes[2] = newCaracteristica("Contatos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 4);

    const armas = [];
    armas[0] = "Kunai";
    armas[1] = "Kunai Arremessada";

    return {
        Nome: "Raven",
        Estilo: "Jeet Kune Dô",
        Escola: "Mil anos de guerras",
        Jogador: "NPC",
        Assinatura: "Agulhas e prazer na dor",
        Conceito: "Soldado imortal de That Man",
        Cronica: "Guilty Gear 2: Overture",
        Forca: 4,
        Destreza: 6,
        Vigor: 7,
        Carisma: 2,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 6,
        Inteligencia: 5,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 4,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 2,
        Labia: 1,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 6,
        Arena: 0,
        Computador: 0,
        Investigacao: 4,
        Medicina: 4,
        Misterios: 6,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Backflip, Power Uppercut, Dragon Punch, Triple Strike, Dashing Blade, Tumbling Attack, Fireball, Improved Fireball, Ground Fireball, Yoga Teleport, Stunning Shout, Entrancing Cobra, Regeneration, Claw, Power Up, Condensed Energy",
        Combos: "Faca Jab para Triple Strike (Dizzy), Yoga Teleport para Dashing Blade",
        Gloria: 3,
        Honra: 4,
        Chi: 8,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9,
    };
}

const npc = calcPC(RavenGG2());
