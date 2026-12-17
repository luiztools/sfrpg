function OchaMaro() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Arena", 4);
    antecedentes[3] = newCaracteristica("Cibernético", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Leque", 6);
    const armas = [];
    armas[0] = "Leque de Aço";
    armas[1] = "Engrenagens";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);
    const novosConhecimentos = [];
    novosConhecimentos[0] = newCaracteristica("Ciências", 5);

    return {
        Nome: "Ocha-Maro",
        Estilo: "Kung Fu",
        Escola: "Teatro de Marionetes Tenkaku",
        Jogador: "NPC",
        Assinatura: "Curta demonstração de Noh com os leques. Arigato.",
        Conceito: "Animatrônico, Interprete de Noh e caçador de demonios",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 3,
        Vigor: 7,
        Carisma: 5,
        Manipulacao: 1,
        Aparencia: 4,
        Percepcao: 6,
        Inteligencia: 2,
        Raciocinio: 5,
        Prontidao: 6,
        Interrogacao: 1,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 1,
        Computador: 0,
        Investigacao: 5,
        Medicina: 1,
        Misterios: 5,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        NovosConhecimentos: novosConhecimentos,
        Soco: 3,
        Chute: 0,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Musical Accompaniment, Foot Sweep, Rekka Ken, Regeneration, Brain Cracker, Throw, Back Roll Throw, Spinning Foot Sweep, Kippup, Jump, Power Uppercut, Breakfall, Extendible Limbs",
        Combos: "Leque Jab para Foot Sweep para Leque Fierce (Dizzy), Jumping Short para Leque Jumping Fierce para Brain Cracker, Bloqueio para Leque Fierce para Leque Fierce (Dizzy), Jumping Short para Leque Strong para Back Roll Throw, Aparar para Leque Fierce para Leque Strong (Dizzy)",
        Gloria: 7,
        Honra: 5,
        Chi: 10,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = OchaMaro();
npc = calcPC(npc);
