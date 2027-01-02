function GreatOni() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Empresário", 3);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 2);

    return {
        Nome: "The Great Oni",
        Estilo: "Ninjitsu",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Sacode a longa cabeleira vermelha e assume uma pose de kabuki",
        Conceito: "Lutador mascarado de kabuki",
        Cronica: "Slam Masters",
        Equipe: "CWA",
        Time: "Exotic Warriors",
        Forca: 4,
        Destreza: 4,
        Vigor: 2,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 1,
        Labia: 2,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 2,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        ManobrasEspeciais: "Jump, Bushin Sempu Kyaku, Flash Kick, Throw, Neck Choke, Suplex, Face Slam, Acid Breath, Extendible Limbs, Speed Of The Mongoose",
        Combos: "Short para Forward para Bushin Sempu Kyaku",
        Gloria: 4,
        Honra: 4,
        Chi: 5,
        ForcaVontade: 3,
        Saude: 12,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(GreatOni());
