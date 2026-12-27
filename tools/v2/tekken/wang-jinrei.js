function WangTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    const talentos = [];
    talentos[0] = newCaracteristica("Instrução", 5);

    return {
        Nome: "Wang Jinrei",
        Estilo: "Tai Chi Chuan",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Afagar a longa barba",
        Conceito: "Mestre ancião",
        Cronica: "Tekken",
        Forca: 3,
        Destreza: 5,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 5,
        Manha: 2,
        Labia: 2,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 4,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 4,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Jump, Throw, Kippup, Breakfall, Empty Step, Foot Sweep, Wounded Knee, Ear Pop, Monkey Grab Punch, Spinning Back Fist, Elbow Smash, Reaping Palm, Jumping Shoulder Butt, Deflecting Punch, Punch Defense, Kick Defense, Back Roll Throw, Dislocate Limb, Grappling Defense, Psychokinetic Channeling",
        Combos: "Jab para Elbow Smash para Reaping Palm (Dizzy), Wounded Knee para Spinning Back Fist, Bloqueio para Back Roll Throw",
        Gloria: 2,
        Honra: 6,
        Chi: 8,
        ForcaVontade: 4,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

function WangTk4() {
    const personagem = WangTk1();
    personagem.Cronica = "Tekken 5";
    personagem.Lideranca = 2;
    personagem.Antecedentes[3] = newCaracteristica("Recursos", 2);
    personagem.ManobrasEspeciais = "Jump, Throw, Kippup, Breakfall, Empty Step, Foot Sweep, Wounded Knee, Ear Pop, Monkey Grab Punch, Spinning Back Fist, Elbow Smash, Knife Hand Strike, Reaping Palm, Jumping Shoulder Butt, Deflecting Punch, Punch Defense, Kick Defense, Block And Grab, Back Roll Throw, Dislocate Limb, Grappling Defense, Psychokinetic Channeling";
    personagem.Combos = "Jab para Elbow Smash para Reaping Palm (Dizzy), Wounded Knee para Spinning Back Fist, Monkey Grab Punch para Jumping Shoulder Butt, Bloqueio para Back Roll Throw";
    personagem.Gloria = 3;
    personagem.Honra = 7;
    personagem.ForcaVontade = 9;
    personagem.Saude = 18;
    personagem.Soco = 5;
    personagem.Posto = 7;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk1') npc = WangTk1();
else npc = WangTk4();

npc = calcPC(npc);
