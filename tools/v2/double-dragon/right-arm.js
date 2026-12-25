function RightArm() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);

    return {
        Nome: "Braço Direito",
        Estilo: "Kung Fu",
        Escola: "Mestre de Kung Fu",
        Jogador: "NPC",
        Assinatura: "Chutes giratórios e rasteiras",
        Conceito: "Braço direito de Willy sem chefe",
        Cronica: "Double Dragon IV (2017)",
        Equipe: "Renegades",
        Time: "Renegades",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 3,
        Labia: 1,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 1,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Spinning Back Fist, Reverse Frontal Kick, Double Hit Kick, Slide Kick, Foot Sweep, Jump",
        Combos: "Slide Kick para Reverse Frontal Kick, Double Hit Kick para Foot Sweep",
        Gloria: 3,
        Honra: 1,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Livre",
        Posto: 5
    };
}

const npc = calcPC(RightArm());
