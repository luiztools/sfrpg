function SonGokuu() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[1] = newCaracteristica("Fama", 3);
    antecedentes[2] = newCaracteristica("Aliados", 2);
    antecedentes[3] = newCaracteristica("Item de Poder (Bastão Mágico)", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 5);
    const armas = [];
    armas[0] = "Bastão Longo";

    return {
        Nome: "Son Gokuu",
        Estilo: "Kung Fu (Bojutsu)",
        Jogador: "NPC",
        Assinatura: "Coça a cabeça e dá cambalhotas",
        Conceito: "O Rei Macaco",
        Cronica: "World Heroes",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 3,
        Labia: 2,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 5,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ItensDePoder: { "Bastão Mágico": "Extendible Limbs" },
        ManobrasEspeciais: "Air Smash, Flight, Flying Kick, Power Uppercut, Hundred Hand Slap, Jump, Kippup, Tail Slash, Throw, Toughskin",
        Combos: "Jump para Bastão Fierce para Hundred Hand Slap (Dizzy), Flying Kick para Bastão Fierce, Flight para Air Smash",
        Gloria: 5,
        Honra: 4,
        Chi: 5,
        ForcaVontade: 5,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 7
    };
}

const npc = calcPC(SonGokuu());
