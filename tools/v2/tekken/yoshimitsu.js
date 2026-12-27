function YoshimitsuTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Herança de Clã", 4);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Recursos", 1);
    antecedentes[5] = newCaracteristica("Staff", 4);
    antecedentes[6] = newCaracteristica("Sensei", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Yoshimitsu",
        Estilo: "Ninjitsu (Kenjutsu)",
        Escola: "Clã Manji",
        Jogador: "NPC",
        Assinatura: "Mostra a habilidade com a espada!",
        Conceito: "Guerreiro",
        Cronica: "Tekken 2",
        Forca: 3,
        Destreza: 5,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 0,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 4,
        Seguranca: 4,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 1,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Double Hit Punch, Power Uppercut, Double Hit Kick, Slide Kick, Foot Sweep, Jump, Kippup, Throw, Suplex, Air Suplex, Flying Body Spear, Hyper Tackle, Chi Kun Healing, Regeneration, Shrouded Moon",
        Combos: "Double Hit Punch para Double Hit Kick para Double Hit Kick, Movimento para Hyper Tackle para Fierce, Bloqueio para Air Suplex para Fierce, Movimento para Flying Body Spear para Flying Body Spear, Regeneration para Shrouded Moon",
        Gloria: 4,
        Honra: 4,
        Chi: 5,
        ForcaVontade: 5,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 6
    };
}

function YoshimitsuTk3() {
    const personagem = YoshimitsuTk1();
    personagem.Cronica = "Tekken 3";
    personagem.Forca = 4;
    personagem.Destreza = 6;
    personagem.Vigor = 4;
    personagem.Inteligencia = 4;
    personagem.Soco = 4;
    personagem.Chute = 4;
    personagem.Apresamento = 4;
    personagem.NovasTecnicas[0] = newCaracteristica("Espada", 5);
    personagem.Gloria = 5;
    personagem.Honra = 5;
    personagem.ForcaVontade = 6;
    personagem.Saude = 16;
    personagem.Bloqueio = 2;
    personagem.Posto = 7;
    return personagem;
}

function YoshimitsuTk4() {
    const personagem = YoshimitsuTk3();
    personagem.Cronica = "Tekken 4";
    personagem.Chute = 5;
    personagem.Bloqueio = 4;
    personagem.NovasTecnicas[0] = newCaracteristica("Espada", 6);
    personagem.Gloria = 6;
    personagem.Honra = 6;
    personagem.Chi = 8;
    personagem.ForcaVontade = 8;
    personagem.Saude = 19;
    personagem.Esportes = 4;
    personagem.Foco = 5;
    personagem.Posto = 8;
    return personagem;
}

function YoshimitsuTk8() {
    const personagem = YoshimitsuTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Bloqueio = 5;
    personagem.Esportes = 5;
    personagem.Gloria = 7;
    personagem.Honra = 7;
    personagem.Chi = 9;
    personagem.ForcaVontade = 9;
    personagem.Saude = 20;
    personagem.Soco = 5;
    personagem.Posto = 9;
    personagem.Antecedentes = [newCaracteristica("Aliados", 3), newCaracteristica("Contatos", 2), newCaracteristica("Herança de Clã", 4), newCaracteristica("Fama", 3), newCaracteristica("Recursos", 1), newCaracteristica("Staff", 4), newCaracteristica("Sensei", 3)];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = YoshimitsuTk3();
else if (getParameterByName('age') === 'tk1') npc = YoshimitsuTk1();
else if (getParameterByName('age') === 'tk8') npc = YoshimitsuTk8();
else npc = YoshimitsuTk4();
npc = calcPC(npc);
