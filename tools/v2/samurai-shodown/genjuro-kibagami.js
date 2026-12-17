function GenjuroKibagami() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Fúria Assassina (SS)", 4);
    antecedentes[4] = newCaracteristica("Recursos", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Genjuro",
        Estilo: "Kenjutsu",
        Escola: "Nicotine no Templo Koka-In",
        Jogador: "NPC",
        Assinatura: "Bebe Vinho em um prato",
        Conceito: "Ronin mercenário",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 5,
        Labia: 2,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Buffalo Punch, Power Uppercut, Dragon Punch, Flaming Dragon Punch, Double Hit Kick, Foot Sweep, Dashing Blade, Throw, Jump, Kippup, Psychokinetic Channeling, Sonic Boom, Fireball",
        Combos: "Espada Fierce para Espada Jab para Buffalo Punch (Dizzy), Espada Jumping Fierce para Buffalo Punch para Flaming Dragon Punch (Dizzy), Espada Jumping Fierce para Buffalo Punch para Fireball (Dizzy), Jumping Forward para Double Hit Kick para Foot Sweep (Dizzy)",
        Gloria: 9,
        Honra: 4,
        Chi: 8,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = GenjuroKibagami();
npc = calcPC(npc);
