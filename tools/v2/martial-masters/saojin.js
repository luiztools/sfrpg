function Saojin() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Staff", 3);
    antecedentes[1] = newCaracteristica("Arena", 2);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    antecedentes[4] = newCaracteristica("Contatos", 2);
    antecedentes[5] = newCaracteristica("Aliados", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 3);

    const armas = [];
    armas[0] = "Bengala";

    return {
        Nome: "Saojin",
        Estilo: "Jeet Kune Dô",
        Escola: "Po Chi Lam",
        Jogador: "NPC",
        Assinatura: "Aplausos da Staff",
        Conceito: "Artista mandarim",
        Cronica: "Martial Masters",
        Forca: 4,
        Destreza: 5,
        Vigor: 3,
        Carisma: 5,
        Manipulacao: 2,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 5,
        Manha: 3,
        Labia: 4,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 0,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Air Smash, Brain Cracker, Buffalo Punch, Deflecting Punch, Haymaker, Jump, Musical Accompaniment, Power Uppercut, Punch Defense, Spinning Back Fist, Spinning Knuckle, Throw",
        Combos: "Deflecting Punch para Throw para Air Smash (Dizzy), Buffalo Punch para Spinning Knuckle para Brain Cracker, Jumping Forward para Buffalo Punch para Spinning Knuckle (Dizzy)",
        Gloria: 7,
        Honra: 8,
        Chi: 5,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(Saojin());
