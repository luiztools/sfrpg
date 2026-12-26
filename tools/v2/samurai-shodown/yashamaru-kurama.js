function YashamaruKurama() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Elemental (Ar)", 4);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Fúria Assassina (SS)", 4);
    antecedentes[4] = newCaracteristica("Herança de Clã", 3);
    antecedentes[5] = newCaracteristica("Recursos", 1);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 5);
    const armas = [];
    armas[0] = "Nagamaki";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 1);

    return {
        Nome: "Yashamaru",
        Estilo: "Ninjitsu (Bukijutsu)",
        Escola: "Treinamento Tengu",
        Jogador: "NPC",
        Assinatura: "Desaparece",
        Conceito: "Ninja/Saqueador/Vigilante mascarado",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 4,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 4,
        Arena: 1,
        Computador: 0,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 4,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 4,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Lunging Punch, Power Uppercut, Shrouded Moon, Speed Of The Mongoose, Light Feet, Double Hit Punch, Air Blast, Flight, Elemental Skin, Disengage, Flying Heel Stomp, Shoot Upper, Backflip Kick",
        Combos: "Speed Of The Mongoose para Shoot Upper para Backflip Kick (Dizzy), Shrouded Moon para Flying Heel Stomp para Lança Fierce (Dizzy), Air Blast para Shrouded Moon para Double Hit Punch, Speed Of The Mongoose para Flying Heel Stomp para Lança Fierce, Lança Jumping Jab para Lunging Punch para Shoot Upper (Dizzy)",
        Gloria: 7,
        Honra: 6,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
npc = YashamaruKurama();
npc = calcPC(npc);
