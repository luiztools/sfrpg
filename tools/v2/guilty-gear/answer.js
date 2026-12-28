function AnswerXrd() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 5);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 4);

    const armas = [];
    armas[0] = "Carta Arremessada";

    return {
        Nome: "Answer",
        Estilo: "Ninjitsu Espanhol",
        Escola: "Chipp Zanuff",
        Jogador: "NPC",
        Assinatura: "Cartões de visita e telefone na orelha",
        Conceito: "Ninja executivo",
        Cronica: "Guilty Gear Xrd",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 3,
        Labia: 4,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 4,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Wall Spring, Backflip, Kippup, Accuracy, Slide Kick, Dive Kick, Flying Body Spear, Power Uppercut, Knife Hand Strike, Cross Counter, Throw, Suplex, Air Suplex, Choke Throw, Yoga Teleport, Shrouded Moon, Power Up",
        Combos: "Yoga Teleport para Knife Hand Strike, Slide Kick para Power Uppercut (Dizzy)",
        Gloria: 3,
        Honra: 5,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 7,
    };
}

const npc = calcPC(AnswerXrd());
