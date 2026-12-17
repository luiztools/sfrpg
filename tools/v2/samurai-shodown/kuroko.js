function Kuroko() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 5);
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
        Labia: 1,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 5,
        Arena: 5,
        Computador: 0,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Dashing Blade, Power Uppercut, Hundred Hand Slap, Zen No Mind, Telepathy, Light Feet, Flying Thrust Kick, Backflip Kick, Double Hit Kick, Power Up, Fireball, Improved Fireball, Breakfall, Balance",
        Combos: "Dashing Blade para Backflip Kick (Dizzy), Improved Fireball para Foot Sweep para Bastão Fierce (Dizzy), Aparar para Hundred Hand Slap para Throw (Dizzy), Improved Fireball para Dashing Blade para Flying Thrust Kick (Dizzy)",
        Gloria: 8,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = Kuroko();
npc = calcPC(npc);
