function SogetsuKazama() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Elemental (Água)", 5);
    antecedentes[2] = newCaracteristica("Fúria Assassina (SS)", 3);
    antecedentes[3] = newCaracteristica("Herança de Clã", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Katana";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);

    return {
        Nome: "Sogetsu",
        Estilo: "Ninjitsu (Bukijutsu)",
        Escola: "Dojô Kazama (templo)",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Ninja",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 1,
        Perspicacia: 4,
        Manha: 2,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 4,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 4,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Drench, Drain, Envelop, Slide Kick, Sense Element, Heal, Jump, Kippup, Shrouded Moon, Double Hit Punch, Balance, Dislocate Limb, Backflip Kick, Entrancing Cobra, Throw, Psycho Shield, Wall Spring",
        Combos: "Drench para Slide Kick para Shrouded Moon, Dislocate Limb para Backflip Kick para Drench, Entrancing Cobra para Slide Kick, Bloqueio para Backflip Kick",
        Gloria: 7,
        Honra: 6,
        Chi: 9,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = SogetsuKazama();
npc = calcPC(npc);
