function LongWay() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Fama", 3);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 3);
    pericias[1] = newCaracteristica("Publicidade", 1);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Finanças", 1);
    conhecimentos[1] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Long Way",
        Estilo: "Wu Shu",
        Escola: "Filmes",
        Jogador: "NPC",
        Assinatura: "Concentração",
        Conceito: "Ator",
        Cronica: "The Master's Fighter",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 1,
        Aparencia: 5,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Interrogacao: 2,
        Intimidacao: 0,
        Manha: 0,
        Labia: 5,
        Prontidao: 4,
        Perspicacia: 4,
        Conducao: 0,
        Furtividade: 2,
        Lideranca: 0,
        LutaCega: 2,
        Seguranca: 0,
        Sobrevivencia: 0,
        Arena: 3,
        Computador: 0,
        Estilos: 3,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 2,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Apresamento: 2,
        Bloqueio: 2,
        Chute: 4,
        Esportes: 4,
        Foco: 4,
        Soco: 4,
        ManobrasEspeciais: "Back Roll Throw, Double Hit Punch, Elbow Smash, Final Wave, Fireball, Flash Kick, Flying Kick, Foot Sweep, Jump, Kippup, Power Uppercut, Throw, Triple Strike, Wall Spring",
        Combos: "Triple Strike para Elbow Smash para Flash Kick (Dizzy), Double Hit Punch para Final Wave",
        Gloria: 6,
        Honra: 4,
        Chi: 8,
        ForcaVontade: 6,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc = LongWay();
npc = calcPC(npc);
