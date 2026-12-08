function Mishell() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Arena", 2);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 1);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Direito", 2);
    conhecimentos[1] = newCaracteristica("Linguística", 2);

    return {
        Nome: "Mishell",
        Estilo: "Karatê Shotokan",
        Escola: "Forças Especiais",
        Jogador: "NPC",
        Assinatura: "Beija o pingente de Jean",
        Conceito: "Investigadora",
        Cronica: "The Master's Fighter",
        Forca: 3,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Interrogacao: 3,
        Intimidacao: 0,
        Manha: 2,
        Labia: 3,
        Prontidao: 3,
        Perspicacia: 2,
        Conducao: 2,
        Furtividade: 4,
        Lideranca: 3,
        LutaCega: 2,
        Seguranca: 2,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 2,
        Estilos: 2,
        Investigacao: 5,
        Medicina: 1,
        Misterios: 0,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Apresamento: 1,
        Bloqueio: 2,
        Chute: 4,
        Esportes: 4,
        Foco: 5,
        Soco: 4,
        ManobrasEspeciais: "Ax Kick, Dragon Punch, Fireball, Flying Fireball, Flying Knee Thrust, Flying Thrust Kick, Foot Sweep, Improved Fireball, Jump, Kippup, Power Uppercut, Slide Kick, Throw",
        Combos: "Slide Kick para Slide Kick, Flying Knee Thrust para Slide Kick para Flying Thrust Kick (Dizzy), Bloqueio para Improved Fireball (Dizzy)",
        Gloria: 5,
        Honra: 7,
        Chi: 9,
        ForcaVontade: 9,
        Saude: 10,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc = Mishell();
npc = calcPC(npc);
