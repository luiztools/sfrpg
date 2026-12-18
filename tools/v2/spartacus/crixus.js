function Crixus() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Sensei", 5);

    const tecnicas = [
        newCaracteristica("Espada", 5),
        newCaracteristica("Lança", 3),
        newCaracteristica("Faca", 5),
        newCaracteristica("Arremesso", 3)
    ];
    const pericias = [
        newCaracteristica("Equitação", 1)
    ];
    const conhecimentos = [

    ];

    const armas = ["Gládio", "Escudo Pesado"];

    const npc = {
        Nome: "Crixus",
        Estilo: "Pankration (Medieval Europeu)",
        Escola: "Casa de Batiatus",
        Jogador: "NPC",
        Assinatura: "Conclama o público",
        Conceito: "Lutador profissional",
        Cronica: "Spartacus: Blood and Sand",
        Equipe: "",
        Time: "",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 3,
        Labia: 2,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 3,
        NovasPericias: pericias,
        Arena: 5,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 5,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Flying Tackle, Missile Reflection, Back Roll Throw",
        Combos: "Bloqueio para Espada Berserk, Bloqueio para Espada Jab para Espada Strong (Dizzy), Bloqueio para Back Roll Throw",
        Gloria: 8,
        Honra: 5,
        Chi: 1,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 7
    };
    return npc;
}

const npc = calcPC(Crixus());
