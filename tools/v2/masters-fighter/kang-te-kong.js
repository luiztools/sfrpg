function KangTeKong() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Arena", 5);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Fama", 4);
    antecedentes[4] = newCaracteristica("Recursos", 2);
    const talentos = [];
    talentos[0] = newCaracteristica("Instrução", 5);
    talentos[1] = newCaracteristica("Procurar", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Kang Te Kong",
        Estilo: "Wu Shu",
        Escola: "Tradicional",
        Jogador: "NPC",
        Assinatura: "Serenidade",
        Conceito: "Mestre sábio",
        Cronica: "The Master's Fighter",
        Forca: 3,
        Destreza: 5,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Interrogacao: 2,
        Intimidacao: 4,
        Manha: 1,
        Labia: 1,
        Prontidao: 4,
        Perspicacia: 5,
        Conducao: 0,
        Furtividade: 4,
        Lideranca: 0,
        LutaCega: 4,
        Seguranca: 0,
        Sobrevivencia: 1,
        Arena: 3,
        Computador: 0,
        Estilos: 5,
        Investigacao: 0,
        Medicina: 2,
        Misterios: 4,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Apresamento: 4,
        Bloqueio: 5,
        Chute: 5,
        Esportes: 4,
        Foco: 4,
        Soco: 4,
        ManobrasEspeciais: "Back Roll Throw, Double Hit Punch, Fireball, Flash Kick, Foot Sweep, Handstand Kick, Head Butt Hold, Jump, Kippup, Power Uppercut, Rolling Attack, Throw",
        Combos: "Double Hit Punch para Flash Kick (Dizzy), Forward para Forward para Forward (Dizzy)",
        Gloria: 10,
        Honra: 10,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 8
    };
}

let npc = KangTeKong();
npc = calcPC(npc);
