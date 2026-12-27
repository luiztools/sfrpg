function XiaoyuTk3() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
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
        Cronica: "Tekken 3",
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
        Soco: 4,
        Chute: 6,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Double Hit Punch, Ducking Fierce, Monkey Grab Punch, Triple Strike, Foot Sweep, Spinning Foot Sweep, Double Hit Kick, Handstand Kick, Backflip Kick, Forward Flip Knee, Cartwheel Kick, Jump, Kippup, Flying Heel Stomp, Wall Spring, Drunken Monkey Roll, Air Throw, Throw, Take Down, Psychokinetic Channeling",
        Combos: "Double Hit Punch para Double Hit Punch para Ducking Fierce, Double Hit Punch para Double Hit Punch para Triple Strike, Double Hit Punch para Cartwheel Kick para Backflip Kick, Bloqueio para Take Down para Foot Sweep, Movimento para Forward Flip Knee",
        Gloria: 5,
        Honra: 5,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Livre",
        Posto: 7
    };
}

function XiaoyuTk4() {
    const personagem = XiaoyuTk3();
    personagem.Cronica = "Tekken 4";
    personagem.Soco = 5;
    personagem.Bloqueio = 4;
    personagem.Apresamento = 4;
    personagem.Esportes = 6;
    personagem.Gloria = 6;
    personagem.Honra = 6;
    personagem.Chi = 6;
    personagem.ForcaVontade = 8;
    personagem.Saude = 18;
    personagem.Posto = 8;
    return personagem;
}

function XiaoyuTk8() {
    const personagem = XiaoyuTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Esportes = 7;
    personagem.Gloria = 7;
    personagem.Honra = 7;
    personagem.Chi = 9;
    personagem.ForcaVontade = 9;
    personagem.Saude = 20;
    personagem.Apresamento = 5;
    personagem.Bloqueio = 5;
    personagem.Posto = 9;
    personagem.Antecedentes = [newCaracteristica("Aliados", 5), newCaracteristica("Contatos", 2), newCaracteristica("Fama", 1), newCaracteristica("Recursos", 2), newCaracteristica("Mascote", 5), newCaracteristica("Sensei", 3)];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk8') npc = XiaoyuTk8();
else if (getParameterByName('age') === 'tk3') npc = XiaoyuTk3();
else npc = XiaoyuTk4();
npc = calcPC(npc);
