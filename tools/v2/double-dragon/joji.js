function Joji() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Joji F. Suruga",
        Estilo: "Wrestling",
        Escola: "Circuito clandestino de luta livre",
        Jogador: "NPC",
        Assinatura: "Bate os punhos de metal e chama o desafiante para o meio da ponte",
        Conceito: "Campeão do submundo e guardião da ponte",
        Cronica: "Double Dragon Revive (2025)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 2,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Suplex, Back Breaker, Power Bomb, Bear Hug, Head Butt, Air Smash, Flying Tackle, Toughskin, Jump",
        Combos: "Flying Tackle para Back Breaker, Head Butt para Bear Hug",
        Gloria: 4,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Livre",
        Posto: 5
    };
}

const npc = calcPC(Joji());
