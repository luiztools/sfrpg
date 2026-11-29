function MustaphaCairo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Sensei", 3);
    antecedentes[3] = newCaracteristica("Recursos", 3);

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
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 0,
        Manha: 2,
        Labia: 3,
        LutaCega: 1,
        Conducao: 3,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 4,
        Medicina: 0,
        Misterios: 1,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 4,
        Foco: 2,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Hurricane Kick, Flash Kick, Flying Thrust Kick, Light Feet, Jump, Throw, Back Roll Throw, Roundabout Kick",
        Combos: "Movimento para Jumping Roundhouse (Dizzy), Fierce para Roundhouse para Flash Kick (Dizzy)",
        Gloria: 5,
        Honra: 5,
        Chi: 3,
        ForcaVontade: 5,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8,
        Vitorias: 28,
        Derrotas: 4,
        Empates: 8,
        KOs: 22
    };
}

const npc = calcPC(MustaphaCairo());
