function LeeChaolanTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 4);
    antecedentes[1] = newCaracteristica("Fama", 3);
    antecedentes[2] = newCaracteristica("Recursos", 4);
    antecedentes[3] = newCaracteristica("Apoio", 2);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 2);

    return {
        Nome: "Lee Chaolan",
        Estilo: "Kickboxe",
        Escola: "Particular",
        Equipe: "Mishima Zaibatsu",
        Jogador: "NPC",
        Assinatura: "Chuta o ar",
        Conceito: "Executivo",
        Cronica: "Tekken 2",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 2,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 6,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Slide Kick, Double Hit Kick, Flying Knee Thrust, Throw, Back Roll Throw, Suplex, Knee Basher, Double Hit Punch",
        Combos: "Double Hit Kick para Double Hit Kick para Knee Basher, Double Hit Kick para Double Hit Kick para Roundhouse, Double Hit Punch para Double Hit Punch para Fierce",
        Gloria: 5,
        Honra: 5,
        Chi: 5,
        ForcaVontade: 5,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

function VioletTk4() {
    const personagem = LeeChaolanTk1();
    personagem.Nome = "Violet (Lee Chaolan)";
    personagem.Equipe = "Violet Systems";
    personagem.Cronica = "Tekken 4";
    personagem.Soco = 4;
    personagem.Bloqueio = 4;
    personagem.Apresamento = 4;
    personagem.Gloria = 6;
    personagem.Honra = 6;
    personagem.Chi = 6;
    personagem.ForcaVontade = 6;
    personagem.Saude = 18;
    personagem.Foco = 3;
    personagem.Posto = 7;
    personagem.Antecedentes = [newCaracteristica("Arena", 2), newCaracteristica("Contatos", 4), newCaracteristica("Fama", 3), newCaracteristica("Recursos", 5), newCaracteristica("Apoio", 3), newCaracteristica("Staff", 3)];
    personagem.NovosConhecimentos = [newCaracteristica("Ciências", 4)];
    personagem.Computador = 4;
    return personagem;
}

function VioletTk8() {
    const personagem = VioletTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Chute = 7;
    personagem.Gloria = 7;
    personagem.Honra = 7;
    personagem.Chi = 6;
    personagem.ForcaVontade = 8;
    personagem.Saude = 18;
    personagem.Soco = 5;
    personagem.Apresamento = 5;
    personagem.Bloqueio = 5;
    personagem.Posto = 7;
    personagem.Antecedentes = [newCaracteristica("Arena", 2), newCaracteristica("Contatos", 4), newCaracteristica("Fama", 3), newCaracteristica("Recursos", 5), newCaracteristica("Apoio", 3), newCaracteristica("Staff", 3), newCaracteristica("Aliados", 3)];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk1') npc = LeeChaolanTk1();
else if (getParameterByName('age') === 'tk8') npc = VioletTk8();
else npc = VioletTk4();
npc = calcPC(npc);
