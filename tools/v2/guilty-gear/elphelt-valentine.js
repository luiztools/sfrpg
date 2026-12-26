function ElpheltXrd() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 2);
    antecedentes[1] = newCaracteristica("Aliados", 4);
    antecedentes[2] = newCaracteristica("Fama", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 4);

    const armas = [];
    armas[0] = "Escopeta";
    armas[1] = "Fuzil";
    armas[2] = "Granada";

    return {
        Nome: "Elphelt Valentine",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "O buquê de rosas cheio de armas",
        Conceito: "Noiva em busca do amor",
        Cronica: "Guilty Gear Xrd",
        Forca: 3,
        Destreza: 6,
        Vigor: 4,
        Carisma: 6,
        Manipulacao: 3,
        Aparencia: 6,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 3,
        Manha: 2,
        Labia: 3,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 1,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 3,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Backflip, Kippup, Kick Roll, Double Hit Kick, Tumbling Attack, Power Uppercut, Aim Shot, Accuracy, Throw, Air Throw, Fireball, Improved Fireball, Repeating Fireball, Elemental Explosion, Musical Accompaniment, Power Up, Condensed Energy",
        Combos: "Kick Roll para Power Uppercut (Dizzy), Jump para Fireball",
        Gloria: 3,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Livre",
        Posto: 9,
    };
}

const npc = calcPC(ElpheltXrd());
