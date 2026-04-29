import { motion } from 'framer-motion';
import { ArrowRight, Clock, ShieldCheck, Zap } from 'lucide-react';
import heroBg from '../assets/hero-bg.png';

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Entregador Coopstar Express" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/80"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 border border-orange-500/30 text-orange-400 text-xs tracking-widest uppercase mb-6 backdrop-blur-sm rounded-sm">
              Logística Expressa
            </span>
            <h1 className="text-4xl md:text-6xl font-light text-white leading-tight mb-6 tracking-tight">
              Velocidade para o <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-500">ritmo do seu negócio</span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 max-w-2xl font-light">
              Soluções inteligentes em Moto Frete e Delivery. Conectando pontos em São Paulo com segurança, tecnologia e eficiência 24 horas por dia.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contato" className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium text-slate-900 bg-orange-500 rounded-md hover:bg-orange-400 transition-colors shadow-lg shadow-orange-500/20">
                Fazer Cotação Agora
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
              <a href="#servicos" className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium text-white border border-white/20 rounded-md hover:bg-white/10 transition-colors">
                Nossos Serviços
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 border-t border-white/10 pt-8"
          >
            <div className="flex items-center space-x-4 text-white">
              <div className="bg-white/5 p-3 border border-white/10 rounded-md">
                <Clock className="w-5 h-5 text-slate-300" />
              </div>
              <div>
                <h3 className="font-medium text-sm text-orange-400">Atendimento 24h</h3>
                <p className="text-xs text-slate-400">Suporte contínuo</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-white">
              <div className="bg-white/5 p-3 border border-white/10 rounded-md">
                <Zap className="w-5 h-5 text-slate-300" />
              </div>
              <div>
                <h3 className="font-medium text-sm text-orange-400">Entregas Expressas</h3>
                <p className="text-xs text-slate-400">Rotas otimizadas</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-white">
              <div className="bg-white/5 p-3 border border-white/10 rounded-md">
                <ShieldCheck className="w-5 h-5 text-slate-300" />
              </div>
              <div>
                <h3 className="font-medium text-sm text-orange-400">Segurança Total</h3>
                <p className="text-xs text-slate-400">Cargas monitoradas</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
