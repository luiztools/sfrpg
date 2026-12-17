function HanzoHattoriSs() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Herança de Clã", 5);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 4);
    const armas = [];
    armas[0] = "Ninjato";
    armas[1] = "Shuriken";
    armas[2] = "Bomba de Fumaça";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 3);

    return {
        Nome: "Hanzo Hattori",
        Estilo: "Ninjitsu (Kenjutsu)",
        Escola: "Dojô Iga",
        Jogador: "NPC",
        Assinatura: "Simplesmente desaparece",
        Conceito: "Ninja mestre de Clã",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 4,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 5,
        Labia: 4,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 4,
        Furtividade: 6,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 4,
        Misterios: 4,
        Estilos: 4,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Wall Spring, Foot Sweep, Backflip Kick, Heel Stamp, Throw, Sakki, Shrouded Moon, Shockwave, Final Wave, Ground Fireball, Pile Driver, Suplex, Spinning Pile Driver, Breakfall, Disengage, Accuracy",
        Combos: "Espada Jumping Fierce para Backflip Kick para Ground Fireball (Dizzy), Espada Jumping Fierce para Espada Fierce para Final Wave (Dizzy), Shrouded Moon para Pile Driver, Shrouded Moon para Espada Fierce para Suplex (Dizzy), Jumping Short para Foot Sweep para Pile Driver",
        Gloria: 6,
        Honra: 5,
        Chi: 7,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = HanzoHattoriSs();
npc = calcPC(npc);
