function KyoshiroSenryo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 5);
    const armas = [];
    armas[0] = "Naginata";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 3);
    novasPericias[1] = newCaracteristica("Performance", 3);

    return {
        Nome: "Kyoshiro",
        Estilo: "Sojutsu",
        Escola: "Butō-ryū Kabuki",
        Jogador: "NPC",
        Assinatura: "Dança Noh",
        Conceito: "Dançarino de Kabuki",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 5,
        Computador: 0,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Brain Cracker, Power Uppercut, Fireball, Psychokinetic Channeling, Yoga Flame, Handstand Kick, Musical Accompaniment, Esquives, Hurricane Kick, Air Hurricane Kick, Flamingo Stance",
        Combos: "Fireball para Jumping Lança Strong para Lança Strong (Dizzy), Jumping Lança Strong para Air Hurricane Kick para Lança Fierce (Dizzy), Jumping Forward para Lança Strong para Brain Cracker, Aparar para Jumping Lança Strong para Lança Fierce, Esquives para Yoga Flame para Yoga Flame",
        Gloria: 7,
        Honra: 6,
        Chi: 10,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = KyoshiroSenryo();
npc = calcPC(npc);
