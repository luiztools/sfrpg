function Janne() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Recursos", 4);
    antecedentes[2] = newCaracteristica("Sensei", 3);
    antecedentes[3] = newCaracteristica("Staff", 5);
    antecedentes[4] = newCaracteristica("Item de Poder (Espada Chicote)", 1);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 4);
    tecnicas[1] = newCaracteristica("Chicote", 4);
    const armas = [];
    armas[0] = "Espada";
    armas[1] = "Corrente";
    armas[2] = "Armadura Completa de Placas";

    return {
        Nome: "Janne",
        Estilo: "Medieval Europeu",
        Jogador: "NPC",
        Assinatura: "Joga os cabelos para trás",
        Conceito: "Espadachim",
        Cronica: "World Heroes",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 2,
        Labia: 2,
        LutaCega: 4,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 3,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Buffalo Punch, Double Hit Kick, Fireball, Jump, Power Uppercut, Psychokinetic Channeling, Slide Kick, Throw, Triple Strike",
        Combos: "Jumping Forward para Buffalo Punch para Power Uppercut, Espada Fierce para Slide Kick para Espada Fierce (Dizzy), Fireball para Power Uppercut para Fireball (Dizzy)",
        Gloria: 6,
        Honra: 6,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 7
    };
}

const npc = calcPC(Janne());
