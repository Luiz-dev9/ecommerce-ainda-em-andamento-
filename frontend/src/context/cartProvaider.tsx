import { useState } from "react";
import type { ReactNode } from "react";
import { CartContext, type ItemCarrinho } from "./cartContext";

type Props = {
  children: ReactNode;
};

export function CartProvider({ children }: Props) {
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);

function adicionarCarrinho(item: ItemCarrinho) {
  setCarrinho((prev) => {
    const existe = prev.find((p) => p.id === item.id);

    if (existe) {
      return prev.map((p) =>
        p.id === item.id
          ? {
              ...p,
              quantidade: p.quantidade + item.quantidade,
            }
          : p
      );
    }

    return [...prev, { ...item }];
  });
}

function aumentarQuantidade(id: number) {
  setCarrinho((prev) =>
    prev.map((item) =>
      item.id === id
        ? { ...item, quantidade: Number(item.quantidade) + 1 }
        : item
    )
  );
}

function diminuirQuantidade(id: number) {
  setCarrinho((prev) =>
    prev
      .map((item) =>
        item.id === id
          ? { ...item, quantidade: item.quantidade - 1 }
          : item
      )
      .filter((item) => item.quantidade > 0)
  );
}

  return (
    <CartContext.Provider
  value={{
    carrinho,
    adicionarCarrinho,
    aumentarQuantidade,
    diminuirQuantidade,
  }}
>
  {children}
</CartContext.Provider>
  );
}