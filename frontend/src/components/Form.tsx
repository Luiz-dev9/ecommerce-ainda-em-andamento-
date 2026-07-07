type FormProps = {
  fechar: () => void;
};


export default function Form({ fechar }: FormProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <form className="relative bg-white border-2 p-6 w-[320px] rounded-xl shadow-xl flex flex-col gap-3">
        
        {/* Botão de fechar */}
        <button
          type="button"
          onClick={fechar}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-2xl font-bold"
        >
          ×
        </button>

        <h3 className="text-center text-xl font-semibold mb-2">
          Vamos comprar
        </h3>

        <label>Nome</label>
        <input
          type="text"
          placeholder="Digite seu nome"
          className="border-2 p-2 rounded-full"
        />

        <label>E-mail</label>
        <input
          type="email"
          placeholder="Digite seu e-mail"
          className="border-2 p-2 rounded-full"
        />

        <select className="w-full border p-3 rounded-lg">
          <option>Formas de pagamento </option>
          <option>Cartão de crédito</option>
          <option>Boleto bancário</option>
          <option>Transferência eletrônica</option>
          <option>Pagamento em dinheiro</option>
        </select>

        <button className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition">
          Comprar
        </button>
      </form>
    </div>
  );
}