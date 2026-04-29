export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-slate-900 pb-12">
          <div className="col-span-1 md:col-span-2">
            <span className="text-xl font-light tracking-widest text-white mb-4 block">
              COOPSTAR<span className="font-bold text-orange-500">EXPRESS</span>
            </span>
            <p className="text-slate-500 font-light max-w-sm">
              Sua parceira de confiança em logística expressa. Agilidade, segurança e tecnologia para que o seu negócio não pare nunca.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-medium text-sm mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm font-light">
              <li><a href="#home" className="text-slate-500 hover:text-orange-400 transition-colors">Início</a></li>
              <li><a href="#sobre" className="text-slate-500 hover:text-orange-400 transition-colors">Quem Somos</a></li>
              <li><a href="#servicos" className="text-slate-500 hover:text-orange-400 transition-colors">Serviços</a></li>
              <li><a href="#contato" className="text-slate-500 hover:text-orange-400 transition-colors">Contato</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-medium text-sm mb-4">Serviços</h4>
            <ul className="space-y-2 text-sm font-light">
              <li className="text-slate-500">Moto Frete</li>
              <li className="text-slate-500">Delivery Express</li>
              <li className="text-slate-500">Rotas Corporativas</li>
              <li className="text-slate-500">Coletas Agendadas</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-slate-600 font-light">
          <p>&copy; {currentYear} Coopstar Express. Todos os direitos reservados.</p>
          <div className="mt-4 md:mt-0 flex items-center">
            <span className="mr-2">Design Minimalista & Tech</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
