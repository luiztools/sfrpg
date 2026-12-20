function AceEX() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 5);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Cibernética", 3);

    return {
        Nome: "Ace",
        Estilo: "Jeet Kune Dô",
        Escola: "Governo",
        Jogador: "NPC",
        Assinatura: "Olhar compenetrado",
        Conceito: "Agente Secreto",
        Cronica: "Street Fighter EX",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 5,
        Manha: 3,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 4,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 0,
        Computador: 5,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 4,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Shoot Upper, Knee Basher, Flying Thrust Kick, Jump, Hurricane Kick, Tameshiwari, Throw, Air Throw, Suplex, Air Suplex, Ax Kick, Head Butt, Flying Body Spear, Forward Slide Kick, Turn Punch, Flying Heel Stomp, Scissor Kick, Dive Kick",
        Combos: "Jumping Roundhouse para Tameshiwari (Dizzy); Hurricane Kick para Shoot Upper (Dizzy); Bloqueio para Knee Basher; Head Butt para Flying Body Spear (Dizzy); Scissor Kick para Forward Slide Kick (Dizzy); Ax Kick para Turn Punch (Dizzy)",
        Gloria: 3,
        Honra: 0,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(AceEX());
