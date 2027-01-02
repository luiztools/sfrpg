function TheWraith() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Mascote", 2);

    return {
        Nome: "The Wraith",
        Estilo: "Kabaddi",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Abre o manto devagar e deixa as cobras se enroscarem em seus braços",
        Conceito: "Faquir das cobras",
        Cronica: "Slam Masters",
        Equipe: "BWA",
        Forca: 4,
        Destreza: 3,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 1,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 3,
        Misterios: 5,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 3,
        Foco: 4,
        ManobrasEspeciais: "Jump, Spinning Clothesline, Head Bite, Throw, Back Breaker, Neck Choke, Fireball, Yoga Flame, Extendible Limbs",
        Combos: "Extendible Limbs para Yoga Flame",
        Gloria: 4,
        Honra: 1,
        Chi: 5,
        ForcaVontade: 5,
        Saude: 13,
        Divisao: "Livre",
        Posto: 5
    };
}

const npc = calcPC(TheWraith());
