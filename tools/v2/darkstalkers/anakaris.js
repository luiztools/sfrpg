function AnakarisDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Criatura Sobrenatural", 5);
    antecedentes[2] = newCaracteristica("Lacaios", 5);
    antecedentes[3] = newCaracteristica("Fama", 4);
    antecedentes[4] = newCaracteristica("Arena", 4);
    antecedentes[5] = newCaracteristica("Staff", 2);
    
    const talentos = [];

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 3);

    return {
        Nome: "Anakaris",
        Estilo: "Baraqah",
        Escola: "Sumo Sacerdote de Rá",
        Jogador: "NPC",
        Assinatura: "Ataduras de Múmia",
        Conceito: "Faraó revivido",
        Cronica: "Darkstalkers",
        Forca: 6,
        Destreza: 3,
        Vigor: 8,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 0,
        Percepcao: 7,
        Inteligencia: 7,
        Raciocinio: 7,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 5,
        Manha: 0,
        Labia: 4,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 6,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 7,
        Estilos: 3,
        Antecedentes: antecedentes,
        NovosTalentos: talentos,
        NovosConhecimentos: conhecimentos,
        Soco: 4,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 3,
        Foco: 7,
        ManobrasEspeciais: "Jump, Throw, Claw, Tentacle Squeeze, Thunderclap, Toughskin, Fireball, Flying Fireball, Repeating Fireball, Extendible Limbs, Balance, Maka Wara, Yoga Teleport, Energy Reflection, Final Wave, Constriction Snake",
        Combos: "Jab para Fireball para Fierce; Bloqueio para Throw para Constriction Snake; Yoga Teleport para Flying Fireball; Jumping Jab para Final Wave para Fierce; Bloqueio para Constriction Snake para Fireball; Fireball para Fireball (Dizzy)",
        Gloria: 5,
        Honra: 10,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

const npc = calcPC(AnakarisDS());