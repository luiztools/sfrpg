function MessOBradovich() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Sensei", 4);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Apoio", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 2);

    return {
        Nome: "Mess O'Bradovich",
        Estilo: "Sanbo",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Levanta os braços mostrando a força",
        Conceito: "Peregrino",
        Cronica: "Cadillacs & Dinossauros",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 0,
        Labia: 0,
        LutaCega: 2,
        Conducao: 4,
        Lideranca: 0,
        Seguranca: 4,
        Furtividade: 1,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 3,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 0,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Turbo Spinning Clothesline, Buffalo Punch, Air Smash, Siberian Suplex, Spinning Clothesline, Suplex, Pile Driver, Bear Hug, Jump, Spinning Pile Driver, Brain Cracker",
        Combos: "Turbo Spinning Clothesline para Fierce (Dizzy), Movimento para Air Smash (Dizzy)",
        Gloria: 4,
        Honra: 5,
        Chi: 1,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8,
        Vitorias: 29,
        Derrotas: 4,
        Empates: 7,
        KOs: 18
    };
}

const npc = calcPC(MessOBradovich());
