function BBHoodDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Staff", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Arena", 2);
    antecedentes[4] = newCaracteristica("Aliados", 4);
    antecedentes[5] = newCaracteristica("Mascote", 1);
    
    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 3);
    pericias[1] = newCaracteristica("Demolições", 4);
    
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 4);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 4);
    tecnicas[2] = newCaracteristica("Bastão", 5);
    
    const armas = [];
    armas[0] = "Submetralhadora";
    armas[1] = "Clava";
    armas[2] = "Granada";
    armas[3] = "Molotov";
    armas[4] = "Bazuca";

    return {
        Nome: "B. B. Hood",
        Estilo: "Forças Especiais",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Se faz de menina indefesa!",
        Conceito: "Caçadora Psicopata",
        Cronica: "Darkstalkers",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 6,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 6,
        Prontidao: 6,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 0,
        Manha: 5,
        Labia: 5,
        LutaCega: 4,
        Conducao: 4,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 5,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 5,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Esquives, Flying Knee Thrust, Handstand Kick, Suplex, Air Throw, Tornado Throw, Spinning Back Fist, Spinning Knuckle, Double Jump, Shrouded Moon",
        Combos: "Bazuca para Flying Knee Thrust para Suplex (Dizzy); Spinning Back Fist para Tornado Throw (Dizzy); Spinning Knuckle para Handstand Kick; Esquives para Suplex para Tornado Throw",
        Gloria: 5,
        Honra: 10,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(BBHoodDS());