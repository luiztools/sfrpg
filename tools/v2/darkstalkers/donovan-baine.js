function DonovanDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 2);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Aliados", 3);
    antecedentes.push(newCaracteristica("Item de Poder (Dhylec)", 6));

    const talentos = [];
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    
    const armas = [];
    armas[0] = "Espada";

    return {
        Nome: "Donovan Baine",
        Estilo: "Kabaddi (Kenjutsu)",
        Escola: "Templo no Tibete",
        Jogador: "NPC",
        Assinatura: "Dhylec flutuando",
        Conceito: "Caçador amaldiçoado",
        Cronica: "Darkstalkers",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 4,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 2,
        Labia: 1,
        LutaCega: 5,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 0,
        Computador: 0,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 5,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 4,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Telepathy, Mind Reading, Regeneration, Chi Kun Healing, Killing Blade, Slide Kick, Fist Sweep, Weapon Uppercut, San He, Dive Kick, Chi Push, Telekinesis",
        ItensDePoder: { "Dhylec": "Ice Blast, Shock Treatment" },
        Combos: "Bloqueio para Espada Strong para Killing Blade; Espada Jumping Jab para Ice Blast para Espada Berserk; Fist Sweep para San He para Shock Treatment (Dizzy); Espada Jumping Jab para Slide Kick para Espada Berserk",
        Gloria: 5,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

const npc = calcPC(DonovanDS());