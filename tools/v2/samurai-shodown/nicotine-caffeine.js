function NicotineCaffeine() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Arena", 4);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Fama", 3);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 5);
    tecnicas[1] = newCaracteristica("Arremesso", 3);
    
    const armas = [];
    armas[0] = "Bastão Longo";

    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 3);

    return {
        Nome: "Nicotine",
        Estilo: "Soul Power (Bojutsu)",
        Escola: "Templo Koka-In",
        Jogador: "NPC",
        Assinatura: "Sorri",
        Conceito: "Monge budista exorcista",
        Cronica: "Samurai Shodown",
        Forca: 3,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 6,
        Manha: 3,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 6,
        Estilos: 6,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 4,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 4,
        Esportes: 3,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Double Hit Punch, Foot Sweep, Lunging Punch, Bushin Sempu Kyaku, Throw, Jump, Kippup, Accuracy, Lightning, Fireball, Psychic Vise, Acid Breath, Final Wave, Zen No Mind",
        Combos: "Fireball para Lunging Punch para Final Wave (Dizzy), Bastão Jumping Fierce para Double Hit Punch para Final Wave (Dizzy), Bastão Jumping Fierce para Double Hit Punch para Foot Sweep (Dizzy), Bushin Sempu Kyaku para Foot Sweep (Dizzy), Psychic Vise para Bushin Sempu Kyaku para Bastão Jab (Dizzy)",
        Gloria: 8,
        Honra: 10,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

function NicotineCaffeineJovem() {
    const personagem = NicotineCaffeine();
    personagem.Nome = "Nicotine (forma jovem)";
    personagem.Forca = 6;
    personagem.Destreza = 6;
    personagem.Vigor = 6;
    personagem.Posto = 9;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'jovem')
    npc = NicotineCaffeineJovem();
else
    npc = NicotineCaffeine();
npc = calcPC(npc);
