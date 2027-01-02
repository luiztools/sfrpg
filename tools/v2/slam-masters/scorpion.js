function TheScorpion() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Fama", 4);
    antecedentes[4] = newCaracteristica("Recursos", 4);
    antecedentes[5] = newCaracteristica("Staff", 3);

    return {
        Nome: "The Scorpion",
        Estilo: "Vale-Tudo",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Cruza os braços em silêncio, enquanto raios estalam ao seu redor",
        Conceito: "Líder mascarado da BWA",
        Cronica: "Slam Masters",
        Equipe: "BWA",
        Time: "Silent Assassins",
        Forca: 4,
        Destreza: 5,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 2,
        Labia: 2,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 4,
        Computador: 0,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        ManobrasEspeciais: "Jump, Handstand Kick, Double Hit Kick, Double Dread Kick, Gekiro, Flash Kick, Yoga Teleport, Throw, Suplex, Pile Driver, Spinning Pile Driver, Flying Head Butt, Head Butt",
        Combos: "Short para Double Dread Kick, Forward para Gekiro",
        Gloria: 7,
        Honra: 5,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 14,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(TheScorpion());
