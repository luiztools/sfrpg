function MrX() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Aliados", 4);
    antecedentes[4] = newCaracteristica("Mascote", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 5);

    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Finanças", 4);

    const armas = [];
    armas[0] = "Submetralhadora";

    return {
        Nome: "Mr. X",
        Estilo: "Forças Especiais",
        Escola: "Guerras e quartéis",
        Jogador: "NPC",
        Assinatura: "Gargalhada",
        Conceito: "Líder do Sindicato",
        Cronica: "Streets of Rage",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 4,
        Labia: 3,
        NovosTalentos: talentos,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 2,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 2,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 1,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Power Uppercut, Throw, Kippup, Weapon Uppercut, Deflecting Punch",
        Combos: "Power Uppercut para Throw, Deflecting Punch para Throw",
        Gloria: 4,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 6
    };
}

function MrXSoR4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Aliados", 4);
    antecedentes[4] = newCaracteristica("Mascote", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 6);

    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 5);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Finanças", 5);

    const armas = [];
    armas[0] = "Submetralhadora";

    return {
        Nome: "Mr. X",
        Estilo: "Forças Especiais",
        Escola: "Guerras e quartéis",
        Jogador: "NPC",
        Assinatura: "Gargalhada",
        Conceito: "Líder do Sindicato",
        Cronica: "Streets of Rage 4",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 6,
        Destreza: 6,
        Vigor: 6,
        Carisma: 5,
        Manipulacao: 6,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 6,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 6,
        Perspicacia: 5,
        Manha: 5,
        Labia: 4,
        NovosTalentos: talentos,
        LutaCega: 2,
        Conducao: 3,
        Lideranca: 6,
        Seguranca: 4,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 1,
        Computador: 3,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 3,
        Estilos: 3,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 2,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 1,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Power Uppercut, Throw, Kippup, Weapon Uppercut, Deflecting Punch",
        Combos: "Power Uppercut para Throw, Deflecting Punch para Throw, Bloqueio para Power Uppercut",
        Gloria: 5,
        Honra: 1,
        Chi: 3,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc;
if (getParameterByName('age') === 'sor4')
    npc = MrXSoR4();
else
    npc = MrX();
npc = calcPC(npc);
