function Gunloc() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Empresário", 2);
    antecedentes[2] = newCaracteristica("Fama", 4);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    antecedentes[4] = newCaracteristica("Sensei", 5);

    return {
        Nome: "Gunloc",
        Estilo: "Wrestling",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Pisca para as fãs e aponta os dois dedos para a plateia, como pistolas",
        Conceito: "Astro rebelde do wrestling",
        Cronica: "Slam Masters",
        Equipe: "CWA",
        Time: "Hyper Cannons",
        Forca: 4,
        Destreza: 3,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 4,
        Labia: 3,
        LutaCega: 0,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 3,
        Foco: 2,
        ManobrasEspeciais: "Jump, Power Uppercut, Hyper Fist, Wheel Kick, Flash Kick, Sonic Scythe, Throw, Suplex, Argentine Back Breaker, Air Smash",
        Combos: "Jab para Hyper Fist",
        Gloria: 6,
        Honra: 3,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 12,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(Gunloc());
