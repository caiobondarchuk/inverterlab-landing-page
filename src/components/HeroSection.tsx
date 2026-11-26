import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { SIMULATOR_URL } from './Navbar';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-white border-b border-slate-200"
    >
      {/* Subtle geometric accent inspired by the presentation banner */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 right-0 w-[34%] h-full bg-[#F4F8FE] -skew-x-12 translate-x-20 pointer-events-none border-l border-blue-100"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-8 left-8 w-40 h-40 halftone-dots opacity-60 pointer-events-none"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-semibold tracking-wide text-[#0070F3]">
              Laboratório virtual de acionamentos elétricos
            </p>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1] text-balance">
              Simulador Virtual de{' '}
              <span className="text-[#0070F3]">Inversor de Frequência</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Monte esquemas elétricos com simbologia padrão NBR/IEC, parametrize a IHM
              completa do inversor e acompanhe o comportamento do motor trifásico e dos
              sinais no Multimedidor — direto no navegador, sem instalar nada.
            </p>

            {/* Primary CTA + Secondary Anchor */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={SIMULATOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0070F3] rounded-lg hover:bg-[#005CC5] transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0070F3]"
              >
                <span>Abrir simulador agora</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#telas"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0070F3]"
              >
                <Play className="w-4 h-4 text-[#0070F3]" aria-hidden="true" />
                <span>Conhecer as telas</span>
              </a>
            </div>

            {/* Clean unboxed metadata row */}
            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
              <span>Gratuito e sem instalação</span>
              <span aria-hidden="true">·</span>
              <span>Baseado no AD600M</span>
              <span aria-hidden="true">·</span>
              <span>Simbologia NBR/IEC</span>
              <span aria-hidden="true">·</span>
              <span>Funciona offline</span>
            </div>
          </div>

          {/* Right Column: Crisp 16:10 Browser Showcase of the Real Simulator */}
          <div className="lg:col-span-7">
            <div className="rounded-xl bg-white border border-slate-200 shadow-[0_18px_42px_-16px_rgba(15,23,42,0.14)] overflow-hidden">
              {/* Minimal Browser Window Header */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                </div>
                <span className="font-mono text-[11px] text-slate-500 truncate">
                  simuladorinverterlab.com.br
                </span>
                <span className="text-[11px] font-medium text-[#0070F3] whitespace-nowrap">
                  Bancada ativa
                </span>
              </div>

              {/* Exact 16:10 aspect ratio container matching 1440x900 native screenshot */}
              <div className="aspect-[16/10] w-full bg-white">
                <img
                  src="/screenshots/01-bancada.png"
                  alt="Bancada virtual do InverterLab com disjuntor tripolar, inversor de frequência energizado em 50.00 Hz, motor trifásico e inspetor do motor em operação"
                  width={1440}
                  height={900}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
