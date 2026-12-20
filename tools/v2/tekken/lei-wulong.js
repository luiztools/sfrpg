function LeiTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Fama", 2);
    antecedentes[4] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Lei Wulong",
        Estilo: "Kung Fu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Cambaleia como um bêbado e cai na gargalhada",
        Conceito: "Supertira",
        Cronica: "Tekken 2",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 6,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 4,
        Labia: 1,
        LutaCega: 2,
        Conducao: 4,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 4,
        Foco: 1,
        ManobrasEspeciais: "Jump, Kippup, Breakfall, Ground Fighting, Backflip, Kick Roll, Drunken Monkey Roll, Flamingo Stance, Hundred Shots, Lunging Punch, Reaping Palm, Rekka Ken, Spin Kick, Spinning Back Fist, Double Hit Kick, Handstand Kick, Foot Sweep, Throw, Punch Defense, Kick Defense, Deflecting Punch",
        Combos: "Jab para Rekka Ken para Rekka Ken (Dizzy); Short para Spin Kick para Foot Sweep; Drunken Monkey Roll para Lunging Punch; Deflecting Punch para Hundred Shots",
        Gloria: 4,
        Honra: 6,
        Chi: 4,
        ForcaVontade: 5,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

function LeiTk3() {
    const personagem = LeiTk1();
    personagem.Cronica = "Tekken 3";
    personagem.Prontidao = 5;
    personagem.LutaCega = 3;
    personagem.Lideranca = 2;
    personagem.Computador = 2;
    personagem.Estilos = 5;
    personagem.Soco = 5;
    personagem.Apresamento = 3;
    personagem.ManobrasEspeciais = "Jump, Kippup, Breakfall, Ground Fighting, Backflip, Kick Roll, Drunken Monkey Roll, Flamingo Stance, Hundred Shots, Lunging Punch, Reaping Palm, Rekka Ken, Spin Kick, Spinning Back Fist, Double Hit Kick, Handstand Kick, Cartwheel Kick, Foot Sweep, Throw, Punch Defense, Kick Defense, Deflecting Punch";
    personagem.Combos = "Jab para Rekka Ken para Rekka Ken (Dizzy); Short para Spin Kick para Foot Sweep; Drunken Monkey Roll para Lunging Punch; Deflecting Punch para Hundred Shots; Kick Roll para Handstand Kick";
    personagem.Gloria = 5;
    personagem.Honra = 7;
    personagem.Chi = 5;
    personagem.ForcaVontade = 8;
    personagem.Saude = 16;
    personagem.Posto = 7;
    personagem.Antecedentes = [newCaracteristica("Aliados", 3), newCaracteristica("Apoio", 3), newCaracteristica("Contatos", 4), newCaracteristica("Fama", 3), newCaracteristica("Recursos", 2)];
    return personagem;
}

function LeiTk4() {
    const personagem = LeiTk3();
    personagem.Cronica = "Tekken 4";
    personagem.Investigacao = 5;
    personagem.Soco = 6;
    personagem.Chute = 5;
    personagem.Bloqueio = 5;
    personagem.Esportes = 6;
    personagem.Foco = 3;
    personagem.ManobrasEspeciais += ", Psychokinetic Channeling";
    personagem.Gloria = 6;
    personagem.Honra = 8;
    personagem.Chi = 6;
    personagem.ForcaVontade = 9;
    personagem.Saude = 17;
    personagem.Posto = 8;
    personagem.Antecedentes = [newCaracteristica("Aliados", 3), newCaracteristica("Apoio", 1), newCaracteristica("Contatos", 4), newCaracteristica("Fama", 3), newCaracteristica("Recursos", 2)];
    return personagem;
}

function LeiTk8() {
    const personagem = LeiTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Bloqueio = 6;
    personagem.ManobrasEspeciais = "Jump, Kippup, Breakfall, Ground Fighting, Backflip, Kick Roll, Drunken Monkey Roll, Flamingo Stance, Hundred Shots, Lunging Punch, Reaping Palm, Rekka Ken, Spin Kick, Spinning Back Fist, Double Hit Kick, Handstand Kick, Cartwheel Kick, Foot Sweep, Throw, Punch Defense, Kick Defense, Deflecting Punch, Cross Counter, Psychokinetic Channeling";
    personagem.Combos = "Jab para Rekka Ken para Rekka Ken (Dizzy); Short para Spin Kick para Foot Sweep; Drunken Monkey Roll para Lunging Punch; Deflecting Punch para Hundred Shots; Kick Roll para Handstand Kick; Punch Defense para Cross Counter";
    personagem.Gloria = 7;
    personagem.Honra = 9;
    personagem.Chi = 7;
    personagem.ForcaVontade = 10;
    personagem.Saude = 20;
    personagem.Posto = 9;
    personagem.Antecedentes = [newCaracteristica("Aliados", 3), newCaracteristica("Apoio", 4), newCaracteristica("Contatos", 5), newCaracteristica("Fama", 4), newCaracteristica("Recursos", 2)];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk1') npc = LeiTk1();
else if (getParameterByName('age') === 'tk3') npc = LeiTk3();
else if (getParameterByName('age') === 'tk8') npc = LeiTk8();
else npc = LeiTk4();
npc = calcPC(npc);
