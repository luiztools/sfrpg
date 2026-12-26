function JackAbobo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Staff", 3);

    return {
        Nome: "Jack Abobo",
        Estilo: "Wrestling",
        Escola: "As Ruas",
        Jogador: "NPC",
        Assinatura: "Moicano, barba e óculos escuros",
        Conceito: "Braço Direito",
        Cronica: "Double Dragon (1987)",
        Forca: 6,
        Destreza: 2,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 5,
        Perspicacia: 0,
        Manha: 3,
        Labia: 2,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 1,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 3,
        Foco: 2,
        ManobrasEspeciais: "Buffalo Punch, Power Uppercut, Head Butt, Foot Sweep, Throw, Bear Hug, Suplex, Pile Driver, Jump, Air Smash, Grappling Defense",
        Combos: "Pile Driver para Throw (Dizzy), Movimento para Buffalo Punch",
        Gloria: 3,
        Honra: 1,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 14,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(JackAbobo());
