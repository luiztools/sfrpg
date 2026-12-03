function DaoLongBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Sensei", 4);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);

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
        Perspicacia: 4,
        Manha: 1,
        Labia: 2,
        LutaCega: 5,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 2,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 5,
        Foco: 5,
        ManobrasEspeciais: "Haymaker, Double Hit Kick, Flying Thrust Kick, Fireball, Throw, Jump, Kippup, Backflip, Improved Fireball, Forward Backflip Kick",
        Combos: "Jumping Roundhouse para Jab para Flying Thrust Kick (Dizzy); Jumping Fierce para Jab para Double Hit Kick (Dizzy); Fireball para Flying Thrust Kick; Jab para Jab para Haymaker (Dizzy); Jab para Haymaker para Improved Fireball; Jumping Fierce para Double Hit Kick para Flying Thrust Kick (Dizzy)",
        Gloria: 8,
        Honra: 10,
        Chi: 10,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9
    };
}

const npc = calcPC(DaoLongBreakers());
