function XiaoyuTk4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    antecedentes[4] = newCaracteristica("Mascote", 5);
    antecedentes[5] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Ling Xiaoyu",
        Estilo: "Wu Shu",
        Escola: "Acrobacia Chinesa",
        Jogador: "NPC",
        Assinatura: "Faz um kata",
        Conceito: "Estudante",
        Cronica: "Tekken 4",
        Forca: 4,
        Destreza: 7,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 3,
        Labia: 3,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 2,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 6,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 6,
        Foco: 3,
        ManobrasEspeciais: "Double Hit Punch, Ducking Fierce, Monkey Grab Punch, Triple Strike, Foot Sweep, Spinning Foot Sweep, Double Hit Kick, Handstand Kick, Backflip Kick, Forward Flip Knee, Cartwheel Kick, Jump, Kippup, Flying Heel Stomp, Wall Spring, Drunken Monkey Roll, Air Throw, Throw, Take Down, Psychokinetic Channeling",
        Combos: "Double Hit Punch para Double Hit Punch para Ducking Fierce, Double Hit Punch para Double Hit Punch para Triple Strike, Double Hit Punch para Cartwheel Kick para Backflip Kick, Bloqueio para Take Down para Foot Sweep, Movimento para Forward Flip Knee",
        Gloria: 6,
        Honra: 6,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Livre",
        Posto: 9
    };
}

// Tekken 3: parte da Tekken 4 com Chi, Força de Vontade, Honra, Glória e Posto 1 a menos (REGRAS.md).
function XiaoyuTk3() {
    const personagem = XiaoyuTk4();
    personagem.Cronica = "Tekken 3";
    personagem.Soco = 5;
    personagem.Chute = 6;
    personagem.Bloqueio = 4;
    personagem.Apresamento = 4;
    personagem.Esportes = 6;
    personagem.Foco = 3;
    personagem.Chi = 5;
    personagem.ForcaVontade = 7;
    personagem.Honra = 5;
    personagem.Gloria = 5;
    personagem.Saude = 17;
    personagem.Posto = 8;
    return personagem;
}

function XiaoyuTk8() {
    const personagem = XiaoyuTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Esportes = 7;
    personagem.Gloria = 7;
    personagem.Honra = 7;
    personagem.Chi = 7;
    personagem.ForcaVontade = 9;
    personagem.Saude = 20;
    personagem.Posto = 9;
    return personagem;
}

// Miharu Hirano (Tekken Tag Tournament 2): amiga de escola de Ling, com quase as mesmas manobras,
// mas menos experiente. PC na faixa do Posto 7: 1 Posto abaixo de Ling em Tekken 3 (XiaoyuTk3, Posto 8).
function MiharuTk4() {
    const personagem = XiaoyuTk4();
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    personagem.Nome = "Miharu Hirano";
    personagem.Escola = "Treino com Ling Xiaoyu";
    personagem.Assinatura = "Faz o sinal de V com os dedos e sorri";
    personagem.Cronica = "Tekken Tag Tournament 2";
    personagem.Antecedentes = antecedentes;
    personagem.Forca = 3;
    personagem.Destreza = 6;
    personagem.Vigor = 4;
    personagem.Manipulacao = 3;
    personagem.Lideranca = 1;
    personagem.LutaCega = 1;
    personagem.Furtividade = 2;
    personagem.Arena = 1;
    personagem.Misterios = 1;
    personagem.Estilos = 1;
    personagem.Soco = 4;
    personagem.Chute = 5;
    personagem.Bloqueio = 3;
    personagem.Apresamento = 3;
    personagem.Esportes = 6;
    personagem.ManobrasEspeciais = "Double Hit Punch, Ducking Fierce, Monkey Grab Punch, Triple Strike, Foot Sweep, Spinning Foot Sweep, Double Hit Kick, Handstand Kick, Backflip Kick, Cartwheel Kick, Jump, Kippup, Drunken Monkey Roll, Throw, Psychokinetic Channeling";
    personagem.Combos = "Double Hit Punch para Double Hit Punch para Ducking Fierce, Double Hit Punch para Cartwheel Kick para Backflip Kick, Handstand Kick para Foot Sweep";
    personagem.Gloria = 2;
    personagem.Honra = 5;
    personagem.Chi = 5;
    personagem.ForcaVontade = 7;
    personagem.Saude = 17;
    personagem.Posto = 7;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk8') npc = XiaoyuTk8();
else if (getParameterByName('age') === 'tk3') npc = XiaoyuTk3();
else if (getParameterByName('age') === 'miharu') npc = MiharuTk4();
else npc = XiaoyuTk4();
npc = calcPC(npc);
