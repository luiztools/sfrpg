function BryanTk3() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Bryan Fury",
        Estilo: "Kickboxe",
        Escola: "Interpol",
        Jogador: "NPC",
        Assinatura: "Gargalha de forma insana sobre o oponente caído",
        Conceito: "Policial corrupto reanimado",
        Cronica: "Tekken 3",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 4,
        Labia: 1,
        LutaCega: 5,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 1,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Jump, Kippup, Dashing Punch, Jet Uppercut, Elbow Smash, Foot Sweep, Stepping Front Kick, Double Hit Knee, Flying Knee Thrust, Knee Basher, Throw, Toughskin, San He",
        Combos: "Elbow Smash para Dashing Punch, Foot Sweep para Jet Uppercut (Dizzy), Double Hit Knee para Elbow Smash",
        Gloria: 4,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 6
    };
}

function BryanTk4() {
    const personagem = BryanTk3();
    personagem.Conceito = "Ciborgue fora de controle";
    personagem.Cronica = "Tekken 5";
    personagem.Antecedentes[0] = newCaracteristica("Cibernético", 4);
    personagem.Antecedentes[2] = newCaracteristica("Fama", 2);
    personagem.ManobrasEspeciais = "Jump, Kippup, Dashing Punch, Jet Uppercut, Elbow Smash, Foot Sweep, Stepping Front Kick, Ax Kick, Double Hit Knee, Flying Knee Thrust, Clinch, Knee Basher, Throw, Toughskin, San He";
    personagem.Combos = "Elbow Smash para Dashing Punch, Foot Sweep para Jet Uppercut (Dizzy), Clinch para Knee Basher (Dizzy), Double Hit Knee para Elbow Smash";
    personagem.Gloria = 5;
    personagem.ForcaVontade = 7;
    personagem.Saude = 17;
    personagem.Posto = 7;
    return personagem;
}

function BryanTk8() {
    const personagem = BryanTk4();
    personagem.Conceito = "Arauto do Caos";
    personagem.Cronica = "Tekken 8";
    personagem.Sobrevivencia = 4;
    personagem.Antecedentes[0] = newCaracteristica("Cibernético", 5);
    personagem.Antecedentes[2] = newCaracteristica("Fama", 3);
    personagem.Esportes = 2;
    personagem.ManobrasEspeciais = "Jump, Kippup, Dashing Punch, Jet Uppercut, Machine Gun Blow, Elbow Smash, Foot Sweep, Stepping Front Kick, Ax Kick, Double Hit Knee, Flying Knee Thrust, Clinch, Knee Basher, Throw, Toughskin, San He, Cross Counter";
    personagem.Combos = "Elbow Smash para Dashing Punch, Foot Sweep para Jet Uppercut (Dizzy), Machine Gun Blow para Jet Uppercut (Dizzy), Clinch para Knee Basher (Dizzy), Double Hit Knee para Elbow Smash, Bloqueio para Cross Counter";
    personagem.Gloria = 6;
    personagem.Saude = 17;
    personagem.ForcaVontade = 7;
    personagem.Posto = 8;
    personagem.NovasTecnicas = [newCaracteristica("Armas de Fogo", 3)];
    personagem.Armas = ["Escopeta","Submetralhadora","Bazuca"];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = BryanTk3();
else if (getParameterByName('age') === 'tk8') npc = BryanTk8();
else npc = BryanTk4();
npc = calcPC(npc);
