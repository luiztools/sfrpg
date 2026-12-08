function Electra() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 4);
    antecedentes[1] = newCaracteristica("Apoio", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 5);

    const talentos = [];
    talentos[0] = newCaracteristica("Instrução", 5);
    talentos[1] = newCaracteristica("Procurar", 3);

    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 4);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 4);

    const armas = [];
    armas[0] = "Chicote Elétrico";

    return {
        Nome: "Electra",
        Estilo: "Briga",
        Escola: "Boate de Barbon",
        Jogador: "NPC",
        Assinatura: "Estala o chicote elétrico",
        Conceito: "Piriguete trambiqueira",
        Cronica: "Streets of Rage 2",
        Equipe: "Sindicato",
        Time: "Electra Girls",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 5,
        Manipulacao: 5,
        Aparencia: 5,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 0,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 2,
        Labia: 5,
        NovosTalentos: talentos,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 2,
        Sobrevivencia: 0,
        NovasPericias: pericias,
        Arena: 3,
        Computador: 0,
        Investigacao: 4,
        Medicina: 0,
        Misterios: 2,
        Estilos: 0,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 1,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Kippup, Jump",
        Combos: "Chicote Elétrico Jab para Chicote Elétrico Strong",
        Gloria: 2,
        Honra: 0,
        Chi: 6,
        ForcaVontade: 5,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 3
    };
}

const npc = calcPC(Electra());
