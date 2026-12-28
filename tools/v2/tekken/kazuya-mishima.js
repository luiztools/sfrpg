function KazuyaTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Fúria Assassina (Devil)", 5);
    antecedentes[3] = newCaracteristica("Recursos", 5);
    antecedentes[4] = newCaracteristica("Staff", 5);
    antecedentes[5] = newCaracteristica("Sensei", 5);
    antecedentes[6] = newCaracteristica("Apoio", 4);
    antecedentes[7] = newCaracteristica("Fama", 3);

    return {
        Nome: "Kazuya Mishima",
        Estilo: "Karatê Shotokan",
        Escola: "Heihachi Mishima",
        Equipe: "Mishima Zaibatsu",
        Jogador: "NPC",
        Assinatura: "Determinação",
        Conceito: "Lutador em busca de vingança",
        Cronica: "Tekken 2",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 4,
        Labia: 3,
        LutaCega: 4,
        Conducao: 3,
        Lideranca: 4,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 2,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Double Hit Kick, Double Hit Punch, Power Uppercut, Dragon Punch, Head Butt, Spinning Back Fist, Throw, Head Butt Grab Attack, Take Down, Psychokinetic Channeling",
        Combos: "Double Hit Punch para Double Hit Punch para Head Butt Grab Attack, Double Hit Punch para Double Hit Punch para Spinning Back Fist, Double Hit Punch para Double Hit Kick para Dragon Punch, Double Hit Punch para Double Hit Kick para Roundhouse, Bloqueio para Throw para Foot Sweep",
        Gloria: 8,
        Honra: 5,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Livre",
        Posto: 7
    };
}

function KazuyaTk4() {
    const personagem = KazuyaTk1();
    personagem.Equipe = "G Corporation";
    personagem.Cronica = "Tekken 4";
    personagem.Gloria = 9;
    personagem.Honra = 6;
    personagem.Chi = 7;
    personagem.ForcaVontade = 9;
    personagem.Saude = 19;
    personagem.Foco = 5;
    personagem.Posto = 8;
    personagem.Time = "G Corporation";
    personagem.Antecedentes = [newCaracteristica("Aliados", 2), newCaracteristica("Contatos", 2), newCaracteristica("Fúria Assassina (Devil)", 5), newCaracteristica("Recursos", 2), newCaracteristica("Sensei", 5), newCaracteristica("Apoio", 3)];
    personagem.Lideranca = 3;
    return personagem;
}

function KazuyaTk8() {
    const personagem = KazuyaTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Forca = 6;
    personagem.Destreza = 6;
    personagem.Vigor = 6;
    personagem.Soco = 7;
    personagem.Chute = 7;
    personagem.Bloqueio = 6;
    personagem.Esportes = 6;
    personagem.Gloria = 10;
    personagem.Posto = 9;
    personagem.Antecedentes = [newCaracteristica("Aliados", 2), newCaracteristica("Contatos", 5), newCaracteristica("Fúria Assassina (Devil)", 5), newCaracteristica("Recursos", 5), newCaracteristica("Staff", 5), newCaracteristica("Sensei", 5), newCaracteristica("Apoio", 5), newCaracteristica("Fama", 5)];
    personagem.Lideranca = 5;
    personagem.Chi = 8;
    personagem.ForcaVontade = 10;
    return personagem;
}

function DevilKazuya() {
    const personagem = KazuyaTk4();
    personagem.Nome = "Devil Kazuya";
    personagem.Forca = 6;
    personagem.Destreza = 6;
    personagem.Vigor = 6;
    personagem.Esportes = 5;
    personagem.Posto = 9;
    personagem.ManobrasEspeciais += ", Flight, Bite, Claw, Lightning";
    personagem.Divisao = "Duelistas";
    personagem.Antecedentes = [newCaracteristica("Aliados", 2), newCaracteristica("Contatos", 2), newCaracteristica("Recursos", 2), newCaracteristica("Sensei", 5), newCaracteristica("Criatura Sobrenatural", 5), newCaracteristica("Apoio", 3)];
    personagem.Apresamento = 5;
    personagem.Chi = 8;
    personagem.ForcaVontade = 10;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk1') npc = KazuyaTk1();
else if (getParameterByName('age') === 'devil') npc = DevilKazuya();
else if (getParameterByName('age') === 'tk8') npc = KazuyaTk8();
else npc = KazuyaTk4();
npc = calcPC(npc);
