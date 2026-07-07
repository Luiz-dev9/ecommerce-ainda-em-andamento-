import { useState } from "react";
import Cart from "./Cart";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const navigate = useNavigate();
  const nav = [
    { name: "Início", href: "/" },
    { name: "Joias", href: "/joias" },
    { name: "Coleções", href: "/colecoes" },
    { name: "Sobre Nós", href: "/sobre" },
    { name: "Contato", href: "/contato" },
  ];

  return (
    <header className="bg-black border-b border-[#b39263]/20 px-6 py-4 relative z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* 1. Botão do Menu Hambúrguer (Aparece apenas em celular/tablet) */}
        <button
          className="text-white md:hidden hover:text-[#b39263] transition-colors"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          {menuAberto ? (
            // Ícone de X (Fechar)
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          ) : (
            // Ícone de Menu (Hambúrguer)
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>

        {/* 2. Logo da Marca */}
        <h1 className="text-xl md:text-2xl text-[#b39263] font-serif font-bold tracking-widest uppercase">
          Luxuria
        </h1>

        {/* 3. Navegação Desktop (Escondida no mobile) */}
        <nav className="hidden md:flex items-center space-x-8">
          {nav.map((item, index) => (
            <a
              key={index}
              className="text-xs tracking-widest text-gray-200 hover:text-[#b39263] font-medium uppercase transition-colors"
              href={item.href}
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* 4. Ícones da Direita (Pesquisa, Perfil, Carrinho) */}
        <div className="flex items-center space-x-4 text-white">
          {/* Lupa */}
          <button className="hover:text-[#b39263] transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
            </svg>
          </button>
          
          {/* Perfil */}
          <button onClick={() => navigate("/painel")} className="hover:text-[#b39263] transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
          </button>

          {/* Carrinho */}
          <Cart/>
        </div>
      </div>

      {/* 5. Menu Lateral Mobile (Aparece deslizando do topo/lateral quando 'menuAberto' for true) */}
      <div
        className={`absolute top-full left-0 w-full bg-[#002f1f] border-b border-[#b39263]/20 md:hidden transition-all duration-300 ease-in-out ${
          menuAberto ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav className="flex flex-col p-6 space-y-4">
          {nav.map((item, index) => (
            <a
              key={index}
              className="text-sm tracking-widest text-gray-200 hover:text-[#b39263] uppercase font-medium transition-colors py-2 border-b border-[#b39263]/10"
              href={item.href}
              onClick={() => setMenuAberto(false)} // Fecha o menu ao clicar em um link
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}