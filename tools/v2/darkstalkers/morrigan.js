function MorriganDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Lacaios (Darkstalkers)", 3);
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
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 6,
        Foco: 5,
        ManobrasEspeciais: "Jump, Throw, Wing Slash, Flying Fireball, Power Uppercut, Dragon Punch, Fireball, Improved Fireball, Air Throw, Flying Body Spear, Cannon Drill, Slide Kick, Entrancing Cobra, Telepathy, Balance, Flight",
        Combos: "Improved Fireball para Slide Kick para Dragon Punch (Dizzy); Entrancing Cobra para Cannon Drill; Jumping Forward para Improved Fireball para Flying Body Spear; Flying Body Spear para Dragon Punch",
        Gloria: 10,
        Honra: 3,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

const npc = calcPC(MorriganDS());