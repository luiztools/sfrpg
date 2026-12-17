function Rebecca() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Sensei", 4);
    antecedentes[4] = newCaracteristica("Staff", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 4);

    const armas = [];
    armas[0] = "Tonfa";

    return {
        Nome: "Rebecca",
        Estilo: "Karatê Shotokan (Bojutsu)",
        Escola: "Professor Particular",
        Jogador: "NPC",
        Assinatura: "Solta o cabelo",
        Conceito: "Mulher Fatal",
        Cronica: "Double Dragon",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 2,
        Labia: 2,
        LutaCega: 5,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 5,
        Arena: 5,
        Computador: 2,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Buffalo Punch, Double Hit Punch, Power Uppercut, Triple Strike, Double Hit Kick, Foot Sweep, Punch Defense, Kick Defense, Deflecting Punch, Air Throw, Throw, Jump, Kippup, Fireball, Flying Fireball, Improved Fireball",
        Combos: "Flying Fireball para Fireball para Improved Fireball (Dizzy), Double Hit Punch para Foot Sweep para Improved Fireball (Dizzy), Jumping Forward para Double Hit Kick para Double Hit Kick (Dizzy)",
        Gloria: 6,
        Honra: 8,
        Chi: 8,
        ForcaVontade: 6,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(Rebecca());
