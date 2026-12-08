function Bongo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Elemental (Fogo)", 2);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Apoio", 2);

    return {
        Nome: "Bongo",
        Estilo: "Sumô",
        Escola: "Família Big",
        Jogador: "NPC",
        Assinatura: "Cospe uma labareda para o alto",
        Conceito: "Lutador de rua cuspidor de fogo",
        Cronica: "Streets of Rage",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 5,
        Destreza: 2,
        Vigor: 6,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 2,
        Labia: 0,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 1,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 2,
        Foco: 2,
        ManobrasEspeciais: "Fire Strike, Flying Head Butt, Head Butt, Bear Hug",
        Combos: "Head Butt para Fire Strike",
        Gloria: 1,
        Honra: 0,
        Chi: 4,
        ForcaVontade: 5,
        Saude: 18,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(Bongo());
