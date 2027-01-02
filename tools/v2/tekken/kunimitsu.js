function KunimitsuITk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Herança de Clã", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Fama", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 4);

    const pericias = [];
    pericias[0] = newCaracteristica("Mecânica", 3);
    pericias[1] = newCaracteristica("Reparos", 3);

    const armas = [];
    armas[0] = "Kunai";
    armas[1] = "Kunai Arremessada";

    return {
        Nome: "Kunimitsu I",
        Estilo: "Ninjitsu (Bukijutsu)",
        Escola: "Clã Manji",
        Jogador: "NPC",
        Assinatura: "Esconde o rosto atrás da máscara de raposa e aponta a kunai para o oponente.",
        Conceito: "Ladra",
        Cronica: "Tekken 2",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 0,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 4,
        Labia: 3,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 4,
        Furtividade: 5,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 2,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        NovasPericias: pericias,
        Armas: armas,
        ManobrasEspeciais: "Double Hit Punch, Double Hit Kick, Slide Kick, Foot Sweep, Cartwheel Kick, Flying Thrust Kick, Power Uppercut, Jump, Kippup, Throw, Air Throw, Yoga Flame, Shrouded Moon",
        Combos: "Double Hit Punch para Double Hit Kick (dizzy), Kunai Jab para Power Uppercut, Shrouded Moon para Kunai Fierce (dizzy), Shrouded Moon para Slide Kick para Foot Sweep, Kunai Arremessada para Yoga Flame",
        Gloria: 3,
        Honra: 3,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 7
    };
}

function KunimitsuIITk4() {
    const personagem = KunimitsuITk1();
    personagem.Nome = "Kunimitsu II";
    personagem.Assinatura = "Junta as mãos num selo ninja e some numa nuvem de pétalas.";
    personagem.Conceito = "Kunoichi";
    personagem.Cronica = "Tekken 7";
    personagem.Posto = 8;
    personagem.Soco = 4;
    personagem.Chute = 5;
    personagem.Bloqueio = 4;
    personagem.Apresamento = 4;
    personagem.Esportes = 5;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk1') npc = KunimitsuITk1();
else npc = KunimitsuIITk4();
npc = calcPC(npc);
