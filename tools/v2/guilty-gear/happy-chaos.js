function HappyChaosGGS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Paranormal", 6);
    antecedentes[1] = newCaracteristica("Criatura Sobrenatural", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 6);

    const armas = [];
    armas[0] = "Pistola Pesada";
    armas[1] = "Pistola Pesada";

    return {
        Nome: "Happy Chaos",
        Estilo: "Soul Power",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "A Moon Blade e o halo negro",
        Conceito: "O Original",
        Cronica: "Guilty Gear -Strive-",
        Forca: 3,
        Destreza: 7,
        Vigor: 6,
        Carisma: 6,
        Manipulacao: 8,
        Aparencia: 5,
        Percepcao: 8,
        Inteligencia: 8,
        Raciocinio: 7,
        Prontidao: 6,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 6,
        Manha: 4,
        Labia: 6,
        LutaCega: 4,
        Conducao: 4,
        Lideranca: 2,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 5,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 9,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 5,
        Foco: 8,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Backflip, Kick Roll, Tumbling Attack, Accuracy, Yoga Teleport, Portal Attack, Telepathy, Mind Reading, Telekinesis, Psychic Vise, Mind Control, Regeneration, Fireball, Improved Fireball, Power Up, Condensed Energy",
        Combos: "Fireball para Portal Attack (Dizzy), Jump para Fireball",
        Gloria: 6,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 10,
    };
}

const npc = calcPC(HappyChaosGGS());
