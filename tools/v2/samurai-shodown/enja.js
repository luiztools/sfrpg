function Enja() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Elemental (Fogo)", 5);
    antecedentes[2] = newCaracteristica("Criatura Sobrenatural", 5);
    antecedentes[3] = newCaracteristica("Sensei", 5);

    return {
        Nome: "Enja",
        Estilo: "Kung Fu",
        Escola: "Dojô Liu Yunfei",
        Jogador: "NPC",
        Assinatura: "Explode em Chamas e Voa para longe",
        Conceito: "Demônio do Fogo",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 6,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 1,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 3,
        Misterios: 5,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 5,
        Foco: 6,
        ManobrasEspeciais: "Flaming Fist, Heat Wave, Heal, Spontaneous Combustion, Fire Strike, Sense Element, Jump, Kippup, Claw, Bite, Elemental Stride, Double Hit Knee, Yoga Flame, Flight, Heel Stamp, Yoga Teleport, Throw, Elbow Smash, Elemental Rage, Spinning Back Fist, Telekinesis, Buffalo Punch",
        Combos: "Spinning Back Fist para Elbow Smash para Elemental Rage, Jab para Double Hit Knee para Buffalo Punch (Dizzy), Spontaneous Combustion para Yoga Teleport para Yoga Flame, Jumping Jab para Fire Strike para Yoga Flame (Dizzy), Jumping Jab para Fierce para Fire Strike",
        Gloria: 7,
        Honra: 4,
        Chi: 10,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9
    };
}

let npc;
npc = Enja();
npc = calcPC(npc);
