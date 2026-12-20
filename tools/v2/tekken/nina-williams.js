function NinaTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Recursos", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 4);

    const talentos = [];
    talentos[0] = newCaracteristica("Procurar", 2);

    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 3);

    return {
        Nome: "Nina Williams",
        Estilo: "Aikidô",
        Escola: "Família Williams",
        Jogador: "NPC",
        Assinatura: "Ajeita o cabelo e vira as costas sem dizer nada",
        Conceito: "Assassina",
        Cronica: "Tekken",
        Forca: 3,
        Destreza: 6,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 4,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 3,
        Labia: 1,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 5,
        Furtividade: 5,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 2,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 0,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        ManobrasEspeciais: "Double Hit Punch, Double Hit Kick, Spinning Back Fist, Foot Sweep, Spinning Foot Sweep, Backflip Kick, Knee Basher, Deflecting Punch, Punch Defense, Cross Counter, Block And Grab, Dislocate Limb, Choke Throw, Back Roll Throw, Sleeper, Grappling Defense, Throw, Esquives, Jump, Kippup",
        Combos: "Double Hit Punch para Double Hit Kick (Dizzy), Foot Sweep para Backflip Kick, Bloqueio para Block And Grab para Dislocate Limb, Dislocate Limb para Back Roll Throw, Bloqueio para Cross Counter",
        Gloria: 5,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 5,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

function NinaTk3() {
    const personagem = NinaTk1();
    personagem.Cronica = "Tekken 3";
    personagem.Vigor = 4;
    personagem.Inteligencia = 4;
    personagem.Soco = 5;
    personagem.Esportes = 3;
    personagem.NovosTalentos[0] = newCaracteristica("Procurar", 3);
    personagem.Gloria = 6;
    personagem.Honra = 1;
    personagem.Chi = 5;
    personagem.ForcaVontade = 6;
    personagem.Saude = 16;
    personagem.Posto = 7;
    personagem.Antecedentes = [newCaracteristica("Apoio", 1), newCaracteristica("Contatos", 1), newCaracteristica("Recursos", 1)];
    return personagem;
}

function NinaTk4() {
    const personagem = NinaTk3();
    personagem.Cronica = "Tekken 4";
    personagem.Chute = 5;
    personagem.Bloqueio = 5;
    personagem.Apresamento = 5;
    personagem.Esportes = 5;
    personagem.Gloria = 7;
    personagem.Honra = 2;
    personagem.ForcaVontade = 8;
    personagem.Saude = 17;
    personagem.Posto = 8;
    personagem.Antecedentes = [newCaracteristica("Aliados", 1), newCaracteristica("Apoio", 3), newCaracteristica("Contatos", 4), newCaracteristica("Recursos", 3)];
    personagem.Equipe = "Tekken Force";
    personagem.Time = "Tekken Force";
    return personagem;
}

function NinaTk8() {
    const personagem = NinaTk4();
    personagem.Assinatura = "Ajeita os óculos escuros e vira as costas sem dizer nada";
    personagem.Cronica = "Tekken 8";
    personagem.Intimidacao = 4;
    personagem.Labia = 0;
    personagem.NovasTecnicas[0] = newCaracteristica("Armas de Fogo", 5);
    personagem.ManobrasEspeciais = "Double Hit Punch, Double Hit Kick, Spinning Back Fist, Foot Sweep, Spinning Foot Sweep, Backflip Kick, Knee Basher, Deflecting Punch, Punch Defense, Cross Counter, Block And Grab, Dislocate Limb, Choke Throw, Back Roll Throw, Sleeper, Grappling Defense, Throw, Esquives, Empty Step, Jump, Kippup";
    personagem.Gloria = 8;
    personagem.ForcaVontade = 9;
    personagem.Saude = 20;
    personagem.Posto = 9;
    personagem.Armas = ["Pistola"];
    personagem.Antecedentes = [newCaracteristica("Aliados", 1), newCaracteristica("Apoio", 4), newCaracteristica("Contatos", 4), newCaracteristica("Recursos", 4)];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = NinaTk3();
else if (getParameterByName('age') === 'tk1') npc = NinaTk1();
else if (getParameterByName('age') === 'tk8') npc = NinaTk8();
else npc = NinaTk4();
npc = calcPC(npc);
