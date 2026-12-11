function Hanzo() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Herança de Clã", 5);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    antecedentes[4] = newCaracteristica("Sensei", 5);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 5);
    tecnicas[1] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Ninjato";
    armas[1] = "Shuriken";

    return {
        Nome: "Hanzo Hattori",
        Estilo: "Ninjitsu (Kenjutsu)",
        Jogador: "NPC",
        Assinatura: "Faz um sinal ninja",
        Conceito: "Líder ninja de Iga",
        Cronica: "World Heroes",
        Forca: 4,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 2,
        Labia: 2,
        LutaCega: 5,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 1,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Cartwheel Kick, Double Hit Kick, Dragon Punch, Foot Sweep, Jump, Kippup, Power Uppercut, Throw, Triple Strike, Wall Spring",
        Combos: "Jumping Strong para Power Uppercut para Dragon Punch, Shuriken para Cartwheel Kick (Dizzy), Bloqueio para Strong para Throw (Dizzy)",
        Gloria: 6,
        Honra: 7,
        Chi: 7,
        ForcaVontade: 6,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(Hanzo());
