function RBear() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Aliados", 2);

    const pericias = [];
    pericias[0] = newCaracteristica("Navegação", 3);

    return {
        Nome: "R. Bear",
        Estilo: "Boxe",
        Escola: "Ringues de boxe",
        Jogador: "NPC",
        Assinatura: "Encolhe-se atrás das luvas",
        Conceito: "Boxeador marinheiro",
        Cronica: "Streets of Rage 2",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 6,
        Destreza: 3,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 2,
        Labia: 2,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 0,
        NovasPericias: pericias,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 0,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Head Butt, Power Uppercut, Fist Sweep, Heart Punch, Dashing Uppercut",
        Combos: "Jab para Heart Punch, Fist Sweep para Power Uppercut",
        Gloria: 2,
        Honra: 1,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 18,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(RBear());
