function BobTk4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Fama", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Bob",
        Estilo: "Karatê Rindoukan",
        Escola: "Freestyle Karate",
        Jogador: "NPC",
        Assinatura: "Dá um giro rápido no lugar, bate na barriga e diz: \"A combinação perfeita de velocidade e peso!\"",
        Conceito: "Prodígio do karatê que engordou para ganhar força",
        Cronica: "Tekken 6",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 3,
        Labia: 3,
        LutaCega: 1,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 3,
        Computador: 1,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 0,
        ManobrasEspeciais: "Jump, Kippup, Breakfall, Throw, Punch Defense, Esquives, Light Feet, Double Hit Punch, Spinning Back Fist, Power Uppercut, Dashing Uppercut, Hyper Tackle, Rolling Attack, Whirlwind Kick, Spinning Foot Sweep, Foot Sweep, Cartwheel Kick",
        Combos: "Double Hit Punch para Spinning Back Fist (Dizzy), Esquives para Dashing Uppercut, Spinning Foot Sweep para Rolling Attack, Jab para Jab para Power Uppercut",
        Gloria: 5,
        Honra: 6,
        Chi: 3,
        ForcaVontade: 8,
        Saude: 16,
        Divisao: "Livre",
        Posto: 7
    };
}

function BobTk8() {
    const personagem = BobTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Soco = 6;
    personagem.Gloria = 6;
    personagem.Honra = 7;
    personagem.Chi = 4;
    personagem.ForcaVontade = 9;
    personagem.Saude = 18;
    personagem.Apresamento = 4;
    personagem.Posto = 7;
    personagem.Antecedentes = [newCaracteristica("Contatos", 3), newCaracteristica("Fama", 4), newCaracteristica("Recursos", 4), newCaracteristica("Apoio", 2)];
    return personagem;
}

function SlimBob() {
    const personagem = BobTk4();
    personagem.Nome = "Slim Bob";
    personagem.Assinatura = "Gira no lugar, ajeita o cabelo e sorri: \"Rápido demais pra você?\"";
    personagem.Conceito = "Prodígio do karatê, leve e veloz";
    personagem.Cronica = "Tekken Tag Tournament 2";
    personagem.Forca = 4;
    personagem.Destreza = 6;
    personagem.Vigor = 4;
    personagem.Aparencia = 4;
    personagem.Esportes = 6;
    personagem.ManobrasEspeciais = "Jump, Kippup, Breakfall, Throw, Punch Defense, Esquives, Light Feet, Double Hit Punch, Spinning Back Fist, Power Uppercut, Dashing Uppercut, Rolling Attack, Whirlwind Kick, Spinning Foot Sweep, Foot Sweep, Cartwheel Kick, Backflip Kick";
    personagem.Combos = "Double Hit Punch para Spinning Back Fist (Dizzy), Esquives para Dashing Uppercut, Spinning Foot Sweep para Rolling Attack, Cartwheel Kick para Backflip Kick";
    return personagem;
}

let npc;
if (getParameterByName('age') === 'slim') npc = SlimBob();
else if (getParameterByName('age') === 'tk8') npc = BobTk8();
else npc = BobTk4();
npc = calcPC(npc);
