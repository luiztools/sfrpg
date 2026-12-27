function RogerTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Híbrido Animal", 5);

    return {
        Nome: "Roger",
        Estilo: "Wrestling",
        Escola: "Doutor Bosconovitch",
        Equipe: "Mishima Zaibatsu",
        Jogador: "NPC",
        Assinatura: "Pula de um lado para o outro e bate as luvas",
        Conceito: "Canguru boxeador",
        Cronica: "Tekken 2",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 0,
        Labia: 0,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Kippup, Throw, Suplex, Pile Driver, Dislocate Limb, Grappling Defense, Boxing Punches, Double Hit Punch, Power Uppercut, Haymaker, Flying Thrust Kick, Air Smash, Wall Spring, Claw, Tail Slash, Tail Sweep",
        Combos: "Double Hit Punch para Power Uppercut para Haymaker (Dizzy), Bloqueio para Flying Thrust Kick, Air Smash para Pile Driver",
        Gloria: 2,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 3,
        Saude: 13,
        Divisao: "Duelistas",
        Posto: 4
    };
}

function RogerJrTk4() {
    const personagem = RogerTk1();
    personagem.Nome = "Roger Jr.";
    personagem.Conceito = "Mãe canguru com o filhote na bolsa";
    personagem.Cronica = "Tekken Tag Tournament 2";
    personagem.Saude = 16;
    personagem.Soco = 4;
    personagem.Bloqueio = 4;
    personagem.Posto = 5;
    return personagem;
}

function RogerJrTk8() {
    const personagem = RogerJrTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Chute = 5;
    personagem.Gloria = 4;
    personagem.Honra = 4;
    personagem.Chi = 3;
    personagem.ForcaVontade = 10;
    personagem.Saude = 17;
    personagem.Soco = 5;
    personagem.Bloqueio = 4;
    personagem.Posto = 6;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk1') npc = RogerTk1();
else if (getParameterByName('age') === 'tk8') npc = RogerJrTk8();
else npc = RogerJrTk4();
npc = calcPC(npc);
