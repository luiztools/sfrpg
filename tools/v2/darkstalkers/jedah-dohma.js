function JedahDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Criatura Sobrenatural", 5);
    antecedentes[2] = newCaracteristica("Elemental (Trevas)", 5);
    antecedentes[3] = newCaracteristica("Fama", 3);
    antecedentes[4] = newCaracteristica("Arena", 5);
    antecedentes[5] = newCaracteristica("Aliados", 2);

    const talentos = [];
    
    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 4);
    
    const tecnicas = [];
    
    const armas = [];

    return {
        Nome: "Jedah Dohma",
        Estilo: "Kabaddi",
        Escola: "Makai",
        Jogador: "NPC",
        Assinatura: "Chover sangue",
        Conceito: "Demônio Vingativo",
        Cronica: "Darkstalkers",
        Forca: 7,
        Destreza: 6,
        Vigor: 7,
        Carisma: 7,
        Manipulacao: 7,
        Aparencia: 5,
        Percepcao: 8,
        Inteligencia: 7,
        Raciocinio: 7,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 3,
        Manha: 0,
        Labia: 6,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 7,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 0,
        Investigacao: 5,
        Medicina: 6,
        Misterios: 8,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        Soco: 5,
        Chute: 5,
        Bloqueio: 6,
        Apresamento: 6,
        Esportes: 6,
        Foco: 7,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Wing Slash, Toughskin, Telepathy, Regeneration, Mind Reading, Extendible Limbs, Chi Kun Healing, Leech, Psychic Vise, Esquives, Kippup, Flight, Drench, Envelop, Sonic Boom, Rolling Attack, Vertical Rolling Attack, The Hand From Hell, Claw",
        Combos: "",
        Gloria: 10,
        Honra: 5,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

const npc = calcPC(JedahDS());