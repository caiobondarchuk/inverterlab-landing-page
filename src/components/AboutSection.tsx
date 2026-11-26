import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const BEFORE_AFTER_ROWS = [
  {
    before: 'Prática limitada ao horário das aulas e aos equipamentos disponíveis no laboratório.',
    after: 'Pratique a qualquer hora, em qualquer computador com navegador, no seu próprio ritmo.',
  },
  {
    before: 'Erro de ligação ou parametrização pode danificar o equipamento físico.',
    after: 'Errar com segurança: proteções simuladas, destaque de falhas e zero risco de queima.',
  },
  {
    before: 'Correção dependente apenas de validação presencial em bancada física.',
    after: 'Exercícios guiados com verificação automática de objetivo atingido.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-6 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold text-[#0070F3]">Sobre o projeto</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Do entendimento do inversor à prática contínua no navegador
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            O InverterLab foi criado para permitir que estudantes e profissionais pratiquem a
            montagem de circuitos de comando, a fiação de potência e a parametrização de
            inversores de frequência sem depender exclusivamente da disponibilidade de um
            equipamento físico.
          </p>
        </div>

        {/* Two Explanatory Columns: What is an Inverter + Our Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              O que é um inversor de frequência?
            </h3>
            <ul className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-1" aria-hidden="true" />
                <span>Equipamento eletrônico que controla a velocidade e o torque de motores elétricos trifásicos.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-1" aria-hidden="true" />
                <span>Funciona como o acelerador de um carro: o motor sobe e desce a rotação de forma suave através de rampas programáveis.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-1" aria-hidden="true" />
                <span>Presente em esteiras transportadoras, bombas hidráulicas, ventiladores e máquinas industriais.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-1" aria-hidden="true" />
                <span>Reduz o consumo de energia elétrica e protege o motor e o conjunto mecânico contra picos de partida.</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              Nossa solução: laboratório virtual aberto
            </h3>
            <ul className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-1" aria-hidden="true" />
                <span>Um laboratório completo de inversor de frequência que executa diretamente no navegador, sem necessidade de instalação.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-1" aria-hidden="true" />
                <span>Fluxo direto em três etapas: Montar o esquema, Configurar a IHM e Simular o acionamento.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-1" aria-hidden="true" />
                <span>Bancada com simbologia elétrica fiel aos diagramas técnicos industriais (normas NBR/IEC).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-1" aria-hidden="true" />
                <span>Ferramenta gratuita, de código aberto e executada 100% no cliente para fácil adoção em aulas ou estudo individual.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Comparison Table: Antes vs. Com o InverterLab (faithful to slide 8, without SENAI) */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 bg-[#0070F3] text-white text-sm font-bold tracking-wide uppercase">
            <div className="px-6 py-3.5 border-b md:border-b-0 md:border-r border-blue-500">
              Prática tradicional isolada
            </div>
            <div className="px-6 py-3.5">
              Com o InverterLab
            </div>
          </div>

          <div className="divide-y divide-slate-200">
            {BEFORE_AFTER_ROWS.map((row, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-2 text-sm sm:text-base">
                <div className="px-6 py-4 text-slate-600 bg-slate-50/70 md:border-r border-slate-200">
                  {row.before}
                </div>
                <div className="px-6 py-4 font-semibold text-slate-900 bg-white">
                  {row.after}
                </div>
              </div>
            ))}
          </div>

          <div className="px-6 py-3.5 bg-[#F4F8FE] border-t border-slate-200 text-xs sm:text-sm text-slate-700">
            <strong className="font-semibold text-slate-900">Complementa, não substitui</strong> os equipamentos físicos: também apoia demonstrações teóricas e preparação antes da bancada real.
          </div>
        </div>
      </div>
    </section>
  );
};
