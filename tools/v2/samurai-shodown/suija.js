function Suija() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Elemental (Água)", 5);
    antecedentes[2] = newCaracteristica("Fúria Assassina (SS)", 3);
    antecedentes[3] = newCaracteristica("Sensei", 5);

    return {
        Nome: "Suija",
        Estilo: "Kung Fu",
        Escola: "Dojô Liu Yunfei",
        Jogador: "NPC",
        Assinatura: "Transforma-se em água e desaparece",
        Conceito: "Demônio da Água",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 6,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 2,
        Labia: 5,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 4,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 6,
        Apresamento: 3,
        Esportes: 5,
        Foco: 6,
        ManobrasEspeciais: "Drench, Drain, Envelop, Slide Kick, Sense Element, Heal, Jump, Kippup, Elemental Stride, Double Hit Kick, Balance, Yoga Teleport, Backflip Kick, Pool, Throw, Diving Hawk, Wall Spring, Telekinesis, Psycho Shield",
        Combos: "Drench para Pool para Envelop, Psycho Shield para Fierce para Pool, Drain para Envelop para Slide Kick (Dizzy), Bloqueio para Backflip Kick para Yoga Teleport, Bloqueio para Yoga Teleport para Diving Hawk",
        Gloria: 7,
        Honra: 4,
        Chi: 10,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9
    };
}

let npc;
npc = Suija();
npc = calcPC(npc);
