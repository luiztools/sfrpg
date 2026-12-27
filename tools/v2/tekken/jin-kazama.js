function JinTk3() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fúria Assassina (Devil)", 5);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    antecedentes[4] = newCaracteristica("Sensei", 5);
    antecedentes[5] = newCaracteristica("Apoio", 3);

    return {
        Nome: "Jin Kazama",
        Estilo: "Karatê Shotokan",
        Escola: "Dojô Mishima",
        Jogador: "NPC",
        Assinatura: "Faz um kata",
        Conceito: "Lutador em busca de vingança",
        Cronica: "Tekken 3",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 5,
        Manha: 3,
        Labia: 3,
        LutaCega: 4,
        Conducao: 3,
        Lideranca: 2,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 6,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 3,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Double Hit Kick, Slide Kick, Wounded Knee, Power Uppercut, Double Hit Punch, Throw, Pin, Improved Pin, Kick Defense, Punch Defense, Deflecting Punch, Psychokinetic Channeling",
        Combos: "Double Hit Kick para Wounded Knee para Double Hit Kick, Double Hit Kick para Wounded Knee para Roundhouse, Punch Defense para Throw para Slide Kick, Kick Defense para Throw para Slide Kick, Throw para Slide Kick para Pin",
        Gloria: 6,
        Honra: 8,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 16,
        Divisao: "Livre",
        Posto: 7
    };
}

function JinTk4() {
    const personagem = JinTk3();
    personagem.Cronica = "Tekken 4";
    personagem.Soco = 6;
    personagem.Bloqueio = 4;
    personagem.Apresamento = 4;
    personagem.Esportes = 4;
    personagem.Gloria = 7;
    personagem.Honra = 9;
    personagem.Chi = 8;
    personagem.ForcaVontade = 10;
    personagem.Saude = 19;
    personagem.Posto = 8;
    personagem.Antecedentes = [newCaracteristica("Aliados", 1), newCaracteristica("Contatos", 2), newCaracteristica("Fúria Assassina (Devil)", 5), newCaracteristica("Recursos", 2), newCaracteristica("Sensei", 5)];
    return personagem;
}

function JinTk8() {
    const personagem = JinTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Bloqueio = 5;
    personagem.Gloria = 8;
    personagem.Chi = 9;
    personagem.ForcaVontade = 10;
    personagem.Saude = 20;
    personagem.Posto = 9;
    personagem.Antecedentes = [newCaracteristica("Aliados", 4), newCaracteristica("Contatos", 4), newCaracteristica("Fúria Assassina (Devil)", 5), newCaracteristica("Recursos", 3), newCaracteristica("Sensei", 5), newCaracteristica("Apoio", 3), newCaracteristica("Fama", 4)];
    personagem.Lideranca = 4;
    return personagem;
}

function DevilJin() {
    const personagem = JinTk4();
    personagem.Nome = "Devil Jin";
    personagem.ManobrasEspeciais += ", Flight, Claw, Bite, Lightning";
    personagem.ForcaVontade = 10;
    personagem.Saude = 20;
    personagem.Divisao = "Duelistas";
    personagem.Apresamento = 5;
    personagem.Bloqueio = 5;
    personagem.Chi = 10;
    personagem.Forca = 6;
    personagem.Destreza = 6;
    personagem.Vigor = 6;
    personagem.Esportes = 5;
    personagem.Posto = 9;
    personagem.Antecedentes = [newCaracteristica("Aliados", 1), newCaracteristica("Contatos", 2), newCaracteristica("Recursos", 2), newCaracteristica("Sensei", 5), newCaracteristica("Criatura Sobrenatural", 5)];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = JinTk3();
else if (getParameterByName('age') === 'devil') npc = DevilJin();
else if (getParameterByName('age') === 'tk8') npc = JinTk8();
else npc = JinTk4();
npc = calcPC(npc);
