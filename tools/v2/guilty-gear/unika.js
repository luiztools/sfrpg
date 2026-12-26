function UnikaGGS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Híbrido Animal", 2);
    antecedentes[1] = newCaracteristica("Elemental (Eletricidade)", 3);
    antecedentes[2] = newCaracteristica("Aliados", 3);
    antecedentes[3] = newCaracteristica("Artefato (Arma de Truques)", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Armas de Fogo", 5);

    const armas = [];
    armas[0] = "Espada Larga";
    armas[1] = "Fuzil";

    return {
        Nome: "Unika",
        Estilo: "Forças Especiais",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "A arma de truques e a Thunderseal",
        Conceito: "Aprendiz de guarda-costas presidencial",
        Cronica: "Guilty Gear -Strive-",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 0,
        Labia: 1,
        LutaCega: 3,
        Conducao: 4,
        Lideranca: 1,
        Seguranca: 4,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 3,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Power Uppercut, Dragon Punch, Dashing Blade, Spinning Clothesline, Foot Sweep, Dive Kick, Flash Kick, Accuracy, Throw, Fireball, Improved Fireball, Shock Treatment, Lightning Bolt, Power Up, Condensed Energy",
        Combos: "Dashing Blade para Dragon Punch (Dizzy), Fireball para Lightning Bolt",
        Gloria: 3,
        Honra: 5,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 9,
    };
}

const npc = calcPC(UnikaGGS());
