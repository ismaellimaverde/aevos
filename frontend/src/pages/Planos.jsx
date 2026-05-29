import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/aevos/PageHero";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const plans = [
  {
    key: "start",
    name: "AEVOS Start",
    completaPix: "R$ 3.200",
    essencialPix: "R$ 2.900",
    items: [
      "Consulta médica + nutricional",
      "Bioimpedância BodyMetrix",
      "Plano alimentar e estratégia de treino",
      "Acompanhamento por 4 meses",
    ],
  },
  {
    key: "performance",
    name: "AEVOS Performance",
    completaPix: "R$ 4.200",
    essencialPix: "R$ 3.900",
    featured: true,
    items: [
      "Tudo do Start",
      "Calorimetria Indireta",
      "Reavaliações ampliadas a cada 4 semanas",
      "Suporte estendido entre consultas",
    ],
  },
  {
    key: "elite",
    name: "AEVOS Elite",
    completaPix: "R$ 6.200",
    essencialPix: "R$ 5.900",
    items: [
      "Tudo do Performance",
      "Sessões EXION BTL / Laser Corporal (quando indicado)",
      "Prioridade total de agenda",
      "Relatório executivo de evolução",
    ],
  },
];

const Planos = () => {
  const [completa, setCompleta] = useState(true);

  return (
    <div data-testid="page-planos">
      <PageHero
        eyebrow="Planos & Investimento"
        title="Investimento transparente. Acompanhamento integrado."
        subtitle="Três programas de 4 meses, mais o Membership AEVOS 365 anual. Apresentamos sempre o valor à vista no PIX — descontos máximos em parcerias: 15%."
      />

      <section className="section-pad">
        <div className="aevos-container">
          <div className="flex items-center justify-center gap-4 mb-10" data-testid="plans-toggle">
            <span className={`font-display text-sm ${!completa ? "text-black font-semibold" : "text-[#666]"}`}>Essencial</span>
            <Switch checked={completa} onCheckedChange={setCompleta} data-testid="plans-version-switch" />
            <span className={`font-display text-sm ${completa ? "text-black font-semibold" : "text-[#666]"}`}>Completa (com personal)</span>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {plans.map((p) => (
              <div
                key={p.key}
                className={`p-7 ${p.featured ? "plan-featured bg-[#E6F8FF]" : "aevos-card"}`}
                data-testid={`plan-card-${p.key}`}
              >
                <p className="aevos-eyebrow">{p.name.split(" ")[0]}</p>
                <h3 className="font-display font-bold text-2xl text-black mt-1">{p.name}</h3>
                <div className="mt-5 pb-5 border-b border-[#E0E0E0]">
                  <p className="text-xs text-[#666] uppercase tracking-wider">PIX à vista</p>
                  <p className="font-display font-bold text-4xl text-black mt-1">
                    {completa ? p.completaPix : p.essencialPix}
                  </p>
                  <p className="text-xs text-[#666] mt-2">
                    Versão {completa ? "Completa (com personal)" : "Essencial (sem personal)"}
                  </p>
                </div>
                <ul className="mt-5 space-y-2">
                  {p.items.map((it, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#333]">
                      <CheckCircle2 size={16} className="text-[#00C4FF] mt-0.5 flex-shrink-0" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contato" className="mt-6 inline-block w-full">
                  <span className={`${p.featured ? "btn-primary" : "btn-ghost"} w-full justify-center`}>Falar com a clínica <ArrowRight size={16}/></span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#E6F8FF] border-y border-[#E0E0E0]">
        <div className="aevos-container grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="aevos-eyebrow mb-3">Membership Anual</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-black leading-[1.1]">AEVOS 365</h2>
            <p className="mt-4 text-[#333]">
              Continuidade clínica sem interrupção: consultas, exames de acompanhamento, bioimpedância,
              calorimetria, protocolos atualizados e prioridade total.
            </p>
          </div>
          <div className="aevos-card p-7">
            <p className="aevos-eyebrow">Completa</p>
            <p className="font-display font-bold text-3xl text-black mt-1">R$ 790/mês</p>
            <p className="text-xs text-[#666] mt-1">ou R$ 8.500 à vista (PIX)</p>
            <ul className="mt-5 space-y-2 text-sm text-[#333]">
              {[
                "Consultas médicas e nutricionais ao longo do ano",
                "Bioimpedância e calorimetria periódicas",
                "Exames de acompanhamento",
                "Protocolo de treino + relatórios de evolução",
              ].map((it, i) => (
                <li key={i} className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-[#00C4FF] mt-0.5"/>{it}</li>
              ))}
            </ul>
          </div>
          <div className="aevos-card p-7">
            <p className="aevos-eyebrow">Essencial</p>
            <p className="font-display font-bold text-3xl text-black mt-1">R$ 690/mês</p>
            <p className="text-xs text-[#666] mt-1">ou R$ 7.500 à vista (PIX)</p>
            <ul className="mt-5 space-y-2 text-sm text-[#333]">
              {[
                "Consultas médicas e nutricionais ao longo do ano",
                "Bioimpedância periódica",
                "Exames de acompanhamento",
                "Prioridade de agendamento",
              ].map((it, i) => (
                <li key={i} className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-[#00C4FF] mt-0.5"/>{it}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="aevos-container grid md:grid-cols-2 gap-6">
          <div className="aevos-card p-7">
            <p className="aevos-eyebrow">Consulta Inicial</p>
            <h3 className="font-display font-bold text-2xl text-black mt-1">Consulta Inicial AEVOS</h3>
            <p className="font-display font-bold text-3xl text-black mt-4">R$ 600</p>
            <p className="text-xs text-[#666] mt-1">R$ 400 em parcerias ou consultas em grupo</p>
            <p className="text-sm text-[#333] mt-4">
              O valor é descontado integralmente do plano contratado em até 7 dias após a consulta.
            </p>
          </div>
          <div className="aevos-card p-7">
            <p className="aevos-eyebrow">Flex Online</p>
            <h3 className="font-display font-bold text-2xl text-black mt-1">Apenas consultas médicas online</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#333]">
              <li className="flex gap-2"><CheckCircle2 size={16} className="text-[#00C4FF] mt-0.5"/> Pacote PIX à vista: <span className="font-semibold">R$ 1.480</span></li>
              <li className="flex gap-2"><CheckCircle2 size={16} className="text-[#00C4FF] mt-0.5"/> PIX recorrente: <span className="font-semibold">4× R$ 370/mês</span></li>
              <li className="flex gap-2"><CheckCircle2 size={16} className="text-[#00C4FF] mt-0.5"/> Avulso: <span className="font-semibold">R$ 600</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="pt-20 md:pt-28 pb-10 md:pb-14 bg-black text-white text-center">
        <div className="aevos-container">
          <h2 className="font-display font-bold text-3xl md:text-5xl max-w-3xl mx-auto leading-[1.1] !text-white">
            Dúvidas? Vamos conversar antes de você decidir.
          </h2>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link to="/contato"><span className="btn-cyan">Agendar Consulta</span></Link>
            <a href="https://wa.me/5511919964646" target="_blank" rel="noreferrer"><span className="btn-ghost" style={{borderColor:"#FFFFFF", color:"#FFFFFF"}}>Falar no WhatsApp</span></a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Planos;
