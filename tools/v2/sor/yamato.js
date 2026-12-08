function Yamato() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Herança de Clã", 4);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Apoio", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 4);
    tecnicas[1] = newCaracteristica("Arremesso", 3);

    const armas = [];
    armas[0] = "Katana";
    armas[1] = "Shuriken";

    return {
        Nome: "Yamato",
        Estilo: "Ninjitsu (Kenjutsu)",
        Escola: "Clã ninja da cidade",
        Jogador: "NPC",
        Assinatura: "Desaparece numa nuvem de fumaça",
        Conceito: "Líder ninja",
        Cronica: "Streets of Rage 3",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 5,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Ashura Senku, Ghost Form, Air Throw, Backflip, Jump",
        Combos: "Ashura Senku para Espada Fierce",
        Gloria: 2,
        Honra: 2,
        Chi: 5,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 7
    };
}

const npc = calcPC(Yamato());
