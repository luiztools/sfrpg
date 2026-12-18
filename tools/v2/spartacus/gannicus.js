function Gannicus() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);

    const tecnicas = [
        newCaracteristica("Espada", 5),
        newCaracteristica("Lança", 3),
        newCaracteristica("Faca", 5),
        newCaracteristica("Arremesso", 4)
    ];
    const pericias = [
        newCaracteristica("Equitação", 2)
    ];
    const conhecimentos = [
        newCaracteristica("Escrita", 1)
    ];

    const armas = ["Gládio"];

    const npc = {
        Nome: "Gannicus",
        Estilo: "Pankration (Medieval Europeu)",
        Escola: "Casa de Batiatus",
        Jogador: "NPC",
        Assinatura: "Levanta o braço",
        Conceito: "Lutador profissional",
        Cronica: "Spartacus: Blood and Sand",
        Equipe: "",
        Time: "",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 4,
        Labia: 4,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 2,
        NovasPericias: pericias,
        Arena: 4,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 0,
        Estilos: 4,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 5,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Jump, Foot Sweep, Throw, Back Roll Throw, Flying Tackle, Pin, Disengage, Grappling Defense",
        Combos: "Bloqueio para Back Roll Throw, Aparar para Espada Fierce para Espada Jab (Dizzy), Espada Strong para Espada Strong (Dizzy), Flying Tackle para Pin",
        Gloria: 5,
        Honra: 5,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
    return npc;
}

const npc = calcPC(Gannicus());
