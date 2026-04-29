import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Como faço para solicitar uma coleta?",
    answer: "Você pode solicitar uma coleta ligando para nossos telefones (11) 5052-3563 / 5051-4442 ou enviando uma mensagem pelo formulário de contato do site. Nosso atendimento funciona 24h."
  },
  {
    question: "Vocês atendem finais de semana e feriados?",
    answer: "Sim! A Coopstar Express funciona 24 horas, de segunda a segunda, garantindo que sua entrega seja feita independentemente do dia."
  },
  {
    question: "Fazem entregas fora da cidade de São Paulo?",
    answer: "Sim, além da Capital, atendemos também a Grande São Paulo e cidades do interior, sempre com o melhor custo-benefício."
  },
  {
    question: "O serviço de Delivery para empresas (restaurantes, farmácias) possui contrato mensal?",
    answer: "Sim, oferecemos contratos de prestação de serviços com faturamento mensal para empresas que possuem grande volume de entregas diárias, facilitando a gestão do seu negócio."
  }
];

export function Faq() {
  const [openIndex, setIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-slate-900/40 backdrop-blur-md border-t border-slate-800/50">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block">Dúvidas Frequentes</span>
          <h2 className="text-3xl font-light text-white tracking-tight">Perguntas Comuns</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={index} 
              className="border border-slate-200 rounded-lg overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left bg-slate-900/60 hover:bg-slate-800/80 transition-colors backdrop-blur-lg border border-slate-700/50"
                onClick={() => setIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-white">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-orange-500 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-5 bg-slate-900/40 text-slate-400 border-t border-slate-700/50 font-light backdrop-blur-lg">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
