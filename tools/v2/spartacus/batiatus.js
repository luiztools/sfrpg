function Batiatus() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Staff", 5);

    const tecnicas = [

    ];
    const pericias = [
        newCaracteristica("Publicidade", 4)
    ];
    const conhecimentos = [
        newCaracteristica("Escrita", 4)
    ];

    const armas = [];

    const npc = {
        Nome: "Quintus Lentulus Batiatus",
        Estilo: "",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Fala teatral",
        Conceito: "Lanista",
        Cronica: "Spartacus: Blood and Sand",
        Equipe: "",
        Time: "",
        Forca: 2,
        Destreza: 2,
        Vigor: 2,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 2,
        Interrogacao: 5,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 5,
        Labia: 5,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 0,
        NovasPericias: pericias,
        Arena: 4,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 0,
        Estilos: 2,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 0,
        Bloqueio: 0,
        Apresamento: 0,
        Esportes: 1,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "",
        Combos: "",
        Gloria: 5,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 10,
        Divisao: "Livre",
        Posto: 1
    };
    return npc;
}

const npc = calcPC(Batiatus());
