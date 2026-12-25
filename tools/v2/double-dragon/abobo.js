function Abobo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    antecedentes[4] = newCaracteristica("Staff", 4);

    return {
        Nome: "Abobo",
        Estilo: "Wrestling",
        Escola: "As Ruas",
        Jogador: "NPC",
        Assinatura: "Bate no peito",
        Conceito: "Braço Direito",
        Cronica: "Double Dragon",
        Forca: 7,
        Destreza: 2,
        Vigor: 7,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 6,
        Perspicacia: 0,
        Manha: 5,
        Labia: 3,
        LutaCega: 1,
        Conducao: 4,
        Lideranca: 3,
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
        Soco: 4,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 6,
        Esportes: 3,
        Foco: 4,
        ManobrasEspeciais: "Buffalo Punch, Power Uppercut, Head Butt, Triple Strike, Shockwave, Foot Sweep, Throw, Bear Hug, Suplex, Pile Driver, Jump, Air Smash, Thunderclap, Toughskin, Grappling Defense",
        Combos: "Pile Driver para Pile Driver para Throw (Dizzy), Shockwave para Shockwave para Shockwave, Movimento para Buffalo Punch",
        Gloria: 8,
        Honra: 1,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(Abobo());
