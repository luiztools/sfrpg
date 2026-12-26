function Murphy() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Fama", 3);
    antecedentes[2] = newCaracteristica("Aliados", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 5);

    const talentos = [];
    talentos[0] = newCaracteristica("Procurar", 5);

    const pericias = [];
    pericias[0] = newCaracteristica("Demolições", 5);
    pericias[1] = newCaracteristica("Reparos", 3);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Direito", 2);
    conhecimentos[1] = newCaracteristica("Linguística", 2);

    const armas = [];
    armas[0] = "Bazuca";
    armas[1] = "Uniforme Tático Completo";

    return {
        Nome: "Murphy",
        Estilo: "Forças Especiais",
        Escola: "Área de treinamento da polícia",
        Jogador: "NPC",
        Assinatura: "Apoia a bazuca no ombro",
        Conceito: "Policial e amigo de Axel",
        Cronica: "Streets of Rage",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 2,
        Labia: 0,
        NovosTalentos: talentos,
        LutaCega: 4,
        Conducao: 5,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 0,
        NovasPericias: pericias,
        Arena: 2,
        Computador: 3,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 2,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 2,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Throw, Power Uppercut, Double Hit Punch, Kippup, Jump",
        Combos: "Double Hit Punch para Power Uppercut",
        Gloria: 2,
        Honra: 3,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 12,
        Divisao: "Livre",
        Posto: 3
    };
}

function MurphySoR4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Fama", 3);
    antecedentes[2] = newCaracteristica("Aliados", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 6);
    tecnicas[1] = newCaracteristica("Bastão", 3);

    const talentos = [];
    talentos[0] = newCaracteristica("Procurar", 6);

    const pericias = [];
    pericias[0] = newCaracteristica("Demolições", 6);
    pericias[1] = newCaracteristica("Reparos", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Direito", 3);
    conhecimentos[1] = newCaracteristica("Linguística", 3);

    const armas = [];
    armas[0] = "Cassetete";
    armas[1] = "Escudo";
    armas[2] = "Uniforme Tático Completo";

    return {
        Nome: "Murphy",
        Estilo: "Forças Especiais",
        Escola: "Área de treinamento da polícia",
        Jogador: "NPC",
        Assinatura: "Bate o cassetete no escudo",
        Conceito: "Policial da tropa de choque",
        Cronica: "Streets of Rage 4",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 6,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 3,
        Labia: 1,
        NovosTalentos: talentos,
        LutaCega: 5,
        Conducao: 6,
        Lideranca: 1,
        Seguranca: 4,
        Furtividade: 3,
        Sobrevivencia: 1,
        NovasPericias: pericias,
        Arena: 3,
        Computador: 4,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 3,
        Estilos: 3,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 3,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Throw, Power Uppercut, Double Hit Punch, Kippup, Jump",
        Combos: "Double Hit Punch para Power Uppercut, Bloqueio para Throw, Cassetete Strong para Power Uppercut",
        Gloria: 3,
        Honra: 4,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 6
    };
}

let npc;
if (getParameterByName('age') === 'sor4')
    npc = MurphySoR4();
else
    npc = Murphy();

npc = calcPC(npc);
