function HeihachiTekken4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 4);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Arena", 4);
    antecedentes[4] = newCaracteristica("Empresário", 5);
    antecedentes[5] = newCaracteristica("Recursos", 5);
    antecedentes[6] = newCaracteristica("Fama", 3);
    antecedentes[7] = newCaracteristica("Staff", 5);

    const personagem = {
        Nome: "Heihachi Mishima",
        Estilo: "Karatê Shotokan",
        Escola: "Professor Particular",
        Equipe: "Tekken Force",
        Time: "Tekken Force",
        Jogador: "NPC",
        Assinatura: "Determinação",
        Conceito: "Lutador em busca de poder pessoal",
        Cronica: "Tekken 4",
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
        Lideranca: 3,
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
        Bloqueio: 6,
        Apresamento: 5,
        Esportes: 5,
        Foco: 5,
        ManobrasEspeciais: "Buffalo Punch, Double Hit Punch, Ducking Fierce, Hurricane Kick, Power Uppercut, Dragon Punch, Head Butt, Spinning Back Fist, Double Hit Kick, Foot Sweep, Throw, Head Butt Grab Attack, Take Down, Brain Cracker, Pile Driver, Air Suplex, Suplex, Jump, Kippup, Hyper Tackle, Psychokinetic Channeling, Block And Grab, Cross Counter, Punch Defense, Kick Defense, Deflecting Punch, Zen No Mind",
        Combos: "Double Hit Punch para Power Uppercut para Power Uppercut; Double Hit Punch para Double Hit Punch para Buffalo Punch; Jump Foward para Foot Sweep para Dragon Punch; Fierce para Hurricane Kick para Foot Sweep; Bloqueio para Pile Driver para Foot Sweep; Movimento para Hyper Tackle",
        Gloria: 9,
        Honra: 4,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10
    };
    return personagem;
}

function HeihachiTk1() {
    const personagem = HeihachiTk3();
    personagem.Cronica = "Tekken 2";
    personagem.Equipe = "Mishima Zaibatsu";
    delete personagem.Time;
    personagem.Soco = 5;
    personagem.Chute = 5;
    personagem.Bloqueio = 3;
    personagem.Apresamento = 5;
    personagem.Esportes = 3;
    personagem.Foco = 5;
    personagem.Chi = 8;
    personagem.ForcaVontade = 8;
    personagem.Honra = 2;
    personagem.Gloria = 7;
    personagem.Saude = 17;
    personagem.Posto = 8;
    return personagem;
}

function HeihachiTk8() {
    const personagem = HeihachiTekken4();
    personagem.Cronica = "Tekken 8";
    personagem.Foco = 6;
    personagem.Gloria = 10;
    personagem.Chi = 10;
    personagem.ForcaVontade = 10;
    personagem.Saude = 20;
    personagem.Posto = 10;
    return personagem;
}

// Tekken 3 (gerada): parte da Tekken 4, com Chi, Força de Vontade, Honra, Glória e Posto 1 a menos e PC na faixa do Posto.
function HeihachiTk3() {
    const personagem = HeihachiTekken4();
    personagem.Cronica = "Tekken 3";
    personagem.Soco = 6;
    personagem.Chute = 6;
    personagem.Bloqueio = 6;
    personagem.Apresamento = 5;
    personagem.Esportes = 5;
    personagem.Foco = 5;
    personagem.Chi = 9;
    personagem.ForcaVontade = 9;
    personagem.Honra = 3;
    personagem.Gloria = 8;
    personagem.Saude = 18;
    personagem.Posto = 9;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = HeihachiTk3();
else if (getParameterByName('age') === 'tk1') npc = HeihachiTk1();
else if (getParameterByName('age') === 'tk8') npc = HeihachiTk8();
else npc = HeihachiTekken4();

npc = calcPC(npc);