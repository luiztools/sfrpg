function Rasputin() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Recursos", 5);

    return {
        Nome: "Rasputin",
        Estilo: "Soul Power",
        Jogador: "NPC",
        Assinatura: "Cria flores",
        Conceito: "Feiticeiro",
        Cronica: "World Heroes",
        Forca: 3,
        Destreza: 3,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 4,
        Labia: 2,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 2,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 5,
        ManobrasEspeciais: "Buffalo Punch, Dankukyaku, Fireball, Ice Blast, Foot Sweep, Jump, Neck Choke, Spinning Clothesline, Extendible Limbs, Psychokinetic Channeling, Toughskin, Maka Wara, Lightning, Ashura Senku, Flying Fireball, Pin, Improved Pin",
        Combos: "Bloqueio para Neck Choke para Neck Choke (Dizzy), Fierce para Dankukyaku para Spinning Clothesline (Dizzy), Fireball para Buffalo Punch para Fireball (Dizzy)",
        Gloria: 5,
        Honra: 6,
        Chi: 8,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(Rasputin());
