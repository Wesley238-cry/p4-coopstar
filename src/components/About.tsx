import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import serviceBg from '../assets/service-delivery.png';

export function About() {
  return (
    <section id="sobre" className="py-24 bg-slate-900/40 backdrop-blur-md overflow-hidden border-t border-slate-800/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500 rounded-lg transform translate-x-3 translate-y-3 opacity-20 blur-sm"></div>
              <img 
                src={serviceBg} 
                alt="Equipe Coopstar" 
                className="relative rounded-lg shadow-xl w-full object-cover h-[500px] border border-white/50"
              />
              
              <div className="absolute -bottom-6 -left-6 bg-slate-900/90 backdrop-blur-md p-6 rounded-lg shadow-2xl border border-slate-700/50">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-500/20 p-3 rounded-full border border-orange-500/30">
                    <span className="text-2xl font-light text-orange-500">+9</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">Anos de</p>
                    <p className="font-medium text-white">Experiência</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block">Quem Somos</span>
            <h2 className="text-3xl font-light text-white mb-6 tracking-tight">
              Agilidade que <span className="font-medium text-orange-500">impulsiona</span> o seu negócio
            </h2>
            
            <p className="text-slate-400 mb-8 font-light leading-relaxed">
              A Coopstar Express é uma empresa especializada no serviço de entregas e coletas e já vem atuando há mais de nove anos no mercado. Oferecemos ótimos serviços e desempenhamos uma função importante: Agilizar as demandas dos nossos clientes.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Equipe especializada para suprir a necessidade da sua empresa",
                "Atendimento em São Paulo (Capital) e Grande São Paulo",
                "Agendamento com hora marcada",
                "Funcionamento 24 horas, de Segunda a Segunda"
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm font-light">{item}</span>
                </li>
              ))}
            </ul>

            <a href="#contato" className="inline-block bg-orange-500 text-slate-900 font-medium text-sm px-8 py-3 rounded-md hover:bg-orange-400 transition-colors shadow-lg shadow-orange-500/20">
              Fale com um Consultor
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
