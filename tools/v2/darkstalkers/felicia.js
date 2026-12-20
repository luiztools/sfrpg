function FeliciaDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 2);
    antecedentes[1] = newCaracteristica("Staff", 4);
    antecedentes[2] = newCaracteristica("Empresário", 3);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Híbrido Animal (Gato)", 4);
    antecedentes[5] = newCaracteristica("Recursos", 4);

    const talentos = [];

    const pericias = [];
    pericias[0] = newCaracteristica("Performance", 5);

    return {
        Nome: "Felicia",
        Estilo: "Capoeira",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Comportamento felino",
        Conceito: "Estrela",
        Cronica: "Darkstalkers",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 6,
        Manipulacao: 3,
        Aparencia: 6,
        Percepcao: 6,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 4,
        Manha: 4,
        Labia: 3,
        LutaCega: 4,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 6,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        NovosTalentos: talentos,
        Soco: 4,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 5,
        Foco: 2,
        ManobrasEspeciais: "Jump, Throw, Kippup, Beast Roll, Rolling Attack, Musical Accompaniment, Power Uppercut, Foot Sweep, Flying Body Spear, Claw, Pounce, Esquives, Catshift, Brain Cracker, Wall Spring, Power Up, Back Roll Throw",
        Combos: "Jumping Short para Fierce para Foot Sweep (Dizzy); Rolling Attack para Pounce (Dizzy); Esquives para Flying Body Spear para Rolling Attack; Pounce para Brain Cracker (Dizzy)",
        Gloria: 10,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 9,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(FeliciaDS());