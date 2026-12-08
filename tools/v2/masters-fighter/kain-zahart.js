function KainZahart() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Contatos", 2);
    antecedentes[4] = newCaracteristica("Recursos", 5);
    antecedentes[5] = newCaracteristica("Staff", 3);
    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 5);
    const pericias = [];
    pericias[0] = newCaracteristica("Publicidade", 3);
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Direito", 3);
    conhecimentos[1] = newCaracteristica("Finanças", 4);
    conhecimentos[2] = newCaracteristica("Linguística", 1);

    return {
        Nome: "Kain Zahart",
        Estilo: "Karatê Shotokan",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Ego",
        Conceito: "Executivo tirano",
        Cronica: "The Master's Fighter",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Interrogacao: 3,
        Intimidacao: 4,
        Manha: 3,
        Labia: 3,
        Prontidao: 3,
        Perspicacia: 4,
        Conducao: 2,
        Furtividade: 0,
        Lideranca: 4,
        LutaCega: 0,
        Seguranca: 0,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 2,
        Estilos: 3,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 2,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Apresamento: 4,
        Bloqueio: 4,
        Chute: 4,
        Esportes: 4,
        Foco: 4,
        Soco: 4,
        ManobrasEspeciais: "Back Roll Throw, Dragon Punch, Energy Ball, Foot Sweep, Jump, Kippup, Power Uppercut, Shadow Kick, Shoot Upper, Slide Kick, Throw",
        Combos: "Dragon Punch para Shoot Upper (Dizzy), Strong para Forward para Shoot Upper (Dizzy)",
        Gloria: 0,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 19,
        Divisao: "Livre",
        Posto: 9
    };
}

let npc = KainZahart();
npc = calcPC(npc);
