function MatlokJade() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Empresário", 3);
    antecedentes[3] = newCaracteristica("Fama", 4);
    antecedentes[4] = newCaracteristica("Recursos", 3);

    const talentos = [];
    talentos[0] = newCaracteristica("Guitarra", 3);

    const pericias = [];
    pericias[0] = newCaracteristica("Reparos", 1);

    return {
        Nome: "Matlok Jade",
        Estilo: "Wu Shu",
        Escola: "Ruas",
        Jogador: "NPC",
        Assinatura: "Pose punk",
        Conceito: "Guitarrista punk",
        Cronica: "Fighter's History",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 4,
        Labia: 3,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 2,
        Esportes: 5,
        Foco: 4,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        ManobrasEspeciais: "Backflip Kick, Flying Heel Stomp, Flying Thrust Kick, Foot Sweep, Forward Backflip Kick, Jump, Kippup, Power Uppercut, Sonic Boom, Throw, Whirlwind Kick, Musical Accompaniment",
        Combos: "Forward Backflip Kick para Flying Thrust Kick (Dizzy)",
        Gloria: 8,
        Honra: 6,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(MatlokJade());
