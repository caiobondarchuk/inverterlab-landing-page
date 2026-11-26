import React from 'react';
import { InverterLabLogo } from './InverterLabLogo';
import { SIMULATOR_URL } from './Navbar';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="mx-auto max-w-6xl px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-md">
            <a href="#topo" aria-label="Voltar ao topo">
              <InverterLabLogo size="sm" />
            </a>
            <p className="text-sm text-slate-600 leading-relaxed">
              Simulador educacional de inversores de frequência, desenvolvido por Caio Bondarchuk
              e Breno Rossi sob licença MIT.
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a href="#sobre" className="hover:text-slate-900 transition-colors">
              Sobre
            </a>
            <a href="#como-funciona" className="hover:text-slate-900 transition-colors">
              Como funciona
            </a>
            <a href="#telas" className="hover:text-slate-900 transition-colors">
              Telas
            </a>
            <a href="#recursos" className="hover:text-slate-900 transition-colors">
              Recursos
            </a>
            <a
              href={SIMULATOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0070F3] font-semibold hover:underline"
            >
              simuladorinverterlab.com.br
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            Projeto educacional independente e não oficial, baseado em documentação pública do
            AD600M para fins de estudo.
          </p>
          <p className="whitespace-nowrap">
            © 2026 InverterLab · MIT License
          </p>
        </div>
      </div>
    </footer>
  );
};
