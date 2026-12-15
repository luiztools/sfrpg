function LilithDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 5);

    const talentos = [];

    return {
        Nome: "Lilith",
        Estilo: "Wu Shu",
        Escola: "Belial",
        Jogador: "NPC",
        Assinatura: "Troca de roupa",
        Conceito: "Súcubo",
        Cronica: "Darkstalkers",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 6,
        Manipulacao: 6,
        Aparencia: 7,
        Percepcao: 6,
        Inteligencia: 4,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 5,
        Labia: 6,
        LutaCega: 5,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 5,
        Furtividade: 5,
        Sobrevivencia: 5,
        Arena: 0,
        Computador: 0,
        Investigacao: 5,
        Medicina: 0,
        Misterios: 6,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 5,
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 6,
        Foco: 5,
        ManobrasEspeciais: "Jump, Throw, Wing Slash, Claw, Flying Fireball, Power Uppercut, Dragon Punch, Fireball, Improved Fireball, Air Throw, Flying Body Spear, Cannon Drill, Slide Kick, Telepathy, Entrancing Cobra",
        Combos: "Improved Fireball para Slide Kick para Dragon Punch (Dizzy); Entrancing Cobra para Cannon Drill; Jumping Forward para Improved Fireball para Flying Body Spear; Flying Fireball para Flying Fireball (Dizzy)",
        Gloria: 5,
        Honra: 5,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

const npc = calcPC(LilithDS());