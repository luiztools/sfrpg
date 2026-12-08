function BlazeFielding() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Contatos", 2);

    return {
        Nome: "Blaze Fielding",
        Estilo: "Jiu Jitsu",
        Escola: "Polícia",
        Jogador: "NPC",
        Assinatura: "Roupas de couro",
        Conceito: "Dançarina",
        Cronica: "Streets of Rage",
        Time: "Streets of Rage",
        Forca: 3,
        Destreza: 5,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 2,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 1,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 1,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Knee Basher, Triple Strike, Backflip Kick, Suplex, Hair Throw, Back Roll Throw, Throw, Breakfall, Jump",
        Combos: "Knee Basher para Back Roll Throw, Knee Basher para Backflip Kick",
        Gloria: 2,
        Honra: 1,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 12,
        Divisao: "Livre",
        Posto: 4
    };
}

function BlazeSoR4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Contatos", 2);

    return {
        Nome: "Blaze Fielding",
        Estilo: "Jiu Jitsu",
        Escola: "Polícia",
        Jogador: "NPC",
        Assinatura: "Roupas de couro",
        Conceito: "Professora de artes marciais",
        Cronica: "Streets of Rage 4",
        Time: "Streets of Rage",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 6,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 3,
        Labia: 4,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 2,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 5,
        Foco: 3,
        ManobrasEspeciais: "Knee Basher, Triple Strike, Backflip Kick, Suplex, Hair Throw, Back Roll Throw, Throw, Breakfall, Jump, Energy Ball, Cartwheel Kick, Dive Kick, Flying Thrust Kick",
        Combos: "Knee Basher para Back Roll Throw, Knee Basher para Backflip Kick, Bloqueio para Knee Basher, Short para Flying Thrust Kick",
        Gloria: 3,
        Honra: 2,
        Chi: 4,
        ForcaVontade: 5,
        Saude: 14,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc;
if (getParameterByName('age') === 'sor4')
    npc = BlazeSoR4();
else
    npc = BlazeFielding();

npc = calcPC(npc);
