import PRODUTOS from "../data/Prod";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
//import API from "../service/API";
import Form from "../components/Form";
import { useCart } from "../context/useCart";
import { FiTruck, FiShield, FiGift } from "react-icons/fi";
import { LuDiamond } from "react-icons/lu";

export default function Produts() {
  const { id } = useParams();
  const [quantidade, setQuantidade] = useState(1);
  const produto = PRODUTOS.find((p) => p.id === Number(id));
  const [mostrarForm, setForm] = useState(false);

  const navigate = useNavigate();
  const { adicionarCarrinho } = useCart();

  function AdicionaCarrinho() {
    if (!produto) return;

    adicionarCarrinho({
      id: produto.id,
      nome: produto.nome,
      preco: Number(produto.preco),
      imagem: produto.imagemPrincipal,
      quantidade: quantidade,
    });

    alert("Produto adicionado ao carrinho com sucesso!");
    navigate("/carrinho");
  }

  if (!produto) {
    return <h3>Produto não encontrado</h3>;
  }

  function aumentarQuantidade() {
    setQuantidade((prev) => prev + 1);
  }

  function diminuirQuantidade() {
    if (quantidade > 1) {
      setQuantidade((prev) => prev - 1);
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[90px_600px_380px] gap-8">
        {/* Miniaturas */}
        <div className="flex lg:flex-col gap-3">
          {produto.imagensAdicionais.map((img, index) => (
            <button
              key={index}
              className="border rounded-md overflow-hidden hover:border-yellow-600 transition"
            >
              <img src={img} className="w-16 h-16 object-cover" />
            </button>
          ))}
        </div>

        {/* Imagem */}
        <div className="flex justify-center">
          <img
            src={produto.imagemPrincipal}
            className="w-full rounded-md object-cover"
          />
        </div>

        {/* Informações */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-serif">{produto.nome}</h1>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-yellow-500">★★★★★</span>
            <span className="text-gray-500 text-sm">(120 avaliações)</span>
          </div>

          <h2 className="text-4xl font-semibold mt-4">
            R$ {(produto.preco * quantidade).toFixed(2)}
          </h2>

          <p className="text-gray-500 mt-1">
            ou 10x de R$
            {((produto.preco * quantidade) / 10).toFixed(2)}
            sem juros
          </p>

          <div className="mt-8">
            <label className="font-medium">Tamanho</label>

            <select className="w-full mt-2 border p-3 rounded">
              <option>Selecione o tamanho</option>
              <option>14</option>
              <option>16</option>
              <option>18</option>
              <option>20</option>
            </select>
          </div>

          <div className="mt-8">
            <p className="font-medium mb-3">Quantidade</p>

            <div className="flex items-center gap-2">
              <button onClick={diminuirQuantidade} className="w-10 h-10 border">
                -
              </button>

              <span className="w-10 text-center">{quantidade}</span>

              <button onClick={aumentarQuantidade} className="w-10 h-10 border">
                +
              </button>
            </div>
          </div>

          <button
            onClick={AdicionaCarrinho}
            className="mt-8 bg-black text-white py-4 uppercase tracking-wider hover:bg-neutral-800 transition"
          >
            Adicionar ao carrinho
          </button>

          <button
            onClick={() => setForm(true)}
            className="mt-3 border py-4 uppercase hover:bg-gray-100 transition"
          >
            ♡ compre agora
          </button>

          {mostrarForm && <Form fechar={() => setForm(false)} />}
        </div>
      </div>

      <section className="max-w-6xl mx-auto mt-16 px-4">
        {/* Benefícios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b pb-8">
          <div className="flex items-center gap-4">
            <FiTruck size={35} className="text-gray-700" />
            <div>
              <h3 className="font-semibold">Frete grátis</h3>
              <p className="text-sm text-gray-500">Para todo o Brasil</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <FiShield size={35} className="text-gray-700" />
            <div>
              <h3 className="font-semibold">Garantia vitalícia</h3>
              <p className="text-sm text-gray-500">Em todas as joias</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <FiGift size={35} className="text-gray-700" />
            <div>
              <h3 className="font-semibold">Embalagem especial</h3>
              <p className="text-sm text-gray-500">Para presente</p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="flex gap-8 border-b py-4 text-sm uppercase tracking-wide">
          <button className="font-semibold border-b-2 border-black pb-2">
            Descrição
          </button>

          <button className="text-gray-500 hover:text-black">
            Especificações
          </button>

          <button className="text-gray-500 hover:text-black">
            Avaliações (126)
          </button>
        </div>

        {/* Conteúdo */}
        <div className="grid md:grid-cols-[2fr_1fr] gap-10 py-8">
          <div>
            <p className="leading-8 text-gray-700">{produto.descricao}</p>

            <ul className="mt-6 space-y-3 text-gray-700">
              <li>• Ouro 18K</li>
              <li>• Diamante 20 pontos</li>
              <li>• Peso médio: 1,40g</li>
              <li>• Acompanha certificado de garantia</li>
            </ul>
          </div>

          {/* Lado direito */}
          <div className="flex flex-col items-center justify-center border rounded-xl p-8">
            <LuDiamond size={70} className="text-gray-700" />

            <h3 className="mt-4 font-bold text-lg">DIAMANTE</h3>

            <p className="text-gray-600">20 PONTOS</p>
          </div>
        </div>

        {/* Título */}
        <div className="border-t pt-8">
          <h2 className="text-center text-xl font-semibold tracking-widest">
            PRODUTOS RELACIONADOS
          </h2>
        </div>
      </section>
    </section>
  );
}
