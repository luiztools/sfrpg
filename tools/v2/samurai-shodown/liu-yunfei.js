function LiuYunfei() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Elemental (Ar)", 5);
    antecedentes[3] = newCaracteristica("Fama", 1);
    antecedentes[4] = newCaracteristica("Recursos", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 4);
    const armas = [];
    armas[0] = "Cimitarra";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);

    return {
        Nome: "Liu Yunfei",
        Estilo: "Kenjutsu",
        Escola: "Tensen Tonko",
        Jogador: "NPC",
        Assinatura: "Levitação e Meditação.",
        Conceito: "Monge exorcista",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 1,
        Percepcao: 1,
        Inteligencia: 6,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 4,
        Labia: 4,
        LutaCega: 6,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 5,
        Computador: 0,
        Investigacao: 5,
        Medicina: 5,
        Misterios: 6,
        Estilos: 4,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 4,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Air Blast, Balance, Jump, Kippup, Flight, Levitation, Push, Lightness, Vacuum, Sense Element, Leech, Chi Kun Healing, Dim Mak, Dragon Punch, Psychokinetic Channeling, Double Hit Kick, Stepping Front Kick, Throw, Criminal Upper, Brain Cracker, Zen No Mind, Double Jump, Power Uppercut",
        Combos: "Push para Espada Jumping Strong para Espada Fierce (Dizzy), Vacuum para Dragon Punch para Criminal Upper, Espada Jumping Fierce para Stepping Front Kick para Dim Mak, Jumping Forward para Dim Mak para Leech (Dizzy), Aparar para Espada Jumping Jab para Dragon Punch",
        Gloria: 8,
        Honra: 7,
        Chi: 10,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = LiuYunfei();
npc = calcPC(npc);
