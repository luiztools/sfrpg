function TakuyaKitazawa() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Recursos", 2);
    antecedentes[2] = newCaracteristica("Sensei", 5);
    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 1);
    talentos[1] = newCaracteristica("Instrução", 2);
    const pericias = [];
    pericias[0] = newCaracteristica("Publicidade", 3);

    return {
        Nome: "Takuya Kitazawa",
        Estilo: "Tae Kwon Dô",
        Escola: "Dojô familiar",
        Jogador: "NPC",
        Assinatura: "Vibração",
        Conceito: "Artista marcial",
        Cronica: "The Master's Fighter",
        Forca: 4,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 1,
        Inteligencia: 5,
        Raciocinio: 5,
        Interrogacao: 0,
        Intimidacao: 3,
        Manha: 1,
        Labia: 0,
        Prontidao: 3,
        Perspicacia: 3,
        Conducao: 0,
        Furtividade: 0,
        Lideranca: 2,
        LutaCega: 3,
        Seguranca: 0,
        Sobrevivencia: 0,
        Arena: 3,
        Computador: 0,
        Estilos: 4,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 2,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        Antecedentes: antecedentes,
        Apresamento: 2,
        Bloqueio: 3,
        Chute: 5,
        Esportes: 5,
        Foco: 5,
        Soco: 3,
        ManobrasEspeciais: "Dive Kick, Double Hit Kick, Elbow Smash, Final Wave, Fireball, Foot Sweep, Jump, Kick Defense, Kippup, Multiple Stomp, Power Uppercut, Repeating Fireball, Throw",
        Combos: "Forward para Forward para Roundhouse",
        Gloria: 7,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 8
    };
}

let npc = TakuyaKitazawa();
npc = calcPC(npc);
