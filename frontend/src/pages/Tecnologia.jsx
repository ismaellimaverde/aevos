import React from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/aevos/PageHero";
import { Activity, FlaskConical, Zap, Microscope, CheckCircle2 } from "lucide-react";

const techs = [
  {
    Icon: Activity,
    name: "Bioimpedância por Ultrassom — BodyMetrix",
    summary: "Ultrassom de alta frequência com leitura real dos tecidos.",
    details: [
      "Imagem direta da gordura subcutânea e estrutura muscular",
      "Não é afetada por hidratação ou alimentação recente",
      "Permite acompanhar evolução por região corporal",
    ],
    use: "Avaliações iniciais e reavaliações periódicas em todos os planos.",
  },
  {
    Icon: FlaskConical,
    name: "Calorimetria Indireta",
    summary: "Mede seu gasto energético real via análise de gases respiratórios.",
    details: [
      "TMR (Taxa Metabólica de Repouso) medida — não estimada por fórmula",
      "Quociente respiratório indica substrato energético predominante",
      "Permite calibrar plano alimentar com precisão",
    ],
    use: "Incluída a partir do AEVOS Performance.",
  },
  {
    Icon: Zap,
    name: "EXION BTL",
    summary: "Radiofrequência monopolar combinada com ultrassom, guiada por IA.",
    details: [
      "Estimula produção endógena de ácido hialurônico",
      "IA do equipamento ajusta a energia em tempo real",
      "Indicações corporais — aplicação com Dra. Michele",
    ],
    use: "Disponível no AEVOS Elite e como protocolo avulso indicado clinicamente.",
  },
  {
    Icon: Microscope,
    name: "Laser Corporal",
    summary: "Tecnologia complementar para contorno e redução de gordura localizada.",
    details: [
      "Indicação clínica baseada em mapeamento individual",
      "Combinado com estratégia metabólica e treino",
      "Realizado em parceria clínica supervisionada pelo Dr. Guilherme",
    ],
    use: "Indicação caso a caso, após avaliação clínica.",
  },
];

const Tecnologia = () => {
  return (
    <div data-testid="page-tecnologia">
      <PageHero
        eyebrow="Tecnologia & Exames"
        title="Decisões clínicas baseadas em dados reais, não em estimativas."
        subtitle="A AEVOS combina exames laboratoriais com tecnologia de precisão diagnóstica para mapear, com objetividade, a biologia única de cada paciente."
      />

      <section className="section-pad">
        <div className="aevos-container space-y-6">
          {techs.map((t, i) => (
            <div key={i} className="aevos-card p-6 md:p-10 grid md:grid-cols-5 gap-8" data-testid={`tech-${i}`}>
              <div className="md:col-span-1 flex md:flex-col gap-4 items-start">
                <div className="w-14 h-14 border border-black flex items-center justify-center">
                  <t.Icon size={24} className="text-black" />
                </div>
                <p className="aevos-eyebrow">Tecnologia {String(i+1).padStart(2,"0")}</p>
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display font-bold text-xl md:text-2xl text-black">{t.name}</h3>
                <p className="mt-2 text-[#333]">{t.summary}</p>
                <ul className="mt-5 space-y-2">
                  {t.details.map((d, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-[#333]">
                      <CheckCircle2 size={16} className="text-[#00C4FF] mt-0.5"/>{d}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 pt-4 border-t border-[#E0E0E0]">
                  <p className="text-xs text-[#666] uppercase tracking-wider font-semibold">Uso clínico</p>
                  <p className="text-sm text-[#333] mt-1">{t.use}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-20 md:pt-28 pb-10 md:pb-14 bg-black text-white text-center">
        <div className="aevos-container">
          <h2 className="font-display font-bold text-3xl md:text-5xl max-w-3xl mx-auto leading-[1.1] !text-white">
            Quer entender qual conjunto de exames faz sentido para <span className="text-[#00C4FF]">você</span>?
          </h2>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link to="/contato"><span className="btn-cyan">Agendar Consulta</span></Link>
            <Link to="/mapeamento"><span className="btn-ghost" style={{borderColor:"#FFFFFF", color:"#FFFFFF"}}>Fazer Mapeamento Online</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tecnologia;
