function CaptainKidd() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Mascote", 1);
    
    const armas = [];
    armas[0] = "Garrote";

    return {
        Nome: "Captain Kidd",
        Estilo: "Kickboxe",
        Jogador: "NPC",
        Assinatura: "Carinho no Condor",
        Conceito: "Capitão pirata dos sete mares",
        Cronica: "World Heroes",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 4,
        Labia: 3,
        LutaCega: 2,
        Conducao: 4,
        Lideranca: 4,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 2,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 5,
        Armas: armas,
        ManobrasEspeciais: "Dive Kick, Improved Fireball, Energy Ball, Jump, Kippup, Double Hit Kick, Stepping Front Kick, Throw, Wheel Kick, Fireball, Brain Cracker",
        Combos: "Jumping Fierce para Strong para Improved Fireball (Dizzy), Dive Kick para Stepping Front Kick (Dizzy), Fireball para Wheel Kick",
        Gloria: 6,
        Honra: 4,
        Chi: 5,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(CaptainKidd());
