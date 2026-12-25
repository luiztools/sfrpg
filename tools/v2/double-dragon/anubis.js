function Anubis() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Paranormal", 5);
    antecedentes[1] = newCaracteristica("Aliados", 4);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Fama", 2);
    antecedentes[4] = newCaracteristica("Staff", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 4);

    const armas = [];
    armas[0] = "Bastão Longo";

    return {
        Nome: "Anubis",
        Estilo: "Soul Power (Bojutsu)",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Máscara de chacal",
        Conceito: "Profeta do culto Triangle",
        Cronica: "Double Dragon Gaiden (2023)",
        Forca: 3,
        Destreza: 4,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 5,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 3,
        Labia: 5,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 5,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 1,
        Esportes: 3,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Yoga Teleport, Soul Illusion, Lightning, Confuse, Jump",
        Combos: "Lightning para Lightning",
        Gloria: 4,
        Honra: 2,
        Chi: 6,
        ForcaVontade: 7,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 6
    };
}

const npc = calcPC(Anubis());
