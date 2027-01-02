function JumboFlapjack() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 3);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Fama", 2);

    return {
        Nome: "Jumbo Flapjack",
        Estilo: "Wrestling",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Bate com as mãos na barriga e gargalha do oponente",
        Conceito: "Segurança de bar beberrão",
        Cronica: "Slam Masters",
        Equipe: "BWA",
        Time: "Silent Assassins",
        Forca: 5,
        Destreza: 2,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 4,
        Labia: 2,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 1,
        Bloqueio: 1,
        Apresamento: 4,
        Esportes: 3,
        Foco: 4,
        ManobrasEspeciais: "Jump, Head Butt, Flying Head Butt, Throw, Thigh Press, Bear Hug, Neck Choke, Acid Breath, Fireball, Yoga Flame",
        Combos: "Acid Breath para Bear Hug (Dizzy)",
        Gloria: 4,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 13,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(JumboFlapjack());
