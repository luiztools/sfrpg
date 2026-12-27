function KingITk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Empresário", 2);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Recursos", 2);
    antecedentes[5] = newCaracteristica("Staff", 2);

    return {
        Nome: "King I",
        Estilo: "Wrestling (Lucha Libre)",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Grito de vitória!",
        Conceito: "Padre Lutador",
        Cronica: "Tekken",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 0,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 1,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 6,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Buffalo Punch, Jumping Shoulder Butt, Power Uppercut, Double Hit Punch, Wounded Knee, Rhino Horn, Foot Sweep, Slide Kick, Block And Grab, Back Breaker, Dislocate Limb, Grappling Defense, Flying Tackle, Pin, Pile Driver, Siberian Suplex, Suplex, Thigh Press, Jump, Kippup, Throw",
        Combos: "Dislocate Limb para Siberian Suplex para Siberian Suplex, Siberian Suplex para Siberian Suplex para Pile Driver (C2), Bloqueio para Block And Grab para Pin (C1), Movimento para Rhino Horn",
        Gloria: 8,
        Honra: 5,
        Chi: 2,
        ForcaVontade: 8,
        Saude: 16,
        Divisao: "Livre",
        Posto: 6
    };
}

function KingTk3() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Empresário", 2);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Recursos", 2);
    antecedentes[5] = newCaracteristica("Staff", 2);

    return {
        Nome: "King",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Grito de vitória!",
        Conceito: "Guerreiro",
        Cronica: "Tekken 3",
        Estilo: "Wrestling (Lucha Libre)",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 0,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 1,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 6,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Buffalo Punch, Jumping Shoulder Butt, Power Uppercut, Double Hit Punch, Wounded Knee, Rhino Horn, Foot Sweep, Slide Kick, Block And Grab, Back Breaker, Dislocate Limb, Grappling Defense, Flying Tackle, Pin, Pile Driver, Siberian Suplex, Suplex, Thigh Press, Jump, Kippup, Throw",
        Combos: "Dislocate Limb para Siberian Suplex para Siberian Suplex, Siberian Suplex para Siberian Suplex para Pile Driver (C2), Bloqueio para Block And Grab para Pin (C1), Movimento para Rhino Horn",
        Gloria: 8,
        Honra: 5,
        Chi: 2,
        ForcaVontade: 8,
        Saude: 16,
        Divisao: "Livre",
        Posto: 7
    };
}

function KingTk4() {
    const personagem = KingTk3();
    personagem.Cronica = "Tekken 4";
    personagem.Medicina = 2;
    personagem.Misterios = 3;
    personagem.Soco = 4;
    personagem.Bloqueio = 4;
    personagem.Apresamento = 7;
    personagem.Foco = 3;
    personagem.ManobrasEspeciais = "Buffalo Punch, Jumping Shoulder Butt, Power Uppercut, Double Hit Punch, Wounded Knee, Rhino Horn, Foot Sweep, Slide Kick, Block And Grab, Back Breaker, Dislocate Limb, Grappling Defense, Flying Tackle, Pin, Improved Pin, Pile Driver, Siberian Suplex, Suplex, Thigh Press, Jump, Kippup, Hyper Tackle, Throw, Dream Cancel";
    personagem.Combos += ", Movimento para Hyper Tackle, Dream Cancel: C1 + C2";
    personagem.Gloria = 9;
    personagem.Honra = 6;
    personagem.Chi = 4;
    personagem.ForcaVontade = 10;
    personagem.Saude = 19;
    personagem.Posto = 8;
    personagem.Antecedentes = [newCaracteristica("Contatos", 4), newCaracteristica("Arena", 3), newCaracteristica("Empresário", 3), newCaracteristica("Fama", 3), newCaracteristica("Recursos", 5), newCaracteristica("Staff", 5)];
    return personagem;
}

function KingTk8() {
    const personagem = KingTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Apresamento = 8;
    personagem.Gloria = 10;
    personagem.Honra = 8;
    personagem.Chi = 5;
    personagem.ForcaVontade = 10;
    personagem.Saude = 20;
    personagem.Soco = 5;
    personagem.Chute = 5;
    personagem.Posto = 9;
    personagem.Antecedentes = [newCaracteristica("Contatos", 4), newCaracteristica("Arena", 3), newCaracteristica("Empresário", 3), newCaracteristica("Fama", 3), newCaracteristica("Recursos", 5), newCaracteristica("Staff", 5), newCaracteristica("Apoio", 2)];
    personagem.Lideranca = 4;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk1') npc = KingITk1();
else if (getParameterByName('age') === 'tk3') npc = KingTk3();
else if (getParameterByName('age') === 'tk8') npc = KingTk8();
else npc = KingTk4();
npc = calcPC(npc);
