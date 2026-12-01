function ViceTerhune() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Mascote", 3);
    antecedentes[1] = newCaracteristica("Apoio", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 3);

    const armas = [];
    armas[0] = "Pistola";

    return {
        Nome: "Vice Terhune",
        Estilo: "Lua",
        Escola: "Mercadores Negros",
        Jogador: "NPC",
        Assinatura: "Atira duas vezes pro alto",
        Conceito: "Líder dos Mercadores Negros",
        Cronica: "Cadillacs & Dinossauros",
        Equipe: "Mercadores Negros",
        Time: "Mercadores Negros",
        Forca: 5,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 2,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 1,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Wounded Knee, Dislocate Limb, Jump",
        Combos: "Jumping Roundhouse para Wounded Knee (Dizzy), Bloqueio para Wounded Knee",
        Gloria: 3,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 8,
        Saude: 12,
        Divisao: "Livre",
        Posto: 2
    };
}

const npc = calcPC(ViceTerhune());
