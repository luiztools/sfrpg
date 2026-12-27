function PaulTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 1);
    antecedentes[4] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Paul Phoenix",
        Estilo: "Karatê Rindoukan",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Levanta os braços e comemora a vitória",
        Conceito: "Andarilho",
        Cronica: "Tekken 2",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 1,
        Interrogacao: 3,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 3,
        Labia: 2,
        LutaCega: 3,
        Conducao: 4,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 1,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 3,
        Foco: 5,
        ManobrasEspeciais: "Power Uppercut, Double Hit Punch, Dashing Punch, Triple Strike, Double Hit Kick, Foot Sweep, Spinning Foot Sweep, Slide Kick, Wounded Knee, Kick Defense, Punch Defense, Block And Grab, Throw, Back Roll Throw, Pin, Improved Pin, Dislocate Limb, Flying Tackle, Jump, Kippup, Drunken Monkey Roll, Hyper Tackle, Turn Punch, Tameshiwari, Psychokinetic Channeling",
        Combos: "Double Hit Punch para Double Hit Punch para Dashing Punch, Jump para Double Hit Kick para Roundhouse, Bloqueio para Block And Grab para Improved Pin, Bloqueio para Tameshiwari, Movimento para Hyper Tackle",
        Gloria: 7,
        Honra: 5,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

function PaulTk3() {
    const personagem = PaulTk1();
    personagem.Cronica = "Tekken 3";
    personagem.Forca = 5;
    personagem.Destreza = 5;
    personagem.Vigor = 5;
    personagem.Chute = 4;
    personagem.Apresamento = 4;
    personagem.ManobrasEspeciais = "Power Uppercut, Double Hit Punch, Dashing Punch, Triple Strike, Double Hit Kick, Foot Sweep, Spinning Foot Sweep, Slide Kick, Wounded Knee, Kick Defense, Punch Defense, Block And Grab, Grappling Defense, Throw, Back Roll Throw, Pin, Improved Pin, Dislocate Limb, Flying Tackle, Jump, Kippup, Drunken Monkey Roll, Hyper Tackle, Turn Punch, Tameshiwari, Psychokinetic Channeling";
    personagem.Gloria = 8;
    personagem.Honra = 6;
    personagem.Chi = 4;
    personagem.ForcaVontade = 7;
    personagem.Saude = 16;
    personagem.Posto = 7;
    personagem.Antecedentes = [newCaracteristica("Aliados", 2), newCaracteristica("Contatos", 2), newCaracteristica("Fama", 3), newCaracteristica("Recursos", 1), newCaracteristica("Sensei", 3)];
    return personagem;
}

function PaulTk4() {
    const personagem = PaulTk3();
    personagem.Cronica = "Tekken 4";
    personagem.Bloqueio = 4;
    personagem.Esportes = 5;
    personagem.Gloria = 9;
    personagem.Honra = 7;
    personagem.Chi = 6;
    personagem.ForcaVontade = 9;
    personagem.Saude = 19;
    personagem.Chute = 5;
    personagem.Foco = 4;
    personagem.Posto = 8;
    personagem.Antecedentes = [newCaracteristica("Aliados", 1), newCaracteristica("Contatos", 2), newCaracteristica("Fama", 3), newCaracteristica("Recursos", 1), newCaracteristica("Sensei", 3)];
    return personagem;
}

function PaulTk8() {
    const personagem = PaulTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Soco = 6;
    personagem.Chute = 5;
    personagem.Gloria = 10;
    personagem.Honra = 8;
    personagem.Chi = 7;
    personagem.ForcaVontade = 10;
    personagem.Saude = 20;
    personagem.Posto = 9;
    personagem.Antecedentes = [newCaracteristica("Aliados", 2), newCaracteristica("Contatos", 2), newCaracteristica("Fama", 3), newCaracteristica("Recursos", 1), newCaracteristica("Sensei", 3)];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = PaulTk3();
else if (getParameterByName('age') === 'tk1') npc = PaulTk1();
else if (getParameterByName('age') === 'tk8') npc = PaulTk8();
else npc = PaulTk4();
npc = calcPC(npc);
