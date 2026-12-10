/* ==========================================================
   DADOS DA LOJA  (RNF04 — manutenção simples)
   Para atualizar o site, edite apenas este arquivo.
   ========================================================== */

const CONFIG = {
  nomeLoja: "Influence",
  // DDI + DDD + número, só dígitos
  telefone: "(16) 99232-7079",
  whatsapp: "5516992327079",
  endereco: "Rua Otone Corrêa, 2386 — Matão/SP",
  horarioLoja: "Segunda a sexta, 9h30 às 19h · Sábado, 9h30 às 15h30",
  horarioRetirada: "Segunda a sexta, 9h30 às 19h · Sábado, 9h30 às 15h30",
  // Cole aqui o link "Incorporar um mapa" do Google Maps (src do iframe). Deixe "" para ocultar.
  mapaEmbed: "",
  instagram: "if_influence"
};

/* Listas dos filtros do catálogo (na ordem em que aparecem) */
const CATEGORIAS = ["Camisetas", "Oversize", "Bermudas", "Calças", "Perfumes", "Boné", "Óculos"];
const OCASIOES = ["Dia a dia", "Casual", "Sair de noite"];

/* status: "Pronta Retirada" ou "Sob Encomenda"
   A cor da peça vai escrita no próprio nome (ex.: "Camiseta Preta").
   corFundo: cor do espaço reservado enquanto a peça não tem foto.
   tamanhos: opcional. Cliente pode adicionar ao carrinho sem escolher. Use [] para peças sem tamanho.
   fotos: lista de caminhos em assets/produtos/ (a primeira é a principal).
   combina: ids de peças que aparecem em "Complete o visual" no carrinho */
const PRODUTOS = [
  {
    id: "camiseta-preta",
    nome: "Camiseta Preta",
    categoria: "Camisetas",
    ocasiao: "Dia a dia",
    preco: 59.9,
    status: "Pronta Retirada",
    tamanhos: ["P", "M", "G", "GG"],
    corFundo: "#1b1b1d",
    fotos: [],
    combina: ["bermuda-bege", "bone-preto"]
  },
  {
    id: "camiseta-branca",
    nome: "Camiseta Branca",
    categoria: "Camisetas",
    ocasiao: "Dia a dia",
    preco: 59.9,
    status: "Pronta Retirada",
    tamanhos: ["P", "M", "G", "GG"],
    corFundo: "#8d8a7f",
    fotos: [],
    combina: ["bermuda-preta", "oculos-preto"]
  },
  {
    id: "oversize-preta",
    nome: "Camiseta Oversize Preta",
    categoria: "Oversize",
    ocasiao: "Sair de noite",
    preco: 89.9,
    status: "Pronta Retirada",
    tamanhos: ["P", "M", "G", "GG"],
    corFundo: "#2a2d33",
    fotos: [],
    combina: ["bermuda-preta", "perfume-amadeirado"]
  },
  {
    id: "oversize-offwhite",
    nome: "Camiseta Oversize Off-white",
    categoria: "Oversize",
    ocasiao: "Casual",
    preco: 89.9,
    status: "Pronta Retirada",
    tamanhos: ["P", "M", "G", "GG"],
    corFundo: "#9a9686",
    fotos: [],
    combina: ["bermuda-bege", "bone-preto"]
  },
  {
    id: "bermuda-bege",
    nome: "Bermuda Bege",
    categoria: "Bermudas",
    ocasiao: "Casual",
    preco: 129.9,
    status: "Sob Encomenda",
    tamanhos: ["38", "40", "42", "44"],
    corFundo: "#b9a98b",
    fotos: [],
    combina: ["oversize-offwhite", "camiseta-preta"]
  },
  {
    id: "bermuda-preta",
    nome: "Bermuda Preta",
    categoria: "Bermudas",
    ocasiao: "Dia a dia",
    preco: 129.9,
    status: "Pronta Retirada",
    tamanhos: ["38", "40", "42", "44"],
    corFundo: "#1b1b1d",
    fotos: [],
    combina: ["camiseta-branca", "oversize-preta"]
  },
  {
    id: "perfume-amadeirado",
    nome: "Perfume Amadeirado 100 ml",
    categoria: "Perfumes",
    ocasiao: "Sair de noite",
    preco: 189.9,
    status: "Pronta Retirada",
    tamanhos: [],
    corFundo: "#6b4a2b",
    fotos: [],
    combina: ["oversize-preta"]
  },
  {
    id: "perfume-fresco",
    nome: "Perfume Fresco 100 ml",
    categoria: "Perfumes",
    ocasiao: "Dia a dia",
    preco: 169.9,
    status: "Sob Encomenda",
    tamanhos: [],
    corFundo: "#3f6b73",
    fotos: [],
    combina: ["camiseta-branca"]
  },
  {
    id: "bone-preto",
    nome: "Boné Preto",
    categoria: "Boné",
    ocasiao: "Dia a dia",
    preco: 79.9,
    status: "Pronta Retirada",
    tamanhos: [],
    corFundo: "#1b1b1d",
    fotos: [],
    combina: ["camiseta-preta", "bermuda-bege"]
  },
  {
    id: "oculos-preto",
    nome: "Óculos de Sol Preto",
    categoria: "Óculos",
    ocasiao: "Casual",
    preco: 99.9,
    status: "Pronta Retirada",
    tamanhos: [],
    corFundo: "#33363b",
    fotos: [],
    combina: ["camiseta-branca", "bone-preto"]
  }
];

/* Reels da loja — vídeos verticais 9:16. Coloque os arquivos em assets/videos/.
   Se o arquivo não existir, o card aparece com um espaço reservado. */
const VIDEOS = [
  { titulo: "Camiseta Oversize", arquivo: "assets/videos/oversize.mp4", poster: "" },
  { titulo: "Bermuda",           arquivo: "assets/videos/bermuda.mp4",  poster: "" },
  { titulo: "Camiseta",          arquivo: "assets/videos/camiseta.mp4", poster: "" }
];

const FAQ = [
  { p: "Como funciona a reserva?", r: "Você escolhe as peças no site, monta o carrinho e envia o pedido de uma vez pelo WhatsApp. A loja confirma a disponibilidade e separa a sacola no seu nome." },
  { p: "Qual o prazo para retirar?", r: "Peças em estoque ficam separadas pelo prazo combinado no WhatsApp. Peças sob encomenda têm o prazo de chegada informado na confirmação." },
  { p: "Posso provar na retirada?", r: "Sim. Você pode provar rapidamente na loja antes de finalizar a retirada." },
  { p: "Como posso pagar?", r: "Pix antecipado, link de pagamento no cartão (com parcelamento) ou presencialmente no balcão, na retirada." },
  { p: "E se o tamanho não servir?", r: "Se precisar trocar, fale com a loja pelo WhatsApp para combinar a melhor opção." },
  { p: "O site pede cadastro ou dados do cartão?", r: "Não. O site não guarda dados bancários nem exige cadastro. As informações do pedido são tratadas direto no WhatsApp da loja." }
];
