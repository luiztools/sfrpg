function YoshitoraTokugawa() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Fama", 4);
    antecedentes[3] = newCaracteristica("Recursos", 5);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Nodachi";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 5);

    return {
        Nome: "Yoshitora",
        Estilo: "Kenjutsu",
        Escola: "Yagyu-ryu e Itto-ryu",
        Jogador: "NPC",
        Assinatura: "Abraçado por diversas mulheres",
        Conceito: "Príncipe Errante, Playboy",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 5,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 4,
        Labia: 5,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 0,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 2,
        Estilos: 5,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Back Roll Throw, Dragon Punch, Power Uppercut, Triple Strike, Psychokinetic Channeling, Hundred Hand Slap, Ducking Fierce, Shoot Upper",
        Combos: "Espada Strong para Espada Strong para Dragon Punch, Espada Jumping Jab para Foot Sweep para Ducking Fierce (Dizzy), Aparar para Espada Jumping Strong para Foot Sweep",
        Gloria: 9,
        Honra: 7,
        Chi: 7,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = YoshitoraTokugawa();
npc = calcPC(npc);
