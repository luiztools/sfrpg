function Ashida() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Staff", 2);

    return {
        Nome: "Ashida",
        Estilo: "Karatê Shotokan",
        Escola: "Guarda do Castelo de Odawara",
        Jogador: "NPC",
        Assinatura: "Sabaki: sai da linha do golpe e contra-ataca",
        Conceito: "Mestre de artes marciais guardião dos Okada",
        Cronica: "Double Dragon IV (2017)",
        Equipe: "Renegades",
        Time: "Okada",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 2,
        Labia: 1,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Knife Hand Strike, Power Uppercut, Deflecting Punch, Kick Defense, Improved Pin, Throw, Foot Sweep",
        Combos: "Knife Hand Strike para Power Uppercut, Throw para Foot Sweep",
        Gloria: 5,
        Honra: 4,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Tradicional",
        Posto: 6
    };
}

const npc = calcPC(Ashida());
