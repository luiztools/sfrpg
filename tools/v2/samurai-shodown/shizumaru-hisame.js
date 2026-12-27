function ShizumaruHisame() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Sensei", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 6);
    tecnicas[1] = newCaracteristica("Arremesso", 4);
    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Guarda-Chuva";

    return {
        Nome: "Shizumaru",
        Estilo: "Kenjutsu",
        Escola: "Haohmaru e Autodidata",
        Jogador: "NPC",
        Assinatura: "Guarda a espada e abre guarda-sol.",
        Conceito: "Jovem com Amnésia",
        Cronica: "Samurai Shodown",
        Forca: 4,
        Destreza: 7,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 7,
        Inteligencia: 5,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 5,
        Manha: 3,
        Labia: 2,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 4,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 5,
        Foco: 7,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Slide Kick, Throw, Foot Sweep, Wall Spring, Power Uppercut, Hundred Hand Slap, Missile Reflection, Energy Reflection, Dashing Blade, Telekinesis, Dragon Punch, Alacer Wrist, Ducking Fierce",
        Combos: "Espada Jumping Fierce para Dragon Punch para Hundred Hand Slap, Espada Jumping Fierce para Espada Fierce (Dizzy), Espada Jumping Fierce para Ducking Fierce para Movimento para Hundred Hand Slap (Dizzy), Bloqueio para Hundred Hand Slap (Dizzy)",
        Gloria: 6,
        Honra: 7,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = ShizumaruHisame();
npc = calcPC(npc);
