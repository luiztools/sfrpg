function Kuroko() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Fama", 2);
    antecedentes[4] = newCaracteristica("Sensei", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 6);
    tecnicas[1] = newCaracteristica("Arremesso", 3);
    const armas = [];
    armas[0] = "Bastão Curto";
    armas[1] = "Shuriken";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 5);

    return {
        Nome: "Kuroko",
        Estilo: "Jeet Kune Dô (Bojutsu)",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Mesura formal e silêncio.",
        Conceito: "Árbitro de Combates e Lutador",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 6,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 5,
        Manha: 5,
        Labia: 3,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 5,
        Arena: 5,
        Computador: 0,
        Investigacao: 4,
        Medicina: 5,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Dashing Punch, Power Uppercut, Hundred Hand Slap, Zen No Mind, Telepathy, Light Feet, Flying Thrust Kick, Backflip Kick, Double Hit Kick, Power Up, Fireball, Improved Fireball, Breakfall, Balance",
        Combos: "Dashing Punch para Backflip Kick, Improved Fireball para Foot Sweep para Bastão Fierce, Aparar para Hundred Hand Slap para Throw, Improved Fireball para Dashing Punch para Flying Thrust Kick",
        Gloria: 8,
        Honra: 8,
        Chi: 6,
        ForcaVontade: 7,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
npc = Kuroko();
npc = calcPC(npc);
