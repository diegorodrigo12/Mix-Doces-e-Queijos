
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-100 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h2 className="font-serif text-3xl font-bold text-amber-400 mb-6 italic">Mix Doces e Queijos</h2>
          <p className="text-stone-400 text-sm leading-relaxed mb-8">
            O autêntico sabor das montanhas mineiras agora batendo à sua porta em Araras através da Mix Doces e Queijos. Selecionamos cada produto com o carinho de quem prepara a mesa para a própria família.
          </p>
          <div className="flex space-x-5">
            <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-amber-500 hover:text-stone-900 transition-all">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-amber-500 hover:text-stone-900 transition-all">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
          </div>
        </div>
        
        <div>
          <h3 className="text-white font-bold mb-6 text-lg">Nosso Cantinho em Araras</h3>
          <ul className="text-stone-400 text-sm space-y-4">
            <li className="flex items-start group cursor-default">
              <svg className="w-6 h-6 text-amber-500 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              <span>Rua Júlio Mesquita, Centro<br/><strong className="text-stone-300">Araras, SP</strong> - 13600-000</span>
            </li>
            <li className="flex items-center">
              <svg className="w-6 h-6 text-amber-500 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1.01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <span>(19) 99888-7766</span>
            </li>
            <li className="flex items-center">
              <svg className="w-6 h-6 text-amber-500 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <span>Ter - Dom: 09:00 às 20:00</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-6 text-lg">Pagamento</h3>
          <div className="flex flex-wrap gap-2 mb-8">
            {['PIX', 'VISA', 'MASTER', 'ELO'].map(card => (
              <div key={card} className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-[11px] font-black text-amber-500">{card}</div>
            ))}
          </div>
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-2xl flex items-center shadow-lg shadow-emerald-500/5">
            <svg className="w-10 h-10 text-emerald-500 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            <div>
              <p className="text-emerald-500 text-xs font-black uppercase tracking-widest">Compra Protegida</p>
              <p className="text-emerald-500/60 text-[10px]">Sua satisfação é o nosso compromisso.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center">
        <p className="text-stone-600 text-xs font-medium">© 2024 Mix Doces e Queijos - Araras/SP. Trem bão demais da conta!</p>
      </div>
    </footer>
  );
};

export default Footer;
