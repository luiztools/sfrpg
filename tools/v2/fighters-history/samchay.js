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
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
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
