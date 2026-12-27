function KumaTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Empresário", 3);
    antecedentes[2] = newCaracteristica("Híbrido Animal", 5);
    antecedentes[3] = newCaracteristica("Sensei", 5);

    return {
        Nome: "Kuma",
        Estilo: "Wrestling",
        Escola: "Heihachi Mishima",
        Equipe: "Mishima Zaibatsu",
        Jogador: "NPC",
        Assinatura: "Levanta os braços",
        Conceito: "Urso",
        Cronica: "Tekken 2",
        Forca: 6,
        Destreza: 3,
        Vigor: 6,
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
        Investigacao: 1,
        Medicina: 2,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Bear Hug, Double Hit Punch, Buffalo Punch, Head Bite, Head Butt, Claw, Bite",
        Combos: "Double Hit Punch para Double Hit Punch para Buffalo Punch, Bloqueio para Bear Hug para Head Bite",
        Gloria: 3,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 14,
        Divisao: "Livre",
        Posto: 4
    };
}

function KumaTk3() {
    const personagem = KumaTk1();
    personagem.Nome = "Kuma (filho)";
    personagem.Cronica = "Tekken 3";
    personagem.Saude = 16;
    personagem.Posto = 5;
    return personagem;
}

function KumaTk4() {
    const personagem = KumaTk3();
    personagem.Cronica = "Tekken 4";
    personagem.Soco = 4;
    personagem.Chute = 4;
    personagem.Bloqueio = 4;
    personagem.Gloria = 4;
    personagem.Honra = 4;
    personagem.Saude = 17;
    personagem.Posto = 6;
    personagem.Antecedentes = [newCaracteristica("Apoio", 3), newCaracteristica("Empresário", 3), newCaracteristica("Híbrido Animal", 5), newCaracteristica("Sensei", 5), newCaracteristica("Aliados", 1)];
    personagem.Sobrevivencia = 4;
    return personagem;
}

function KumaTk8() {
    const personagem = KumaTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Soco = 5;
    personagem.Gloria = 6;
    personagem.Honra = 5;
    personagem.Chi = 4;
    personagem.ForcaVontade = 5;
    personagem.Saude = 17;
    personagem.Chute = 5;
    personagem.Apresamento = 5;
    personagem.Bloqueio = 5;
    personagem.Posto = 6;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk1') npc = KumaTk1();
else if (getParameterByName('age') === 'tk3') npc = KumaTk3();
else if (getParameterByName('age') === 'tk8') npc = KumaTk8();
else npc = KumaTk4();
npc = calcPC(npc);
