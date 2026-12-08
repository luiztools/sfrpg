function Shiva() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Recursos", 3);

    const talentos = [];
    talentos[0] = newCaracteristica("Instrução", 4);
    talentos[1] = newCaracteristica("Procurar", 2);

    const pericias = [];
    pericias[0] = newCaracteristica("Demolições", 3);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 2);

    return {
        Nome: "Shiva",
        Estilo: "Kung Fu (Kenpo)",
        Escola: "Escola de kenpo do pai",
        Jogador: "NPC",
        Assinatura: "Ajeita a faixa da cabeça",
        Conceito: "Guarda-costas de Mr. X",
        Cronica: "Streets of Rage",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 5,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 4,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 4,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 3,
        ManobrasEspeciais: "Elbow Smash, Handstand Kick, Shikan Ken, Double Hit Punch, Throw, Jump, Kippup, Whirlwind Kick, Shadow Kick, Triple Strike",
        Combos: "Double Hit Punch para Elbow Smash para Roundhouse, Movimento para Handstand Kick, Jump para Shikan Ken, Jump para Forward",
        Gloria: 6,
        Honra: 4,
        Chi: 7,
        ForcaVontade: 6,
        Saude: 19,
        Divisao: "Livre",
        Posto: 7
    };
}

function ShivaSoR4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Recursos", 3);

    const talentos = [];
    talentos[0] = newCaracteristica("Instrução", 5);
    talentos[1] = newCaracteristica("Procurar", 3);

    const pericias = [];
    pericias[0] = newCaracteristica("Demolições", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 3);

    return {
        Nome: "Shiva",
        Estilo: "Kung Fu (Kenpo)",
        Escola: "Escola de kenpo do pai",
        Jogador: "NPC",
        Assinatura: "Ajeita a faixa da cabeça",
        Conceito: "Mestre de kenpo independente",
        Cronica: "Streets of Rage 4",
        Forca: 6,
        Destreza: 6,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 6,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 4,
        Labia: 5,
        LutaCega: 5,
        Conducao: 1,
        Lideranca: 5,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 1,
        Arena: 3,
        Computador: 1,
        Investigacao: 4,
        Medicina: 5,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        Soco: 5,
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 6,
        Foco: 4,
        ManobrasEspeciais: "Elbow Smash, Handstand Kick, Shikan Ken, Double Hit Punch, Throw, Jump, Kippup, Whirlwind Kick, Shadow Kick, Triple Strike, Wheel Kick, Dashing Punch",
        Combos: "Double Hit Punch para Elbow Smash para Roundhouse, Movimento para Handstand Kick, Jump para Shikan Ken, Jump para Forward, Bloqueio para Elbow Smash, Jab para Dashing Punch",
        Gloria: 7,
        Honra: 5,
        Chi: 8,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

let npc;
if (getParameterByName('age') === 'sor4')
    npc = ShivaSoR4();
else
    npc = Shiva();

npc = calcPC(npc);
