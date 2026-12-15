function PielleBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Staff", 4);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Fama", 2);
    antecedentes[4] = newCaracteristica("Aliados", 3);
    antecedentes[5] = newCaracteristica("Contatos", 4);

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
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 2,
        Labia: 4,
        LutaCega: 4,
        Conducao: 4,
        Lideranca: 2,
        Seguranca: 5,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 5,
        Computador: 4,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Forward Slide Kick, Thigh Press, Air Suplex, Fireball, Jumping Shoulder Butt, Dragon Punch, Power Uppercut, Hundred Hand Slap, Spinning Clothesline, Jump, Kippup, Shock Treatment, Turbo Spinning Clothesline",
        Combos: "Jumping Fierce para Jumping Jab para Jumping Fierce (Dizzy); Jumping Jab para Jumping Jab para Jumping Jab (Dizzy); Jumping Jab para Forward Slide Kick; Jumping Shoulder Butt para Spinning Clothesline; Fireball para Air Suplex; Dragon Punch para Dragon Punch",
        Gloria: 8,
        Honra: 6,
        Chi: 8,
        ForcaVontade: 6,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

const npc = calcPC(PielleBreakers());
