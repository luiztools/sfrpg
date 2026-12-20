function MiraKI() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Criatura Sobrenatural", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 4);

    const armas = [];
    armas[0] = "Garra";

    const ficha = {
        Nome: "Mira",
        Estilo: "Ninjitsu Espanhol",
        Escola: "Guarda Noturna",
        Jogador: "NPC",
        Assinatura: "Lambe o sangue das garras",
        Conceito: "Vampira",
        Cronica: "Killer Instinct",
        Equipe: "Guarda Noturna",
        Time: "Guarda Noturna",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 3,
        Labia: 3,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 5,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 5,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 3,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Jump, Throw, Bite, Claw, Air Throw, Flying Body Spear, Fireball, Repeating Fireball, Head Bite, Leech, Ghost Form, Regeneration, Flight",
        Combos: "Flying Body Spear para Head Bite (Dizzy); Fireball para Flying Body Spear; Garra Jab para Leech",
        Gloria: 3,
        Honra: 2,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
    return ficha;
}

const npc = calcPC(MiraKI());
