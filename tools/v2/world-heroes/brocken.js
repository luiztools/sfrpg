function Brocken() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Cibernético", 5);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Staff", 2);

    return {
        Nome: "Brocken",
        Estilo: "Forças Especiais",
        Jogador: "NPC",
        Assinatura: "Tira a sua boina",
        Conceito: "Soldado ciborgue alemão",
        Cronica: "World Heroes",
        Forca: 4,
        Destreza: 3,
        Vigor: 6,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 1,
        Labia: 0,
        LutaCega: 5,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 5,
        Computador: 5,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 4,
        Foco: 2,
        ManobrasEspeciais: "Double Hit Kick, Extendible Limbs, Fireball, Flying Body Spear, Foot Sweep, Head Butt, Jump, Kippup, Shock Treatment, Throw",
        Combos: "Jumping Fierce para Flying Body Spear para Shock Treatment, Short para Forward para Foot Sweep (Dizzy), Jab para Jab para Shock Treatment (Dizzy)",
        Gloria: 6,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 14,
        Divisao: "Duelistas",
        Posto: 5
    };
}

const npc = calcPC(Brocken());
