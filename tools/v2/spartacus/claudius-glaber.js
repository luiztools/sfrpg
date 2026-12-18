function ClaudiusGlaber() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 4);
    antecedentes[4] = newCaracteristica("Staff", 5);

    const tecnicas = [
        newCaracteristica("Espada", 4),
        newCaracteristica("Arremesso", 2)
    ];
    const pericias = [
        newCaracteristica("Equitação", 3)
    ];
    const conhecimentos = [
        newCaracteristica("Escrita", 5),
        newCaracteristica("Direito", 3)
    ];

    const armas = ["Gládio"];

    const npc = {
        Nome: "Claudius Glaber",
        Estilo: "Forças Especiais (Medieval Europeu)",
        Escola: "Exército Romano",
        Jogador: "NPC",
        Assinatura: "Ambição desmedida",
        Conceito: "Patrício no Exército",
        Cronica: "Spartacus: Blood and Sand",
        Equipe: "",
        Time: "",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 0,
        Manha: 3,
        Labia: 5,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        NovasPericias: pericias,
        Arena: 0,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 1,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw",
        Combos: "Bloqueio para Espada Fierce, Aparar para Espada Strong, Aparar para Espada Berserk",
        Gloria: 4,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 3
    };
    return npc;
}

const npc = calcPC(ClaudiusGlaber());
