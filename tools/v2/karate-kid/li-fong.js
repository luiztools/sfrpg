function LiFong() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Sensei", 4);

    return {
        Nome: "Li Fong",
        Estilo: "Kung Fu",
        Escola: "Mr. Han e Daniel LaRusso",
        Jogador: "NPC",
        Assinatura: "Respira fundo e assume a guarda",
        Conceito: "Estudante",
        Cronica: "Karatê Kid: Legends",
        Equipe: "Nenhuma",
        Time: "Nenhum",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 1,
        Manha: 2,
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
        Bloqueio: 3,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Punch Defense, Kick Defense, Deflecting Punch, Double Hit Kick, Backflip Kick",
        Combos: "Deflecting Punch para Double Hit Kick",
        Gloria: 1,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 2
    };
}

let npc = LiFong();
npc = calcPC(npc);
