function NagoriyukiGGS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 5);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Fúria Assassina (GG)", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Wakizashi";

    return {
        Nome: "Nagoriyuki",
        Estilo: "Kenjutsu",
        Escola: "Kazusanosuke (estilo Koretou)",
        Jogador: "NPC",
        Assinatura: "A máscara e o daishō",
        Conceito: "Vampiro samurai",
        Cronica: "Guilty Gear -Strive-",
        Forca: 6,
        Destreza: 4,
        Vigor: 7,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 4,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 4,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Empty Step, Power Uppercut, Dragon Punch, Foot Sweep, Dashing Blade, Rekka Ken, Triple Strike, Battojutsu, Dashing Blade Uppercut, Spinning Clothesline, Shockwave, Fireball, Improved Fireball, Shinkuu Hadouken, Head Bite, Ripping Bite, Throw, Bite, Claw",
        Combos: "Espada Strong para Dragon Punch (Dizzy), Fireball para Dashing Blade",
        Gloria: 5,
        Honra: 7,
        Chi: 3,
        ForcaVontade: 5,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 9,
    };
}

const npc = calcPC(NagoriyukiGGS());
