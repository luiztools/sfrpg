function ShizukaGozen() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 2);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Fúria Assassina (SS)", 5);
    antecedentes[3] = newCaracteristica("Paranormal", 5);
    antecedentes[4] = newCaracteristica("Criatura Sobrenatural", 5);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Leque", 5);
    
    const armas = [];
    armas[0] = "Leque";
    
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 5);

    return {
        Nome: "Shizuka",
        Estilo: "Soul Power",
        Escola: "Jigoku",
        Jogador: "NPC",
        Assinatura: "Sua aparência avaria entre de uma linda mulher e a de um aterrador esqueleto.",
        Conceito: "Fantasma Trágica",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 7,
        Carisma: 6,
        Manipulacao: 5,
        Aparencia: 6,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 5,
        Manha: 0,
        Labia: 5,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 5,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 0,
        Chute: 0,
        Bloqueio: 6,
        Apresamento: 3,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Claw, Bite, Flight, Balance, Zen No Mind, Fireball, Improved Fireball, Flying Fireball, Repeating Fireball, Regeneration, Mind Reading, Telekinesis, Psycho Shield, Energy Reflection, Missile Reflection, Inferno Strike, Power Uppercut, Double Hit Punch",
        Combos: "Movimento para Flying Fireball para Improved Fireball, Repeating Fireball para Inferno Strike (Dizzy), Psycho Shield para Improved Fireball, Bloqueio para Repeating Fireball, Bloqueio para Inferno Strike (Dizzy)",
        Gloria: 8,
        Honra: 5,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = ShizukaGozen();
npc = calcPC(npc);
