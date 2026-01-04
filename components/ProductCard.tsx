
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onViewDetails }) => {
  return (
    <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(245,158,11,0.15)] transition-all duration-500 group border border-stone-100 flex flex-col h-full transform hover:-translate-y-2">
      <div 
        className="relative h-56 sm:h-72 cursor-pointer overflow-hidden"
        onClick={() => onViewDetails(product)}
      >
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {product.isBestseller && (
          <div className="absolute top-4 left-4 bg-amber-500 text-stone-900 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-xl">
            TOP VENDAS
          </div>
        )}
        
        <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur rounded-2xl text-stone-400 hover:text-red-500 transition-all shadow-lg active:scale-75">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
          </svg>
        </button>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] font-black text-amber-600 uppercase tracking-[0.2em]">{product.category}</span>
          <div className="flex items-center bg-stone-50 px-2 py-1 rounded-lg text-amber-500 text-xs font-bold">
            <svg className="w-3 h-3 fill-current mr-1" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            <span>{product.rating}</span>
          </div>
        </div>
        
        <h3 className="font-serif text-xl font-black text-stone-900 leading-tight mb-2 group-hover:text-amber-600 transition-colors" onClick={() => onViewDetails(product)}>
          {product.name}
        </h3>
        
        <p className="text-stone-500 text-xs line-clamp-2 mb-6 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-auto pt-4 border-t border-stone-50 flex items-center justify-between">
          <div>
            <span className="text-stone-400 text-[10px] font-bold block mb-1">{product.weight}</span>
            <span className="text-2xl font-black text-stone-900">R$ {product.price.toFixed(2)}</span>
          </div>
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-amber-500 hover:bg-amber-400 text-stone-900 px-4 py-4 rounded-2xl transition-all shadow-lg shadow-amber-500/20 active:scale-90"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
