
type Props = {
  categoriasSelecionadas: string[];
  setCategoriasSelecionadas: React.Dispatch<React.SetStateAction<string[]>>;

  materiaisSelecionados: string[];
  setMateriaisSelecionados: React.Dispatch<React.SetStateAction<string[]>>;

  precoMax: number;
  setPrecoMax: React.Dispatch<React.SetStateAction<number>>;
};

const categorias = ["Anel", "Brinco", "Colar", "Pulseira", "Relógio"];
const materiais = ["Ouro", "Prata", "Ouro Branco", "Diamante"];

export default function MenuLateral({
  categoriasSelecionadas,
  setCategoriasSelecionadas,
  materiaisSelecionados,
  setMateriaisSelecionados,
  precoMax,
  setPrecoMax,
}: Props) {

  return (
    <section className="bg-gray-100 p-4 rounded-xl">

      {/* CATEGORIAS */}
      <h3 className="font-bold mb-2">Categorias</h3>

      <div className="flex flex-col gap-2 text-sm">
        {categorias.map((cat) => (
          <label key={cat} className="flex items-center gap-2">

            <input
              type="checkbox"
              checked={categoriasSelecionadas.includes(cat)}
              onChange={(e) => {
                if (e.target.checked) {
                  setCategoriasSelecionadas([...categoriasSelecionadas, cat]);
                } else {
                  setCategoriasSelecionadas(
                    categoriasSelecionadas.filter((c) => c !== cat)
                  );
                }
              }}
            />

            {cat}
          </label>
        ))}
      </div>

      {/* MATERIAIS */}
      <h3 className="font-bold mt-4">Materiais</h3>

      <div className="flex flex-col gap-2 text-sm">

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={materiaisSelecionados.length === 0}
            onChange={() => setMateriaisSelecionados([])}
          />
          Todos
        </label>

        {materiais.map((mat) => (
          <label key={mat} className="flex items-center gap-2">

            <input
              type="checkbox"
              checked={materiaisSelecionados.includes(mat)}
              onChange={(e) => {
                if (e.target.checked) {
                  setMateriaisSelecionados([...materiaisSelecionados, mat]);
                } else {
                  setMateriaisSelecionados(
                    materiaisSelecionados.filter((m) => m !== mat)
                  );
                }
              }}
            />

            {mat}
          </label>
        ))}
      </div>

      {/* PREÇO */}
      <h3 className="font-bold mt-4">Preço</h3>

      <input
        type="range"
        min="0"
        max="10000"
        value={precoMax}
        onChange={(e) => setPrecoMax(Number(e.target.value))}
        className="w-full"
      />

      <div className="text-xs text-gray-600 mt-1">
        Até R$ {precoMax.toLocaleString("pt-BR")}
      </div>

    </section>
  );
}