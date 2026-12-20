function KimDragon() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Recursos", 3);
    antecedentes[2] = newCaracteristica("Staff", 2);
    antecedentes[3] = newCaracteristica("Sensei", 3);
    antecedentes[4] = newCaracteristica("Fama", 4);

    return {
        Nome: "Kim Dragon",
        Estilo: "Kung Fu",
        Jogador: "NPC",
        Assinatura: "Gritos",
        Conceito: "Astro de filmes de kung fu",
        Cronica: "World Heroes",
        Forca: 3,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 1,
        Labia: 3,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 3,
        Foco: 4,
        ManobrasEspeciais: "Power Uppercut, Double Hit Kick, Triple Strike, Dragon Kick, Foot Sweep, Hyper Fist, Jump, Gekiro, Lightning Leg, Split Punch",
        Combos: "Jumping Fierce para Triple Strike para Hyper Fist, Jumping Forward para Foot Sweep para Dragon Kick (Dizzy)",
        Gloria: 6,
        Honra: 4,
        Chi: 4,
        ForcaVontade: 4,
        Saude: 13,
        Divisao: "Livre",
        Posto: 5
    };
}

const npc = calcPC(KimDragon());
