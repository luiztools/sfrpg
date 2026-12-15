function Butcher() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 3);
    antecedentes[1] = newCaracteristica("Apoio", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Falcione";

    return {
        Nome: "Butcher",
        Estilo: "Maculelê",
        Escola: "Mercadores Negros",
        Jogador: "NPC",
        Assinatura: "Esfrega uma espada na outra",
        Conceito: "Caçador e açougueiro",
        Cronica: "Cadillacs & Dinossauros",
        Equipe: "Mercadores Negros",
        Time: "Mercadores Negros",
        Forca: 4,
        Destreza: 3,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 5,
        Perspicacia: 0,
        Manha: 2,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 0,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Air Smash, Double Hit Punch, Lunging Punch, Bear Hug, Suplex, Throw, Maka Wara, Haymaker, Sleeper",
        Combos: "",
        Gloria: 3,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 8,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 6
    };
}

const npc = calcPC(Butcher());
