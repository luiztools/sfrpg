function MustaphaCairo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Sensei", 2);
    antecedentes[3] = newCaracteristica("Recursos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 3);

    return {
        Nome: "Mustapha Cairo",
        Estilo: "Karatê Shotokan",
        Escola: "Boina-verde",
        Jogador: "NPC",
        Assinatura: "Manda um ok pro adversário",
        Conceito: "Engenheiro mecânico",
        Cronica: "Cadillacs & Dinossauros",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 1,
        Labia: 2,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 1,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 4,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 4,
        Foco: 2,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Hurricane Kick, Flash Kick, Flying Thrust Kick, Light Feet, Jump, Throw, Back Roll Throw, Roundabout Kick",
        Combos: "Movimento para Jumping Roundhouse (Dizzy), Fierce para Roundhouse para Flash Kick (Dizzy)",
        Gloria: 3,
        Honra: 5,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 15,
        Divisao: "Livre",
        Posto: 4,
        Vitorias: 28,
        Derrotas: 4,
        Empates: 8,
        KOs: 22
    };
}

const npc = calcPC(MustaphaCairo());
