function ViktorDrago() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Sensei", 3);
    antecedentes[2] = newCaracteristica("Staff", 3);
    antecedentes[3] = newCaracteristica("Recursos", 1);
    antecedentes[4] = newCaracteristica("Fama", 1);
    antecedentes[5] = newCaracteristica("Empresário", 3);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 1);

    const lutador = {
        Nome: "Viktor Drago",
        Estilo: "Boxe",
        Escola: "Academia profissional em Moscou",
        Jogador: "NPC",
        Assinatura: "Urra o mais alto que pode, para o alto",
        Conceito: "Lutador Profissional de Boxe",
        Cronica: "Creed II",
        Equipe: "Nenhuma",
        Time: "Nenhum",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 2,
        LutaCega: 1,
        Lideranca: 1,
        Conducao: 2,
        Seguranca: 1,
        Sobrevivencia: 3,
        Furtividade: 1,
        Investigacao: 1,
        Computador: 2,
        Arena: 2,
        Estilos: 1,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 1,
        ManobrasEspeciais: "Power Uppercut, Lunging Punch, Haymaker, Deflecting Punch, Punch Defense, Brain Cracker, Buffalo Punch, Heart Punch, Head Butt, Turn Punch",
        Combos: "Jab para Lunging Punch para Fierce; Lunging Punch para Punch Defense para Turn Punch; Lunging Punch para Heart Punch; Jab para Brain Cracker; Bloqueio para Buffalo Punch para Turn Punch",
        Gloria: 6,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 9,
        Saude: 18,
        Divisao: "Tradicional",
        Posto: 6
    };
    return lutador;
}

let npc = ViktorDrago();
npc = calcPC(npc);
