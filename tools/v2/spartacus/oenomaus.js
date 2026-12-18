function Oenomaus() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);

    const tecnicas = [
        newCaracteristica("Espada", 5),
        newCaracteristica("Lança", 4),
        newCaracteristica("Faca", 5),
        newCaracteristica("Arremesso", 4),
        newCaracteristica("Chicote", 5)
    ];
    const pericias = [
        newCaracteristica("Equitação", 1)
    ];
    const conhecimentos = [

    ];

    const armas = ["Chicote", "Gládio"];

    const npc = {
        Nome: "Oenomaus",
        Estilo: "Pankration (Medieval Europeu)",
        Escola: "Casa de Batiatus",
        Jogador: "NPC",
        Assinatura: "Rigidez",
        Conceito: "Professor",
        Cronica: "Spartacus: Blood and Sand",
        Equipe: "",
        Time: "",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 5,
        Perspicacia: 5,
        Manha: 2,
        Labia: 3,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 2,
        NovasPericias: pericias,
        Arena: 5,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 5,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 5,
        Apresamento: 1,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Elbow Smash, Power Uppercut, Throw, Punch Defense",
        Combos: "Chicote Jab para Chicote Apresamento (Dizzy), Espada Jab para Espada Strong (Dizzy), Aparar para Espada Fierce",
        Gloria: 6,
        Honra: 9,
        Chi: 1,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
    return npc;
}

const npc = calcPC(Oenomaus());
