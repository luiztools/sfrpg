function MasonDixon() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Staff", 4);
    antecedentes[2] = newCaracteristica("Recursos", 4);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Arena", 3);
    antecedentes[5] = newCaracteristica("Empresário", 3);

    const lutador = {
        Nome: "Mason Dixon",
        Estilo: "Boxe",
        Escola: "Academia profissional em Las Vegas",
        Jogador: "NPC",
        Assinatura: "Ginga pelo ringue com um sorriso no rosto e então gargalha",
        Conceito: "Lutador Profissional de Boxe",
        Cronica: "Rocky Balboa",
        Equipe: "Nenhuma",
        Time: "Nenhum",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 5,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 2,
        Labia: 3,
        LutaCega: 3,
        Lideranca: 2,
        Conducao: 3,
        Sobrevivencia: 2,
        Furtividade: 2,
        Investigacao: 2,
        Computador: 2,
        Arena: 2,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 4,
        Foco: 2,
        ManobrasEspeciais: "Power Uppercut, Deflecting Punch, Punch Defense, Dashing Punch, Hyper Fist, Toughskin, Kippup",
        Combos: "Jab para Dashing Punch para Hyper Fist; Jab para Deflecting Punch para Fierce; Bloqueio para Hyper Fist; Punch Defense para Strong",
        Gloria: 5,
        Honra: 5,
        Chi: 4,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 5
    };
    return lutador;
}

let npc = MasonDixon();
npc = calcPC(npc);
