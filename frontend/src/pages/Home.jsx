import React from "react";
import { Link } from "react-router-dom";
import {
  Activity, FlaskConical, Microscope, Zap, Dumbbell, Briefcase,
  Heart, Target, Sparkles, ArrowRight, CheckCircle2, Shield
} from "lucide-react";
import Logo from "@/components/aevos/Logo";

const Pillar = ({ letter, title, desc }) => (
  <div className="aevos-card p-6">
    <div className="flex items-center gap-3 mb-3">
      <span className="font-display font-bold text-3xl text-[#00C4FF]">{letter}</span>
      <div className="w-10 h-px bg-black" />
    </div>
    <h3 className="font-display font-semibold text-lg text-black">{title}</h3>
    <p className="text-sm text-[#333333] mt-2 leading-relaxed">{desc}</p>
  </div>
);

const TechCard = ({ Icon, title, desc }) => (
  <div className="aevos-card p-6 group">
    <div className="w-11 h-11 border border-black flex items-center justify-center mb-4 group-hover:bg-[#00C4FF] group-hover:border-[#00C4FF] transition-colors">
      <Icon size={20} className="text-black" />
    </div>
    <h3 className="font-display font-semibold text-base text-black">{title}</h3>
    <p className="text-sm text-[#333333] mt-2">{desc}</p>
  </div>
);

const ProfileTile = ({ Icon, label, slug }) => (
  <Link
    to={`/mapeamento?perfil=${slug}`}
    className="aevos-card p-5 flex items-center gap-4 group"
    data-testid={`profile-tile-${slug}`}
  >
    <div className="w-12 h-12 border border-[#E0E0E0] flex items-center justify-center group-hover:border-[#00C4FF] transition-colors">
      <Icon size={18} className="text-black" />
    </div>
    <div className="flex-1">
      <p className="font-display font-medium text-sm text-black">{label}</p>
      <p className="text-xs text-[#666] mt-0.5">Fazer mapeamento →</p>
    </div>
    <ArrowRight size={16} className="text-[#00C4FF] opacity-0 group-hover:opacity-100 transition-opacity" />
  </Link>
);

const PlanCard = ({ name, priceFull, priceEss, featured = false, items = [] }) => (
  <div className={`p-7 ${featured ? "plan-featured bg-[#E6F8FF]" : "aevos-card"}`}>
    <p className="aevos-eyebrow">AEVOS</p>
    <h3 className="font-display font-bold text-2xl text-black mt-2">{name}</h3>
    <div className="mt-5 pb-5 border-b border-[#E0E0E0]">
      <p className="text-xs text-[#666] uppercase tracking-wider">PIX à vista</p>
      <p className="font-display font-bold text-3xl text-black mt-1">{priceFull}</p>
      <p className="text-xs text-[#666] mt-1">Versão Completa (com personal)</p>
      <p className="text-xs text-[#333] mt-3">
        Essencial: <span className="font-semibold">{priceEss}</span>
      </p>
    </div>
    <ul className="mt-5 space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-[#333333]">
          <CheckCircle2 size={16} className="text-[#00C4FF] mt-0.5 flex-shrink-0" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Home = () => {
  return (
    <div data-testid="page-home">
      {/* ============ HERO ============ */}
      <section className="aevos-molecule border-b border-[#E0E0E0]" data-testid="home-hero">
        <div className="aevos-container pt-8 md:pt-12 pb-20 md:pb-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="aevos-eyebrow mb-5 fade-up">Medicina preventiva · Performance · Longevidade</div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[4rem] leading-[1.02] text-black fade-up delay-1">
              Ciência que <span className="text-[#00C4FF]">multiplica</span> vida.
            </h1>
            <p className="mt-6 text-[#333333] text-base md:text-lg max-w-xl fade-up delay-2">
              Protocolos personalizados de medicina preventiva, saúde metabólica e longevidade —
              construídos com dados clínicos reais e acompanhamento próximo de uma equipe especializada.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 fade-up delay-3">
              <Link to="/contato" data-testid="hero-cta-primary">
                <span className="btn-primary">Agendar Consulta Inicial <ArrowRight size={16} /></span>
              </Link>
              <Link to="/mapeamento" data-testid="hero-cta-secondary">
                <span className="btn-ghost">Descobrir meu perfil metabólico</span>
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 fade-up delay-4">
              <div className="flex items-center gap-2 text-xs text-[#666]">
                <Shield size={14} className="text-[#00C4FF]" />
                <span>CRM SP 200364 · RQE 120948</span>
              </div>
              <div className="text-xs text-[#666]">Mogi das Cruzes — SP · Atende online</div>
            </div>
          </div>

          <div className="relative" data-testid="hero-visual">
            <div className="aspect-[4/5] border border-[#E0E0E0] bg-[#E6F8FF] overflow-hidden">
              <img
                src="/assets/dr-guilherme.jpg"
                alt="Dr. Guilherme Affonso Lima — Clínica AEVOS"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-black text-white px-5 py-3 hidden md:block">
              <p className="font-display text-sm">Método MAP</p>
              <p className="text-xs text-white/70">Acompanhamento 4 meses</p>
            </div>
            <div className="absolute -top-4 -right-4 bg-[#00C4FF] text-black px-4 py-2 hidden md:block">
              <p className="font-display font-bold text-xs tracking-wider">CRM SP 200364</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PROVA SOCIAL ============ */}
      <section className="border-b border-[#E0E0E0]" data-testid="home-credentials">
        <div className="aevos-container py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "CRM SP", value: "200364" },
            { label: "RQE", value: "120948" },
            { label: "Especialidade", value: "Medicina Preventiva" },
            { label: "Equipe", value: "Médico · Nutri · Personal" },
          ].map((b, i) => (
            <div key={i} className="text-center md:text-left">
              <p className="aevos-eyebrow">{b.label}</p>
              <p className="font-display font-semibold text-base text-black mt-1">{b.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ MÉTODO ============ */}
      <section className="section-pad" data-testid="home-method">
        <div className="aevos-container">
          <div className="max-w-3xl">
            <div className="aevos-eyebrow mb-3">O Método AEVOS</div>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-black leading-[1.1]">
              Não é uma consulta. É um <span className="text-[#00C4FF]">protocolo</span> de transformação.
            </h2>
            <p className="mt-5 text-[#333333] text-base md:text-lg">
              O Método MAP combina medicina, nutrição e tecnologia em 4 meses de acompanhamento
              integrado — ajustado mês a mês à sua biologia, à sua rotina e aos seus objetivos.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-5">
            <Pillar
              letter="M"
              title="Mapear"
              desc="Avaliação clínica profunda, exames laboratoriais, bioimpedância de precisão e calorimetria indireta para entender sua biologia real."
            />
            <Pillar
              letter="A"
              title="Ajustar"
              desc="Construção de um protocolo individual: estratégia nutricional, treino, sono, suplementação e — quando indicado — terapias adjuvantes."
            />
            <Pillar
              letter="P"
              title="Progredir"
              desc="Reavaliações periódicas, leitura objetiva dos dados e ajustes finos — para evoluções consistentes e sustentáveis."
            />
          </div>

          <div className="mt-10">
            <Link to="/metodo" data-testid="home-method-cta">
              <span className="btn-ghost">Conhecer o Método AEVOS <ArrowRight size={16} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ TECNOLOGIA ============ */}
      <section className="section-pad bg-[#E6F8FF] border-y border-[#E0E0E0]" data-testid="home-tech">
        <div className="aevos-container">
          <div className="max-w-3xl">
            <div className="aevos-eyebrow mb-3">Tecnologia & Exames</div>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-black leading-[1.1]">
              Decisões clínicas baseadas em <span className="text-[#00C4FF]">dados reais</span>, não em estimativas.
            </h2>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <TechCard
              Icon={Activity}
              title="Bioimpedância BodyMetrix"
              desc="Ultrassom de alta frequência: imagem real dos tecidos."
            />
            <TechCard
              Icon={FlaskConical}
              title="Calorimetria Indireta"
              desc="Mede seu gasto energético real via gases respiratórios."
            />
            <TechCard
              Icon={Zap}
              title="EXION BTL"
              desc="Radiofrequência + ultrassom guiados por IA."
            />
            <TechCard
              Icon={Microscope}
              title="Laser Corporal"
              desc="Tecnologia complementar ao acompanhamento clínico."
            />
          </div>

          <div className="mt-10">
            <Link to="/tecnologia" data-testid="home-tech-cta">
              <span className="btn-primary">Conhecer nossa tecnologia <ArrowRight size={16} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ PERFIS ============ */}
      <section className="section-pad" data-testid="home-profiles">
        <div className="aevos-container">
          <div className="max-w-3xl">
            <div className="aevos-eyebrow mb-3">Perfis de paciente</div>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-black leading-[1.1]">
              Você se identifica com algum desses perfis?
            </h2>
            <p className="mt-5 text-[#333333] text-base">
              Selecione um perfil para iniciar seu Mapeamento Metabólico gratuito.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <ProfileTile Icon={Dumbbell} label="Praticante de academia" slug="academia" />
            <ProfileTile Icon={Target} label="Atleta amador" slug="atleta" />
            <ProfileTile Icon={Sparkles} label="Dificuldade de emagrecer" slug="emagrecer" />
            <ProfileTile Icon={Briefcase} label="Executivo de alta performance" slug="executivo" />
            <ProfileTile Icon={Heart} label="Saúde desorganizada" slug="saude" />
          </div>
        </div>
      </section>

      {/* ============ MAPEAMENTO IA CTA ============ */}
      <section className="bg-black text-white section-pad" data-testid="home-quiz-cta">
        <div className="aevos-container grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="aevos-eyebrow mb-4">Mapeamento Metabólico · IA</div>
            <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.1]">
              Descubra seu perfil metabólico <span className="text-[#00C4FF]">gratuitamente</span>.
            </h2>
            <p className="mt-5 text-white/80 max-w-xl">
              Um teste curto, baseado em ciência, com leitura personalizada gerada com apoio de
              IA. Análise educativa — não substitui consulta médica.
            </p>
            <div className="mt-7">
              <Link to="/mapeamento" data-testid="home-quiz-button">
                <span className="btn-cyan">Fazer meu Mapeamento Metabólico <ArrowRight size={16} /></span>
              </Link>
            </div>
            <p className="mt-6 text-xs text-white/60 max-w-xl">
              Esta análise tem fins educativos e de orientação. Não constitui diagnóstico médico.
              Agende sua consulta para avaliação clínica completa.
            </p>
          </div>
          <div className="border border-white/20 p-6 md:p-8">
            <p className="aevos-eyebrow" style={{color: "#00C4FF"}}>Como funciona</p>
            <ol className="mt-4 space-y-4 text-sm">
              {[
                "Escolha o perfil que mais se aproxima de você",
                "Responda 5 a 7 perguntas rápidas",
                "Receba uma leitura personalizada do seu perfil metabólico",
                "Agende uma consulta para avaliação clínica completa",
              ].map((s, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="font-display font-bold text-[#00C4FF] w-6">{String(i+1).padStart(2,"0")}</span>
                  <span className="text-white/85">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ============ PLANOS ============ */}
      <section className="section-pad" data-testid="home-plans">
        <div className="aevos-container">
          <div className="max-w-3xl">
            <div className="aevos-eyebrow mb-3">Planos & Investimento</div>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-black leading-[1.1]">
              Três programas, uma <span className="text-[#00C4FF]">filosofia</span>.
            </h2>
            <p className="mt-4 text-[#333333]">
              Acompanhamento integrado de 4 meses — escolha a profundidade que faz sentido para você.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-5">
            <PlanCard
              name="Start"
              priceFull="R$ 3.200"
              priceEss="R$ 2.900"
              items={[
                "Consulta médica + nutricional",
                "Bioimpedância BodyMetrix",
                "Plano alimentar e de treino personalizados",
              ]}
            />
            <PlanCard
              name="Performance"
              priceFull="R$ 4.200"
              priceEss="R$ 3.900"
              featured
              items={[
                "Tudo do Start",
                "Calorimetria Indireta",
                "Reavaliações ampliadas a cada 4 semanas",
              ]}
            />
            <PlanCard
              name="Elite"
              priceFull="R$ 6.200"
              priceEss="R$ 5.900"
              items={[
                "Tudo do Performance",
                "Sessões EXION BTL / Laser Corporal*",
                "Prioridade total e relatórios ampliados",
              ]}
            />
          </div>

          <div className="mt-10 p-6 border border-[#E0E0E0] bg-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="aevos-eyebrow">AEVOS 365</p>
              <h3 className="font-display font-semibold text-xl text-black mt-1">Membership Anual</h3>
              <p className="text-sm text-[#333] mt-1">A partir de <span className="font-semibold">R$ 690/mês</span> · ou R$ 7.500 à vista</p>
            </div>
            <Link to="/planos">
              <span className="btn-primary">Ver todos os planos <ArrowRight size={16} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SOBRE TEASER ============ */}
      <section className="section-pad bg-[#E6F8FF] border-y border-[#E0E0E0]" data-testid="home-about">
        <div className="aevos-container grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-2">
            <div className="aspect-[4/5] border border-[#E0E0E0] bg-white overflow-hidden">
              <img
                src="/assets/dr-guilherme.jpg"
                alt="Dr. Guilherme Affonso Lima"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="aevos-eyebrow mb-3">Sobre o Dr. Guilherme</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-black leading-[1.1]">
              Medicina baseada em evidência. <br/>Acompanhamento humano de verdade.
            </h2>
            <p className="mt-5 text-[#333333]">
              Dr. Guilherme Affonso Lima — médico com especialidade em Medicina Preventiva e Social
              (CRM SP 200364 · RQE 120948) — conduz na AEVOS uma equipe multidisciplinar focada em
              saúde metabólica, performance e longevidade.
            </p>
            <div className="mt-7">
              <Link to="/sobre" data-testid="home-about-cta">
                <span className="btn-ghost">Conhecer o Dr. Guilherme <ArrowRight size={16} /></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ B2B ============ */}
      <section className="section-pad" data-testid="home-b2b">
        <div className="aevos-container border border-black p-10 md:p-16 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="aevos-eyebrow mb-3">Parcerias AEVOS</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-black leading-[1.1]">
              Sua empresa ou estúdio oferece saúde de verdade?
            </h2>
            <p className="mt-5 text-[#333333]">
              Conecte sua audiência a um padrão clínico AEVOS. Programas para estúdios, academias,
              marcas, equipes de RH e influenciadores.
            </p>
          </div>
          <div className="lg:text-right">
            <Link to="/parcerias" data-testid="home-b2b-cta">
              <span className="btn-primary">Quero ser parceiro <ArrowRight size={16} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="bg-black text-white section-pad" data-testid="home-final-cta">
        <div className="aevos-container text-center">
          <div className="aevos-eyebrow mb-4 inline-block">Próximo passo</div>
          <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.1] max-w-3xl mx-auto">
            Pronto para construir uma rotina que sustenta sua <span className="text-[#00C4FF]">performance</span>?
          </h2>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link to="/contato">
              <span className="btn-cyan">Agendar Consulta Inicial <ArrowRight size={16} /></span>
            </Link>
            <Link to="/mapeamento">
              <span className="btn-ghost" style={{borderColor:"#FFFFFF", color:"#FFFFFF"}}>Fazer Mapeamento IA</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
