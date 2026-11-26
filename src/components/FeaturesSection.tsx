import React from 'react';
import {
  Activity,
  Cpu,
  FileCode2,
  Gauge,
  Languages,
  SlidersHorizontal,
  WifiOff,
  Workflow,
} from 'lucide-react';

const CORE_SPECS = [
  {
    icon: SlidersHorizontal,
    metric: '562 parâmetros',
    title: 'Parametrização completa na IHM',
    description:
      'Navegue por grupos na IHM fiel ao equipamento ou use a busca rápida e o manual completo integrado com faixas, padrões de fábrica e opções.',
  },
  {
    icon: Cpu,
    metric: '27 componentes',
    title: 'Paleta elétrica NBR/IEC',
    description:
      'Fontes L1/L2/L3/N/PE/+24V/0V, disjuntores, contatores, relés térmicos, botoeiras, chave seletora, potenciômetro, sinaleiros, inversor e motor trifásico.',
  },
  {
    icon: Languages,
    metric: 'PT / EN',
    title: 'Interface bilíngue',
    description:
      'Alternância instantânea entre Português e Inglês em toda a interface, além de suporte a tema claro e escuro dentro do ambiente do simulador.',
  },
  {
    icon: WifiOff,
    metric: 'Offline (PWA)',
    title: 'Funcionamento sem internet',
    description:
      'Após o primeiro acesso, o Service Worker mantém o simulador disponível offline no navegador — ideal para laboratórios sem rede estável.',
  },
];

const ENGINEERING_DETAILS = [
  {
    icon: Workflow,
    title: 'Fiação ortogonal estilo FluidSim',
    description:
      'Roteamento automático sem sobreposição, criação de emendas sobre fios, arraste de segmentos e seleção múltipla com cores.',
  },
  {
    icon: Activity,
    title: 'Multimedidor e entradas NPN',
    description:
      'Gráficos em tempo real de frequência, corrente, tensão e velocidade, além de separação CA/CC e entradas digitais DI1–DI4 em relação ao COM.',
  },
  {
    icon: Gauge,
    title: 'Motor trifásico configurável',
    description:
      'Edite os dados de plaqueta do motor (potência, tensão, corrente, polos e rendimento) e observe o disco do Inspetor do Motor responder à rotação.',
  },
  {
    icon: FileCode2,
    title: 'Projetos em .json e diagramas .svg',
    description:
      'Salve montagens completas em arquivo JSON para compartilhar ou exportar o esquema elétrico vetorial diretamente em SVG.',
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section id="recursos" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-6 space-y-12">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-sm font-semibold text-[#0070F3]">Recursos e especificações</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Recursos técnicos pensados para ensino e prática real
          </h2>
        </div>

        {/* 4 Core Technical Differentiators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_SPECS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.metric}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4 hover:border-blue-200 transition-colors"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F4F8FE] border border-blue-100 flex items-center justify-center text-[#0070F3]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                      {item.metric}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Engineering Architecture Details */}
        <div className="border-t border-slate-200 pt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {ENGINEERING_DETAILS.map((detail) => {
            const Icon = detail.icon;
            return (
              <div
                key={detail.title}
                className="flex items-start gap-4 p-5 rounded-xl bg-slate-50 border border-slate-200"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#0070F3] shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">{detail.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{detail.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
