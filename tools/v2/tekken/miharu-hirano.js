function MiharuTk4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Miharu Hirano",
        Estilo: "Wu Shu",
        Escola: "Treino com Ling Xiaoyu",
        Jogador: "NPC",
        Assinatura: "Faz o sinal de V com os dedos e sorri",
        Conceito: "Estudante",
        Cronica: "Tekken Tag Tournament 2",
        Forca: 3,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 3,
        Labia: 3,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 2,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 5,
        Foco: 3,
        ManobrasEspeciais: "Double Hit Punch, Ducking Fierce, Monkey Grab Punch, Triple Strike, Foot Sweep, Spinning Foot Sweep, Double Hit Kick, Handstand Kick, Backflip Kick, Cartwheel Kick, Jump, Kippup, Drunken Monkey Roll, Throw, Psychokinetic Channeling",
        Combos: "Double Hit Punch para Double Hit Punch para Ducking Fierce, Double Hit Punch para Cartwheel Kick para Backflip Kick, Handstand Kick para Foot Sweep",
        Gloria: 2,
        Honra: 5,
        Chi: 5,
        ForcaVontade: 7,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

let npc;
npc = MiharuTk4();
npc = calcPC(npc);
