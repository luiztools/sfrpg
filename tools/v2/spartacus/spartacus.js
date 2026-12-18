function Spartacus() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Sensei", 5);

    const tecnicas = [
        newCaracteristica("Espada", 5),
        newCaracteristica("Lança", 4),
        newCaracteristica("Faca", 5),
        newCaracteristica("Arremesso", 4)
    ];
    const pericias = [
        newCaracteristica("Equitação", 4)
    ];
    const conhecimentos = [
        newCaracteristica("Escrita", 1)
    ];

    const armas = ["Gládio"];

    const npc = {
        Nome: "Spartacus",
        Estilo: "Pankration (Medieval Europeu)",
        Escola: "Casa de Batiatus",
        Jogador: "NPC",
        Assinatura: "Tenacidade",
        Conceito: "Vingador",
        Cronica: "Spartacus: Blood and Sand",
        Equipe: "",
        Time: "",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 5,
        Manha: 3,
        Labia: 3,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 4,
        NovasPericias: pericias,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 2,
        Estilos: 3,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Jump, Foot Sweep, Power Uppercut, Throw, Flying Tackle, Brain Cracker, Head Butt",
        Combos: "Espada Strong para Espada Strong (Dizzy), Aparar para Espada Berserk, Aparar para Desarmar para Espada Fierce, Flying Tackle para Brain Cracker (Dizzy), Head Butt para Flying Tackle para Brain Cracker (Dizzy)",
        Gloria: 7,
        Honra: 7,
        Chi: 1,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
    return npc;
}

const npc = calcPC(Spartacus());
