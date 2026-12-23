function BaiHuBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Arena", 5);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Contatos", 5);
    antecedentes[4] = newCaracteristica("Staff", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Mangual", 4);

    const armas = [];
    armas[0] = "Nunchaku";

    const novosTalentos = [];
    novosTalentos[0] = newCaracteristica("Administrar", 4);

    const novosConhecimentos = [];
    novosConhecimentos[0] = newCaracteristica("Finanças", 4);

    return {
        Nome: "Huang Bai-Hu",
        Estilo: "Kung Fu",
        Jogador: "NPC",
        Assinatura: "Manifestação espiritual",
        Conceito: "Final Boss",
        Cronica: "Breakers",
        Forca: 6,
        Destreza: 6,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 6,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 3,
        Prontidao: 5,
        Interrogacao: 4,
        Intimidacao: 5,
        Perspicacia: 7,
        Manha: 4,
        Labia: 5,
        LutaCega: 6,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 4,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 5,
        Computador: 1,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 6,
        Estilos: 6,
        NovosTalentos: novosTalentos,
        NovosConhecimentos: novosConhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Absorb Soul, Rekka Ken, Monkey Grab Punch, Heart Punch, Knife Hand Strike, Elbow Smash, Double Hit Kick, Slide Kick, Stepping Front Kick, Throw, Air Throw, Grappling Defense, Flying Heel Stomp, Light Feet, Toughskin, Fireball, Improved Fireball, Psychokinetic Channeling, Acid Breath, Psychic Vise, Telepathy, Mind Reading, Mind Control, Yoga Teleport, Zen No Mind, Power Uppercut, Hundred Hand Slap, Inferno Strike, Zan Ei",
        Combos: "Improved Fireball para Improved Fireball para Improved Fireball; Movimento para Knife Hand Strike para Acid Breath; Bloqueio para Throw para Improved Fireball; Slide Kick para Rekka Ken para Elbow Smash (Dizzy); Psychokinetic Channeling para Psychokinetic Channeling (Dizzy); Rekka Ken para Psychokinetic Channeling para Rekka Ken (Dizzy); Monkey Grab Punch para Throw para Flying Heel Stomp (Dizzy); Rekka Ken para Improved Fireball (Dizzy)",
        Gloria: 10,
        Honra: 2,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

const npc = calcPC(BaiHuBreakers());
