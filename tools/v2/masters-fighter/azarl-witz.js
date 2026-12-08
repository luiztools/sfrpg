function AzarlWitz() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    const talentos = [];
    talentos[0] = newCaracteristica("Instrução", 3);
    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 2);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 4);

    return {
        Nome: "Azarl Witz",
        Estilo: "Ler Drit",
        Escola: "Profissional",
        Jogador: "NPC",
        Assinatura: "Abre os braços",
        Conceito: "Mercenário",
        Cronica: "The Master's Fighter",
        Forca: 4,
        Destreza: 4,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Interrogacao: 5,
        Intimidacao: 3,
        Manha: 3,
        Labia: 0,
        Prontidao: 3,
        Perspicacia: 2,
        Conducao: 3,
        Furtividade: 3,
        Lideranca: 4,
        LutaCega: 0,
        Seguranca: 3,
        Sobrevivencia: 5,
        Arena: 0,
        Computador: 0,
        Estilos: 0,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 0,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Apresamento: 2,
        Bloqueio: 2,
        Chute: 2,
        Esportes: 4,
        Foco: 5,
        Soco: 5,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Criminal Upper, Double Hit Kick, Fireball, Flying Punch, Foot Sweep, Hyper Fist, Jump, Kippup, Power Uppercut, Spinning Back Fist, Throw, Yoga Teleport",
        Combos: "Hyper Fist para Criminal Upper (Dizzy), Forward para Forward",
        Gloria: 9,
        Honra: 1,
        Chi: 1,
        ForcaVontade: 4,
        Saude: 20,
        Divisao: "Livre",
        Posto: 6
    };
}

let npc = AzarlWitz();
npc = calcPC(npc);
