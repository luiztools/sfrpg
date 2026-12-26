function Angel() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Aliados", 1);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Angel",
        Estilo: "Wu Shu",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Manda um beijo para a plateia",
        Conceito: "Femme fatale",
        Cronica: "Pit-Fighter",
        Forca: 3,
        Destreza: 5,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 2,
        Manha: 2,
        Labia: 3,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 3,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Handstand Kick, Backflip Kick, Double Hit Kick, Jump, Kippup, Two Sided Jumping Kick",
        Combos: "Handstand Kick para Backflip Kick",
        Gloria: 2,
        Honra: 1,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Livre",
        Posto: 2
    };
}

const npc = calcPC(Angel());
