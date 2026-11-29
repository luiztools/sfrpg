function AnitaDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 1);
    antecedentes[1] = newCaracteristica("Psycho Power", 5);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Arena", 2);
    antecedentes[4] = newCaracteristica("Aliados", 3);
    
    const talentos = [];
    
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 1);

    return {
        Nome: "Anita",
        Estilo: "Soul Power",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Abraça a boneca",
        Conceito: "Psíquica inata",
        Cronica: "Darkstalkers",
        Forca: 2,
        Destreza: 4,
        Vigor: 3,
        Carisma: 6,
        Manipulacao: 4,
        Aparencia: 6,
        Percepcao: 7,
        Inteligencia: 6,
        Raciocinio: 7,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 1,
        Labia: 1,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 2,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 7,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        Soco: 2,
        Chute: 2,
        Bloqueio: 5,
        Apresamento: 1,
        Esportes: 5,
        Foco: 8,
        ManobrasEspeciais: "Jump, Throw, Air Throw, Double Jump, Telepathy, Regeneration, Mind Reading, Telekinesis, Shock Treatment, Power Uppercut, Chi Kun Healing, Psychic Vise, Chi Push",
        Combos: "Psychic Vise para Chi Pusht para Movimento; Chi Push para Movimento para Chi Push; Bloqueio para Shock Treatment para Movimento",
        Gloria: 5,
        Honra: 10,
        Chi: 10,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(AnitaDS());