function RipSaber() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    const pericias = [];
    pericias[0] = newCaracteristica("Demolições", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 3);
    tecnicas[1] = newCaracteristica("Bastão", 4);

    const armas = [];
    armas[0] = "Ferramenta Grande";
    armas[1] = "Granada";

    return {
        Nome: "Rip Saber",
        Estilo: "Forças Especiais",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Gira a pá de campanha no ar e a crava na lona",
        Conceito: "Ex-mercenário sanguinário",
        Cronica: "Slam Masters",
        Equipe: "BWA",
        Forca: 4,
        Destreza: 3,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 3,
        Labia: 0,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 5,
        NovasPericias: pericias,
        Arena: 3,
        Computador: 1,
        Investigacao: 1,
        Medicina: 3,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 1,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Drunken Monkey Roll, Foot Sweep, Spinning Clothesline, Turbo Spinning Clothesline, Throw, Neck Choke, Suplex, Pile Driver",
        Combos: "Bastão Jab para Spinning Clothesline",
        Gloria: 4,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 12,
        Divisao: "Duelistas",
        Posto: 4
    };
}

const npc = calcPC(RipSaber());
