function JonathanBlade() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Recursos", 2);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Contatos", 3);
    antecedentes[4] = newCaracteristica("Artefato (Bracelete Congelante)", 3);
    antecedentes[5] = newCaracteristica("Artefato (Bracelete de Choque)", 3);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Linguística", 2);

    return {
        Nome: "Jonathan Blade",
        Estilo: "Kung Fu (Kenpo)",
        Escola: "Polícia Militar",
        Jogador: "NPC",
        Assinatura: "Tira os óculos e cruza os braços",
        Conceito: "Caçador de Recompensas",
        Cronica: "Eternal Champions",
        Forca: 5,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 3,
        Labia: 1,
        LutaCega: 0,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 4,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 5,
        Investigacao: 4,
        Medicina: 0,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 3,
        ManobrasEspeciais: "Jump, Throw, Back Roll Throw, Maka Wara, Flying Body Spear, Disarming",
        Artefatos: { "Bracelete Congelante": "Ice Blast", "Bracelete de Choque": "Shock Treatment" },
        Combos: "Strong para Strong para Fierce (Dizzy), Bloqueio para Throw",
        Gloria: 3,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 3,
        Saude: 12,
        Divisao: "Duelistas",
        Posto: 3,
        Vitorias: 25,
        Derrotas: 2,
        Empates: 3,
        KOs: 19
    };
}

const npc = calcPC(JonathanBlade());
