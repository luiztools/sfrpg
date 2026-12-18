function KwonJaeSung() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Sensei", 2);

    return {
        Nome: "Kwon Jae-Sung",
        Estilo: "Tae Kwon Dô",
        Escola: "Dohk Sa",
        Jogador: "NPC",
        Assinatura: "Faz uma reverência rígida",
        Conceito: "Capitão do Cobra Kai coreano",
        Cronica: "Cobra Kai",
        Equipe: "Dohk Sa",
        Time: "Dohk Sa",
        Forca: 3,
        Destreza: 3,
        Vigor: 2,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 1,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Double Hit Kick, Backflip Kick, Reverse Frontal Kick, Kick Defense",
        Combos: "Double Hit Kick para Reverse Frontal Kick (Dizzy), Kick Defense para Backflip Kick",
        Gloria: 1,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 1
    };
}

let npc = KwonJaeSung();
npc = calcPC(npc);
