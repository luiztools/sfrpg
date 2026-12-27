function Abadede() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Fama", 2);

    const talentos = [];
    talentos[0] = newCaracteristica("Procurar", 4);

    const pericias = [];
    pericias[0] = newCaracteristica("Publicidade", 4);
    pericias[1] = newCaracteristica("Demolições", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 2);

    return {
        Nome: "Abadede",
        Estilo: "Wrestling",
        Escola: "Ringues de luta-livre profissional",
        Jogador: "NPC",
        Assinatura: "Flexiona os bíceps",
        Conceito: "Promotor de lutas clandestinas",
        Cronica: "Streets of Rage",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 0,
        Manha: 2,
        Labia: 3,
        NovosTalentos: talentos,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 0,
        NovasPericias: pericias,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 3,
        Estilos: 0,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 3,
        Foco: 1,
        ManobrasEspeciais: "Jump, Throw",
        Combos: "",
        Gloria: 3,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 3
    };
}

function AbadedeSoR4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Fama", 2);

    const talentos = [];
    talentos[0] = newCaracteristica("Procurar", 4);

    const pericias = [];
    pericias[0] = newCaracteristica("Publicidade", 4);
    pericias[1] = newCaracteristica("Demolições", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 2);

    return {
        Nome: "Abadede",
        Estilo: "Wrestling",
        Escola: "Ringues de luta-livre profissional",
        Jogador: "NPC",
        Assinatura: "Flexiona os bíceps",
        Conceito: "Promotor de lutas clandestinas",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 0,
        Manha: 2,
        Labia: 3,
        NovosTalentos: talentos,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 0,
        NovasPericias: pericias,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 3,
        Estilos: 0,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 4,
        Foco: 1,
        ManobrasEspeciais: "Jump, Throw",
        Combos: "Bloqueio para Throw",
        Gloria: 3,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 4
    };
}

let npc;
if (getParameterByName('age') === 'sor4')
    npc = AbadedeSoR4();
else
    npc = Abadede();
npc = calcPC(npc);
