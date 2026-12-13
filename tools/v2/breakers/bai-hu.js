function BaiHuBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 6);
    antecedentes[1] = newCaracteristica("Arena", 5);
    antecedentes[2] = newCaracteristica("Fama", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Mangual", 6);
    tecnicas[1] = newCaracteristica("Espada", 5);
    tecnicas[2] = newCaracteristica("Bastão", 5);
    tecnicas[3] = newCaracteristica("Lança", 4);
    tecnicas[4] = newCaracteristica("Arremesso", 3);

    const armas = [];
    armas[0] = "Nunchaku";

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
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 5,
        Intimidacao: 5,
        Perspicacia: 7,
        Manha: 3,
        Labia: 4,
        LutaCega: 6,
        Conducao: 2,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 5,
        Computador: 2,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 6,
        Estilos: 6,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Absorb Soul, Rekka Ken, Monkey Grab Punch, Heart Punch, Knife Hand Strike, Elbow Smash, Double Hit Kick, Slide Kick, Stepping Front Kick, Throw, Air Throw, Grappling Defense, Flying Heel Stomp, Light Feet, Toughskin, Fireball, Improved Fireball, Psychokinetic Channeling, Acid Breath, Psychic Vise, Telepathy, Mind Reading, Mind Control, Yoga Teleport, Zen No Mind, Power Uppercut, Hyper Fist, Inferno Strike, Zan Ei",
        Combos: "Improved Fireball para Improved Fireball para Improved Fireball; Movimento para Knife Hand Strike para Acid Breath; Bloqueio para Throw para Improved Fireball; Slide Kick para Rekka Ken para Elbow Smash (Dizzy); Psychokinetic Channeling para Psychokinetic Channeling (Dizzy); Rekka Ken para Psychokinetic Channeling para Rekka Ken (Dizzy); Monkey Grab Punch para Throw para Flying Heel Stomp (Dizzy); Rekka Ken para Improved Fireball (Dizzy)",
        Gloria: 10,
        Honra: 2,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

const npc = calcPC(BaiHuBreakers());
