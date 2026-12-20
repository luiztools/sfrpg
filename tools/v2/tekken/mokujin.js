function MokujinTk3() {
    const antecedentes = [];

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Bokken";

    return {
        Nome: "Mokujin",
        Estilo: "Jeet Kune Dô",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Variável",
        Conceito: "Boneco de treino",
        Cronica: "Tekken 3",
        Forca: 4,
        Destreza: 4,
        Vigor: 6,
        Carisma: 0,
        Manipulacao: 0,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 4,
        Labia: 4,
        LutaCega: 4,
        Conducao: 4,
        Lideranca: 4,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 4,
        Investigacao: 4,
        Medicina: 4,
        Misterios: 4,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 5,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "",
        Combos: "",
        Gloria: 0,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 5
    };
}

function MokujinTk4() {
    const personagem = MokujinTk3();
    personagem.Cronica = "Tekken 5";
    personagem.Chi = 9;
    personagem.ForcaVontade = 9;
    personagem.Saude = 18;
    personagem.Posto = 6;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = MokujinTk3();
else npc = MokujinTk4();
npc = calcPC(npc);
