function MorriganDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Staff", 5);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Criatura Sobrenatural", 5);
    antecedentes[4] = newCaracteristica("Recursos", 5);
    antecedentes[5] = newCaracteristica("Apoio", 5);

    const talentos = [];

    return {
        Nome: "Morrigan Aensland",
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
        Aparencia: 6,
        Percepcao: 6,
        Inteligencia: 5,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 5,
        Labia: 6,
        LutaCega: 5,
        Conducao: 3,
        Lideranca: 5,
        Seguranca: 5,
        Furtividade: 5,
        Sobrevivencia: 5,
        Arena: 2,
        Computador: 0,
        Investigacao: 5,
        Medicina: 0,
        Misterios: 6,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 5,
        Foco: 5,
        ManobrasEspeciais: "Jump, Throw, Wing Slash, Flying Fireball, Power Uppercut, Dragon Punch, Fireball, Improved Fireball, Air Throw, Flying Body Spear, Cannon Drill, Slide Kick, Entrancing Cobra, Telepathy, Balance, Flight",
        Combos: "Improved Fireball para Slide Kick para Dragon Punch (Dizzy); Entrancing Cobra para Cannon Drill; Jumping Forward para Improved Fireball para Flying Body Spear; Flying Body Spear para Dragon Punch",
        Gloria: 10,
        Honra: 3,
        Chi: 9,
        ForcaVontade: 9,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 9
    };
}

const npc = calcPC(MorriganDS());