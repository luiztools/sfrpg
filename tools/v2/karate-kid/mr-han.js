function MrHan() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);

    return {
        Nome: "Mr. Han",
        Estilo: "Kung Fu",
        Escola: "Mestre de kung fu",
        Jogador: "NPC",
        Assinatura: "Respira fundo e fecha os olhos",
        Conceito: "Mestre de kung fu",
        Cronica: "Karatê Kid (2010) e Legends",
        Equipe: "Nenhuma",
        Time: "Nenhum",
        Forca: 2,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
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
        Medicina: 3,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 5,
        Foco: 4,
        ManobrasEspeciais: "Jump, Punch Defense, Kick Defense, Deflecting Punch, Maka Wara, Kippup, Drunken Monkey Roll, Foot Sweep, Hundred Hand Slap, Chi Kun Healing",
        Combos: "Deflecting Punch para Foot Sweep, Punch Defense para Hundred Hand Slap",
        Gloria: 1,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 16,
        Divisao: "Tradicional",
        Posto: 7
    };
}

let npc = MrHan();
npc = calcPC(npc);
