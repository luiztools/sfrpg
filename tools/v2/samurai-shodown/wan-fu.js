function WanFu() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Fama", 1);
    antecedentes[4] = newCaracteristica("Recursos", 3);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Martelo", 5);
    
    const armas = [];
    armas[0] = "Cimitarra";
    armas[1] = "Maça de Combate";
    armas[2] = "Pilar de Pedra";
    
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 4);

    return {
        Nome: "Wan Fu",
        Estilo: "Kung Fu (Medieval Europeu)",
        Escola: "Templo Chinês",
        Jogador: "NPC",
        Assinatura: "Gargalhada",
        Conceito: "O Rei Da Guerra",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 4,
        Vigor: 6,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Air Smash, Throw, Head Butt, Power Uppercut, Fireball, Flying Fireball, Dragon Punch, Spinning Clothesline, Inferno Strike, Toughskin",
        Combos: "Espada Jumping Fierce para Espada Strong para Dragon Punch (Dizzy), Head Butt para Throw, Head Butt para Air Smash para Espada Fierce (Dizzy), Espada Jumping Fierce para Espada Fierce para Throw, Aparar para Flying Fireball",
        Gloria: 7,
        Honra: 7,
        Chi: 7,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = WanFu();
npc = calcPC(npc);
