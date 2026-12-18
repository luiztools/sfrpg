function Miyagi() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);

    return {
        Nome: "Mr. Miyagi",
        Estilo: "Karatê Rindoukan",
        Escola: "Miyagi-Dô",
        Jogador: "NPC",
        Assinatura: "Junta as mãos e faz uma reverência",
        Conceito: "Mestre de karatê de Okinawa",
        Cronica: "Karatê Kid",
        Equipe: "Miyagi-Dô",
        Time: "Miyagi-Dô",
        Forca: 3,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 2,
        Labia: 4,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 1,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 4,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 5,
        Foco: 4,
        ManobrasEspeciais: "Jump, Punch Defense, Kick Defense, Deflecting Punch, Flamingo Stance, Kippup, Maka Wara, Knife Hand Strike, Chi Kun Healing, Foot Sweep, Power Uppercut, Throw, Back Roll Throw",
        Combos: "Punch Defense para Flamingo Roundhouse, Deflecting Punch para Knife Hand Strike (Dizzy), Kick Defense para Foot Sweep",
        Gloria: 4,
        Honra: 2,
        Chi: 5,
        ForcaVontade: 10,
        Saude: 19,
        Divisao: "Tradicional",
        Posto: 7
    };
}

let npc = Miyagi();
npc = calcPC(npc);
