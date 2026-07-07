import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ZAP from "../components/Zap";
import MenuLateral from "../components/menuLateral";
import Produtos from "../data/Prod";

export default function Painel() {
  const navigate = useNavigate();

  const [busca, setBusca] = useState("");

  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState<string[]>([]);
  const [materiaisSelecionados, setMateriaisSelecionados] = useState<string[]>([]);
  const [precoMax, setPrecoMax] = useState(10000);

  const produtosFiltrados = Produtos.filter((prod) => {
    const bateuBusca = prod.nome
      .toLowerCase()
      .includes(busca.toLowerCase());

    const bateuCategoria =
      categoriasSelecionadas.length === 0 ||
      categoriasSelecionadas.includes(prod.categoria);

    const bateuMaterial =
      materiaisSelecionados.length === 0 ||
      materiaisSelecionados.includes(prod.material);

    const bateuPreco = prod.preco <= precoMax;

    return bateuBusca && bateuCategoria && bateuMaterial && bateuPreco;
  });

  return (
    <div className="max-w-7xl mx-auto p-2 sm:p-6">

      <div className="flex justify-center py-6">
        <h1 className="text-3xl font-bold">Catálogo</h1>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-start">

        {/* MENU */}
        <aside className="w-full md:w-[220px]">
          <MenuLateral
            categoriasSelecionadas={categoriasSelecionadas}
            setCategoriasSelecionadas={setCategoriasSelecionadas}
            materiaisSelecionados={materiaisSelecionados}
            setMateriaisSelecionados={setMateriaisSelecionados}
            precoMax={precoMax}
            setPrecoMax={setPrecoMax}
          />
        </aside>

        {/* PRODUTOS */}
        <main className="flex-1">

          {/* TOPO */}
          <div className="flex justify-between items-center mb-4 border-b pb-3">

            <span className="text-gray-600">
              Mostrando {produtosFiltrados.length} produtos
            </span>

            <input
              type="search"
              placeholder="Buscar produto..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="border px-3 py-1 rounded-lg"
            />
          </div>

          {/* GRID */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

            {produtosFiltrados.map((prod) => (
              <div
                key={prod.id}
                onClick={() => navigate(`/produts/${prod.id}`)}
                className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-xl cursor-pointer transition hover:-translate-y-1"
              >

                <img
                  src={prod.imagemPrincipal}
                  className="w-full aspect-square object-cover"
                />

                <div className="p-3">
                  <h3 className="text-sm font-medium line-clamp-2">
                    {prod.nome}
                  </h3>

                  <p className="text-gray-500 text-xs">
                    {prod.categoria}
                  </p>

                  <p className="font-bold mt-1">
                    {prod.preco.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </p>
                </div>

              </div>
            ))}

          </div>

          {produtosFiltrados.length === 0 && (
            <div className="text-center text-gray-500 mt-10">
              Nenhum produto encontrado.
            </div>
          )}

          <ZAP />
        </main>
      </div>
    </div>
  );
}