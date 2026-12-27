function ZankuroMinazuki() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Fúria Assassina (SS)", 5);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 7);
    const armas = [];
    armas[0] = "Zanbatou";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Zankuro",
        Estilo: "Kenjutsu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Limpa o sangue e embainha a espada.",
        Conceito: "Assassino Imortal",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 5,
        Vigor: 7,
        Carisma: 6,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 6,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 5,
        Manha: 2,
        Labia: 0,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 5,
        Arena: 5,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 5,
        Estilos: 6,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Head Butt, Head Butt Hold, Zen No Mind, Power Uppercut, Buffalo Punch, Dashing Blade, Dashing Uppercut, Elbow Smash, Fireball, Improved Fireball, Psychokinetic Channeling, Regeneration",
        Combos: "Improved Fireball para Dashing Blade para Espada Fierce (Dizzy), Foot Sweep para Elbow Smash para Buffalo Punch (Dizzy), Head Butt para Head Butt Hold, Espada Jumping Jab para Espada Strong para Espada Fierce, Bloqueio para Dashing Blade (Dizzy)",
        Gloria: 8,
        Honra: 3,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = ZankuroMinazuki();
npc = calcPC(npc);
