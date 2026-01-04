
import React, { useState } from 'react';
import { CartItem, PaymentMethod } from '../types';

interface CheckoutProps {
  items: CartItem[];
  onBack: () => void;
  onConfirm: (orderData: any) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ items, onBack, onConfirm }) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.PIX);
  const [address, setAddress] = useState({
    cep: '',
    street: '',
    number: '',
    neighborhood: '',
    complement: '',
    city: 'Araras',
    state: 'SP'
  });

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 7.00;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simples validação de campos obrigatórios
    if (!address.cep || !address.street || !address.number || !address.neighborhood) {
      alert("Por favor, preencha todos os campos obrigatórios do endereço.");
      return;
    }
    onConfirm({ address, paymentMethod, total: total + shipping });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-stone-500 hover:text-amber-600 font-bold mb-8 group transition-colors"
      >
        <div className="bg-white p-2 rounded-full shadow-sm mr-3 group-hover:bg-amber-50 group-hover:text-amber-600 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </div>
        Voltar para as delícias
      </button>

      <div className="flex flex-col lg:flex-row gap-12">
        <form onSubmit={handleSubmit} className="flex-1 space-y-8">
          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100">
            <h2 className="text-2xl font-serif font-black text-stone-900 mb-8 flex items-center">
              <span className="bg-amber-100 text-amber-600 p-2.5 rounded-2xl mr-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
              </span>
              Onde entregamos o trem?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">CEP *</label>
                <input 
                  required
                  type="text" 
                  placeholder="13600-000"
                  className="w-full bg-stone-50 border-2 border-transparent rounded-2xl p-4 focus:bg-white focus:border-amber-400 focus:ring-0 transition-all outline-none"
                  value={address.cep}
                  onChange={e => setAddress({...address, cep: e.target.value})}
                />
              </div>
              
              <div className="md:col-span-4">
                <label className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">Rua / Logradouro *</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-stone-50 border-2 border-transparent rounded-2xl p-4 focus:bg-white focus:border-amber-400 focus:ring-0 transition-all outline-none"
                  value={address.street}
                  onChange={e => setAddress({...address, street: e.target.value})}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">Número *</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-stone-50 border-2 border-transparent rounded-2xl p-4 focus:bg-white focus:border-amber-400 focus:ring-0 transition-all outline-none"
                  value={address.number}
                  onChange={e => setAddress({...address, number: e.target.value})}
                />
              </div>

              <div className="md:col-span-4">
                <label className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">Bairro *</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-stone-50 border-2 border-transparent rounded-2xl p-4 focus:bg-white focus:border-amber-400 focus:ring-0 transition-all outline-none"
                  value={address.neighborhood}
                  onChange={e => setAddress({...address, neighborhood: e.target.value})}
                />
              </div>

              <div className="md:col-span-6">
                <label className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">Complemento / Referência</label>
                <input 
                  type="text" 
                  placeholder="Ex: Apto 12, Próximo ao mercado..."
                  className="w-full bg-stone-50 border-2 border-transparent rounded-2xl p-4 focus:bg-white focus:border-amber-400 focus:ring-0 transition-all outline-none"
                  value={address.complement}
                  onChange={e => setAddress({...address, complement: e.target.value})}
                />
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100">
            <h2 className="text-2xl font-serif font-black text-stone-900 mb-8 flex items-center">
              <span className="bg-emerald-100 text-emerald-600 p-2.5 rounded-2xl mr-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </span>
              Forma de Pagamento
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                type="button"
                onClick={() => setPaymentMethod(PaymentMethod.PIX)}
                className={`flex items-center justify-between p-6 rounded-[2rem] border-2 transition-all text-left ${paymentMethod === PaymentMethod.PIX ? 'border-amber-500 bg-amber-50 shadow-md' : 'border-stone-100 hover:border-stone-200'}`}
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white mr-4 shadow-sm">
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12.448 5.792a1.233 1.233 0 0 0-1.233 1.233V12c0 .68.553 1.233 1.233 1.233h4.975a1.233 1.233 0 1 0 0-2.466H13.68V7.025a1.233 1.233 0 0 0-1.232-1.233zM12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z"/></svg>
                  </div>
                  <div>
                    <p className="font-black text-stone-900 leading-none">PIX</p>
                    <p className="text-[10px] text-stone-500 mt-1 font-bold">PAGUE AGORA</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === PaymentMethod.PIX ? 'border-amber-500' : 'border-stone-200'}`}>
                  {paymentMethod === PaymentMethod.PIX && <div className="w-3 h-3 bg-amber-500 rounded-full" />}
                </div>
              </button>

              <button 
                type="button"
                onClick={() => setPaymentMethod(PaymentMethod.CREDIT_CARD)}
                className={`flex items-center justify-between p-6 rounded-[2rem] border-2 transition-all text-left ${paymentMethod === PaymentMethod.CREDIT_CARD ? 'border-amber-500 bg-amber-50 shadow-md' : 'border-stone-100 hover:border-stone-200'}`}
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-white mr-4 shadow-sm">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                  </div>
                  <div>
                    <p className="font-black text-stone-900 leading-none">Cartão</p>
                    <p className="text-[10px] text-stone-500 mt-1 font-bold">NA ENTREGA</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === PaymentMethod.CREDIT_CARD ? 'border-amber-500' : 'border-stone-200'}`}>
                  {paymentMethod === PaymentMethod.CREDIT_CARD && <div className="w-3 h-3 bg-amber-500 rounded-full" />}
                </div>
              </button>
            </div>

            {paymentMethod === PaymentMethod.PIX && (
              <div className="mt-8 p-6 bg-emerald-50 rounded-[2rem] border-2 border-emerald-100 flex flex-col md:flex-row items-center gap-6">
                <div className="w-32 h-32 bg-white p-3 rounded-2xl shadow-sm border border-emerald-100 flex items-center justify-center shrink-0">
                   <div className="grid grid-cols-4 gap-1 w-full h-full opacity-30">
                      {[...Array(16)].map((_, i) => <div key={i} className="bg-emerald-900 rounded-sm" />)}
                   </div>
                </div>
                <div className="flex-1 w-full">
                  <p className="text-sm font-black text-emerald-800 mb-1">Escaneie ou Copie a Chave</p>
                  <p className="text-xs text-emerald-600 mb-4">Pagamentos via PIX são processados na hora.</p>
                  <div className="flex shadow-sm rounded-xl overflow-hidden border border-emerald-200">
                    <input readOnly value="financeiro@mixdocesequeijos.com.br" className="flex-1 bg-white text-[10px] p-3 focus:outline-none font-mono" />
                    <button type="button" onClick={() => alert('Chave PIX copiada!')} className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 text-xs font-black transition-colors uppercase tracking-widest">Copiar</button>
                  </div>
                </div>
              </div>
            )}
          </section>
        </form>

        <aside className="lg:w-[400px]">
          <div className="lg:sticky lg:top-24 space-y-6">
            <section className="bg-stone-900 text-white p-8 rounded-[3rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500 rounded-full -mr-16 -mt-16 opacity-10" />
              <div className="relative z-10">
                <h2 className="text-2xl font-serif font-black mb-8 border-b border-white/10 pb-4">Resumo do Pedido</h2>
                
                <div className="space-y-4 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                  {items.map(item => (
                    <div key={item.id} className="flex justify-between items-start group">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 bg-white/5 flex-shrink-0">
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-sm font-black group-hover:text-amber-400 transition-colors">{item.name}</p>
                          <p className="text-[10px] text-white/40 uppercase font-bold">{item.quantity}x • {item.weight}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold">R$ {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 pt-6 border-t border-white/10 mb-8">
                  <div className="flex justify-between text-white/50 text-xs font-bold uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span>R$ {total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white/50 text-xs font-bold uppercase tracking-widest">
                    <span>Taxa de Entrega</span>
                    <span>R$ {shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-amber-400 font-serif text-2xl font-black">Total</span>
                    <span className="text-amber-400 text-3xl font-black tracking-tighter">R$ {(total + shipping).toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  onClick={handleSubmit}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-900 py-6 rounded-2xl font-black text-xl transition-all shadow-xl shadow-amber-500/20 active:scale-95 uppercase tracking-tighter"
                >
                  Confirmar Pedido
                </button>
                
                <p className="text-center text-[10px] text-white/30 mt-6 uppercase tracking-[0.2em] font-black">
                  Garantia de Sabor Mix Doces e Queijos
                </p>
              </div>
            </section>

            <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex items-center">
              <div className="w-10 h-10 bg-amber-200 rounded-full flex items-center justify-center mr-4 shrink-0">
                <svg className="w-5 h-5 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-amber-900 text-xs font-black uppercase leading-tight">Entrega Expressa</p>
                <p className="text-amber-700/70 text-[10px] font-bold mt-1">45-60 min em toda Araras</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
