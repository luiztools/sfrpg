function HwoarangTk3() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Recursos", 3);
    antecedentes[2] = newCaracteristica("Sensei", 3);
    antecedentes[3] = newCaracteristica("Aliados", 2);

    return {
        Nome: "Hwoarang",
        Estilo: "Tae Kwon Dô",
        Escola: "Baek Doo San",
        Jogador: "NPC",
        Assinatura: "Chutes no Ar",
        Conceito: "Militar",
        Cronica: "Tekken 3",
        Equipe: "Exército Coreano",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 3,
        Labia: 3,
        LutaCega: 4,
        Conducao: 3,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 3,
        Foco: 3,
        ManobrasEspeciais: "Jump, Kippup, Double Hit Punch, Triple Strike, Foot Sweep, Ax Kick, Double Dread Kick, Double Hit Kick, Hurricane Kick, Foot Sweep, Slide Kick, Stepping Front Kick, Wounded Knee, Rhino Horn, Throw, Take Down, Psychokinetic Channeling, Kick Defense, Flamingo Stance",
        Combos: "Stepping Front Kick para Double Hit Kick para Rhino Horn; Bloqueio para Hurricane Kick para Rhino Horn; Movimento para Slide Kick para Foot Sweep; Bloqueio para Take Down para Foot Sweep; Double Hit Punch para Triple Strike",
        Gloria: 5,
        Honra: 5,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

function HwoarangTk4() {
    const personagem = HwoarangTk3();
    personagem.Cronica = "Tekken 4";
    personagem.Chute = 7;
    personagem.Bloqueio = 4;
    personagem.Esportes = 5;
    personagem.Gloria = 6;
    personagem.Honra = 6;
    personagem.Chi = 3;
    personagem.ForcaVontade = 8;
    personagem.Saude = 18;
    personagem.Apresamento = 4;
    personagem.Posto = 7;
    personagem.Antecedentes = [newCaracteristica("Apoio", 3), newCaracteristica("Contatos", 3), newCaracteristica("Recursos", 3), newCaracteristica("Sensei", 3)];
    personagem.Manha = 2;
    personagem.Labia = 2;
    personagem.Conducao = 2;
    return personagem;
}

function HwoarangTk8() {
    const personagem = HwoarangTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Chute = 8;
    personagem.Apresamento = 4;
    personagem.Esportes = 5;
    personagem.Gloria = 7;
    personagem.Honra = 7;
    personagem.Chi = 4;
    personagem.ForcaVontade = 9;
    personagem.Saude = 19;
    personagem.Posto = 8;
    personagem.Antecedentes = [newCaracteristica("Apoio", 1), newCaracteristica("Contatos", 3), newCaracteristica("Recursos", 3), newCaracteristica("Sensei", 3), newCaracteristica("Aliados", 3), newCaracteristica("Fama", 2)];
    delete personagem.Equipe;
    personagem.Lideranca = 3;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = HwoarangTk3();
else if (getParameterByName('age') === 'tk8') npc = HwoarangTk8();
else npc = HwoarangTk4();

npc = calcPC(npc);