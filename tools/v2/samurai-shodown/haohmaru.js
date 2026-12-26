function Haohmaru() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Sensei", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 6);
    const armas = [];
    armas[0] = "Katana";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Haohmaru",
        Estilo: "Kenjutsu",
        Escola: "Dojô Nicotine Caffeine",
        Jogador: "NPC",
        Assinatura: "Joga a espada para cima e a deixa cair na bainha com extrema perfeição",
        Conceito: "Samurai Errante",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 4,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 0,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Back Roll Throw, Dragon Punch, Flaming Dragon Punch, Criminal Upper, Power Uppercut, Triple Strike, Air Blast, Psychokinetic Channeling",
        Combos: "Espada Strong para Espada Fierce para Criminal Upper (Dizzy), Foot Sweep para Dragon Punch, Espada Fierce para Dragon Punch (Dizzy), Aparar para Espada Jab para Flaming Dragon Punch, Bloqueio para Flaming Dragon Punch (Dizzy)",
        Gloria: 7,
        Honra: 8,
        Chi: 9,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = Haohmaru();
npc = calcPC(npc);
