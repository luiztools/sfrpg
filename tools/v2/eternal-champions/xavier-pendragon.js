function XavierPendragon() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Arena", 2);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Contatos", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 3);

    const armas = [];
    armas[0] = "Bastão Longo";

    return {
        Nome: "Xavier Pendragon",
        Estilo: "Kabaddi (Bojutsu)",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Levanta o bastão",
        Conceito: "Alquimista",
        Cronica: "Eternal Champions",
        Forca: 4,
        Destreza: 3,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 4,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 0,
        Labia: 4,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 5,
        Misterios: 3,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 2,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Ice Blast, Yoga Teleport, Telekinesis, Baton Throw, Slide Kick, San He, Constriction Snake, Extendible Limbs, Triple Strike, Double Hit Punch, Foot Sweep",
        Combos: "Ice Blast para Bastão Fierce, Bloqueio para Baton Throw para Slide Kick (Dizzy)",
        Gloria: 4,
        Honra: 3,
        Chi: 5,
        ForcaVontade: 2,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 5,
        Vitorias: 23,
        Derrotas: 3,
        Empates: 4,
        KOs: 17
    };
}

const npc = calcPC(XavierPendragon());
