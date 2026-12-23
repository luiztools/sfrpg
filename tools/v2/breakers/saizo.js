function SaizoBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Mascote", 5);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Arena", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 3);

    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Shuriken";
    armas[2] = "Granada";
    armas[3] = "Shuko";

    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Demolições", 3);
    novasPericias[1] = newCaracteristica("Disfarce", 3);

    return {
        Nome: "Saizo",
        Estilo: "Ninjitsu (Kenjutsu)",
        Jogador: "NPC",
        Assinatura: "Cabelo espetado",
        Conceito: "Ninja vingador",
        Cronica: "Breakers",
        Forca: 3,
        Destreza: 7,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 4,
        Labia: 0,
        LutaCega: 5,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 5,
        Furtividade: 6,
        Sobrevivencia: 4,
        Arena: 1,
        Computador: 1,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 4,
        Estilos: 3,
        NovasPericias: novasPericias,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Elbow Smash, Foot Sweep, Head Butt, Power Uppercut, Double Hit Kick, Slide Kick, Jump, Kippup, Throw, Air Throw, Disengage, Sakki, Yoga Flame",
        Combos: "Jumping Espada Fierce para Foot Sweep; Jab para Short para Slide Kick; Elbow Smash para Head Butt; Power Uppercut para Power Uppercut; Shuriken para Granada; Elbow Smash para Double Hit Kick para Power Uppercut (Dizzy)",
        Gloria: 7,
        Honra: 4,
        Chi: 5,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(SaizoBreakers());
