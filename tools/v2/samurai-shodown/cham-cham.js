function ChamCham() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Mascote", 5);
    antecedentes[3] = newCaracteristica("Sensei", 4);
    antecedentes[4] = newCaracteristica("Híbrido Animal", 1);
    
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 5);
    
    const armas = [];
    armas[0] = "Bumerangue";
    armas[1] = "Bumerangue Arremessado";
    armas[2] = "Shuko";

    return {
        Nome: "Cham Cham",
        Estilo: "Capoeira",
        Escola: "Treinamento especial de Tam Tam",
        Jogador: "NPC",
        Assinatura: "Grito de guerra com seu mascote",
        Conceito: "Criança",
        Cronica: "Samurai Shodown",
        Forca: 3,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 1,
        Labia: 2,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 5,
        Sobrevivencia: 5,
        Arena: 1,
        Computador: 0,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 3,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 6,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Buffalo Punch, Double Hit Punch, Ducking Fierce, Power Uppercut, Double Hit Kick, Foot Sweep, Handstand Kick, Slide Kick, Throw, Brain Cracker, Jump, Kippup, Telekinesis, Wall Spring, Hyper Tackle, Claw",
        Combos: "Jumping Fierce para Brain Cracker para Buffalo Punch (Dizzy), Arremesso Jumping Fierce para Ducking Fierce para Power Uppercut (Dizzy), Movimento para Slide Kick, Bloqueio para Hyper Tackle, Telekinesis para Movimento para Telekinesis",
        Gloria: 4,
        Honra: 6,
        Chi: 9,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
npc = ChamCham();
npc = calcPC(npc);
