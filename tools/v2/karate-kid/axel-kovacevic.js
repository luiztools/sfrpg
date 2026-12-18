function AxelKovacevic() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Axel Kovačević",
        Estilo: "Karatê Rindoukan",
        Escola: "Iron Dragons",
        Jogador: "NPC",
        Assinatura: "Gira o pescoço e encara o oponente",
        Conceito: "Capitão do Iron Dragons",
        Cronica: "Cobra Kai",
        Equipe: "Iron Dragons",
        Time: "Iron Dragons",
        Forca: 4,
        Destreza: 4,
        Vigor: 2,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 1,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Double Hit Kick, Foot Sweep, Ax Kick, Punch Defense, Kick Defense, Wounded Knee",
        Combos: "Double Hit Kick para Ax Kick (Dizzy), Kick Defense para Foot Sweep",
        Gloria: 2,
        Honra: 1,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 2
    };
}

let npc = AxelKovacevic();
npc = calcPC(npc);
