function IvanDrago() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 1);
    antecedentes[1] = newCaracteristica("Apoio", 4);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Staff", 5);
    antecedentes[4] = newCaracteristica("Fama", 3);
    antecedentes[5] = newCaracteristica("Recursos", 2);
    antecedentes[6] = newCaracteristica("Empresário", 3);

    const lutador = {
        Nome: "Ivan Drago",
        Estilo: "Boxe",
        Escola: "Academia Militar em Moscou",
        Jogador: "NPC",
        Assinatura: "Ergue ambos os braços e olha a plateia, sem expressão no rosto",
        Conceito: "Ex-soldado e lutador profissional de Boxe",
        Cronica: "Rocky IV",
        Equipe: "União Soviética",
        Time: "Nenhum",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 4,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 1,
        Labia: 0,
        LutaCega: 2,
        Lideranca: 2,
        Conducao: 3,
        Seguranca: 1,
        Sobrevivencia: 4,
        Furtividade: 1,
        Investigacao: 1,
        Medicina: 1,
        Arena: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 1,
        ManobrasEspeciais: "Power Uppercut, Lunging Punch, Dashing Punch, Dashing Uppercut, Punch Defense, Buffalo Punch, Heart Punch",
        Combos: "Dashing Punch para Lunging Punch para Fierce; Dashing Uppercut para Punch Defense para Fierce; Lunging Punch para Heart Punch; Jab para Dashing Punch; Bloqueio para Buffalo Punch",
        Gloria: 6,
        Honra: 2,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 13,
        Divisao: "Tradicional",
        Posto: 4
    };
    return lutador;
}

function DragoCyber() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Staff", 2);
    antecedentes[1] = newCaracteristica("Recursos", 2);
    antecedentes[2] = newCaracteristica("Empresário", 3);
    antecedentes[3] = newCaracteristica("Arena", 2);
    antecedentes[4] = newCaracteristica("Cibernético", 2);

    const drago = {
        Nome: "Ivan Drago",
        Estilo: "Boxe",
        Escola: "Laboratórios Soviéticos",
        Jogador: "NPC",
        Assinatura: "Se morrer, morreu!",
        Conceito: "Lutador Ciborgue",
        Equipe: "União Soviética",
        Time: "Nenhum",
        Forca: 5,
        Destreza: 2,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 1,
        Aparencia: 5,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 2,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 0,
        Conducao: 1,
        Seguranca: 0,
        Arena: 5,
        Computador: 1,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Bloqueio: 3,
        Apresamento: 1,
        Esportes: 2,
        ManobrasEspeciais: "Fist Sweep, Head Butt, Deflecting Punch, Punch Defense",
        Combos: "Bloqueio para Deflecting Punch para Fist Sweep; Bloqueio para Fist Sweep para Fierce; Deflecting Punch para Jab",
        Gloria: 4,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 2
    };
    return drago;
}

let npc;
if (getParameterByName('age') === 'cyber')
    npc = DragoCyber();
else
    npc = IvanDrago();
npc = calcPC(npc);
