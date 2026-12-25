function MessOBradovich() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Sensei", 2);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Apoio", 1);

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
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 0,
        Labia: 0,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 0,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Buffalo Punch, Air Smash, Siberian Suplex, Spinning Clothesline, Suplex, Pile Driver, Bear Hug, Jump, Spinning Pile Driver, Brain Cracker",
        Combos: "Spinning Clothesline para Fierce (Dizzy), Movimento para Air Smash (Dizzy)",
        Gloria: 3,
        Honra: 5,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 12,
        Divisao: "Livre",
        Posto: 4,
        Vitorias: 29,
        Derrotas: 4,
        Empates: 7,
        KOs: 18
    };
}

const npc = calcPC(MessOBradovich());
