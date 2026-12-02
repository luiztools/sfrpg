function Thanatos() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Arena", 2);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Fama", 4);
    antecedentes[4] = newCaracteristica("Criatura Sobrenatural", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 5);

    const armas = [];
    armas[0] = "Foice de Guerra";

    return {
        Nome: "Thanatos",
        Estilo: "Kabaddi (Sojutsu)",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Aponta para o adversário",
        Conceito: "Ceifador de almas",
        Cronica: "Eternal Champions",
        Forca: 4,
        Destreza: 2,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 0,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 3,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 5,
        Computador: 0,
        Investigacao: 0,
        Medicina: 3,
        Misterios: 4,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 3,
        Apresamento: 1,
        Esportes: 3,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Claw, Weapon Sweep, Weapon Uppercut, Flying Head Butt, Yoga Teleport, Throw, Rolling Attack, Head Butt",
        Combos: "Flying Head Butt para Weapon Uppercut (Dizzy), Bloqueio para Weapon Sweep",
        Gloria: 6,
        Honra: 4,
        Chi: 6,
        ForcaVontade: 4,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 7,
        Vitorias: 23,
        Derrotas: 2,
        Empates: 5,
        KOs: 17
    };
}

const npc = calcPC(Thanatos());
