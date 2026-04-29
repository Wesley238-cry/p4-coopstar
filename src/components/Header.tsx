import { Package, MapPin, Phone } from 'lucide-react';

export function Header() {
  return (
    <header className="fixed w-full z-50 glass transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="bg-orange-500 p-1.5 rounded-md shadow-lg shadow-orange-500/20">
              <Package className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-light tracking-widest text-slate-100">COOPSTAR<span className="font-bold text-orange-500">EXPRESS</span></span>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors">Início</a>
            <a href="#sobre" className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors">Quem Somos</a>
            <a href="#servicos" className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors">Serviços</a>
            <a href="#contato" className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors">Contato</a>
          </nav>

          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center text-sm text-slate-300">
              <MapPin className="w-4 h-4 mr-2 text-orange-500" />
              <span>São Paulo, SP</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2 text-orange-500" />
              <span className="font-medium text-slate-100">(11) 5052-3563</span>
            </div>
            <a href="#contato" className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-md font-medium text-sm transition-all duration-300 shadow-lg shadow-orange-500/30">
              Solicitar Coleta
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
