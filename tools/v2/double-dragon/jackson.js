function Jackson() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);
    antecedentes[2] = newCaracteristica("Aliados", 2);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Jackson",
        Estilo: "Boxe",
        Escola: "Ringues profissionais",
        Jogador: "NPC",
        Assinatura: "Uppercut que joga o adversário no alto",
        Conceito: "Ex-campeão mundial dos pesos-pesados",
        Cronica: "Super Double Dragon (1992)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 7,
        Destreza: 5,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 2,
        Labia: 1,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 1,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Dashing Punch, Dashing Uppercut, Power Uppercut, Double Hit Punch, Throw, Jump",
        Combos: "Jab para Power Uppercut, Dashing Punch para Double Hit Punch",
        Gloria: 4,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 18,
        Divisao: "Livre",
        Posto: 5
    };
}

const npc = calcPC(Jackson());
