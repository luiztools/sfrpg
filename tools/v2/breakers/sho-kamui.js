function ShoBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Sensei", 4);
    antecedentes[5] = newCaracteristica("Recursos", 1);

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
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 3,
        Labia: 2,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 1,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 1,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 3,
        Foco: 5,
        ManobrasEspeciais: "Power Uppercut, Lunging Punch, Foot Sweep, Flying Knee Thrust, Flying Body Spear, Fireball, Dragon Kick, Ax Kick, Hundred Hand Slap, Throw, Air Throw, Jump, Kippup, Drunken Monkey Roll, Flying Fireball, Repeating Fireball, Air Hurricane Kick",
        Combos: "Lunging Punch para Jab para Jumping Fierce (Dizzy); Short para Dragon Kick; Ax Kick para Drunken Monkey Roll; Flying Knee Thrust para Flying Fireball; Air Hurricane Kick para Dragon Kick (Dizzy)",
        Gloria: 10,
        Honra: 8,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Livre",
        Posto: 9
    };
}

const npc = calcPC(ShoBreakers());
