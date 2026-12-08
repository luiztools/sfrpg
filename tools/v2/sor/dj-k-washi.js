function KWashi() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Item de Poder (Equipamento de Som)", 5);
    antecedentes[1] = newCaracteristica("Item de Poder (Escudo de Energia)", 4);
    antecedentes[2] = newCaracteristica("Fama", 4);
    antecedentes[3] = newCaracteristica("Recursos", 3);

    const pericias = [];
    pericias[0] = newCaracteristica("Música", 5);

    return {
        Nome: "DJ K-Washi",
        Estilo: "Briga",
        Escola: "Pistas de dança e estúdios",
        Jogador: "NPC",
        Assinatura: "Ajusta os fones e solta a batida",
        Conceito: "DJ do concerto dos gêmeos Y",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 3,
        Destreza: 4,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 3,
        Labia: 4,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 4,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        Soco: 2,
        Chute: 1,
        Bloqueio: 4,
        Apresamento: 1,
        Esportes: 4,
        Foco: 3,
        ItensDePoder: { "Equipamento de Som": "Energy Ball, Musical Accompaniment", "Escudo de Energia": "Toughskin" },
        ManobrasEspeciais: "Jump",
        Combos: "",
        Gloria: 4,
        Honra: 0,
        Chi: 8,
        ForcaVontade: 7,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 3
    };
}

let npc;
const age = getParameterByName('age');
npc = KWashi();

npc = calcPC(npc);
