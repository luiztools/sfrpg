function Shiki() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Fúria Assassina (SS)", 4);
    antecedentes[4] = newCaracteristica("Item de Poder (Lâmina da Luz)", 1);
    antecedentes[5] = newCaracteristica("Item de Poder (Lâmina das Trevas)", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 5);
    const armas = [];
    armas[0] = "Wakizashi";

    return {
        Nome: "Shiki",
        Estilo: "Maculelê",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Levitação",
        Conceito: "Serva de Yuga",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 5,
        Manha: 1,
        Labia: 2,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 4,
        Arena: 1,
        Computador: 0,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 6,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Throw, Flying Body Spear, Flying Thrust Kick, Shockwave, Alacer Wrist, Wounded Knee, Balance, Triple Strike, Double Hit Punch, Shoot Upper, Levitation",
        ItensDePoder: { "Lâmina da Luz": "Regeneration", "Lâmina das Trevas": "Leech" },
        Combos: "Shockwave para Alacer Wrist para Flying Thrust Kick (Dizzy), Shoot Upper para Faca Jab para Flying Body Spear, Faca Jumping Strong para Faca Fierce (Dizzy), Flying Body Spear para Double Hit Punch para Faca Fierce",
        Gloria: 8,
        Honra: 5,
        Chi: 9,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = Shiki();
npc = calcPC(npc);
