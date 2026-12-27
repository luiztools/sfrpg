function JunBase(cronica, conceito) {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Paranormal", 1);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 2);

    return {
        Nome: "Jun Kazama",
        Estilo: "Aikidô",
        Escola: "Família Kazama",
        Jogador: "NPC",
        Assinatura: "Junta as mãos diante do peito e faz uma reverência serena",
        Conceito: conceito,
        Cronica: cronica,
        Forca: 3,
        Destreza: 5,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 1,
        Perspicacia: 5,
        Manha: 2,
        Labia: 2,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 1,
        Computador: 1,
        Investigacao: 3,
        Medicina: 3,
        Misterios: 4,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
        Soco: 4,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 4,
        ManobrasEspeciais: "Jump, Kippup, Throw, Knife Hand Strike, Double Hit Kick, Stepping Front Kick, Lightning Leg, Foot Sweep, Deflecting Punch, Punch Defense, Kick Defense, Block And Grab, Grappling Defense, Esquives, Zen No Mind, Chi Kun Healing",
        Combos: "Punch Defense para Block And Grab, Knife Hand Strike para Double Hit Kick (Dizzy), Esquives para Stepping Front Kick",
        Gloria: 5,
        Honra: 9,
        Chi: 7,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Livre",
        Posto: 8
    };
}

function JunTk1() {
    const jun = JunBase("Tekken 2", "Agente de proteção à vida selvagem");
    jun.Bloqueio = 4;
    jun.Gloria = 4;
    jun.Honra = 8;
    jun.ForcaVontade = 5;
    jun.Saude = 15;
    jun.Posto = 7;
    jun.Antecedentes.push(newCaracteristica("Apoio", 2));
    return jun;
}

function JunTk8() {
    const jun = JunBase("Tekken 8", "Guardiã da linhagem Kazama");
    jun.Investigacao = 2;
    jun.Misterios = 5;
    jun.Antecedentes[1] = newCaracteristica("Contatos", 1);
    jun.Antecedentes[2] = newCaracteristica("Recursos", 1);
    jun.Foco = 5;
    jun.ManobrasEspeciais += ", Empty Step, Regeneration, Mu No Hadou";
    jun.Combos += ", Deflecting Punch para Lightning Leg";
    return jun;
}

// Unknown (Tekken Tag Tournament 1 e 2, não canônicos): Jun dominada por uma entidade sombria.
// Parte da versão Tekken 8; a Criatura Sobrenatural substitui os outros antecedentes e, como
// em Devil Jinpachi (possessão, sem garras nem presas), ela não tem as básicas de Híbrido Animal.
function Unknown() {
    const jun = JunTk8();
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 5);
    jun.Nome = "Unknown";
    jun.Conceito = "Jun Kazama dominada por uma entidade sombria";
    jun.Cronica = "Tekken Tag Tournament 2";
    jun.Assinatura = "Flutua em silêncio, de olhos vazios, enquanto a escuridão escorre à sua volta";
    jun.Antecedentes = antecedentes;
    jun.NovosConhecimentos = [];
    jun.Forca = 5;
    jun.Vigor = 6;
    jun.Carisma = 2;
    jun.Manipulacao = 4;
    jun.Aparencia = 4;
    jun.Interrogacao = 0;
    jun.Intimidacao = 5;
    jun.Labia = 0;
    jun.Lideranca = 0;
    jun.Conducao = 0;
    jun.Computador = 0;
    jun.Medicina = 0;
    jun.Soco = 5;
    jun.Esportes = 5;
    jun.Foco = 6;
    jun.ManobrasEspeciais = "Jump, Kippup, Throw, Knife Hand Strike, Double Hit Kick, Stepping Front Kick, Lightning Leg, Foot Sweep, Deflecting Punch, Punch Defense, Kick Defense, Block And Grab, Grappling Defense, Esquives, Zen No Mind, Empty Step, Regeneration, Fireball, Ground Fireball";
    jun.Combos += ", Foot Sweep para Ground Fireball (Dizzy), Lightning Leg para Fireball";
    jun.Gloria = 6;
    jun.Honra = 0;
    jun.Chi = 10;
    jun.ForcaVontade = 10;
    jun.Saude = 20;
    jun.Divisao = "Duelistas";
    jun.Bloqueio = 5;
    jun.Apresamento = 5;
    jun.Percepcao = 6;
    jun.Inteligencia = 6;
    jun.Raciocinio = 6;
    jun.Posto = 9;
    return jun;
}

let npc;
if (getParameterByName('age') === 'tk1') npc = JunTk1();
else if (getParameterByName('age') === 'unknown') npc = Unknown();
else npc = JunTk8();
npc = calcPC(npc);
