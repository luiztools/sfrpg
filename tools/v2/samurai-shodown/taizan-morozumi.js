function TaizanMorozumi() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fúria Assassina (SS)", 5);
    antecedentes[3] = newCaracteristica("Item de Poder (Lança-Pincel)", 2);
    antecedentes[4] = newCaracteristica("Recursos", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 5);
    const armas = [];
    armas[0] = "Lança";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);

    return {
        Nome: "Taizan",
        Estilo: "Tai Chi Chuan (Sojutsu)",
        Escola: "Dojô familiar",
        Jogador: "NPC",
        Assinatura: "Escreve “Vitória”",
        Conceito: "Sacerdote Shintoista",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 5,
        Manha: 1,
        Labia: 3,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 1,
        Computador: 0,
        Investigacao: 4,
        Medicina: 4,
        Misterios: 5,
        Estilos: 4,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Fireball, Improved Fireball, Slide Kick, Chi Push, Chi Kun Healing, Dim Mak, Back Roll Throw, Zen No Mind, Double Hit Punch, Breakfall, Yoga Flame, Spinning Clothesline",
        ItensDePoder: { "Lança-Pincel": "Cobra Charm" },
        Combos: "Bloqueio para Dim Mak para Yoga Flame, Lança Jab para Dim Mak para Lança Strong (Dizzy), Improved Fireball para Foot Sweep para Lança Fierce, Slide Kick para Cobra Charm para Chi Push, Lança Strong para Spinning Clothesline para Lança Fierce",
        Gloria: 5,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = TaizanMorozumi();
npc = calcPC(npc);
