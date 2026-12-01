function ShoBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Contatos", 5);
    antecedentes[3] = newCaracteristica("Fama", 2);
    antecedentes[4] = newCaracteristica("Sensei", 5);
    antecedentes[5] = newCaracteristica("Recursos", 3);

    return {
        Nome: "Sho Kamui",
        Estilo: "Karatê Shotokan",
        Jogador: "NPC",
        Assinatura: "Flexiona o bíceps e ergue o punho",
        Conceito: "Prodígio das artes marciais",
        Cronica: "Breakers",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 3,
        Labia: 3,
        LutaCega: 4,
        Conducao: 2,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 5,
        Computador: 2,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        ManobrasEspeciais: "Power Uppercut, Lunging Punch, Foot Sweep, Flying Knee Thrust, Flying Body Spear, Fireball, Dragon Kick, Ax Kick, Hundred Hand Slap, Throw, Air Throw, Jump, Kippup, Drunken Monkey Roll, Flying Fireball, Repeating Fireball, Air Hurricane Kick",
        Combos: "Lunging Punch para Jab para Jumping Fierce (Dizzy); Short para Dragon Kick; Ax Kick para Drunken Monkey Roll; Flying Knee Thrust para Flying Fireball; Air Hurricane Kick para Dragon Kick (Dizzy)",
        Gloria: 10,
        Honra: 8,
        Chi: 8,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(ShoBreakers());
