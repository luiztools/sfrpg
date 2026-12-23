function TiaBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Aliados", 2);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    antecedentes[4] = newCaracteristica("Sensei", 4);
    antecedentes[5] = newCaracteristica("Fama", 4);

    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Publicidade", 3);

    return {
        Nome: "Tia Langray",
        Estilo: "Kickboxe",
        Jogador: "NPC",
        Assinatura: "Jaqueta e collant colorido",
        Conceito: "Lutadora animada",
        Cronica: "Breakers",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 2,
        Labia: 3,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 4,
        Computador: 2,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 0,
        Estilos: 3,
        NovasPericias: novasPericias,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 6,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 3,
        ManobrasEspeciais: "Power Uppercut, Dragon Punch, Double Hit Kick, Foot Sweep, Ax Kick, Sonic Boom, Lightning Leg, Suplex, Throw, Air Throw, Flaming Dragon Punch, Psycho Crusher",
        Combos: "Jab para Fierce; Jab para Suplex para Ax Kick; Short para Lightning Leg (Dizzy); Jumping Fierce para Short para Foot Sweep (Dizzy); Jumping Fierce para Dragon Punch para Fierce (Dizzy); Ax Kick para Lightning Leg para Air Throw (Dizzy)",
        Gloria: 7,
        Honra: 7,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(TiaBreakers());
