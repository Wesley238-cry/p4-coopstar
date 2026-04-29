import { motion } from 'framer-motion';
import { Package, Map, Briefcase } from 'lucide-react';
import services3d from '../assets/services-3d.png';

const services = [
  {
    icon: <Briefcase className="w-6 h-6 text-orange-500" />,
    title: "Serviços Moto Frete",
    description: "Entregas rápidas de documentos e pequenos volumes de um ponto a outro da cidade incluindo serviços bancários, cartórios e despachos em aeroportos.",
  },
  {
    icon: <Package className="w-6 h-6 text-orange-500" />,
    title: "Delivery Especializado",
    description: "Implantamos em sua empresa um serviço de delivery com o melhor custo benefício para Farmácias, Pizzarias, Restaurantes, Auto Peças e e-commerces.",
  },
  {
    icon: <Map className="w-6 h-6 text-orange-500" />,
    title: "Fora da Capital",
    description: "Atendemos não apenas São Paulo, mas também a Grande São Paulo e interior com rotas planejadas para garantir a entrega no prazo.",
  }
];

export function Services() {
  return (
    <section id="servicos" className="py-24 bg-slate-900/40 backdrop-blur-md relative border-t border-slate-800/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-light text-white mb-4 tracking-tight">Nossos Serviços</h2>
            <p className="text-slate-400 font-light">
              Soluções logísticas desenvolvidas para atender às necessidades específicas do seu negócio com precisão.
            </p>
          </div>
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="hidden lg:block"
          >
            <img src={services3d} alt="Moto 3D" className="w-64 h-auto opacity-90 drop-shadow-2xl" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-900/60 rounded-lg p-8 border border-slate-700/50 hover:border-orange-500/50 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 group backdrop-blur-lg"
            >
              <div className="bg-slate-800/80 w-12 h-12 rounded-lg flex items-center justify-center border border-slate-700/50 mb-6 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                {service.icon}
              </div>
              <h3 className="text-lg font-medium text-white mb-3 group-hover:text-orange-400 transition-colors">{service.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
