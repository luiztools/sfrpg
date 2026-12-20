function Mudman() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Fama", 1);

    return {
        Nome: "Mudman",
        Estilo: "Lua",
        Jogador: "NPC",
        Assinatura: "Dança ao som da voz dos deuses",
        Conceito: "Guerreiro espiritual tribal",
        Cronica: "World Heroes",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 0,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 4,
        Misterios: 5,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 5,
        Foco: 5,
        ManobrasEspeciais: "Air Hurricane Kick, Fireball, Ground Fireball, Hurricane Kick, Jump, Kippup, Levitation, Throw",
        Combos: "Fireball para Ground Fireball, Jumping Roundhouse para Air Hurricane Kick (Dizzy), Hurricane Kick para Fireball",
        Gloria: 3,
        Honra: 7,
        Chi: 5,
        ForcaVontade: 5,
        Saude: 14,
        Divisao: "Livre",
        Posto: 5
    };
}

const npc = calcPC(Mudman());
