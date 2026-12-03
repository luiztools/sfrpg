function SaizoBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Mascote", 5);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Arena", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 3);

    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Shuriken";
    armas[2] = "Granada";
    armas[3] = "Shuko";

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
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 4,
        Labia: 4,
        LutaCega: 5,
        Conducao: 3,
        Lideranca: 4,
        Seguranca: 5,
        Furtividade: 6,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 4,
        Investigacao: 5,
        Medicina: 3,
        Misterios: 4,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Elbow Smash, Weapon Sweep, Head Butt, Weapon Uppercut, Double Hit Kick, Slide Kick, Jump, Kippup, Throw, Air Throw, Disengage, Sakki, Yoga Flame",
        Combos: "Jumping Espada Fierce para Weapon Sweep; Jab para Short para Slide Kick; Elbow Smash para Head Butt; Weapon Uppercut para Weapon Uppercut; Shuriken para Granada; Elbow Smash para Double Hit Kick para Weapon Uppercut (Dizzy)",
        Gloria: 7,
        Honra: 4,
        Chi: 5,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

const npc = calcPC(SaizoBreakers());
