function RayMcDougal() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Staff", 2);

    const talentos = [];
    talentos[0] = newCaracteristica("Procurar", 3);

    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Direito", 1);

    return {
        Nome: "Ray McDougal",
        Estilo: "Karatê Shotokan",
        Escola: "Ruas",
        Jogador: "NPC",
        Assinatura: "Encarada",
        Conceito: "Lutador errante",
        Cronica: "Fighter's History",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 1,
        Interrogacao: 4,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 2,
        Labia: 1,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 2,
        Seguranca: 4,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Ax Kick, Back Breaker, Dashing Punch, Foot Sweep, Hyper Tackle, Jump, Kippup, Light Feet, Power Uppercut, Throw",
        Combos: "Dashing Punch para Hyper Tackle (Dizzy)",
        Gloria: 7,
        Honra: 6,
        Chi: 9,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(RayMcDougal());
