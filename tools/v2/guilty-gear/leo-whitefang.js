function LeoXrd() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Aliados", 5);
    antecedentes[3] = newCaracteristica("Fama", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 4);

    const armas = [];
    armas[0] = "Espada";
    armas[1] = "Espada";

    return {
        Nome: "Leo Whitefang",
        Estilo: "Medieval Europeu",
        Escola: "Ordem Sacra de Cavaleiros da Luz",
        Jogador: "NPC",
        Assinatura: "A postura Brynhildr",
        Conceito: "Segundo Rei de Illyria",
        Equipe: "Sacred Order",
        Time: "Sacred Order",
        Cronica: "Guilty Gear Xrd",
        Forca: 6,
        Destreza: 6,
        Vigor: 6,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 0,
        Labia: 1,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 5,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 1,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Jump, Power Uppercut, Shoot Upper, Dragon Punch, Rekka Ken, Dashing Blade, Spinning Clothesline, Turbo Spinning Clothesline, Triple Strike, Haymaker, Widowmaker, Weapon Defense, Deflecting Weapon, Missile Reflection, Energy Reflection, Fireball, Improved Fireball, Power Up, Condensed Energy",
        Combos: "Espada Jab para Rekka Ken (Dizzy), Fireball para Dashing Blade, Espada Strong para Dragon Punch",
        Gloria: 7,
        Honra: 7,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 9,
    };
}

const npc = calcPC(LeoXrd());
