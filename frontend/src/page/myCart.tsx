import { useState } from "react";
import { useCart } from "../context/useCart";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const navigate = useNavigate();
  const { carrinho, aumentarQuantidade, diminuirQuantidade } = useCart();
  const [loading, setLoading] = useState(false);

  const total = carrinho.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0,
  );

  function RealizaeComprar() {
    if(carrinho.length === 0 ){
      alert("Não ha produto no carrinho");
      return;
    }
    
    setLoading(true);

    setTimeout(() => {
      navigate("/checkout");
    }, 3000);
  }

  const inforCard = [
    { nome: "produto" },
    { nome: "Preço" },
    { nome: "Quantidade" },
    { nome: "Total" },
  ];

  return (
    <>
      <h3 className="text-center mt-10 mb-5 text-3xl font-bold">
        meu carrinho
      </h3>

      {/* HEADER */}
      <div className="grid grid-cols-4 items-center justify-items-center border-b pb-2 max-w-4xl mx-auto">
        {inforCard.map((info) => (
          <h3 className="font-bold">{info.nome}</h3>
        ))}
      </div>

      {/* ITENS */}
      {carrinho.map((item) => (
        <div
          key={item.id}
          className="grid grid-cols-4 items-center justify-items-center py-4 max-w-4xl mx-auto border-b"
        >
          {/* Produto */}
          <div className="flex items-center gap-4 justify-self-start pl-10">
            <img
              src={item.imagem}
              alt={item.nome}
              className="w-[60px] h-[60px] object-cover"
            />
            <h3>{item.nome}</h3>
          </div>

          {/* Preço unitário */}
          <span>R$ {item.preco.toFixed(2)}</span>

          {/* Quantidade */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => diminuirQuantidade(item.id)}
              className="px-2 py-1 bg-gray-200 rounded"
            >
              -
            </button>

            <span>{item.quantidade}</span>

            <button
              onClick={() => aumentarQuantidade(item.id)}
              className="px-2 py-1 bg-gray-200 rounded"
            >
              +
            </button>
          </div>

          {/* Total do item */}
          <span className="font-bold">
            R$ {(item.preco * item.quantidade).toFixed(2)}
          </span>
        </div>
      ))}

      {/* RESUMO */}
      <div className="mb-3 flex flex-col md:flex-row items-stretch justify-center gap-6 max-w-4xl mx-auto p-4">
        {/* Cupom */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 w-full md:w-[50%] flex flex-col justify-between shadow-sm">
          <h3 className="text-lg font-semibold mb-3">Cupom de desconto</h3>

          <input
            type="text"
            placeholder="Digite o código"
            className="flex-1 px-4 py-2 border rounded-lg"
          />
          <button className="bg-black text-white font-semibold mt-4 p-1.5 rounded-lg border-2 border-black hover:bg-white hover:text-black transition-all duration-300">
            Aplica
          </button>
        </div>

        {/* Resumo */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 w-full md:w-[50%] flex flex-col justify-between shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Resumo do Pedido</h3>

          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Frete</span>
            <span className="text-green-600">Grátis</span>
          </div>

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>

          <button
            onClick={RealizaeComprar}
            className="w-full mt-5 bg-black text-white py-3 rounded-lg hover:bg-blue-500"
          >
            Finalizar Compra
          </button>

          {loading && (
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="w-5 h-5 border-4 border-blue-500 border-t-black rounded-full animate-spin"></div>
              <span>Carregando...</span>
            </div>
          )}

          <button
            onClick={() => navigate("/painel")}
            className="border border-black mt-4 p-2 font-semibold rounded-lg hover:bg-red-500 "
          >
            Continua comprando
          </button>
        </div>
      </div>
    </>
  );
}
