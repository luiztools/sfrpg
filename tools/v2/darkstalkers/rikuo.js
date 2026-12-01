function RikuoDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 5);
    antecedentes[1] = newCaracteristica("Aliados", 3);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Híbrido Animal (Peixe)", 5);
    antecedentes[4] = newCaracteristica("Fama", 3);
    antecedentes[5] = newCaracteristica("Recursos", 3);
    
    const talentos = [];
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 4);

    return {
        Nome: "Rikuo",
        Estilo: "Capoeira",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Gases das brânquias",
        Conceito: "Rei Sobrevivente",
        Cronica: "Darkstalkers",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 2,
        Aparencia: 5,
        Percepcao: 6,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 5,
        Perspicacia: 5,
        Manha: 0,
        Labia: 0,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 6,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 4,
        Misterios: 5,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Jump, Throw, Kippup, Claw, Fin Slash, Tongue Hold, Cobra Charm, Power Uppercut, Head Bite, Sonic Boom, Acid Breath, Stunning Shout, Chi Kun Healing, Regeneration, Rolling Attack, Flying Head Butt, Flying Body Spear, Tearing Bite, Envelop",
        Combos: "Sonic Boom para Sonic Boom (Dizzy); Cobra Charm para Acid Breath; Stunning Shout para Sonic Boom para Tearing Bite; Acid Breath para Acid Breath (Dizzy)",
        Gloria: 4,
        Honra: 5,
        Chi: 10,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

const npc = calcPC(RikuoDS());