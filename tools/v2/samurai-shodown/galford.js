function Galford() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Herança de Clã", 4);
    antecedentes[2] = newCaracteristica("Mascote", 5);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 4);
    const armas = [];
    armas[0] = "Ninjato";
    armas[1] = "Kunai Arremessada";
    armas[2] = "Bomba de Fumaça";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);
    const novosConhecimentos = [];
    novosConhecimentos[0] = newCaracteristica("Ciências", 2);

    return {
        Nome: "Galford",
        Estilo: "Ninjitsu (Bukijutsu)",
        Escola: "Dojô Koga",
        Jogador: "NPC",
        Assinatura: "Simplesmente desaparece",
        Conceito: "Ninja",
        Cronica: "Samurai Shodown",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 5,
        Labia: 4,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 6,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 5,
        Medicina: 2,
        Misterios: 4,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        NovosConhecimentos: novosConhecimentos,
        Soco: 3,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Wall Spring, Backflip Kick, Heel Stamp, Foot Sweep, Throw, Sakki, Improved Fireball, Pile Driver, Suplex, Shrouded Moon, Speed Of The Mongoose, Spinning Pile Driver",
        Combos: "Espada Jumping Fierce para Improved Fireball para Foot Sweep (Dizzy), Shrouded Moon para Pile Driver, Speed Of The Mongoose para Suplex para Espada Fierce, Espada Jab para Espada Strong (Dizzy)",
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
npc = Galford();
npc = calcPC(npc);
