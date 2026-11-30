function Duke() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 4);
    antecedentes[4] = newCaracteristica("Staff", 5);

    return {
        Nome: "Duke",
        Estilo: "Kung Fu",
        Escola: "Assassinos das Sombras",
        Jogador: "NPC",
        Assinatura: "Olha para o adversário caído",
        Conceito: "Guarda-Costas",
        Cronica: "Double Dragon",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 6,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 4,
        Labia: 1,
        LutaCega: 5,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 5,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 1,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 4,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 6,
        Apresamento: 4,
        Esportes: 4,
        Foco: 4,
        ManobrasEspeciais: "Double Hit Punch, Power Uppercut, Head Butt, Buffalo Punch, Rekka Ken, Dim Mak, Triple Strike, Double Hit Kick, Double Hit Knee, Foot Sweep, Spinning Foot Sweep, Punch Defense, Kick Defense, Deflecting Punch, Maka Wara, Throw, Air Throw, Suplex, Grappling Defense, Drunken Monkey Roll, Jump, Kippup, Chi Kun Healing, Regeneration, Zen No Mind",
        Combos: "Deflecting Punch para Deflecting Punch para Deflecting Punch, Deflecting Punch para Triple Strike para Dim Mak (Dizzy), Rekka Ken para Dim Mak para Rekka Ken (Dizzy), Deflecting Punch para Suplex",
        Gloria: 9,
        Honra: 1,
        Chi: 7,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(Duke());
