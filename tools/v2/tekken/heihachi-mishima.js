function HeihachiTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Arena", 4);
    antecedentes[4] = newCaracteristica("Empresário", 5);
    antecedentes[5] = newCaracteristica("Recursos", 3);
    antecedentes[6] = newCaracteristica("Fama", 3);
    antecedentes[7] = newCaracteristica("Staff", 2);

    return {
        Nome: "Heihachi Mishima",
        Estilo: "Karatê Shotokan",
        Escola: "Professor Particular",
        Equipe: "Mishima Zaibatsu",
        Jogador: "NPC",
        Assinatura: "Determinação",
        Conceito: "Lutador em busca de poder pessoal",
        Cronica: "Tekken 2",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 4,
        Labia: 3,
        LutaCega: 4,
        Conducao: 3,
        Lideranca: 5,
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
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Buffalo Punch, Double Hit Punch, Ducking Fierce, Hurricane Kick, Power Uppercut, Dragon Punch, Head Butt, Spinning Back Fist, Double Hit Kick, Foot Sweep, Throw, Head Butt Grab Attack, Take Down, Brain Cracker, Pile Driver, Air Suplex, Suplex, Jump, Kippup, Hyper Tackle, Psychokinetic Channeling, Block And Grab, Cross Counter, Punch Defense, Kick Defense, Deflecting Punch, Zen No Mind",
        Combos: "Double Hit Punch para Power Uppercut para Power Uppercut; Double Hit Punch para Double Hit Punch para Buffalo Punch; Jump Foward para Foot Sweep para Dragon Punch; Fierce para Hurricane Kick para Foot Sweep; Bloqueio para Pile Driver para Foot Sweep; Movimento para Hyper Tackle",
        Gloria: 7,
        Honra: 2,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 17,
        Divisao: "Livre",
        Posto: 8
    };
}

function HeihachiTk3() {
    const personagem = HeihachiTk1();
    personagem.Equipe = "Tekken Force";
    personagem.Cronica = "Tekken 3";
    personagem.Soco = 6;
    personagem.Bloqueio = 4;
    personagem.Apresamento = 4;
    personagem.Esportes = 4;
    personagem.Gloria = 8;
    personagem.Honra = 3;
    personagem.Chi = 9;
    personagem.ForcaVontade = 9;
    personagem.Saude = 20;
    personagem.Chute = 5;
    personagem.Posto = 9;
    personagem.Time = "Tekken Force";
    personagem.Antecedentes = [newCaracteristica("Aliados", 2), newCaracteristica("Apoio", 5), newCaracteristica("Contatos", 5), newCaracteristica("Arena", 4), newCaracteristica("Empresário", 5), newCaracteristica("Recursos", 5), newCaracteristica("Fama", 4), newCaracteristica("Staff", 5)];
    personagem.Lideranca = 3;
    return personagem;
}

function HeihachiTekken4() {
    const personagem = HeihachiTk3();
    personagem.Cronica = "Tekken 4";
    personagem.Chute = 6;
    personagem.Bloqueio = 6;
    personagem.Apresamento = 5;
    personagem.Esportes = 5;
    personagem.Gloria = 9;
    personagem.Honra = 4;
    personagem.Chi = 10;
    personagem.ForcaVontade = 10;
    personagem.Saude = 20;
    personagem.Foco = 5;
    personagem.Posto = 9;
    personagem.Antecedentes = [newCaracteristica("Aliados", 2), newCaracteristica("Apoio", 5), newCaracteristica("Contatos", 5), newCaracteristica("Arena", 4), newCaracteristica("Empresário", 5), newCaracteristica("Recursos", 5), newCaracteristica("Fama", 5), newCaracteristica("Staff", 5)];
    return personagem;
}

function HeihachiTk8() {
    const personagem = HeihachiTekken4();
    personagem.Cronica = "Tekken 8";
    personagem.Gloria = 10;
    personagem.Chi = 10;
    personagem.ForcaVontade = 10;
    personagem.Saude = 20;
    personagem.Posto = 9;
    personagem.Antecedentes = [newCaracteristica("Aliados", 1), newCaracteristica("Apoio", 1), newCaracteristica("Contatos", 3), newCaracteristica("Arena", 4), newCaracteristica("Recursos", 2), newCaracteristica("Fama", 5)];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = HeihachiTk3();
else if (getParameterByName('age') === 'tk1') npc = HeihachiTk1();
else if (getParameterByName('age') === 'tk8') npc = HeihachiTk8();
else npc = HeihachiTekken4();

npc = calcPC(npc);