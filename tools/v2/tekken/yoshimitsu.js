function YoshimitsuTk4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Herança de Clã", 4);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Recursos", 1);
    antecedentes[5] = newCaracteristica("Staff", 2);
    antecedentes[6] = newCaracteristica("Sensei", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 6);
    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Yoshimitsu",
        Estilo: "Ninjitsu (Kenjutsu)",
        Escola: "Clã Manji",
        Jogador: "NPC",
        Assinatura: "Mostra a habilidade com a espada!",
        Conceito: "Guerreiro",
        Cronica: "Tekken 4",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 0,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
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
        Medicina: 2,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Double Hit Punch, Power Uppercut, Double Hit Kick, Slide Kick, Foot Sweep, Jump, Kippup, Throw, Suplex, Air Suplex, Flying Body Spear, Hyper Tackle, Chi Kun Healing, Regeneration, Shrouded Moon",
        Combos: "Double Hit Punch para Double Hit Kick para Double Hit Kick, Movimento para Hyper Tackle para Fierce, Bloqueio para Air Suplex para Fierce, Movimento para Flying Body Spear para Flying Body Spear, Regeneration para Shrouded Moon",
        Gloria: 6,
        Honra: 6,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

function YoshimitsuTk1() {
    const personagem = YoshimitsuTk3();
    personagem.Cronica = "Tekken 2";
    personagem.NovasTecnicas = [newCaracteristica("Espada", 4)];
    personagem.Soco = 3;
    personagem.Chute = 3;
    personagem.Bloqueio = 3;
    personagem.Apresamento = 3;
    personagem.Esportes = 3;
    personagem.Foco = 4;
    personagem.Chi = 6;
    personagem.ForcaVontade = 6;
    personagem.Honra = 4;
    personagem.Gloria = 4;
    personagem.Saude = 16;
    personagem.Posto = 7;
    return personagem;
}

function YoshimitsuTk8() {
    const personagem = YoshimitsuTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Foco = 6;
    personagem.Gloria = 7;
    personagem.Honra = 7;
    personagem.Chi = 9;
    personagem.ForcaVontade = 9;
    personagem.Saude = 20;
    personagem.Posto = 9;
    return personagem;
}

// Tekken 3 (gerada): parte da Tekken 4, com Chi, Força de Vontade, Honra, Glória e Posto 1 a menos e PC na faixa do Posto.
function YoshimitsuTk3() {
    const personagem = YoshimitsuTk4();
    personagem.Cronica = "Tekken 3";
    personagem.NovasTecnicas = [newCaracteristica("Espada", 5)];
    personagem.Soco = 4;
    personagem.Chute = 4;
    personagem.Bloqueio = 4;
    personagem.Apresamento = 4;
    personagem.Esportes = 4;
    personagem.Foco = 5;
    personagem.Chi = 7;
    personagem.ForcaVontade = 7;
    personagem.Honra = 5;
    personagem.Gloria = 5;
    personagem.Saude = 18;
    personagem.Posto = 8;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = YoshimitsuTk3();
else if (getParameterByName('age') === 'tk1') npc = YoshimitsuTk1();
else if (getParameterByName('age') === 'tk8') npc = YoshimitsuTk8();
else npc = YoshimitsuTk4();
npc = calcPC(npc);
