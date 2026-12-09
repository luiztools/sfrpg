function LionRafale() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Arena", 2);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 4);

    return {
        Nome: "Lion Rafale",
        Estilo: "Kung Fu (Louva-a-Deus)",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Chama o adversário para lutar",
        Conceito: "Riquinho",
        Cronica: "Virtua Fighter 5R",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 1,
        Labia: 4,
        LutaCega: 3,
        Conducao: 4,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 4,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Monkey Grab Punch, Hair Throw, Foot Sweep, Hundred Hand Slap, Double Hit Kick, Brain Cracker, Stepping Front Kick, Power Uppercut, Thigh Press, Esquives",
        Combos: "Jab para Monkey Grab Punch para Hair Throw (Dizzy), Jab para Esquives para Hundred Hand Slap, Esquives para Stepping Front Kick para Fierce (Dizzy), Jab para Strong para Thigh Press, Short para Roundhouse para Foot Sweep",
        Gloria: 6,
        Honra: 4,
        Chi: 4,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

let npc = LionRafale();
npc = calcPC(npc);
