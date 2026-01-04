
import React, { useState, useEffect, useMemo } from 'react';
import { Category, Product, CartItem } from './types';
import { PRODUCTS } from './constants';
import { getMineiroWelcome } from './services/geminiService';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartModal from './components/CartModal';
import Footer from './components/Footer';
import Checkout from './components/Checkout';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'checkout'>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todos'>('Todos');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState('O legítimo sabor mineiro direto na sua mesa.');

  useEffect(() => {
    const fetchWelcome = async () => {
      const msg = await getMineiroWelcome();
      setWelcomeMessage(msg);
    };
    fetchWelcome();
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleGoToCheckout = () => {
    if (cart.length === 0) {
      alert("Seu carrinho está vazio!");
      return;
    }
    setIsCartOpen(false);
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmOrder = (orderData: any) => {
    alert(`Ô trem bão! Pedido confirmado na Mix Doces e Queijos. O motoboy já está saindo para entregar em ${orderData.address.street}!`);
    setCart([]);
    setView('home');
    setSearchQuery('');
    setSelectedCategory('Todos');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 selection:bg-amber-200 selection:text-amber-900">
      <Navbar 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onSearch={setSearchQuery}
        onHomeClick={() => {
          setView('home');
          setSelectedCategory('Todos');
          setSearchQuery('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="flex-grow">
        {view === 'home' ? (
          <>
            {/* Hero Section */}
            <section className="relative h-[550px] flex items-center justify-center text-center px-4 overflow-hidden">
              {/* Fundo Amarelo/Âmbar */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600" />
              
              {/* Textura */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]" />
              
              {/* Moldura decorativa */}
              <div className="absolute inset-8 border-2 border-white/20 pointer-events-none rounded-[3rem]" />

              <div className="relative z-10 max-w-4xl">
                {/* Logo Mix */}
                <div className="flex justify-center mb-10">
                  <div className="relative group">
                    <div className="absolute -inset-2 bg-white rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                    <div className="relative bg-red-600 px-10 py-5 rounded-3xl border-4 border-red-700 shadow-2xl transform group-hover:rotate-2 group-hover:scale-110 transition-all duration-500">
                       <div className="flex flex-col items-center">
                          <div className="text-amber-400 mb-2">
                            <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                              <path d="M5 16L3 5L8.5 10L12 4L15.5 10L21 5L19 16H5M19 19c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
                            </svg>
                          </div>
                          <span className="text-white font-serif text-6xl font-black italic tracking-tighter drop-shadow-lg">Mix</span>
                          <span className="text-amber-400 font-black uppercase text-[12px] tracking-[0.4em] -mt-2">Doces e Queijos</span>
                       </div>
                    </div>
                  </div>
                </div>

                {/* Slogan */}
                <h1 className="text-5xl md:text-7xl font-serif font-black text-white mb-8 drop-shadow-[0_8px_16px_rgba(0,0,0,0.3)] leading-[1.1] tracking-tight">
                  O legítimo sabor mineiro <br/> <span className="text-amber-900/30">direto na sua mesa</span>
                </h1>
                
                <div className="bg-stone-900/15 backdrop-blur-md px-10 py-5 rounded-[2.5rem] border border-white/30 inline-block shadow-2xl">
                  <p className="text-stone-900 text-lg md:text-xl font-bold tracking-tight italic">
                    "{welcomeMessage}"
                  </p>
                </div>
              </div>
            </section>

            {/* Categories Navigation */}
            <div className="sticky top-16 z-[45] bg-white/95 backdrop-blur-md shadow-lg border-b border-stone-100 overflow-x-auto no-scrollbar">
              <div className="max-w-7xl mx-auto px-4 py-5 flex space-x-3">
                <button
                  onClick={() => setSelectedCategory('Todos')}
                  className={`whitespace-nowrap px-8 py-3 rounded-2xl text-[10px] font-black transition-all uppercase tracking-[0.2em] shadow-sm ${
                    selectedCategory === 'Todos' ? 'bg-amber-600 text-white shadow-amber-500/20 ring-4 ring-amber-100' : 'bg-stone-100 text-stone-400 hover:bg-stone-200'
                  }`}
                >
                  Todos
                </button>
                {Object.values(Category).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`whitespace-nowrap px-8 py-3 rounded-2xl text-[10px] font-black transition-all uppercase tracking-[0.2em] shadow-sm ${
                      selectedCategory === cat ? 'bg-amber-600 text-white shadow-amber-500/20 ring-4 ring-amber-100' : 'bg-stone-100 text-stone-400 hover:bg-stone-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Grid */}
            <div className="max-w-7xl mx-auto px-4 py-16">
              <div className="flex items-center space-x-6 mb-12">
                <div className="h-px bg-stone-200 flex-grow" />
                <h2 className="text-stone-400 font-black uppercase tracking-[0.4em] text-[10px]">Sugestões de Hoje</h2>
                <div className="h-px bg-stone-200 flex-grow" />
              </div>
              
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                  {filteredProducts.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAddToCart={addToCart}
                      onViewDetails={setSelectedProduct}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-32 bg-white rounded-[3rem] border-4 border-dashed border-stone-100 shadow-inner">
                  <div className="text-amber-200 mb-6 flex justify-center">
                    <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <p className="text-stone-400 text-xl font-serif italic">Nenhum produto encontrado. <br/> Busque por outro trem!</p>
                  <button 
                    onClick={() => {setSearchQuery(''); setSelectedCategory('Todos')}}
                    className="mt-8 text-amber-600 font-black uppercase text-xs tracking-widest hover:underline"
                  >
                    Ver tudo o que tem na loja
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <Checkout 
            items={cart} 
            onBack={() => setView('home')} 
            onConfirm={handleConfirmOrder} 
          />
        )}
      </main>

      <Footer />

      <CartModal 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onCheckout={handleGoToCheckout}
      />

      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
};

export default App;
