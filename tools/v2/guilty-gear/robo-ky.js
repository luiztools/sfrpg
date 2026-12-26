function RoboKyGGS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 6);
    antecedentes[1] = newCaracteristica("Aliados", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Katana";

    return {
        Nome: "Robo-Ky",
        Estilo: "Kenjutsu",
        Escola: "Gabinete de Administração do Pós-Guerra",
        Jogador: "NPC",
        Assinatura: "O medidor elétrico e as duas lâminas",
        Conceito: "Robô caixa de padaria",
        Cronica: "Guilty Gear -Strive-",
        Forca: 4,
        Destreza: 4,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 1,
        Manha: 3,
        Labia: 2,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 4,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        DuasArmas: true,
        Soco: 4,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Power Uppercut, Dragon Punch, Dashing Blade, Spinning Clothesline, Foot Sweep, Head Butt, Flying Head Butt, Extendible Limbs, Fireball, Improved Fireball, Shock Treatment, Throw, Kippup, Power Up, Condensed Energy",
        Combos: "Fireball para Dashing Blade (Dizzy), Jab para Dragon Punch",
        Gloria: 1,
        Honra: 3,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8,
    };
}

const npc = calcPC(RoboKyGGS());
