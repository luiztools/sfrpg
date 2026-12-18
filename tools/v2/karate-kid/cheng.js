function Cheng() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Fama", 1);

    return {
        Nome: "Cheng",
        Estilo: "Kung Fu",
        Escola: "Fighting Dragons",
        Jogador: "NPC",
        Assinatura: "Fecha a cara e aponta para o oponente",
        Conceito: "Prodígio do kung fu",
        Cronica: "Karatê Kid (2010)",
        Equipe: "Fighting Dragons",
        Time: "Fighting Dragons",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 1,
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
        ManobrasEspeciais: "Jump, Double Hit Kick, Foot Sweep, Backflip Kick",
        Combos: "Foot Sweep para Double Hit Kick",
        Gloria: 1,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 1
    };
}

let npc = Cheng();
npc = calcPC(npc);
