
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { getAIPairingSuggestion } from '../services/geminiService';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose, onAddToCart }) => {
  const [aiTip, setAiTip] = useState<string>('Buscando sugestão de harmonização...');
  const [loadingTip, setLoadingTip] = useState(true);

  useEffect(() => {
    const fetchTip = async () => {
      setLoadingTip(true);
      const tip = await getAIPairingSuggestion(product);
      setAiTip(tip);
      setLoadingTip(false);
    };
    fetchTip();
  }, [product]);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-stone-900/70 backdrop-blur-md" onClick={onClose} />
      <div className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row max-h-[90vh]">
        <button onClick={onClose} className="absolute top-4 right-4 z-20 bg-white/50 hover:bg-white rounded-full p-2 text-stone-800 transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="md:w-1/2 p-6 md:p-10 overflow-y-auto">
          <span className="text-emerald-700 text-xs font-bold uppercase tracking-widest">{product.category}</span>
          <h2 className="text-3xl font-serif font-bold text-stone-900 mt-2 mb-4">{product.name}</h2>
          
          <div className="flex items-center space-x-2 mb-6">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-4 h-4 fill-current ${i < Math.floor(product.rating) ? 'text-amber-500' : 'text-stone-200'}`} viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <span className="text-stone-400 text-sm">({product.reviewsCount} avaliações)</span>
          </div>

          <p className="text-stone-600 leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-stone-50 p-3 rounded-2xl">
              <span className="text-stone-400 text-[10px] uppercase block mb-1">Origem</span>
              <span className="text-stone-900 font-semibold text-sm">{product.origin}</span>
            </div>
            <div className="bg-stone-50 p-3 rounded-2xl">
              <span className="text-stone-400 text-[10px] uppercase block mb-1">Peso aprox.</span>
              <span className="text-stone-900 font-semibold text-sm">{product.weight}</span>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mb-8">
            <div className="flex items-center mb-2">
              <span className="bg-amber-200 text-amber-900 p-1.5 rounded-lg mr-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
              </span>
              <span className="text-amber-900 font-bold text-sm">Dica Especial (IA)</span>
            </div>
            <p className={`text-amber-800 text-sm italic ${loadingTip ? 'animate-pulse' : ''}`}>
              "{aiTip}"
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-stone-100 pt-6">
            <span className="text-3xl font-bold text-stone-900">R$ {product.price.toFixed(2)}</span>
            <button 
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-amber-900/20 active:scale-95"
            >
              Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
