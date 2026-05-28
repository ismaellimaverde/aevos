import React from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/aevos/PageHero";
import Logo from "@/components/aevos/Logo";
import { CheckCircle2 } from "lucide-react";

const Sobre = () => {
  const credentials = [
    "Graduação em Medicina",
    "Especialização em Medicina Preventiva e Social",
    "RQE 120948",
    "CRM SP 200364",
    "Atualização contínua em saúde metabólica e longevidade",
    "Atuação multidisciplinar com nutricionista e personal trainer",
  ];

  const team = [
    { name: "Dr. Guilherme Affonso Lima", role: "Médico responsável · Medicina Preventiva", desc: "CRM SP 200364 · RQE 120948" },
    { name: "Dr. Emanuel Moraes", role: "Nutricionista clínico", desc: "Foco em estratégias metabólicas individualizadas." },
    { name: "Dra. Michele", role: "Parceira em EXION BTL", desc: "Aplicação de protocolos corporais." },
    { name: "Equipe parceira", role: "Personal trainers + laboratórios", desc: "Rede selecionada para protocolos integrados." },
  ];

  return (
    <div data-testid="page-sobre">
      <PageHero
        eyebrow="Sobre"
        title="Dr. Guilherme Affonso Lima."
        subtitle="Medicina preventiva, saúde metabólica e longevidade — com olhar clínico aprofundado e acompanhamento próximo."
      />

      <section className="section-pad">
        <div className="aevos-container grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="aspect-[4/5] border border-[#E0E0E0] bg-[#E6F8FF] flex items-center justify-center">
              <div className="text-center p-8">
                <Logo />
                <p className="mt-3 text-xs text-[#666] uppercase tracking-[0.18em]">Foto institucional</p>
                <p className="text-xs text-[#666] mt-1">a ser inserida</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="aevos-eyebrow mb-3">Trajetória</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-black leading-[1.1]">
              Uma medicina que escuta a biologia, não apenas o sintoma.
            </h2>
            <div className="mt-6 space-y-4 text-[#333333]">
              <p>
                Dr. Guilherme Affonso construiu sua atuação em torno da medicina preventiva, da saúde
                metabólica e da longevidade. Atende em Mogi das Cruzes e online, com base em
                evidência clínica e tecnologia de precisão diagnóstica.
              </p>
              <p>
                A AEVOS nasceu para integrar ciência, tecnologia e acompanhamento humano em uma só
                experiência clínica — onde cada protocolo respeita a singularidade biológica do paciente.
              </p>
              <p>
                Sua abordagem combina exames avançados, leitura de dados e ajustes progressivos para
                construir, passo a passo, uma rotina que sustenta performance e qualidade de vida.
              </p>
            </div>

            <div className="mt-8">
              <div className="aevos-eyebrow mb-3">Credenciais</div>
              <ul className="grid sm:grid-cols-2 gap-2">
                {credentials.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#333]">
                    <CheckCircle2 size={16} className="text-[#00C4FF] mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#E6F8FF] border-y border-[#E0E0E0]">
        <div className="aevos-container">
          <div className="aevos-eyebrow mb-3">Equipe</div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-black">Quem cuida de você na AEVOS.</h2>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((t, i) => (
              <div key={i} className="aevos-card p-6">
                <div className="w-12 h-12 border border-black flex items-center justify-center font-display font-bold text-black">
                  {t.name.split(" ").map(n=>n[0]).slice(0,2).join("")}
                </div>
                <h3 className="font-display font-semibold text-base mt-4 text-black">{t.name}</h3>
                <p className="text-xs text-[#00C4FF] mt-1 uppercase tracking-wider font-semibold">{t.role}</p>
                <p className="text-sm text-[#333] mt-3">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-black text-white text-center">
        <div className="aevos-container">
          <h2 className="font-display font-bold text-3xl md:text-5xl max-w-3xl mx-auto leading-[1.1]">
            Quer iniciar com uma <span className="text-[#00C4FF]">avaliação clínica completa</span>?
          </h2>
          <div className="mt-8">
            <Link to="/contato"><span className="btn-cyan">Agendar Consulta Inicial</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sobre;
