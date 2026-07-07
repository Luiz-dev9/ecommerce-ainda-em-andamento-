import { useState } from "react";
import Endereco from "./Endereco";
export default function IdentificacaoStep() {
  const [isNovoCliente, setIsNovoCliente] = useState(false);
  const [pagina,setpagina] = useState("identificacao");


  return (
    <div className="min-h-screen bg-slate-50/50 py-12 px-4 sm:px-6 lg:px-8 font-sans antialiased text-slate-600">
  <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
    
    {/* BARRA DE ETAPAS */}
    <div className="border-b border-slate-100 bg-slate-50/40 py-5 px-8">
      <div className="flex justify-center items-center gap-3 md:gap-10 text-xs font-semibold tracking-wider uppercase">
        <div className="flex items-center gap-2.5 text-amber-600">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-white text-[11px] font-bold shadow-sm shadow-amber-500/20">
            1
          </span>
          <span>Identificação</span>
        </div>
        <div className="h-[2px] w-12 md:w-20 bg-slate-200 rounded-full"></div>
        <div className="flex items-center gap-2.5 text-slate-400">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-500 text-[11px] font-bold">
            2
          </span>
          <span>Endereço</span>
        </div>
        <div className="h-[2px] w-12 md:w-20 bg-slate-200 rounded-full"></div>
        <div className="flex items-center gap-2.5 text-slate-400">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-500 text-[11px] font-bold">
            3
          </span>
          <span>Pagamento</span>
        </div>
      </div>
    </div>

    {/* CONTEÚDO PRINCIPAL */}
    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
      
      {/* COLUNA 1: OPÇÕES DE ACESSO */}
      <div className="p-8 bg-slate-50/30">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
          Forma de Acesso
        </h2>
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setIsNovoCliente(false)}
            className={`w-full text-left p-4 rounded-xl border transition-all duration-200 relative overflow-hidden ${
              !isNovoCliente
                ? "border-amber-500 bg-white shadow-md shadow-amber-500/5 ring-1 ring-amber-500"
                : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <span className={`block text-sm font-semibold ${!isNovoCliente ? "text-slate-900" : "text-slate-700"}`}>
                  Já sou cliente
                </span>
                <span className="block text-xs text-slate-400 mt-1 leading-relaxed">
                  Acesse sua conta com e-mail e senha cadastrados.
                </span>
              </div>
              {!isNovoCliente && (
                <span className="h-2 w-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
              )}
            </div>
          </button>

          <button
            type="button"
            onClick={() => setIsNovoCliente(true)}
            className={`w-full text-left p-4 rounded-xl border transition-all duration-200 relative overflow-hidden ${
              isNovoCliente
                ? "border-amber-500 bg-white shadow-md shadow-amber-500/5 ring-1 ring-amber-500"
                : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <span className={`block text-sm font-semibold ${isNovoCliente ? "text-slate-900" : "text-slate-700"}`}>
                  Criar uma conta
                </span>
                <span className="block text-xs text-slate-400 mt-1 leading-relaxed">
                  Seu primeiro acesso? Cadastre-se rápido em poucos segundos.
                </span>
              </div>
              {isNovoCliente && (
                <span className="h-2 w-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
              )}
            </div>
          </button>
        </div>
      </div>

      {/* COLUNA 2: FORMULÁRIO DINÂMICO */}
      <div className="p-8 bg-white md:col-span-2 flex flex-col justify-between">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
            {isNovoCliente ? "Dados de Cadastro" : "Insira suas Credenciais"}
          </h2>

          <form className="grid grid-cols-1 gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
            {isNovoCliente && (
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Nome Completo
                </label>
                <input
                  type="text"
                  placeholder="Ex: João Silva Santos"
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 transition focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
                />
              </div>
            )}

            <div className={isNovoCliente ? "sm:col-span-1" : "sm:col-span-2"}>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                E-mail
              </label>
              <input
                type="email"
                placeholder="seu@email.com"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 transition focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
              />
            </div>

            {isNovoCliente && (
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  CPF
                </label>
                <input
                  type="text"
                  placeholder="000.000.000-00"
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 transition focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
                />
              </div>
            )}

            <div className={isNovoCliente ? "sm:col-span-1" : "sm:col-span-2"}>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Senha
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 transition focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
              />
            </div>

            {/* --- ÁREA DOS BOTÕES --- */}
            <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3 mt-6 pt-4 border-t border-slate-100">
              {isNovoCliente && (
                <button
                  type="button"
                  className="w-full sm:w-auto px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-sm transition active:scale-[0.99]"
                >
                  Apenas Criar Conta
                </button>
              )}

              <button
                onClick={() => setpagina("home")}
                className="w-full flex-1 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-sm shadow-md shadow-slate-900/10 transition active:scale-[0.99] text-center"
              >
                Seguir com o Pagamento
              </button>
            </div>
          </form>
          
        </div>
      </div>
    </div>
  </div>
</div>
  );
}
