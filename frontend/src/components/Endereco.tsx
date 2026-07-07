import { useState } from "react";

export default function Endereco() {
  const [isNovoCliente, setIsNovoCliente] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        
        {/* BARRA DE ETAPAS */}
        <div className="border-b border-gray-200 bg-gray-50 py-4 px-6">
          <div className="flex justify-center items-center gap-4 md:gap-12 text-xs md:text-sm font-medium tracking-wide uppercase">
            <div className="flex items-center gap-2 text-amber-600 font-semibold border-b-2 border-amber-500 pb-1">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-white text-xs">1</span>
              <span>Identificação</span>
            </div>
            <div className="h-px w-8 md:w-16 bg-gray-200"></div>
            <div className="flex items-center gap-2 text-gray-400">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-300 text-white text-xs">2</span>
              <span>Endereço</span>
            </div>
            <div className="h-px w-8 md:w-16 bg-gray-200"></div>
            <div className="flex items-center gap-2 text-gray-400">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-300 text-white text-xs">3</span>
              <span>Pagamento</span>
            </div>
          </div>
        </div>

        {/* CONTEÚDO PRINCIPAL */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          
          {/* COLUNA 1: OPÇÕES DE ACESSO */}
          <div className="p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-6">Acesso</h2>
            <div className="space-y-3">
              <button 
                onClick={() => setIsNovoCliente(false)}
                className={`w-full text-left p-4 border rounded-md transition ${!isNovoCliente ? "border-2 border-amber-500 bg-amber-50/30 font-semibold" : "border-gray-200 hover:bg-gray-50"}`}
              >
                <span className="block text-sm text-gray-900">Já sou cliente</span>
                <span className="block text-xs text-gray-500 mt-0.5">Acessar com e-mail e senha</span>
              </button>
              <button 
                onClick={() => setIsNovoCliente(true)}
                className={`w-full text-left p-4 border rounded-md transition ${isNovoCliente ? "border-2 border-amber-500 bg-amber-50/30 font-semibold" : "border-gray-200 hover:bg-gray-50"}`}
              >
                <span className="block text-sm text-gray-900">Criar uma conta</span>
                <span className="block text-xs text-gray-500 mt-0.5">Rápido e seguro</span>
              </button>
            </div>
          </div>

          {/* COLUNA 2: FORMULÁRIO DINÂMICO */}
          <div className="p-6 bg-white md:col-span-2 flex flex-col justify-between">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-6">
                {isNovoCliente ? "Dados de Cadastro" : "Identifique-se"}
              </h2>
              
              <form className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {isNovoCliente && (
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Nome Completo</label>
                    <input type="text" placeholder="Seu nome aqui" className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-amber-500" />
                  </div>
                )}
                
                <div className={isNovoCliente ? "sm:col-span-1" : "sm:col-span-2"}>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">E-mail</label>
                  <input type="email" placeholder="seu@email.com" className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-amber-500" />
                </div>

                {isNovoCliente && (
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">CPF</label>
                    <input type="text" placeholder="000.000.000-00" className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-amber-500" />
                  </div>
                )}

                <div className={isNovoCliente ? "sm:col-span-1" : "sm:col-span-2"}>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Senha</label>
                  <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-amber-500" />
                </div>
              </form>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-xs text-gray-400">🔒 Seus dados estão protegidos sob criptografia end-to-end.</span>
              <button className="w-full sm:w-auto bg-black hover:bg-gray-900 text-white text-xs font-bold uppercase tracking-widest py-3 px-8 rounded transition shadow-sm">
                Continuar para Entreg
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}