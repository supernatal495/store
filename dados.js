/**
 * Base de Dados de Produtos — NOVA CAMPANHA 2026
 * 
 * Estrutura do Objeto:
 * - id: Identificador único (texto)
 * - titulo: Nome do produto
 * - desc: Descrição (ex: "36 Tiros Calibre 20")
 * - preco: Preço em Euros
 * - imagem: Nome do ficheiro na pasta (ex: "11.webp")
 * - premium: true = Produto de destaque (Borda Ouro Incandescente)
 * - novo: true = Selo "NOVO 2026" (Nova Campanha)
 * - stock: true = Disponível, false = Esgotado (Vai para o fim da lista)
 * - brevemente: true = Carimbo "BREVEMENTE DISPONÍVEL"
 * - poucasUnidades: true = Selo "Poucas Unidades"
 */

const CATALOGO_VERSAO = "20261230b";

const listaProdutos = [
    // --- BATERIAS EM STOCK (NOVA CAMPANHA 2026 EM DESTAQUE NO TOPO) ---
    { id: "18", titulo: "Caramba", desc: "90 Tiros Calibre 16", preco: "55", imagem: "18.webp", premium: true, novo: true, stock: true, poucasUnidades: false },
    { id: "19", titulo: "Devil", desc: "64 Tiros Calibre 20", preco: "50", imagem: "19.webp", premium: true, novo: true, stock: true, poucasUnidades: false },
    { id: "20", titulo: "USA", desc: "80 Tiros Calibre 16", preco: "50", imagem: "20.webp", premium: true, novo: true, stock: true, poucasUnidades: false },
    { id: "22", titulo: "Dragon Army", desc: "49 Tiros Calibre 20", preco: "45", imagem: "22.webp", premium: true, novo: true, stock: true, poucasUnidades: false },
    { id: "23", titulo: "Knight Rabbit", desc: "36 Tiros Calibre 20", preco: "35", imagem: "23.webp", premium: true, novo: true, stock: true, poucasUnidades: false },
    { id: "16", titulo: "Rainbow Coconut", desc: "36 Tiros Calibre 20", preco: "35", imagem: "16.webp", premium: false, novo: true, stock: true, poucasUnidades: false },

    // --- BATERIAS ESGOTADAS (FIM DA LISTA) ---
    { id: "21", titulo: "Gasman", desc: "49 Tiros Calibre 25", preco: "55", imagem: "21.webp", premium: true, novo: true, stock: false, poucasUnidades: false },
    { id: "17", titulo: "Agua", desc: "36 Tiros Calibre 20", preco: "30", imagem: "17.webp", premium: false, novo: true, stock: false, poucasUnidades: false },
    { id: "15", titulo: "Super Panda", desc: "48 Tiros Calibre 16", preco: "30", imagem: "15.webp", premium: false, novo: true, stock: false, poucasUnidades: false },
    { id: "5", titulo: "Gunfire", desc: "100 Tiros Calibre 20", preco: "75", imagem: "4.webp", premium: true, novo: false, stock: false, poucasUnidades: false },
    { id: "3", titulo: "Mega Panda", desc: "100 Tiros Calibre 16", preco: "50", imagem: "10.webp?v=20261221", premium: true, novo: false, stock: false, poucasUnidades: false },
    { id: "2", titulo: "Feliz Ano Novo", desc: "36 Tiros Calibre 18", preco: "25", imagem: "2.webp", premium: false, novo: false, stock: false, poucasUnidades: false },
    { id: "8", titulo: "Happy Panda", desc: "36 Tiros Calibre 16", preco: "20", imagem: "7.webp", premium: false, novo: false, stock: false, poucasUnidades: false },
    { id: "11", titulo: "Devils Cry", desc: "100 Tiros Calibre 20", preco: "70", imagem: "11.webp", premium: true, novo: true, stock: false, poucasUnidades: false },
    { id: "12", titulo: "Clown", desc: "49 Tiros Calibre 20", preco: "35", imagem: "12.webp", premium: true, novo: true, stock: false, poucasUnidades: false },
    { id: "13", titulo: "Vampire", desc: "36 Tiros Calibre 20", preco: "30", imagem: "13.webp", premium: false, novo: true, stock: false, poucasUnidades: false },
    { id: "14", titulo: "Firefox", desc: "25 Tiros Calibre 20", preco: "20", imagem: "14.webp", premium: false, novo: true, stock: false, poucasUnidades: false },
    { id: "10", titulo: "Pro", desc: "200 Tiros Calibre 20", preco: "175", imagem: "8.webp", premium: true, novo: false, stock: false, poucasUnidades: false },
];

const listaPetardos = [
    // --- BOMBINHAS / PETARDOS EM STOCK (TOP EM DESTAQUE) ---
    { id: "17", titulo: "Gatling", desc: "", preco: "30", imagem: "17.webp", premium: true, novo: true, stock: true, poucasUnidades: true },
    { id: "13", titulo: "Petardo Artesanal Grande/Pequeno", desc: "4€ Grande | 2,50€ Pequeno", preco: "2,50 / 4", imagem: "13.webp", premium: true, novo: false, stock: true, poucasUnidades: false },
    { id: "11", titulo: "Mísseis de Cruzeiro", desc: "Caixa 4 UNIDADES", preco: "20", imagem: "11.webp", premium: true, novo: false, stock: true, poucasUnidades: false },
    { id: "7", titulo: "Candelas", desc: "Candelas 12 UNIDADES", preco: "15", imagem: "7.webp", premium: false, novo: false, stock: true, poucasUnidades: true },
    { id: "8", titulo: "Americanos", desc: "100 UNIDADES", preco: "7,50", imagem: "8.webp", premium: false, novo: false, stock: true, poucasUnidades: false },
    { id: "2", titulo: "25 Pk2", desc: "", preco: "6", imagem: "2.webp", premium: false, novo: false, stock: true, poucasUnidades: true },
    { id: "1", titulo: "Traças", desc: "1 UNIDADE", preco: "1", imagem: "1.webp", premium: false, novo: false, stock: true, poucasUnidades: false },

    // --- BOMBINHAS / PETARDOS ESGOTADOS (FIM DA LISTA) ---
    { id: "18", titulo: "50 Super Cebetes (Estalinhos)", desc: "50 UNIDADES", preco: "5", imagem: "18.webp", premium: false, novo: true, stock: false, poucasUnidades: false },
    { id: "10", titulo: "Shovien Color", desc: "12 UNIDADES", preco: "30", imagem: "10.webp", premium: true, novo: false, stock: false, poucasUnidades: false },
    { id: "6", titulo: "Foguete Viagem Lunar", desc: "144 UNIDADES", preco: "20", imagem: "6.webp", premium: false, novo: false, stock: false, poucasUnidades: false },
    { id: "3", titulo: "P2", desc: "Caixa P2 10 UNIDADES", preco: "10", imagem: "3.webp", premium: false, novo: false, stock: false, poucasUnidades: false },
];
