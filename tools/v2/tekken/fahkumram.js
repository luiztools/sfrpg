function FahkumramTk4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 4);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    const talentos = [];
    talentos[0] = newCaracteristica("Instrução", 2);

    return {
        Nome: "Fahkumram",
        Estilo: "Thai Kickboxe",
        Escola: "Exército Tailandês",
        Jogador: "NPC",
        Assinatura: "Abre os braços como as asas de Garuda e avança sobre o oponente",
        Conceito: "Avatar de Garuda",
        Cronica: "Tekken 8",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 2,
        Labia: 1,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 0,
        Investigacao: 0,
        Medicina: 2,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 4,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 1,
        ManobrasEspeciais: "Jump, Kippup, Throw, Elbow Smash, Power Uppercut, Jumping Shoulder Butt, Foot Sweep, Wounded Knee, Stepping Front Kick, Wheel Kick, Ax Kick, Power Kick, Tiger Knee, Double Hit Knee, Flying Knee Thrust, Clinch, Neck Choke, Knee Basher, Kick Defense, Maka Wara, Reverse Frontal Kick, Cross Counter, Power Up",
        Combos: "Wounded Knee para Power Kick, Elbow Smash 2x para Tiger Knee (Dizzy), Clinch para Knee Basher (Dizzy), Stepping Front Kick para Jumping Shoulder Butt, Power Up para Reverse Frontal Kick, Bloqueio para Cross Counter",
        Gloria: 7,
        Honra: 4,
        Chi: 4,
        ForcaVontade: 8,
        Saude: 16,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc = FahkumramTk4();
npc = calcPC(npc);
