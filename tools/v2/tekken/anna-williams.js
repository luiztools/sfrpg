function AnnaTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Recursos", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 3);

    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 2);

    return {
        Nome: "Anna Williams",
        Estilo: "Aikidô",
        Escola: "Família Williams",
        Jogador: "NPC",
        Assinatura: "Manda um beijo e ri da adversária",
        Conceito: "Agente Especial",
        Cronica: "Tekken",
        Forca: 3,
        Destreza: 6,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 5,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 3,
        Labia: 5,
        LutaCega: 2,
        Conducao: 4,
        Lideranca: 2,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        NovasPericias: pericias,
        ManobrasEspeciais: "Double Hit Punch, Double Hit Kick, Spinning Back Fist, Foot Sweep, Spinning Foot Sweep, Backflip Kick, Knee Basher, Deflecting Punch, Punch Defense, Cross Counter, Block And Grab, Dislocate Limb, Choke Throw, Back Roll Throw, Grappling Defense, Throw, Esquives, Jump, Kippup",
        Combos: "Double Hit Punch para Double Hit Kick (Dizzy), Foot Sweep para Backflip Kick, Bloqueio para Block And Grab para Dislocate Limb, Dislocate Limb para Back Roll Throw, Bloqueio para Cross Counter",
        Gloria: 5,
        Honra: 0,
        Chi: 5,
        ForcaVontade: 5,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

function AnnaTk3() {
    const personagem = AnnaTk1();
    personagem.Cronica = "Tekken 3";
    personagem.Chute = 6;
    personagem.Bloqueio = 4;
    personagem.Apresamento = 3;
    personagem.Esportes = 4;
    personagem.ManobrasEspeciais = "Double Hit Punch, Double Hit Kick, Spinning Back Fist, Foot Sweep, Spinning Foot Sweep, Ducking Fierce, Handstand Kick, Stepping Front Kick, Slide Kick, Knee Basher, Deflecting Punch, Punch Defense, Block And Grab, Dislocate Limb, Thigh Press, Back Roll Throw, Throw, Esquives, Backflip, Jump, Kippup";
    personagem.Combos = "Ducking Fierce para Handstand Kick (Dizzy), Double Hit Punch para Double Hit Kick (Dizzy), Slide Kick para Thigh Press, Bloqueio para Block And Grab para Dislocate Limb, Backflip para Knee Basher, Stepping Front Kick para Spinning Back Fist";
    personagem.Gloria = 6;
    personagem.Honra = 1;
    personagem.ForcaVontade = 6;
    personagem.Saude = 16;
    personagem.Posto = 7;
    personagem.Antecedentes = [newCaracteristica("Aliados", 2), newCaracteristica("Contatos", 2), newCaracteristica("Recursos", 3)];
    return personagem;
}

function AnnaTk4() {
    const personagem = AnnaTk3();
    personagem.Cronica = "Tekken 5";
    personagem.Soco = 5;
    personagem.Bloqueio = 5;
    personagem.Apresamento = 4;
    personagem.Esportes = 5;
    personagem.Gloria = 7;
    personagem.Honra = 2;
    personagem.ForcaVontade = 8;
    personagem.Saude = 17;
    personagem.Posto = 8;
    personagem.Antecedentes = [newCaracteristica("Aliados", 2), newCaracteristica("Apoio", 3), newCaracteristica("Contatos", 3), newCaracteristica("Recursos", 4)];
    personagem.Equipe = "G Corporation";
    personagem.Time = "G Corporation";
    return personagem;
}

function AnnaTk8() {
    const personagem = AnnaTk4();
    personagem.Assinatura = "Apoia a bazuca no ombro e manda um beijo";
    personagem.Cronica = "Tekken 8";
    personagem.Intimidacao = 3;
    personagem.Labia = 4;
    personagem.NovasTecnicas[0] = newCaracteristica("Armas de Fogo", 4);
    personagem.Gloria = 8;
    personagem.ForcaVontade = 9;
    personagem.Saude = 20;
    personagem.Posto = 9;
    personagem.Armas = ["Bazuca"];
    personagem.Antecedentes = [newCaracteristica("Aliados", 2), newCaracteristica("Apoio", 1), newCaracteristica("Contatos", 3), newCaracteristica("Recursos", 4)];
    personagem.NovasTecnicas.find(t => t.Nome === "Armas de Fogo").Valor = 5;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = AnnaTk3();
else if (getParameterByName('age') === 'tk1') npc = AnnaTk1();
else if (getParameterByName('age') === 'tk8') npc = AnnaTk8();
else npc = AnnaTk4();
npc = calcPC(npc);
