function Senador() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Contatos", 4);
    antecedentes[3] = newCaracteristica("Recursos", 1);
    antecedentes[4] = newCaracteristica("Staff", 1);
    antecedentes[5] = newCaracteristica("Fama", 3);

    const talentos = [];
    talentos[0] = newCaracteristica("Administrar", 4);

    const pericias = [];
    pericias[0] = newCaracteristica("Publicidade", 3);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Direito", 3);

    return {
        Nome: "Senador",
        Estilo: "Savate",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Faz sinal de vitória com os dedos",
        Conceito: "Político",
        Cronica: "Eternal Champions",
        Forca: 3,
        Destreza: 4,
        Vigor: 2,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 1,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 4,
        Manha: 4,
        Labia: 5,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 2,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
        NovasPericias: pericias,
        NovosTalentos: talentos,
        Soco: 2,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 3,
        Foco: 5,
        ManobrasEspeciais: "Jump, Throw, Double Hit Punch, Fireball, Repeating Fireball, Backflip Kick, Esquives, Foot Sweep, Kick Defense, Double Hit Kick, Pin",
        Combos: "Esquives para Foot Sweep (Dizzy), Kick Defense para Double Hit Kick (Dizzy)",
        Gloria: 5,
        Honra: 3,
        Chi: 2,
        ForcaVontade: 5,
        Saude: 13,
        Divisao: "Livre",
        Posto: 4,
        Vitorias: 19,
        Derrotas: 5,
        Empates: 6,
        KOs: 12
    };
}

const npc = calcPC(Senador());
