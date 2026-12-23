function Midknight() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 3);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Arena", 2);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 5);

    return {
        Nome: "Midknight",
        Estilo: "Jeet Kune Dô",
        Escola: "CIA",
        Jogador: "NPC",
        Assinatura: "Levanta os dois braços mostrando força",
        Conceito: "Bioquímico",
        Cronica: "Eternal Champions",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 1,
        Labia: 0,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 4,
        Investigacao: 3,
        Medicina: 5,
        Misterios: 2,
        Estilos: 0,
        Antecedentes: antecedentes,
        NovosConhecimentos: conhecimentos,
        Soco: 5,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 3,
        Foco: 3,
        ManobrasEspeciais: "Jump, Bite, Hundred Hand Slap, Zen No Mind, Double Hit Kick, Head Bite, Scissor Kick, Suplex, Regeneration, Head Butt",
        Combos: "Scissor Kick para Suplex, Bloqueio para Head Bite para Hundred Hand Slap (Dizzy)",
        Gloria: 6,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6,
        Vitorias: 21,
        Derrotas: 4,
        Empates: 6,
        KOs: 13
    };
}

const npc = calcPC(Midknight());
