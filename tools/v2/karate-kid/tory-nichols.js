function ToryNicholsKarateKid() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Recursos", 1);
    antecedentes[2] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Tory Nichols",
        Estilo: "Kickboxe",
        Escola: "Várias",
        Jogador: "NPC",
        Assinatura: "Ri do oponente caído",
        Conceito: "Estudante",
        Cronica: "Cobra Kai",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 3,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 1,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Brain Cracker, Knee Basher, Double Hit Kick, Elbow Smash",
        Combos: "",
        Gloria: 1,
        Honra: 2,
        Chi: 2,
        ForcaVontade: 5,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 2
    };
}

function ToryNicholsGame() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Recursos", 1);
    antecedentes[2] = newCaracteristica("Sensei", 3);
    antecedentes[3] = newCaracteristica("Elemental (Ar)", 2);

    return {
        Nome: "Tory Nichols",
        Estilo: "Kickboxe",
        Escola: "Várias",
        Jogador: "NPC",
        Assinatura: "Ri do oponente caído",
        Conceito: "Estudante",
        Cronica: "Cobra Kai: The Game",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 3,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 1,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Brain Cracker, Knee Basher, Double Hit Kick, Elbow Smash, Air Blast, Reverse Frontal Kick, Ax Kick, Backflip Kick, Haymaker, Flash Kick, Foot Sweep, Spinning Foot Sweep, Drunken Monkey Roll, Shock Treatment",
        Combos: "Air Blast para Ax Kick (Dizzy), Foot Sweep para Reverse Frontal Kick, Backflip Kick para Flash Kick",
        Gloria: 1,
        Honra: 2,
        Chi: 2,
        ForcaVontade: 5,
        Saude: 10,
        Divisao: "Livre",
        Posto: 3
    };
}

let npc;
if (getParameterByName('age') === 'game') npc = ToryNicholsGame();
else npc = ToryNicholsKarateKid();
npc = calcPC(npc);
