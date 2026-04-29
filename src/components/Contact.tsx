import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import contact3d from '../assets/contact-3d.png';

export function Contact() {
  return (
    <section id="contato" className="py-24 bg-slate-900/80 backdrop-blur-md relative overflow-hidden border-t border-slate-800/50">
      <div className="absolute inset-0 bg-slate-950/20 pattern-dots"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block">Fale Conosco</span>
            <h2 className="text-3xl font-light text-white mb-6 tracking-tight">
              Solicite um orçamento agora
            </h2>
            <p className="text-slate-300 mb-10 font-light text-lg">
              Preencha o formulário e nossa equipe entrará em contato rapidamente para entender sua necessidade e oferecer a melhor solução.
            </p>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mb-8 hidden lg:block"
            >
              <img src={contact3d} alt="Entrega 3D" className="w-48 h-auto opacity-80" />
            </motion.div>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-orange-500/10 border border-orange-500/20 p-3 rounded-md mr-4">
                  <Phone className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm mb-1">Telefones</h4>
                  <p className="text-slate-300 font-light">11 5052-3563 / 5051-4442</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-orange-500/10 border border-orange-500/20 p-3 rounded-md mr-4">
                  <Mail className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm mb-1">E-mail</h4>
                  <p className="text-slate-300 font-light">coopstar_express@hotmail.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-orange-500/10 border border-orange-500/20 p-3 rounded-md mr-4">
                  <MapPin className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm mb-1">Localização</h4>
                  <p className="text-slate-300 font-light leading-relaxed">
                    Av. Jurucê, 898<br/>
                    Moema - São Paulo - SP
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-700/50 rounded-lg p-8 shadow-2xl">
            <h3 className="text-xl font-light text-white mb-6 tracking-tight">Envie sua mensagem</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-widest">Nome Completo</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-slate-950/40 rounded-md border border-slate-700/50 text-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500 transition-colors font-light text-sm"
                  placeholder="Seu nome"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-widest">Telefone</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-slate-950/40 rounded-md border border-slate-700/50 text-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500 transition-colors font-light text-sm"
                    placeholder="(11) 00000-0000"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-widest">E-mail</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 bg-slate-950/40 rounded-md border border-slate-700/50 text-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500 transition-colors font-light text-sm"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-widest">Mensagem</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-950/40 rounded-md border border-slate-700/50 text-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500 transition-colors resize-none font-light text-sm"
                  placeholder="Como podemos te ajudar?"
                ></textarea>
              </div>

              <button type="submit" className="w-full bg-orange-500 hover:bg-orange-400 text-slate-900 font-medium text-sm py-4 rounded-md flex items-center justify-center transition-colors shadow-lg shadow-orange-500/20">
                Enviar Mensagem
                <Send className="w-4 h-4 ml-2" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
