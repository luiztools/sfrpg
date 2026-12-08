function Zan() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 3);
    antecedentes[1] = newCaracteristica("Aliados", 2);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 4);

    return {
        Nome: "Dr. Gilbert Zan",
        Estilo: "Wrestling",
        Escola: "Laboratórios da RoboCy",
        Jogador: "NPC",
        Assinatura: "Faíscas percorrem o corpo",
        Conceito: "Cientista ciborgue",
        Cronica: "Streets of Rage 3",
        Time: "Streets of Rage",
        Forca: 5,
        Destreza: 3,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 5,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 0,
        Labia: 0,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 3,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 0,
        Estilos: 0,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 0,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 2,
        Foco: 2,
        ManobrasEspeciais: "Shock Treatment, Hyper Tackle, Brain Cracker, Throw",
        Combos: "Brain Cracker para Shock Treatment",
        Gloria: 1,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 12,
        Divisao: "Duelistas",
        Posto: 4
    };
}

const npc = calcPC(Zan());
