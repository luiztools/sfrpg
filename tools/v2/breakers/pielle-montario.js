function PielleBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Staff", 3);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Aliados", 2);
    antecedentes[5] = newCaracteristica("Contatos", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 6);

    const armas = [];
    armas[0] = "Sabre de Esgrima";

    return {
        Nome: "Pielle Montario",
        Estilo: "Savate (Kenjutsu)",
        Jogador: "NPC",
        Assinatura: "Espadachim mascarado",
        Conceito: "Lutador estiloso",
        Cronica: "Breakers",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 5,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 1,
        Labia: 5,
        LutaCega: 2,
        Conducao: 4,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 3,
        Computador: 1,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Forward Slide Kick, Thigh Press, Air Suplex, Fireball, Jumping Shoulder Butt, Dragon Punch, Power Uppercut, Hundred Hand Slap, Spinning Clothesline, Jump, Kippup, Shock Treatment, Turbo Spinning Clothesline",
        Combos: "Jumping Fierce para Jumping Jab para Jumping Fierce (Dizzy); Jumping Jab para Jumping Jab para Jumping Jab (Dizzy); Jumping Jab para Forward Slide Kick; Jumping Shoulder Butt para Spinning Clothesline; Fireball para Air Suplex; Dragon Punch para Dragon Punch",
        Gloria: 8,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 6,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(PielleBreakers());
