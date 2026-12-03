function LiuFeilin() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 5);
    antecedentes[1] = newCaracteristica("Recursos", 3);
    antecedentes[2] = newCaracteristica("Staff", 2);

    const talentos = [];
    talentos[0] = newCaracteristica("Atuação", 2);
    talentos[1] = newCaracteristica("Canto", 5);

    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 3);
    pericias[1] = newCaracteristica("Publicidade", 2);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Liu Feilin",
        Estilo: "Majestic Crow Kung Fu",
        Jogador: "NPC",
        Assinatura: "Mãos na cintura",
        Conceito: "Cantora de ópera",
        Cronica: "Fighter's History",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 1,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 0,
        Labia: 5,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 5,
        Foco: 4,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Ax Kick, Back Breaker, Dragon Punch, Fireball, Flaming Dragon Punch, Flying Fireball, Foot Sweep, Jump, Kippup, Power Uppercut, Throw",
        Combos: "Ax Kick para Strong para Flaming Dragon Punch (Dizzy)",
        Gloria: 8,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(LiuFeilin());
