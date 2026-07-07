import { createContext } from "react";

export type ItemCarrinho = {
  id: number;
  nome: string;
  preco: number;
  imagem: string;
  quantidade: number;
};

export type CartContextType = {
  carrinho: ItemCarrinho[];
  adicionarCarrinho: (item: ItemCarrinho) => void;
  aumentarQuantidade: (id: number) => void;
  diminuirQuantidade: (id: number) => void;
};

export const CartContext = createContext<CartContextType | undefined>(undefined);