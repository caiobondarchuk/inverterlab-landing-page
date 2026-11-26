import React from 'react';
import { ShieldCheck } from 'lucide-react';

const STEPS = [
  {
    index: '01.',
    title: 'Montar',
    description:
      'Arraste os componentes da paleta (disjuntores, contator, inversor, motor, botoeiras e potenciômetro) e faça as ligações ortogonais.',
  },
  {
    index: '02.',
    title: 'Configurar',
    description:
      'Ajuste o inversor pela IHM física simulada ou pela busca rápida de parâmetros, configurando rampa, frequência e fonte de comando.',
  },
  {
    index: '03.',
    title: 'Simular',
    description:
      'Energize o circuito, acompanhe o caminho da corrente destacado em tempo real, observe o eixo do motor girar e analise os gráficos.',
  },
];

const PRACTICE_ITEMS = [
  'Ler e montar esquemas elétricos de potência e comando industrial (NBR/IEC).',
  'Ligar corretamente rede trifásica, motor de indução e entradas digitais NPN (DI1–DI4).',
  'Configurar frequência de saída, tempos de aceleração/desaceleração e sentido de giro.',
  'Diagnosticar proteções e falhas simuladas, como sobrecarga e falta de fase na saída.',
  'Errar com segurança: nenhum equipamento queima e cada falha vira aprendizado.',
];

export const WorkflowSection: React.FC = () => {
  return (
    <section id="como-funciona" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-6 space-y-14">
        {/* Como Funciona - 3 Passos */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-[#0070F3]">Como funciona</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Três etapas da montagem ao acionamento completo
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.index}
                className="bg-[#F4F8FE] border border-blue-100 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="inline-block font-mono text-sm font-semibold text-[#0070F3] tabular-nums">
                    {step.index}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* O que o usuário pratica */}
        <div className="border-t border-slate-200 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-sm font-semibold text-[#0070F3]">Aprendizagem prática</p>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 text-balance">
              O que você desenvolve na bancada
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Exercite desde a leitura de diagramas até a parametrização avançada sem risco de
              danos físicos.
            </p>
          </div>

          <div className="lg:col-span-8 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7">
            <ul className="divide-y divide-slate-200">
              {PRACTICE_ITEMS.map((item, idx) => (
                <li key={idx} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3">
                  <ShieldCheck
                    className="w-5 h-5 text-[#0070F3] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
