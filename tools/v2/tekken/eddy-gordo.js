function EddyTk3() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Recursos", 5);
    antecedentes[2] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Eduardo \"Eddy\" Gordo",
        Estilo: "Capoeira",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Ginga de batalha",
        Conceito: "Vingador",
        Cronica: "Tekken 3",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 4,
        Labia: 3,
        LutaCega: 0,
        Conducao: 3,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 1,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 6,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 2,
        ManobrasEspeciais: "Jump, Foot Sweep, Spinning Foot Sweep, Power Uppercut, Thigh Press, Throw, Back Roll Throw, Backflip Kick, Forward Backflip Kick, Cartwheel Kick, Tumbling Attack, Spinning Back Fist, Handstand Kick, Backflip, Triple Strike, Head Butt, Musical Accompaniment, Flying Tackle, Flying Body Spear",
        Combos: "Roundhouse para Tumbling Attack para Handstand Kick (Dizzy), Roundhouse para Handstand Kick para Forward Backflip Kick (Dizzy), Handstand Kick para Tumbling Attack, Handstand Kick para Foot Sweep, Movimento para Triple Strike (Dizzy)",
        Gloria: 6,
        Honra: 5,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 16,
        Divisao: "Tradicional",
        Posto: 7
    };
}

function EddyTk4() {
    const personagem = EddyTk3();
    personagem.Cronica = "Tekken 6";
    personagem.Soco = 4;
    personagem.Bloqueio = 5;
    personagem.Apresamento = 4;
    personagem.Esportes = 5;
    personagem.Gloria = 7;
    personagem.Honra = 6;
    personagem.Chi = 4;
    personagem.ForcaVontade = 9;
    personagem.Saude = 17;
    personagem.Posto = 8;
    personagem.Equipe = "Tekken Force";
    personagem.Time = "Tekken Force";
    personagem.Antecedentes = [newCaracteristica("Contatos", 3), newCaracteristica("Recursos", 5), newCaracteristica("Sensei", 3), newCaracteristica("Apoio", 3), newCaracteristica("Aliados", 2)];
    personagem.NovosTalentos = [newCaracteristica("Instrução", 2)];
    return personagem;
}

function EddyTk8() {
    const personagem = EddyTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Chute = 7;
    personagem.Esportes = 6;
    personagem.Gloria = 8;
    personagem.Honra = 7;
    personagem.Chi = 5;
    personagem.ForcaVontade = 10;
    personagem.Saude = 20;
    personagem.Posto = 9;
    personagem.Antecedentes = [newCaracteristica("Contatos", 3), newCaracteristica("Recursos", 5), newCaracteristica("Sensei", 3), newCaracteristica("Aliados", 3)];
    delete personagem.NovosTalentos;
    personagem.Lideranca = 2;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = EddyTk3();
else if (getParameterByName('age') === 'tk8') npc = EddyTk8();
else npc = EddyTk4();
npc = calcPC(npc);
