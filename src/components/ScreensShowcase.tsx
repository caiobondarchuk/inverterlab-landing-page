import React, { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';

interface ScreenItem {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  highlights: string[];
}

const SCREENS: ScreenItem[] = [
  {
    id: 'bancada',
    tabLabel: 'Bancada',
    title: 'Bancada Virtual de Montagem',
    subtitle: 'Onde o circuito de força e comando é montado em simbologia NBR/IEC.',
    image: '/screenshots/01-bancada.png',
    alt: 'Captura da Bancada Virtual do InverterLab mostrando circuito energizado, caminho da corrente destacado em vermelho e Inspetor do Motor em operação',
    highlights: [
      'Grade de referência alinhada ao desenho com pan e zoom contínuos',
      'Caminho da corrente elétrica destacado em vermelho apenas nos trechos energizados',
      'Inspetor do Motor com disco animado, rpm, frequência, sentido de giro e carga',
    ],
  },
  {
    id: 'ihm',
    tabLabel: 'IHM & Parâmetros',
    title: 'IHM e Manual de Parâmetros',
    subtitle: 'Painel réplica do inversor com busca rápida e manual estruturado em grupos.',
    image: '/screenshots/02-ihm.png',
    alt: 'Captura da aba IHM e Parâmetros do InverterLab com teclado do inversor e janela do manual completo aberto',
    highlights: [
      'Teclado fiel (PRG, SELETOR, RUN, STOP) com display de cinco dígitos',
      'Busca rápida por código, nome, descrição, unidade ou opções',
      'Manual interno completo com 562 parâmetros organizados em grupos com faixas e padrões',
    ],
  },
  {
    id: 'multimedidor',
    tabLabel: 'Multimedidor',
    title: 'Multimedidor em Tempo Real',
    subtitle: 'Acompanhamento gráfico de frequência, corrente, velocidade e tensão.',
    image: '/screenshots/03-multimedidor.png',
    alt: 'Captura da aba Multimedidor do InverterLab exibindo gráficos simultâneos de frequência de saída, corrente de saída, velocidade do motor e tensão de saída',
    highlights: [
      'Frequência de saída (Hz) e rampas de aceleração ou desaceleração',
      'Corrente de saída (A) e comportamento durante a partida do motor',
      'Velocidade do motor (rps) e tensão de saída (V) sincronizadas em janela deslizante',
    ],
  },
  {
    id: 'exercicios',
    tabLabel: 'Exercícios',
    title: 'Biblioteca de Exercícios Guiados',
    subtitle: 'Atividades passo a passo com verificação automática na bancada.',
    image: '/screenshots/04-exercicios.png',
    alt: 'Captura da Biblioteca de Exercícios Guiados do InverterLab com o exercício Partida simples via IHM',
    highlights: [
      'Roteiro estruturado para montagens típicas de acionamento',
      'Validação automática de circuito, parâmetros e operação do motor',
      'Feedback imediato para estudo autônomo ou demonstrações em sala',
    ],
  },
];

export const ScreensShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('bancada');
  const [zoomedScreen, setZoomedScreen] = useState<ScreenItem | null>(null);

  const activeScreen = SCREENS.find((s) => s.id === activeId) ?? SCREENS[0];

  useEffect(() => {
    if (!zoomedScreen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setZoomedScreen(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomedScreen]);

  return (
    <section id="telas" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-6 space-y-8">
        {/* Header + Interactive Segmented Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-sm font-semibold text-[#0070F3]">Telas do sistema</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Explore cada módulo do simulador sem distorções
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Módulos do sistema"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/75 rounded-lg border border-slate-200 self-start lg:self-auto"
          >
            {SCREENS.map((screen) => {
              const isSelected = screen.id === activeScreen.id;
              return (
                <button
                  key={screen.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(screen.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0070F3] ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {screen.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Screen Display: Crisp 16:10 Frame + Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Screenshot Frame (16:10 exact match to 1440x900) */}
          <div className="lg:col-span-8">
            <div className="group relative rounded-xl bg-white border border-slate-200 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] overflow-hidden">
              <div className="aspect-[16/10] w-full bg-white">
                <img
                  src={activeScreen.image}
                  alt={activeScreen.alt}
                  width={1440}
                  height={900}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <button
                type="button"
                onClick={() => setZoomedScreen(activeScreen)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white/95 border border-slate-200 rounded-md shadow-sm hover:bg-slate-50 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-[#0070F3]"
                aria-label={`Ampliar tela ${activeScreen.title}`}
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#0070F3]" aria-hidden="true" />
                <span>Ampliar tela</span>
              </button>
            </div>
          </div>

          {/* Screen Description & Key Points */}
          <div className="lg:col-span-4 space-y-5">
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {activeScreen.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeScreen.subtitle}
              </p>
            </div>

            <ul className="space-y-3 border-t border-slate-200 pt-4 text-sm text-slate-700 leading-relaxed">
              {activeScreen.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="font-mono text-xs font-semibold text-[#0070F3] mt-0.5 tabular-nums"
                    aria-hidden="true"
                  >
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4-Card Thumbnail Strip (Proportional 16:10) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {SCREENS.map((screen) => {
            const isSelected = screen.id === activeScreen.id;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => setActiveId(screen.id)}
                className={`text-left rounded-lg overflow-hidden border transition-all duration-150 bg-white focus-visible:outline-2 focus-visible:outline-[#0070F3] ${
                  isSelected
                    ? 'border-[#0070F3] ring-2 ring-[#0070F3]/20 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="aspect-[16/10] w-full bg-slate-50 border-b border-slate-100">
                  <img
                    src={screen.image}
                    alt={screen.title}
                    width={1440}
                    height={900}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="px-3 py-2.5">
                  <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                    {screen.tabLabel}
                  </div>
                  <div className="text-xs text-slate-500 truncate">{screen.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {zoomedScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedScreen.title}
          onClick={() => setZoomedScreen(null)}
          className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-slate-900">
                  {zoomedScreen.title}
                </h4>
                <p className="text-xs text-slate-500">{zoomedScreen.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomedScreen(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#0070F3]"
                aria-label="Fechar visualização ampliada"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[16/10] w-full bg-white">
              <img
                src={zoomedScreen.image}
                alt={zoomedScreen.alt}
                width={1440}
                height={900}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
