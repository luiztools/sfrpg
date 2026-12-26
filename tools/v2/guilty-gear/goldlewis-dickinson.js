function GoldlewisGGS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Artefato (Caixão da Área 51)", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 4);
    tecnicas[1] = newCaracteristica("Armas de Fogo", 4);

    const armas = [];
    armas[0] = "Martelo Meteoro";
    armas[1] = "Metralhadora Grande";

    return {
        Nome: "Goldlewis Dickinson",
        Estilo: "Forças Especiais",
        Escola: "Exército dos Estados Unidos",
        Jogador: "NPC",
        Assinatura: "O caixão da Área 51",
        Conceito: "Secretário de Defesa dos Estados Unidos",
        Cronica: "Guilty Gear -Strive-",
        Forca: 6,
        Destreza: 3,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 1,
        Labia: 3,
        LutaCega: 2,
        Conducao: 3,
        Lideranca: 5,
        Seguranca: 4,
        Furtividade: 1,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 3,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Artefatos: { "Caixão da Área 51": "Fireball, Shinkuu Hadouken" },
        Soco: 5,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Power Uppercut, Spinning Clothesline, Turbo Spinning Clothesline, Foot Sweep, Head Butt, Jumping Shoulder Butt, Throw, Suplex, Pin, Back Breaker, Accuracy, Power Up",
        Combos: "Spinning Clothesline para Suplex (Dizzy), Jab para Foot Sweep",
        Gloria: 6,
        Honra: 6,
        Chi: 7,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 8,
    };
}

const npc = calcPC(GoldlewisGGS());
