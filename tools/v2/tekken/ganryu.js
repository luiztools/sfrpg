function GanryuTk1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    const pericias = [];
    pericias[0] = newCaracteristica("Apostar", 3);

    return {
        Nome: "Ganryu",
        Estilo: "Sumô",
        Escola: "Associação de Sumô do Japão",
        Equipe: "Mishima Zaibatsu",
        Jogador: "NPC",
        Assinatura: "Bate os pés no chão (shiko) e grita",
        Conceito: "Lutador de Sumô",
        Cronica: "Tekken",
        Forca: 6,
        Destreza: 3,
        Vigor: 6,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 3,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        Soco: 5,
        Chute: 2,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 3,
        Foco: 2,
        ManobrasEspeciais: "Hundred Hand Slap, Head Butt, Buffalo Punch, Double Hit Punch, Push Body, Throw, Bear Hug, Face Slam, Hyper Tackle, Air Smash, Toughskin, Foot Sweep, Jump",
        Combos: "Double Hit Punch para Hundred Hand Slap, Hundred Hand Slap para Hyper Tackle, Jump para Air Smash, Bloqueio para Bear Hug (Dizzy)",
        Gloria: 3,
        Honra: 2,
        Chi: 2,
        ForcaVontade: 5,
        Saude: 14,
        Divisao: "Tradicional",
        Posto: 5
    };
}

function GanryuTk4() {
    const personagem = GanryuTk1();
    personagem.Escola = "Estábulo Aranami";
    delete personagem.Equipe;
    personagem.Conceito = "Dono de restaurante";
    personagem.Cronica = "Tekken 5";
    personagem.Perspicacia = 2;
    personagem.Lideranca = 3;
    personagem.Arena = 4;
    personagem.Medicina = 2;
    personagem.Estilos = 4;
    personagem.Antecedentes = [newCaracteristica("Arena", 2), newCaracteristica("Contatos", 2), newCaracteristica("Fama", 3), newCaracteristica("Recursos", 3), newCaracteristica("Staff", 2)];
    personagem.ManobrasEspeciais = "Hundred Hand Slap, Head Butt, Buffalo Punch, Double Hit Punch, Push Body, Throw, Bear Hug, Face Slam, Hyper Tackle, Air Smash, Jumping Shoulder Butt, Thigh Press, Toughskin, Foot Sweep, Jump";
    personagem.Combos = "Double Hit Punch para Hundred Hand Slap, Hundred Hand Slap para Hyper Tackle, Jump para Air Smash, Face Slam para Jumping Shoulder Butt, Bloqueio para Bear Hug (Dizzy)";
    personagem.Gloria = 4;
    personagem.Saude = 18;
    personagem.Posto = 6;
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk1') npc = GanryuTk1();
else npc = GanryuTk4();
npc = calcPC(npc);
