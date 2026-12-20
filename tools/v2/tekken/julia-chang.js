function JuliaChangTk3() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    antecedentes[3] = newCaracteristica("Fama", 1);

    return {
        Nome: "Julia Chang",
        Escola: "Família Chang",
        Jogador: "NPC",
        Assinatura: "Joga as tranças para trás, ajeita a faixa da cabeça e chama o oponente com a mão.",
        Conceito: "Estudante de ciências",
        Cronica: "Tekken 3",
        Estilo: "Luta-Livre Nativo Americana",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 1,
        Perspicacia: 3,
        Manha: 2,
        Labia: 1,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 1,
        Computador: 1,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 3,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Power Uppercut, Elbow Smash, Hyper Tackle, Spinning Back Fist, Knee Basher, Foot Sweep, Double Hit Kick, Backflip Kick, Throw, Suplex, Back Roll Throw, Jump, Kippup",
        Combos: "Jab para Power Uppercut (Dizzy), Elbow Smash para Hyper Tackle, Double Hit Kick para Spinning Back Fist (Dizzy), Short para Foot Sweep",
        Gloria: 3,
        Honra: 5,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

function JuliaChangTk4() {
    const personagem = JuliaChangTk3();
    personagem.Assinatura = "Ajeita os óculos, ergue a guarda baixa do Baji Quan e diz que luta pelas florestas.";
    personagem.Conceito = "Pesquisadora de reflorestamento";
    personagem.Cronica = "Tekken 7";
    personagem.Percepcao = 3;
    personagem.Inteligencia = 4;
    personagem.Interrogacao = 2;
    personagem.Labia = 2;
    personagem.Lideranca = 2;
    personagem.Seguranca = 2;
    personagem.Furtividade = 2;
    personagem.Sobrevivencia = 3;
    personagem.Arena = 2;
    personagem.Computador = 4;
    personagem.Investigacao = 4;
    personagem.Misterios = 2;
    personagem.Estilos = 4;
    personagem.Antecedentes[0] = newCaracteristica("Aliados", 3);
    personagem.Antecedentes[1] = newCaracteristica("Contatos", 2);
    personagem.Antecedentes[2] = newCaracteristica("Recursos", 2);
    personagem.Antecedentes[3] = newCaracteristica("Fama", 2);
    personagem.Antecedentes[4] = newCaracteristica("Sensei", 3);
    personagem.Soco = 5;
    personagem.Chute = 4;
    personagem.Bloqueio = 4;
    personagem.Apresamento = 3;
    personagem.ManobrasEspeciais = "Power Uppercut, Elbow Smash, Hyper Tackle, Spinning Back Fist, Knee Basher, Foot Sweep, Double Hit Kick, Backflip Kick, Throw, Suplex, Back Roll Throw, Dislocate Limb, Deflecting Punch, Jump, Kippup";
    personagem.Combos = "Jab para Power Uppercut (Dizzy), Elbow Smash para Hyper Tackle (Dizzy), Double Hit Kick para Spinning Back Fist (Dizzy), Short para Foot Sweep, Deflecting Punch para Dislocate Limb";
    personagem.Saude = 16;
    personagem.Posto = 7;
    personagem.NovosConhecimentos = [newCaracteristica("Ciências", 4)];
    return personagem;
}

let npc;
if (getParameterByName('age') === 'tk3') npc = JuliaChangTk3();
else npc = JuliaChangTk4();
npc = calcPC(npc);
