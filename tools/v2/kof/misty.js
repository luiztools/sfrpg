function Misty() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 5);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Aliados", 4);
    antecedentes[3] = newCaracteristica("Recursos", 5);
    antecedentes[4] = newCaracteristica("Staff", 2);

    const personagem = {
        Nome: "Misty",
        Estilo: "nenhum",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Discreta",
        Conceito: "Executiva misteriosa",
        Cronica: "The King of Fighters",
        Equipe: "NESTS",
        Forca: 2,
        Destreza: 2,
        Vigor: 2,
        Carisma: 4,
        Manipulacao: 6,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 1,
        Perspicacia: 5,
        Manha: 5,
        Labia: 5,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 3,
        Investigacao: 4,
        Medicina: 0,
        Misterios: 5,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovasPericias: [newCaracteristica("Disfarce", 4)],
        NovosConhecimentos: [newCaracteristica("Idiomas", 3), newCaracteristica("Financas", 3)],
        Soco: 0,
        Chute: 0,
        Bloqueio: 0,
        Apresamento: 0,
        Esportes: 0,
        Foco: 0,
        ManobrasEspeciais: "",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 8,
        Divisao: "Nenhuma",
        Posto: 1
    };
    return personagem;
}

let npc = Misty();

npc = calcPC(npc);
