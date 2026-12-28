function AdamHunter() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Contatos", 3);

    return {
        Nome: "Adam Hunter",
        Estilo: "Boxe",
        Escola: "Ginásio de Boxe da Cidade",
        Jogador: "NPC",
        Assinatura: "Serenidade",
        Conceito: "Especialista em bonsai",
        Cronica: "Streets of Rage",
        Time: "Streets of Rage",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 2,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 1,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 1,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Knee Basher, Elbow Smash, Power Uppercut, Hyper Fist, Triple Strike, Jump",
        Combos: "Knee Basher para Elbow Smash (Dizzy), Jab para Hyper Fist",
        Gloria: 0,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 12,
        Divisao: "Livre",
        Posto: 4
    };
}

function AdamSoR4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Apoio", 3);
    antecedentes[2] = newCaracteristica("Contatos", 3);

    return {
        Nome: "Adam Hunter",
        Estilo: "Boxe",
        Escola: "Ginásio de Boxe da Cidade",
        Jogador: "NPC",
        Assinatura: "Serenidade",
        Conceito: "Policial veterano e pai de Cherry",
        Cronica: "Streets of Rage 4",
        Time: "Streets of Rage",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 2,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 1,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 1,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Knee Basher, Elbow Smash, Power Uppercut, Hyper Fist, Triple Strike, Jump, Dragon Punch, Dashing Punch",
        Combos: "Knee Basher para Elbow Smash (Dizzy), Jab para Hyper Fist, Bloqueio para Knee Basher, Jab para Dashing Punch para Dragon Punch",
        Gloria: 0,
        Honra: 3,
        Chi: 2,
        ForcaVontade: 7,
        Saude: 14,
        Divisao: "Livre",
        Posto: 5
    };
}

let npc;
if (getParameterByName('age') === 'sor4')
    npc = AdamSoR4();
else
    npc = AdamHunter();

npc = calcPC(npc);
