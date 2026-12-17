function TamTam() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Apoio", 3);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Mascote", 3);
    antecedentes[4] = newCaracteristica("Recursos", 2);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    
    const armas = [];
    armas[0] = "Cimitarra";

    return {
        Nome: "Tam Tam",
        Estilo: "Kenjutsu",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Grito de Guerra",
        Conceito: "Guerreiro Maia",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 1,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 0,
        Labia: 2,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 5,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Foot Sweep, Spinning Foot Sweep, Throw, Head Bite, Brain Cracker, Spinning Back Fist, Fireball, Flying Fireball, Improved Fireball, Inferno Strike, Hurricane Kick, Ducking Fierce",
        Combos: "Espada Jumping Fierce para Spinning Back Fist, Espada Jumping Fierce para Inferno Strike (Dizzy), Aparar para Hurricane Kick para Inferno Strike (Dizzy)",
        Gloria: 5,
        Honra: 6,
        Chi: 9,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = TamTam();
npc = calcPC(npc);
