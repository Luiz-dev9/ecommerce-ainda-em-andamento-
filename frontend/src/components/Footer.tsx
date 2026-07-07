export default function Footer() {
  return (
    <footer className="bg-[#002f1f] text-gray-300 font-sans border-t border-[#b39263]/20">
      
      {/* 1. SEÇÃO PRINCIPAL (Links e Newsletter) */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Coluna 1: Sobre a Marca */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-2xl text-[#b39263] font-serif font-bold tracking-widest uppercase">
            Luxuria
          </h2>
          <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm">
            Nossa missão é eternizar os momentos mais preciosos da sua vida com a sofisticação, pureza e o brilho das joias mais exclusivas do mercado.
          </p>
          {/* Redes Sociais */}
          <div className="flex space-x-4 pt-2 text-gray-400">
            <a href="#" className="hover:text-[#b39263] transition-colors">
              <span className="sr-only">Instagram</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="#" className="hover:text-[#b39263] transition-colors">
              <span className="sr-only">Facebook</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
            </a>
          </div>
        </div>

        {/* Coluna 2: Institucional */}
        <div className="space-y-3">
          <h3 className="text-xs font-serif font-bold tracking-widest text-[#b39263] uppercase">
            Institucional
          </h3>
          <ul className="space-y-2 text-xs font-light text-gray-400">
            <li><a href="/sobre" className="hover:text-[#b39263] transition-colors">Nossa História</a></li>
            <li><a href="/lojas" className="hover:text-[#b39263] transition-colors">Nossas Lojas</a></li>
            <li><a href="/trabalhe" className="hover:text-[#b39263] transition-colors">Trabalhe Conosco</a></li>
            <li><a href="/blog" className="hover:text-[#b39263] transition-colors">Blog Luxoria</a></li>
          </ul>
        </div>

        {/* Coluna 3: Ajuda / Suporte */}
        <div className="space-y-3">
          <h3 className="text-xs font-serif font-bold tracking-widest text-[#b39263] uppercase">
            Atendimento
          </h3>
          <ul className="space-y-2 text-xs font-light text-gray-400">
            <li><a href="/faq" className="hover:text-[#b39263] transition-colors">Perguntas Frequentes</a></li>
            <li><a href="/Trocas" className="hover:text-[#b39263] transition-colors">Trocas e Devoluções</a></li>
            <li><a href="/prazos" className="hover:text-[#b39263] transition-colors">Prazos de Entrega</a></li>
            <li><a href="/cuidados" className="hover:text-[#b39263] transition-colors">Cuidados com a Joia</a></li>
          </ul>
        </div>

        {/* Coluna 4: Newsletter */}
        <div className="space-y-3">
          <h3 className="text-xs font-serif font-bold tracking-widest text-[#b39263] uppercase">
            Novidades
          </h3>
          <p className="text-xs text-gray-400 font-light leading-snug">
            Inscreva-se para receber lançamentos e convites exclusivos.
          </p>
          <form className="flex flex-col space-y-2 pt-1" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Seu e-mail" 
              className="bg-[#002216] border border-[#b39263]/30 text-white placeholder-gray-500 text-xs px-3 py-2.5 rounded-none focus:outline-none focus:border-[#b39263] transition-colors"
            />
            <button className="bg-[#b39263] text-white text-[10px] tracking-widest uppercase font-medium py-2.5 transition-all hover:bg-[#a18155]">
              Enviar
            </button>
          </form>
        </div>

      </div>

      {/* 2. LINHA DIVISÓRIA SUTIL */}
      <div className="border-t border-[#b39263]/10 max-w-7xl mx-auto"></div>

      {/* 3. SEÇÃO INFERIOR (Formas de pagamento e Copyright) */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left text-[11px] text-gray-400 font-light">
        
        {/* Direitos Autorais e Políticas */}
        <div className="space-y-2">
          <p>© {new Date().getFullYear()} Luxoria Joias. Todos os direitos reservados.</p>
          <div className="flex justify-center md:justify-start space-x-4 text-gray-500">
            <a href="/privacidade" className="hover:text-[#b39263] transition-colors">Políticas de Privacidade</a>
            <a href="/termos" className="hover:text-[#b39263] transition-colors">Termos de Uso</a>
          </div>
        </div>

        {/* Métodos de Pagamento e Selos Simbolizados (Formatado de forma limpa) */}
        <div className="flex flex-col items-center md:items-end space-y-2">
          <span className="text-[10px] tracking-wider text-gray-500 uppercase font-medium">Formas de Pagamento</span>
          <div className="flex gap-2 text-gray-400">
            {/* Cartão de Crédito Simbolizado */}
            <span className="bg-[#002216] px-2 py-1 rounded text-[10px] border border-[#b39263]/10 tracking-wider">VISA</span>
            <span className="bg-[#002216] px-2 py-1 rounded text-[10px] border border-[#b39263]/10 tracking-wider">MASTERCARD</span>
            <span className="bg-[#002216] px-2 py-1 rounded text-[10px] border border-[#b39263]/10 tracking-wider">AMEX</span>
            <span className="bg-[#002216] px-2 py-1 rounded text-[10px] border border-[#b39263]/10 tracking-wider font-bold text-[#b39263]">PIX</span>
          </div>
        </div>

      </div>
    </footer>
  );
}