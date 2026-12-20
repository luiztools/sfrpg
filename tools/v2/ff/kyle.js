function KyleStreetwise() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Contatos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 2);
    tecnicas[1] = newCaracteristica("Armas de Fogo", 2);

    const kyle = {
        Nome: "Kyle Travers",
        Estilo: "Kickboxe",
        Escola: "Ruas de Metrocity",
        Jogador: "NPC",
        Assinatura: "Acende um cigarro",
        Conceito: "Lutador de Rua",
        Cronica: "Final Fight Streetwise",
        Time: "Final Fight",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 3,
        Labia: 1,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 2,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Jump, Throw, Suplex, Knee Basher, Head Butt, Elbow Smash, Power Uppercut, Backflip Kick, Turn Punch",
        Combos: "Jab para Throw, Jab para Strong para Fierce (Dizzy)",
        Gloria: 2,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 8,
        Saude: 13,
        Divisao: "Livre",
        Posto: 5
    };
    return kyle;
}

let npc = KyleStreetwise();

npc = calcPC(npc);
