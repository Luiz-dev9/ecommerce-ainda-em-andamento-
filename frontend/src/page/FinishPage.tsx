import API from "../service/API";
import { useCart } from "../context/useCart";
import Endereco from "../components/Endereco";
import IdentificacaoStep from "../components/indentificacao";
import { useState } from "react";
export default function CheckoutPage() {
  const { carrinho } = useCart();
  const [escolherFormaPagamento, setPagamento] = useState();

  const formasPagamento = [
    { id: 1, pagamento: "Pix" },
    { id: 2, pagamento: "Cartão de Crédito" },
    { id: 3, pagamento: "Boleto" },
  ];

  return (
    <>

      <IdentificacaoStep/>

      <section className="flex gap-4 justify-center mt-6 mb-4 border-2">
        {/**formas de paamento */}
        <div className="mt-4">
          <h3 className="font-semibold mb-3">Formas de pagamento</h3>

          <div className="flex flex-col gap-3">
            {formasPagamento.map((paga) => (
              <div
                key={paga.id}
                className="border rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-100"
              >
                {paga.pagamento}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3>Formas de pagamento</h3>
        </div>

        <div>
          <h3>Formas de pagamento</h3>
        </div>
      </section>
    </>
  );
}
