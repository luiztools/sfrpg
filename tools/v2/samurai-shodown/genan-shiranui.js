function GenanShiranui() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Criatura Sobrenatural", 3);
    antecedentes[4] = newCaracteristica("Herança de Clã", 4);
    antecedentes[5] = newCaracteristica("Item de Poder (Azami)", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 5);
    const armas = [];
    armas[0] = "Garra";

    return {
        Nome: "Genan",
        Estilo: "Ninjitsu Espanhol",
        Escola: "Dojô Shiranui",
        Jogador: "NPC",
        Assinatura: "Risadas sinistras",
        Conceito: "Demônio mercenário",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 4,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 0,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 4,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 5,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ItensDePoder: { "Azami": "Extendible Limbs" },
        ManobrasEspeciais: "Jump, Kippup, Claw, Slide Kick, Knee Basher, Double Hit Knee, Stomach Pump, Rolling Attack, Vertical Rolling Attack, Tumbling Attack, Deaths Visage, Power Uppercut, Wall Spring, Acid Breath",
        Combos: "Bloqueio para Deaths Visage para Tumbling Attack (Dizzy), Slide Kick para Slide Kick para Roundhouse (Dizzy), Jumping Fierce para Power Uppercut para Tumbling Attack, Jumping Forward para Power Uppercut para Knee Basher",
        Gloria: 6,
        Honra: 3,
        Chi: 6,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = GenanShiranui();
npc = calcPC(npc);
