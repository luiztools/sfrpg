function DawsonMcShane() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 2);
    antecedentes[1] = newCaracteristica("Fama", 4);
    antecedentes[2] = newCaracteristica("Contatos", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 2);
    tecnicas[1] = newCaracteristica("Arremesso", 2);

    const armas = [];
    armas[0] = "Escopeta";
    armas[1] = "Faca Arremessada";

    const pericias = [];
    pericias[0] = newCaracteristica("Apostar", 5);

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
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 5,
        Labia: 4,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        Soco: 3,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 3,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Back Roll Throw, Throw, Foot Sweep, Rolling Attack, Triple Strike, Fireball, Kippup, Pin",
        Combos: "Bloqueio para Triple Strike para Rolling Attack (Dizzy)",
        Gloria: 3,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 12,
        Divisao: "Duelistas",
        Posto: 3,
        Vitorias: 26,
        Derrotas: 2,
        Empates: 2,
        KOs: 18
    };
}

const npc = calcPC(DawsonMcShane());
