function QBeeDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Híbrido Animal (Abelha)", 5);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Arena", 4);
    antecedentes[3] = newCaracteristica("Lacaios", 5);

    const talentos = [];
    
    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 6);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 5);

    return {
        Nome: "Q-Bee",
        Estilo: "Kung Fu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Prepara-se para degustar",
        Conceito: "Rainha da Colmeia",
        Cronica: "Darkstalkers",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 6,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 6,
        Inteligencia: 5,
        Raciocinio: 6,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 0,
        Labia: 3,
        LutaCega: 6,
        Conducao: 0,
        Lideranca: 6,
        Seguranca: 0,
        Furtividade: 6,
        Sobrevivencia: 5,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 3,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        Soco: 3,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 6,
        Foco: 5,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Sting, Jump, Throw, Esquives, Thunderstrike, Knee Basher, Wall Spring, Flight, Cobra Charm, Balance, Leech, Venom, Slime, Flying Thrust Kick, Diving Hawk, Air Throw",
        Combos: "Diving Hawk para Thunderstrike (Dizzy); Cobra Charm para Leech; Slime para Venom para Flying Thrust Kick",
        Gloria: 7,
        Honra: 2,
        Chi: 10,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

function SoulBeeDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Híbrido Animal (Abelha)", 4);
    const talentos = [];

    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 3);

    return {
        Nome: "Soul Bee",
        Estilo: "Jeet Kune Dô",
        Escola: "Colmeia",
        Jogador: "NPC",
        Assinatura: "Zumbido baixo e constante",
        Conceito: "Abelha do Makai",
        Cronica: "Darkstalkers",
        Forca: 3,
        Destreza: 5,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 6,
        Inteligencia: 1,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        NovasPericias: pericias,
        Soco: 2,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 3,
        Foco: 2,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Jump, Diving Hawk, Wall Spring, Flight, Balance, Venom, Web",
        Combos: "Web para Venom",
        Gloria: 2,
        Honra: 1,
        Chi: 3,
        ForcaVontade: 3,
        Saude: 8,
        Divisao: "Livre",
        Posto: 1
    };
}

let npc;
if (getParameterByName('age') === "soul-bee") npc = SoulBeeDS();
else npc = QBeeDS();
npc = calcPC(npc);