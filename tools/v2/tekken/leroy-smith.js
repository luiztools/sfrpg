function LeroyTk4() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 3);
    antecedentes[1] = newCaracteristica("Mascote", 1);
    antecedentes[2] = newCaracteristica("Recursos", 3);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Finanças", 2);
    conhecimentos[1] = newCaracteristica("Linguística", 2);

    return {
        Nome: "Leroy Smith",
        Estilo: "Kung Fu (Wing Chun)",
        Escola: "Mestre de Wing Chun em Hong Kong",
        Jogador: "NPC",
        Assinatura: "Estende a mão aberta e chama o adversário com um leve gesto dos dedos, sem tirar os óculos escuros",
        Conceito: "Mestre recluso",
        Cronica: "Tekken 7",
        Forca: 3,
        Destreza: 5,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 4,
        Labia: 1,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 1,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 2,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Jump, Kippup, Breakfall, Throw, Dislocate Limb, Punch Defense, Kick Defense, Deflecting Punch, Displacement, Cross Counter, Hundred Hand Slap, Rekka Ken, Lunging Punch, Knife Hand Strike, Elbow Smash, Shikan Ken, Foot Sweep, Stepping Front Kick",
        Combos: "Punch Defense para Cross Counter, Deflecting Punch para Elbow Smash, Jab para Jab para Hundred Hand Slap (Dizzy), Displacement para Knife Hand Strike, Lunging Punch para Rekka Ken",
        Gloria: 3,
        Honra: 7,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 16,
        Divisao: "Livre",
        Posto: 7
    };
}

function LeroyTk8() {
    const personagem = LeroyTk4();
    personagem.Cronica = "Tekken 8";
    personagem.Percepcao = 6;
    personagem.Bloqueio = 7;
    personagem.ManobrasEspeciais += ", Dashing Punch, Spinning Back Fist";
    personagem.Combos += ", Dashing Punch para Hundred Hand Slap";
    personagem.Gloria = 5;
    personagem.Honra = 8;
    personagem.Chi = 6;
    personagem.Saude = 18;
    personagem.Posto = 8;
    personagem.Chute = 3;
    personagem.Esportes = 4;
    personagem.Antecedentes = [newCaracteristica("Contatos", 3), newCaracteristica("Mascote", 1), newCaracteristica("Recursos", 3), newCaracteristica("Fama", 2)];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk8') npc = LeroyTk8();
else npc = LeroyTk4();
npc = calcPC(npc);
