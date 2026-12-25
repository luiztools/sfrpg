function Marcus() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Híbrido Animal", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);

    return {
        Nome: "Marcus Alexis",
        Estilo: "Briga",
        Escola: "Ruas e túneis do metrô",
        Jogador: "NPC",
        Assinatura: "Persegue a presa pelos vagões com as garras à mostra",
        Conceito: "Predador dos Shadow Warriors marcado pelo Dragon Vein",
        Cronica: "Double Dragon Revive (2025)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 3,
        Labia: 0,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 1,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 5,
        Foco: 0,
        ManobrasEspeciais: "Claw, Pounce, Wall Spring, Dive Kick, Flying Tackle, Foot Sweep, Jump",
        Combos: "Jump para Claw, Foot Sweep para Claw",
        Gloria: 2,
        Honra: 1,
        Chi: 3,
        ForcaVontade: 5,
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 4
    };
}

const npc = calcPC(Marcus());
