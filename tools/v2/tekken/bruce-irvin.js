function BruceTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Bruce Irvin",
        Estilo: "Thai Kickboxe",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Dá uma joelhada no ar e encara o oponente caído",
        Conceito: "Guarda-costas",
        Cronica: "Tekken 2",
        Equipe: "Mishima Zaibatsu",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 4,
        Labia: 1,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Jump, Kippup, Triple Strike, Elbow Smash, Power Uppercut, Double Hit Kick, Stepping Front Kick, Wheel Kick, Foot Sweep, Wounded Knee, Tiger Knee, Double Hit Knee, Throw, Knee Basher, Kick Defense",
        Combos: "Triple Strike para Elbow Smash; Elbow Smash 2x para Tiger Knee (Dizzy); Wounded Knee para Stepping Front Kick; Throw para Knee Basher",
        Gloria: 4,
        Honra: 2,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

function BruceTk4() {
    const personagem = BruceTk1();
    personagem.Conceito = "Mercenário";
    personagem.Cronica = "Tekken 6";
    personagem.Equipe = "G Corporation";
    personagem.Interrogacao = 3;
    personagem.Perspicacia = 3;
    personagem.LutaCega = 2;
    personagem.Conducao = 3;
    personagem.Lideranca = 3;
    personagem.Seguranca = 4;
    personagem.Furtividade = 3;
    personagem.Sobrevivencia = 5;
    personagem.Computador = 1;
    personagem.Investigacao = 2;
    personagem.Medicina = 3;
    personagem.Estilos = 4;
    personagem.Antecedentes = [newCaracteristica("Aliados", 3), newCaracteristica("Apoio", 3), newCaracteristica("Contatos", 3), newCaracteristica("Fama", 2), newCaracteristica("Recursos", 3)];
    personagem.Bloqueio = 4;
    personagem.Esportes = 4;
    personagem.ManobrasEspeciais = "Jump, Kippup, Triple Strike, Elbow Smash, Power Uppercut, Double Hit Kick, Stepping Front Kick, Wheel Kick, Foot Sweep, Wounded Knee, Tiger Knee, Double Hit Knee, Flying Knee Thrust, Throw, Clinch, Knee Basher, Kick Defense, Maka Wara";
    personagem.Combos = "Triple Strike para Elbow Smash; Elbow Smash 2x para Tiger Knee (Dizzy); Wounded Knee para Stepping Front Kick; Clinch para Knee Basher (Dizzy); Bloqueio para Flying Knee Thrust";
    personagem.Gloria = 5;
    personagem.Saude = 18;
    personagem.Posto = 7;
    personagem.Time = "G Corporation";
    personagem.NovosTalentos = [newCaracteristica("Instrução", 3)];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk1') npc = BruceTk1();
else npc = BruceTk4();
npc = calcPC(npc);
