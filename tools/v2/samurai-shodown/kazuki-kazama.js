function KazukiKazama() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Artefato (Suzaku)", 5);
    antecedentes[2] = newCaracteristica("Fúria Assassina (SS)", 2);
    antecedentes[3] = newCaracteristica("Herança de Clã", 4);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Kodachi";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);

    return {
        Nome: "Kazuki",
        Estilo: "Ninjitsu (Bukijutsu)",
        Escola: "Dojô Kazama",
        Jogador: "NPC",
        Assinatura: "",
        Conceito: "Ninja",
        Cronica: "Samurai Shodown",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 4,
        Labia: 2,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ArtefatosElementais: { "Suzaku": "Fogo" },
        ManobrasEspeciais: "Psychokinetic Channeling, Spontaneous Combustion, Fireball, Jump, Kippup, Shrouded Moon, Double Hit Punch, Dashing Blade, Disengage, Heel Stamp, Deaths Visage, Throw, Elbow Smash, Spinning Back Fist, Final Wave",
        Combos: "Shrouded Moon para Cartwheel Kick para Elbow Smash, Spinning Back Fist para Elbow Smash para Fierce, Fireball para Shrouded Moon para Spontaneous Combustion, Bloqueio para Heel Stamp",
        Gloria: 7,
        Honra: 6,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = KazukiKazama();
npc = calcPC(npc);
