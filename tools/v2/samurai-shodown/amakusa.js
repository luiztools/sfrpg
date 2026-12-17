function Amakusa() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Fama", 4);
    antecedentes[4] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[5] = newCaracteristica("Item de Poder (Gema de Gadamer)", 4);
    antecedentes[6] = newCaracteristica("Recursos", 5);
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 4);

    return {
        Nome: "Amakusa",
        Estilo: "Soul Power",
        Escola: "Templo Sagrado",
        Jogador: "NPC",
        Assinatura: "Gargalhada demoníaca.",
        Conceito: "Sacerdote-Feiticeiro",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 5,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 7,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 5,
        Perspicacia: 5,
        Manha: 3,
        Labia: 6,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 6,
        Estilos: 5,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 4,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 6,
        Foco: 6,
        ManobrasEspeciais: "Jump, Kippup, Claw, Forward Slide Kick, Slide Kick, Fireball, Improved Fireball, Inferno Strike, Yoga Teleport, Hundred Hand Slap, Air Smash, Throw, Brain Cracker, Levitation, Air Throw, Missile Reflection, Energy Reflection, Flying Tackle",
        ItensDePoder: { "Gema de Gadamer": "Extendible Limbs" },
        Combos: "Yoga Teleport para Yoga Teleport para Inferno Strike, Jumping Fierce para Strong para Improved Fireball (Dizzy), Strong para Slide Kick para Hundred Hand Slap (Dizzy), Yoga Teleport para Improved Fireball para Flying Tackle (Dizzy), Bloqueio para Brain Cracker para Hundred Hand Slap (Dizzy)",
        Gloria: 8,
        Honra: 4,
        Chi: 10,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = Amakusa();
npc = calcPC(npc);
