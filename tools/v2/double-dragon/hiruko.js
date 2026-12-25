function Hiruko() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 5);

    const armas = [];
    armas[0] = "Bastão Longo";

    return {
        Nome: "Hiruko",
        Estilo: "Soul Power (Bojutsu)",
        Escola: "Feiticeira",
        Jogador: "NPC",
        Assinatura: "Cajado e chamas",
        Conceito: "Cartomante e feiticeira, líder dos Neo Shadow Warriors",
        Cronica: "Double Dragon III (1990)",
        Equipe: "Neo Shadow Warriors",
        Time: "Neo Shadow Warriors",
        Forca: 2,
        Destreza: 4,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 4,
        Aparencia: 1,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 3,
        Labia: 3,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 5,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 1,
        Esportes: 4,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Fireball, Flying Fireball, Improved Fireball, Yoga Teleport, Telekinesis, Foot Sweep, Jump",
        Combos: "Fireball para Fireball, Foot Sweep para Improved Fireball",
        Gloria: 3,
        Honra: 0,
        Chi: 9,
        ForcaVontade: 9,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 7
    };
}

const npc = calcPC(Hiruko());
