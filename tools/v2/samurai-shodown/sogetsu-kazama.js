function SogetsuKazama() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Elemental (Água)", 5);
    antecedentes[2] = newCaracteristica("Fúria Assassina (SS)", 3);
    antecedentes[3] = newCaracteristica("Herança de Clã", 4);
    antecedentes[4] = newCaracteristica("Sensei", 3);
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
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 2,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 3,
        Computador: 0,
        Investigacao: 4,
        Medicina: 4,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Drench, Drain, Envelop, Slide Kick, Sense Element, Heal, Jump, Kippup, Shrouded Moon, Double Hit Punch, Balance, Dislocate Limb, Backflip Kick, Entrancing Cobra, Throw, Psycho Shield, Wall Spring",
        Combos: "Drench para Slide Kick para Shrouded Moon, Dislocate Limb para Backflip Kick para Drench, Entrancing Cobra para Slide Kick, Bloqueio para Backflip Kick",
        Gloria: 7,
        Honra: 6,
        Chi: 10,
        ForcaVontade: 7,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = SogetsuKazama();
npc = calcPC(npc);
