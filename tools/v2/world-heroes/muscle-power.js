function MusclePower() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Staff", 2);
    antecedentes[4] = newCaracteristica("Sensei", 3);
    antecedentes[5] = newCaracteristica("Fama", 4);

    return {
        Nome: "Muscle Power",
        Estilo: "Wrestling",
        Jogador: "NPC",
        Assinatura: "Levanta o braço",
        Conceito: "Campeão de luta livre",
        Cronica: "World Heroes",
        Forca: 6,
        Destreza: 3,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 3,
        Labia: 2,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 4,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 1,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 5,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Air Smash, Air Throw, Back Breaker, Buffalo Punch, Foot Sweep, Grappling Defense, Handstand Kick, Jump, Neck Choke, Siberian Bear Crusher, Spinning Back Fist, Throw, Wounded Knee",
        Combos: "Bloqueio para Back Breaker para Buffalo Punch (Dizzy), Air Smash para Wounded Knee para Siberian Bear Crusher (Dizzy), Jumping Fierce para Fierce para Neck Choke",
        Gloria: 8,
        Honra: 6,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 16,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(MusclePower());
