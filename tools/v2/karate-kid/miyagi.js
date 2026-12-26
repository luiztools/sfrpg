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
        Forca: 2,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 2,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 3,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 6,
        Apresamento: 2,
        Esportes: 5,
        Foco: 4,
        ManobrasEspeciais: "Jump, Punch Defense, Kick Defense, Deflecting Punch, Flamingo Stance, Esquives, Kippup, Maka Wara, Knife Hand Strike, Chi Kun Healing, Foot Sweep, Power Uppercut, Throw, Back Roll Throw",
        Combos: "Punch Defense para Flamingo Roundhouse, Deflecting Punch para Knife Hand Strike (Dizzy), Kick Defense para Foot Sweep",
        Gloria: 1,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 16,
        Divisao: "Tradicional",
        Posto: 6
    };
}

let npc = Miyagi();
npc = calcPC(npc);
