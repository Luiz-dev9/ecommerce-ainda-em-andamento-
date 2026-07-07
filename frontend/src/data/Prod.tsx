const PRODUTOS = [
  {
    id: 1,
    nome: "Anel Solitário Ouro 18k",
    categoria: "Anel",
    material: "Ouro",
    preco: 1299.9,
    descricao: "Clássico anel solitário em ouro amarelo 18k.",
    imagemPrincipal: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80",
    imagensAdicionais: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500&q=80",
      "https://images.unsplash.com/photo-1543294001-f7cbfe92237e?w=500&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80"
    ]
  },
  {
    id: 2,
    nome: "Colar Ponto de Luz",
    categoria: "Colar",
    material: "Diamante",
    preco: 989.9,
    descricao: "Colar delicado com brilho central.",
    imagemPrincipal: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80",
    imagensAdicionais: [
      "https://images.unsplash.com/photo-1611085583191-a3b1a3a355db?w=500&q=80",
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=500&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80"
    ]
  },
  {
    id: 3,
    nome: "Brincos Argola Diamantes",
    categoria: "Brinco",
    material: "Diamante",
    preco: 1799.9,
    descricao: "Argolas cravejadas com diamantes.",
    imagemPrincipal: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=500&q=80",
    imagensAdicionais: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80",
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=500&q=80",
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=500&q=80"
    ]
  },
  {
    id: 4,
    nome: "Anel Aparador Meia Aliança",
    categoria: "Anel",
    material: "Ouro Branco",
    preco: 599.9,
    descricao: "Meia aliança elegante.",
    imagemPrincipal: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500&q=80",
    imagensAdicionais: [
      "https://images.unsplash.com/photo-1543294001-f7cbfe92237e?w=500&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500&q=80"
    ]
  },
  {
    id: 5,
    nome: "Pingente Coração Cravejado",
    categoria: "Colar",
    material: "Prata",
    preco: 749.9,
    descricao: "Pingente romântico.",
    imagemPrincipal: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80",
    imagensAdicionais: [
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=500&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80"
    ]
  },
  {
    id: 6,
    nome: "Pulseira Riviera Premium",
    categoria: "Pulseira",
    material: "Diamante",
    preco: 3299.9,
    descricao: "Pulseira luxuosa com pedras brilhantes.",
    imagemPrincipal: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80",
    imagensAdicionais: [
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=500&q=80",
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=500&q=80",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80"
    ]
  },
  {
    id: 7,
    nome: "Brincos de Pérola Natural",
    categoria: "Brinco",
    material: "Prata",
    preco: 450.0,
    descricao: "Brincos clássicos com pérola natural.",
    imagemPrincipal: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80",
    imagensAdicionais: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=500&q=80",
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=500&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80"
    ]
  },
  {
    id: 8,
    nome: "Aliança Classic 4mm",
    categoria: "Anel",
    material: "Ouro",
    preco: 899.0,
    descricao: "Aliança tradicional polida.",
    imagemPrincipal: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80",
    imagensAdicionais: [
      "https://images.unsplash.com/photo-1543294001-f7cbfe92237e?w=500&q=80",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80"
    ]
  },
  {
    id: 9,
    nome: "Colar Choker Coração",
    categoria: "Colar",
    material: "Prata",
    preco: 620.0,
    descricao: "Choker delicado.",
    imagemPrincipal: "https://images.unsplash.com/photo-1611085583191-a3b1a3a355db?w=500&q=80",
    imagensAdicionais: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80",
      "https://images.unsplash.com/photo-1611085583191-a3b1a3a355db?w=500&q=80"
    ]
  },
  {
    id: 10,
    nome: "Relógio Elegance Gold",
    categoria: "Relógio",
    material: "Ouro Branco",
    preco: 2499.0,
    descricao: "Relógio elegante minimalista.",
    imagemPrincipal: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&q=80",
    imagensAdicionais: [
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=500&q=80",
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&q=80"
    ]
  }
];

export default PRODUTOS;