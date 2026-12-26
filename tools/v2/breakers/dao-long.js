function DaoLongBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Sensei", 4);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Lee Dao Long",
        Estilo: "Wu Shu",
        Jogador: "NPC",
        Assinatura: "Roupa tradicional chinesa",
        Conceito: "Lutador obstinado",
        Cronica: "Breakers",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 2,
        Labia: 1,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 6,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 5,
        ManobrasEspeciais: "Haymaker, Double Hit Kick, Flying Thrust Kick, Fireball, Throw, Jump, Kippup, Backflip, Improved Fireball, Forward Backflip Kick",
        Combos: "Jumping Roundhouse para Jab para Flying Thrust Kick (Dizzy); Jumping Fierce para Jab para Double Hit Kick (Dizzy); Fireball para Flying Thrust Kick; Jab para Jab para Haymaker (Dizzy); Jab para Haymaker para Improved Fireball; Jumping Fierce para Double Hit Kick para Flying Thrust Kick (Dizzy)",
        Gloria: 7,
        Honra: 9,
        Chi: 9,
        ForcaVontade: 7,
        Saude: 17,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(DaoLongBreakers());
