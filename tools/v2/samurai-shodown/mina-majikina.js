function MinaMajikina() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Apoio", 3);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Paranormal", 3);
    antecedentes[4] = newCaracteristica("Mascote", 5);
    antecedentes[5] = newCaracteristica("Item de Poder (Chinsei Hachijō)", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arco", 6);
    tecnicas[1] = newCaracteristica("Faca", 4);
    const armas = [];
    armas[0] = "Yumi";
    armas[1] = "Faca";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);

    return {
        Nome: "Mina",
        Estilo: "Soul Power (Kyujutsu)",
        Escola: "Hidō Yumiharizuki",
        Jogador: "NPC",
        Assinatura: "Mesura formal e silêncio",
        Conceito: "Caçadora de Monstros e exorcista",
        Cronica: "Samurai Shodown",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 4,
        Manha: 4,
        Labia: 2,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 5,
        Medicina: 1,
        Misterios: 5,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 2,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Zen No Mind, Slide Kick, Throw, Fireball, Improved Fireball, Flying Fireball, Ice Blast, Repeating Fireball, Esquives, Drunken Monkey Roll, Breakfall, Wall Spring",
        ItensDePoder: { "Chinsei Hachijō": "Psychokinetic Channeling" },
        Combos: "Arco Shot para Ice Blast para Arco Shot, Improved Fireball para Repeating Fireball (Dizzy), Flying Fireball para Esquives para Improved Fireball, Drunken Monkey Roll para Slide Kick para Flying Fireball, Esquives para Movimento para Repeating Fireball (Dizzy)",
        Gloria: 6,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = MinaMajikina();
npc = calcPC(npc);
