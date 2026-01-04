
import React from 'react';
import { CartItem } from '../types';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity, onCheckout }) => {
  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md transform transition ease-in-out duration-500">
          <div className="h-full flex flex-col bg-white shadow-2xl rounded-l-[3rem] overflow-hidden">
            {/* Header */}
            <div className="px-8 pt-8 pb-6 border-b border-stone-50 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-serif font-black text-stone-900">Seu Carrinho</h2>
                <p className="text-xs text-stone-400 font-bold uppercase tracking-widest mt-1">
                  {items.length === 1 ? '1 item selecionado' : `${items.length} itens selecionados`}
                </p>
              </div>
              <button 
                onClick={onClose} 
                className="p-3 bg-stone-50 hover:bg-stone-100 rounded-2xl text-stone-400 hover:text-stone-900 transition-all active:scale-90"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-8 py-6 custom-scrollbar">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="bg-amber-50 rounded-[2.5rem] w-32 h-32 flex items-center justify-center mb-6">
                    <svg className="w-16 h-16 text-amber-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">Vazio por aqui!</h3>
                  <p className="text-stone-500 text-sm mb-8">Parece que você ainda não escolheu nenhum trem bão hoje.</p>
                  <button 
                    onClick={onClose} 
                    className="bg-stone-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-stone-800 transition-all active:scale-95 shadow-xl"
                  >
                    Começar a Comprar
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className="flex-shrink-0 w-24 h-24 bg-stone-50 border border-stone-100 rounded-2xl overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-serif font-bold text-stone-900 leading-tight">{item.name}</h3>
                          <button 
                            onClick={() => onRemove(item.id)} 
                            className="text-stone-300 hover:text-red-500 transition-colors p-1"
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </div>
                        <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-3">{item.weight}</p>
                        <div className="flex items-center justify-between mt-auto">
                          <div className="flex items-center bg-stone-100 rounded-xl p-1">
                            <button 
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="w-8 h-8 flex items-center justify-center bg-white rounded-lg text-stone-500 hover:text-amber-600 shadow-sm active:scale-75 transition-all"
                            >-</button>
                            <span className="w-10 text-center text-xs font-black text-stone-900">{item.quantity}</span>
                            <button 
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="w-8 h-8 flex items-center justify-center bg-white rounded-lg text-stone-500 hover:text-amber-600 shadow-sm active:scale-75 transition-all"
                            >+</button>
                          </div>
                          <span className="font-black text-stone-900">R$ {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="bg-stone-50 p-8 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-stone-500 text-xs font-bold uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span>R$ {total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-serif font-black text-stone-900">Total estimado</span>
                    <span className="text-2xl font-black text-amber-600 tracking-tighter">R$ {total.toFixed(2)}</span>
                  </div>
                </div>
                
                <button
                  onClick={onCheckout}
                  className="w-full flex justify-center items-center py-5 rounded-[2rem] shadow-xl text-lg font-black text-white bg-amber-800 hover:bg-amber-900 transition-all active:scale-95 transform hover:-translate-y-1"
                >
                  Finalizar Compra
                </button>
                
                <p className="text-center text-[10px] text-stone-400 font-bold uppercase tracking-widest">
                  Entrega rápida em toda Araras
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartModal;
