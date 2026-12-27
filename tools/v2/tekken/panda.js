function PandaTk3() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Empresário", 3);
    antecedentes[2] = newCaracteristica("Híbrido Animal", 5);
    antecedentes[3] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Panda",
        Estilo: "Wrestling",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Levanta os braços",
        Conceito: "Guarda-costas",
        Cronica: "Tekken 3",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Bear Hug, Double Hit Punch, Buffalo Punch, Head Bite, Head Butt, Claw, Bite",
        Combos: "Double Hit Punch para Double Hit Punch para Buffalo Punch, Bloqueio para Bear Hug para Head Bite",
        Gloria: 3,
        Honra: 4,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 13,
        Divisao: "Livre",
        Posto: 4
    };
}

function PandaTk4() {
    const personagem = PandaTk3();
    personagem.Cronica = "Tekken 4";
    personagem.Soco = 4;
    personagem.Bloqueio = 4;
    personagem.Gloria = 4;
    personagem.Saude = 16;
    personagem.Chute = 4;
    personagem.Posto = 5;
    return personagem;
}

function PandaTk8() {
    const personagem = PandaTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Soco = 5;
    personagem.Chute = 5;
    personagem.Gloria = 5;
    personagem.Honra = 5;
    personagem.ForcaVontade = 5;
    personagem.Saude = 17;
    personagem.Apresamento = 5;
    personagem.Bloqueio = 5;
    personagem.Posto = 6;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = PandaTk3();
else if (getParameterByName('age') === 'tk8') npc = PandaTk8();
else npc = PandaTk4();
npc = calcPC(npc);
