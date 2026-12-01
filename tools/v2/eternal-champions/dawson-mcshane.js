function DawsonMcShane() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 2);
    antecedentes[1] = newCaracteristica("Fama", 4);
    antecedentes[2] = newCaracteristica("Contatos", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 3);

    const armas = [];
    armas[0] = "Escopeta";

    return {
        Nome: "Dawson McShane",
        Estilo: "Karatê Shotokan",
        Escola: "Particular",
        Jogador: "NPC",
        Assinatura: "Cospe no chão",
        Conceito: "Jogador de cartas",
        Cronica: "Eternal Champions",
        Forca: 5,
        Destreza: 5,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 0,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 0,
        Manha: 2,
        Labia: 4,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Back Roll Throw, Throw, Foot Sweep, Rolling Attack, Triple Strike, Fireball, Kippup, Pin",
        Combos: "Bloqueio para Triple Strike para Rolling Attack (Dizzy)",
        Gloria: 4,
        Honra: 5,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 20,
        Divisao: "Livre",
        Posto: 5,
        Vitorias: 26,
        Derrotas: 2,
        Empates: 2,
        KOs: 18
    };
}

const npc = calcPC(DawsonMcShane());
