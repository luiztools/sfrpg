function YumejiKurokouchi() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Fúria Assassina (SS)", 5);
    antecedentes[4] = newCaracteristica("Sensei", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Katana";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 4);

    return {
        Nome: "Yumeji",
        Estilo: "Kenjutsu",
        Escola: "Kurokouchi Itto-ryu",
        Jogador: "NPC",
        Assinatura: "Mesura formal e silêncio",
        Conceito: "Talento inato e servo leal",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 2,
        Labia: 1,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 2,
        Estilos: 5,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Dashing Blade, Power Uppercut, Fireball, Shoot Upper, Elbow Smash, Hundred Hand Slap, Zen No Mind, Light Feet, Balance, Battojutsu",
        Combos: "Espada Jumping Strong para Elbow Smash para Hundred Hand Slap, Espada Jumping Fierce para Espada Fierce (Dizzy), Espada Jumping Fierce para Hundred Hand Slap (Dizzy), Fireball para Espada Jumping Jab para Fireball",
        Gloria: 5,
        Honra: 8,
        Chi: 6,
        ForcaVontade: 7,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
npc = YumejiKurokouchi();
npc = calcPC(npc);
