function BosconovitchTk3() {
    const pericias = [];
    pericias[0] = newCaracteristica("Reparos", 5);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 5);

    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Doutor Bosconovitch",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Cai de costas e fica se debatendo no chão, sem conseguir levantar",
        Conceito: "Cientista genial",
        Cronica: "Tekken 3",
        Equipe: "Mishima Zaibatsu",
        Forca: 2,
        Destreza: 3,
        Vigor: 2,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 4,
        Furtividade: 3,
        Sobrevivencia: 2,
        NovasPericias: pericias,
        Arena: 1,
        Computador: 5,
        Investigacao: 2,
        Medicina: 5,
        Misterios: 1,
        Estilos: 1,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Jump, Kippup, Breakfall, Ground Fighting, Esquives, Drunken Monkey Roll, Kick Roll, Rolling Attack, Foot Sweep, Slide Kick, Head Butt, Throw, Back Roll Throw",
        Combos: "Drunken Monkey Roll para Kick Roll, Foot Sweep para Head Butt",
        Gloria: 1,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 11,
        Divisao: "Livre",
        Posto: 2
    };
}

let npc;
npc = BosconovitchTk3();
npc = calcPC(npc);
