function VictorTk8() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Recursos", 5);
    antecedentes[4] = newCaracteristica("Fama", 4);
    antecedentes.push(newCaracteristica("Artefato (Visor Tático)", 3));
    antecedentes.push(newCaracteristica("Artefato (Camuflagem Óptica)", 4));
    antecedentes.push(newCaracteristica("Artefato (Takemikazuchi)", 4));

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Faca", 2);
    tecnicas[2] = newCaracteristica("Armas de Fogo", 3);

    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Faca de Combate";
    armas[2] = "Pistola";

    const talentos = [];
    talentos[0] = newCaracteristica("Instrução", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 3);

    return {
        Nome: "Victor Chevalier",
        Estilo: "Forças Especiais (Kenjutsu)",
        Escola: "Marinha Francesa",
        Jogador: "NPC",
        Assinatura: "Ajeita o paletó, embainha a katana e diz: \"C'est fini.\"",
        Conceito: "Lendário militar e superespião",
        Cronica: "Tekken 8",
        Forca: 4,
        Destreza: 5,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 2,
        Labia: 4,
        LutaCega: 5,
        Conducao: 3,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 1,
        Computador: 3,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 1,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Breakfall, Throw, Deflecting Punch, Knife Hand Strike, Lunging Punch, Spinning Back Fist, Double Hit Punch, Stepping Front Kick, Double Hit Kick, Spin Kick, Foot Sweep, Deflecting Weapon, Power Uppercut, Battojutsu, Light Feet, Empty Step, Speed Of The Mongoose",
        Artefatos: { "Camuflagem Óptica": "Ashura Senku, Shrouded Moon", "Takemikazuchi": "Psychokinetic Channeling" },
        Combos: "Ashura Senku para Espada Fierce, Deflecting Weapon para Power Uppercut (Dizzy), Knife Hand Strike para Spin Kick, Double Hit Punch para Double Hit Kick",
        Gloria: 7,
        Honra: 7,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 7
    };
}

let npc = VictorTk8();
npc = calcPC(npc);
