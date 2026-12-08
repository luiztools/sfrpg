function Dahm() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Apoio", 3);
    antecedentes[2] = newCaracteristica("Contatos", 2);

    const pericias = [];
    pericias[0] = newCaracteristica("Reparos", 5);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 5);

    return {
        Nome: "Dr. Dahm",
        Estilo: "Briga",
        Escola: "—",
        Jogador: "NPC",
        Assinatura: "Ri atrás do vidro blindado",
        Conceito: "Cientista robótico",
        Cronica: "Streets of Rage 3",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 1,
        Destreza: 2,
        Vigor: 2,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 5,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 2,
        Labia: 2,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 0,
        NovasPericias: pericias,
        Arena: 0,
        Computador: 5,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 2,
        Estilos: 0,
        NovosConhecimentos: conhecimentos,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 0,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 1,
        Foco: 0,
        ManobrasEspeciais: "",
        Combos: "",
        Gloria: 1,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 5,
        Saude: 8,
        Divisao: "Livre",
        Posto: 1
    };
}

const npc = calcPC(Dahm());
