function Samchay() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Samchay Tomyamgun",
        Estilo: "Thai Kickboxe",
        Jogador: "NPC",
        Assinatura: "Dança o Wai Khru antes da luta",
        Conceito: "Lutador tradicional",
        Cronica: "Fighter's History",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 3,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 5,
        Foco: 3,
        ManobrasEspeciais: "Brain Cracker, Elbow Smash, Fireball, Flying Knee Thrust, Foot Sweep, Jump, Kippup, Knee Basher, Power Uppercut, Spinning Back Fist, Throw, Tiger Knee",
        Combos: "Elbow Smash para Flying Knee Thrust (Dizzy), Tiger Knee para Roundhouse para Knee Basher (Dizzy)",
        Gloria: 6,
        Honra: 8,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(Samchay());
