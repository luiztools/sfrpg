function KimDragon() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Recursos", 2);
    antecedentes[2] = newCaracteristica("Staff", 2);
    antecedentes[3] = newCaracteristica("Sensei", 3);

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
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 1,
        Labia: 2,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 5,
        Computador: 2,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        ManobrasEspeciais: "Double Hit Kick, Double Hit Punch, Dragon Kick, Foot Sweep, Hundred Hand Slap, Jump, Kick Defense, Power Uppercut, Punch Defense, Throw, Triple Strike",
        Combos: "Jumping Fierce para Double Hit Punch para Hundred Hand Slap, Jumping Forward para Foot Sweep para Dragon Kick (Dizzy)",
        Gloria: 6,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

const npc = calcPC(KimDragon());
