function ChenYuanGui() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 2);

    const armas = [];
    armas[0] = "Bastão Curto";

    return {
        Nome: "Chen Yuan Gui",
        Estilo: "Kung Fu (Bojutsu)",
        Escola: "Mestre na China",
        Jogador: "NPC",
        Assinatura: "Não solta os bastões",
        Conceito: "Capanga dos bastões curtos",
        Cronica: "Double Dragon Advance",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 3,
        Destreza: 3,
        Vigor: 2,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 1,
        Manha: 1,
        Labia: 0,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Double Hit Kick, Foot Sweep, Jump",
        Combos: "",
        Gloria: 2,
        Honra: 1,
        Chi: 2,
        ForcaVontade: 3,
        Saude: 9,
        Divisao: "Duelistas",
        Posto: 2
    };
}

const npc = calcPC(ChenYuanGui());
