function MestreLotusBranco() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 5);
    antecedentes[1] = newCaracteristica("Fama", 4);
    antecedentes[2] = newCaracteristica("Recursos", 5);
    antecedentes[3] = newCaracteristica("Staff", 5);

    return {
        Nome: "Mestre Lótus Branco",
        Estilo: "Kung Fu (Dragão)",
        Escola: "Seita do Lótus Branco",
        Jogador: "NPC",
        Assinatura: "Chamas explosivas",
        Conceito: "Líder da Seita do Lótus Branco",
        Cronica: "Martial Masters",
        Equipe: "Seita do Lótus Branco",
        Time: "Seita do Lótus Branco",
        Forca: 6,
        Destreza: 6,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 6,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 4,
        Interrogacao: 5,
        Intimidacao: 6,
        Perspicacia: 6,
        Manha: 3,
        Labia: 6,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 5,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 6,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 5,
        Bloqueio: 6,
        Apresamento: 5,
        Esportes: 6,
        Foco: 6,
        ManobrasEspeciais: "Blind, Choke Throw, Fireball, Flying Head Butt, Flying Heel Stomp, Flying Punch, Forward Slide Kick, Hyper Fist, Improved Fireball, Inferno Strike, Jump, Knife Hand Strike, Maka Wara, Power Uppercut, Regeneration, Shockwave",
        Combos: "Flying Heel Stomp para Hyper Fist para Shockwave (Dizzy), Blind para Improved Fireball para Inferno Strike (Dizzy)",
        Gloria: 10,
        Honra: 3,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 10
    };
}

const npc = calcPC(MestreLotusBranco());
