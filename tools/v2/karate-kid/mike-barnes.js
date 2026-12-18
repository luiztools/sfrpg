function MikeBarnes() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Mike Barnes",
        Estilo: "Kickboxe",
        Escola: "Academia de kickboxing",
        Jogador: "NPC",
        Assinatura: "Provoca o oponente balançando a cabeça",
        Conceito: "Campeão de kickboxing",
        Cronica: "Karatê Kid III",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 2,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 5,
        Foco: 1,
        ManobrasEspeciais: "Jump, Foot Sweep, Double Hit Kick, Wounded Knee, Knee Basher, Brain Cracker, Elbow Smash, Power Uppercut",
        Combos: "Wounded Knee para Knee Basher, Brain Cracker para Elbow Smash",
        Gloria: 4,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Tradicional",
        Posto: 5
    };
}

let npc = MikeBarnes();
npc = calcPC(npc);
