import { motion } from 'framer-motion';
import { Smartphone, PackageCheck, Zap, Truck } from 'lucide-react';

const steps = [
  {
    icon: <Smartphone className="w-6 h-6 text-orange-500" />,
    title: "1. Solicitação",
    description: "Você entra em contato via telefone ou formulário e nos informa a origem, destino e tipo de carga."
  },
  {
    icon: <Zap className="w-6 h-6 text-orange-500" />,
    title: "2. Cotação Expressa",
    description: "Nossa equipe retorna em minutos com a melhor rota e o valor fechado para sua entrega."
  },
  {
    icon: <Truck className="w-6 h-6 text-orange-500" />,
    title: "3. Coleta",
    description: "Um motoboy ou motorista parceiro coleta a encomenda no local combinado de forma rápida e segura."
  },
  {
    icon: <PackageCheck className="w-6 h-6 text-orange-500" />,
    title: "4. Entrega Concluída",
    description: "A encomenda chega ao destino final dentro do prazo acordado, e você recebe a confirmação."
  }
];

export function Process() {
  return (
    <section className="py-24 bg-slate-900/40 backdrop-blur-md border-t border-slate-800/50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block tracking-widest">Como Funciona</span>
          <h2 className="text-3xl font-light text-white tracking-tight">Processo de Trabalho</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/50 flex items-center justify-center mb-6 relative z-10 shadow-sm shadow-orange-500/20">
                  {step.icon}
                </div>
                <h3 className="text-lg font-medium text-white mb-3">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
              
              {/* Connector Line (hidden on mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-[1px] bg-gradient-to-r from-slate-200 to-transparent -z-0"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
