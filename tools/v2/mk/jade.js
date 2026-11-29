function Jade() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 6);
    tecnicas[1] = newCaracteristica("Arremesso", 7);

    const armas = ["Bastão Longo", "Bumerangue", "Bumerangue Arremessado"];

    const talentos = [];
    const conhecimentos = [];

    const personagem = {
        Nome: "Jade",
        Estilo: "Kung Fu (Bojutsu)",
        Escola: "Outworld",
        Jogador: "NPC",
        Assinatura: "Golpeia com Bastão",
        Conceito: "Guarda-Costas",
        Cronica: "Mortal Kombat 3",
        Equipe: "Outworld",
        Time: "Nenhuma",
        Forca: 4,
        Destreza: 7,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 5,
        Manha: 2,
        Labia: 0,
        NovosTalentos: talentos,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 4,
        Arena: 5,
        Computador: 0,
        Investigacao: 4,
        Medicina: 0,
        Misterios: 4,
        Estilos: 3,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 6,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Back Roll Throw, Wall Spring, Shadow Kick, Baton Throw",
        Combos: "Jab para Short para Foot Sweep; Bastão Jab para Bastão Strong para Bastão Jab (dizzy); Forward para Forward para Forward (dizzy); Jab para Jab para Forward (dizzy)",
        Gloria: 3,
        Honra: 5,
        Chi: 5,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 7
    };
    return personagem;
}

let npc = calcPC(Jade());