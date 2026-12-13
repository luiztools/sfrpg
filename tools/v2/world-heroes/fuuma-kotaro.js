function Fuuma() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Herança de Clã", 4);
    antecedentes[3] = newCaracteristica("Recursos", 3);
    antecedentes[4] = newCaracteristica("Sensei", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 4);
    tecnicas[1] = newCaracteristica("Espada", 4);
    tecnicas[2] = newCaracteristica("Faca", 4);
    
    const armas = [];
    armas[0] = "Ninjato";
    armas[1] = "Kunai";
    armas[2] = "Faca Arremessada";

    return {
        Nome: "Fuuma Kotaro",
        Estilo: "Ninjitsu (Kenjutsu)",
        Jogador: "NPC",
        Assinatura: "Abre seu leque",
        Conceito: "Jovem líder ninja do clã Fuuma",
        Cronica: "World Heroes",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 3,
        Labia: 2,
        LutaCega: 4,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 1,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Dashing Blade, Double Hit Kick, Killing Blade, Foot Sweep, Jump, Kippup, Power Uppercut, Throw, Triple Strike, Wall Spring, Double Jump, Inferno Strike, Hurricane Strike, Power Up, Fireball, Improved Fireball, Criminal Upper",
        Combos: "Faca Arremessada para Dashing Blade (Dizzy), Jumping Fierce para Strong para Killing Blade (Dizzy)",
        Gloria: 7,
        Honra: 6,
        Chi: 5,
        ForcaVontade: 5,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 7
    };
}

const npc = calcPC(Fuuma());
