function ZaraMalik() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Sensei", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 2);

    const armas = [];
    armas[0] = "Bastão Longo";

    return {
        Nome: "Zara Malik",
        Estilo: "Tae Kwon Dô (Bojutsu)",
        Escola: "Iron Dragons",
        Jogador: "NPC",
        Assinatura: "Ajeita as luvas e sorri",
        Conceito: "Capitã do Iron Dragons",
        Cronica: "Cobra Kai",
        Equipe: "Iron Dragons",
        Time: "Iron Dragons",
        Forca: 3,
        Destreza: 5,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 1,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Double Hit Kick, Foot Sweep, Backflip Kick, Kick Defense",
        Combos: "Kick Defense para Backflip Kick",
        Gloria: 1,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Livre",
        Posto: 3
    };
}

let npc = ZaraMalik();
npc = calcPC(npc);
