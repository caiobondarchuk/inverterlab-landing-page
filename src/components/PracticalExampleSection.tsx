import React from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { SIMULATOR_URL } from './Navbar';

const PRACTICAL_STEPS = [
  'Montar o circuito de força: rede (L1, L2, L3) → disjuntor tripolar → inversor → motor trifásico.',
  'Fechar o disjuntor na bancada para energizar o barramento do inversor.',
  'No painel da IHM, conferir o comando pelo teclado (P0-04 = 0) e ajustar a frequência para 60,00 Hz.',
  'Pressionar RUN e acompanhar o motor acelerar nos gráficos do Multimedidor e no Inspetor do Motor.',
  'Conferir na aba de Exercícios a verificação automática de que o objetivo foi atingido.',
];

export const PracticalExampleSection: React.FC = () => {
  return (
    <section id="exemplo" className="py-16 lg:py-20 bg-[#F4F8FE]">
      <div className="mx-auto max-w-6xl px-6 space-y-14">
        {/* Practical Walkthrough Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#0070F3]">Exemplo prático</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Partida simples via IHM em cinco passos
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Em poucos minutos você sai do esquema em branco até a leitura da rampa de
                aceleração no Multimedidor.
              </p>
            </div>

            <ol className="space-y-3.5">
              {PRACTICAL_STEPS.map((text, index) => (
                <li key={index} className="flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#0070F3] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {index + 1}
                  </span>
                  <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {text}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Crisp 16:10 Multimedidor Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-xl bg-white border border-slate-200 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Multimedidor — Leitura da rampa de aceleração
                </span>
                <span className="font-mono text-xs text-[#0070F3] tabular-nums">
                  0 → 60.00 Hz
                </span>
              </div>
              <div className="aspect-[16/10] w-full bg-white">
                <img
                  src="/screenshots/03-multimedidor.png"
                  alt="Gráficos em tempo real do Multimedidor mostrando frequência de saída, corrente, velocidade do motor e tensão durante a aceleração"
                  width={1440}
                  height={900}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Final Call to Action Banner */}
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Acesse e teste o simulador gratuitamente no navegador
            </h3>
            <p className="text-sm sm:text-base text-slate-600">
              Sem cadastro, sem instalação e disponível offline após o primeiro carregamento em{' '}
              <span className="font-mono text-slate-800">simuladorinverterlab.com.br</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={SIMULATOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0070F3] rounded-lg hover:bg-[#005CC5] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0070F3]"
            >
              <span>Acessar simulador</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="https://github.com/caiobondarchuk/inverterlab_simulador-inversor-de-frequencia"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0070F3]"
            >
              <span>Código no GitHub</span>
              <ExternalLink className="w-4 h-4 text-slate-500" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
