function Ash() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Aliados", 2);

    return {
        Nome: "Ash",
        Estilo: "Boxe",
        Escola: "Ruas da cidade",
        Jogador: "NPC",
        Assinatura: "Joga um beijo para o oponente",
        Conceito: "Antigo líder de gangue",
        Cronica: "Streets of Rage 3",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 4,
        Labia: 3,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 1,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Hundred Hand Slap, Fist Sweep, Head Butt, Throw, Kippup",
        Combos: "Hundred Hand Slap para Fist Sweep, Head Butt para Fist Sweep",
        Gloria: 2,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 17,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(Ash());
