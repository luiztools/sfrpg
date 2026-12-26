function DrParadigmGG2() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Híbrido Animal", 3);
    antecedentes[1] = newCaracteristica("Aliados", 5);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Híbrido Animal", 3);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 5);

    return {
        Nome: "Dr. Paradigm",
        Estilo: "Kabaddi",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "O grimório e os modos de cavalheiro",
        Conceito: "Gear erudito de Ganymede",
        Cronica: "Guilty Gear 2: Overture",
        Forca: 2,
        Destreza: 3,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 7,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 1,
        Perspicacia: 4,
        Manha: 1,
        Labia: 3,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 5,
        Investigacao: 5,
        Medicina: 4,
        Misterios: 8,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 1,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 6,
        NovasTecnicas: tecnicas,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Jump, Rolling Attack, Throw, Fireball, Improved Fireball, Repeating Fireball, Speed Of The Mongoose, Energy Absorption, Wing Slash, Bite, Tail Slash, Power Up, Condensed Energy",
        Combos: "Fireball para Wing Slash (Dizzy)",
        Gloria: 3,
        Honra: 5,
        Chi: 8,
        ForcaVontade: 7,
        Saude: 16,
        Divisao: "Livre",
        Posto: 8,
    };
}

const npc = calcPC(DrParadigmGG2());
