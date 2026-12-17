function Iroha() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Apoio", 3);
    antecedentes[2] = newCaracteristica("Contatos", 1);
    antecedentes[3] = newCaracteristica("Criatura Sobrenatural", 3);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    
    const armas = [];
    armas[0] = "Espada Borboleta";
    
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 5);

    return {
        Nome: "Iroha",
        Estilo: "Maculelê",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Grande agradecimento de joelhos.",
        Conceito: "Hengenyokay Serviçal para seu mestre",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 6,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 2,
        Labia: 4,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 2,
        Medicina: 5,
        Misterios: 4,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Jump, Kippup, Hurricane Kick, Air Hurricane Kick, Balance, Fireball, Improved Fireball, Flying Fireball, Slide Kick, Power Uppercut, Spinning Back Fist, Spinning Knuckle, Levitation, Flamingo Stance, Psychokinetic Channeling",
        Combos: "Espada Jumping Jab para Improved Fireball para Espada Fierce, Aparar para Forward para Air Hurricane Kick, Espada Jumping Jab para Spinning Knuckle para Hurricane Kick (Dizzy), Jumping Forward para Slide Kick para Espada Fierce",
        Gloria: 4,
        Honra: 8,
        Chi: 10,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

let npc;
npc = Iroha();
npc = calcPC(npc);
