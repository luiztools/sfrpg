function Eileen() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    antecedentes[3] = newCaracteristica("Sensei", 4);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Eileen",
        Estilo: "Kung Fu (Macaco)",
        Escola: "Ópera de Pequim",
        Jogador: "NPC",
        Assinatura: "Saltita feliz, gritando",
        Conceito: "Artista de circo e teatro",
        Cronica: "Virtua Fighter 5R",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 2,
        Labia: 4,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 2,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Kippup, Backflip, Monkey Grab Punch, Drunken Monkey Roll, Ducking Fierce, Foot Sweep, Dragon Punch, Power Uppercut, Cartwheel Kick, Flying Heel Stomp, Brain Cracker, Thigh Press, Esquives",
        Combos: "Jab para Fierce para Dragon Punch (Dizzy), Esquives para Cartwheel Kick para Thigh Press, Bloqueio para Thigh Press para Flying Heel Stomp, Jab para Ducking Fierce para Brain Cracker (Dizzy), Flying Heel Stomp para Drunken Monkey Roll para Flying Heel Stomp (Dizzy)",
        Gloria: 6,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 9,
        Saude: 18,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc = Eileen();
npc = calcPC(npc);
