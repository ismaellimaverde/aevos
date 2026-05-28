# PRD — Clínica AEVOS — Site Institucional

## Problema original
Construir o site final da Clínica AEVOS (Dr. Guilherme Affonso) em português (BR), seguindo
estritamente o Brand Book AEVOS v1.0. Site deve servir como motor de aquisição de leads
qualificados, agendamento de consultas, autoridade digital e portal B2B.

## Escolhas do usuário
- **Arquitetura**: multi-páginas (Home, Sobre, Método, Planos, Tecnologia, Mapeamento IA, Parcerias, Contato)
- **Quiz IA**: Claude (Anthropic) via Emergent Universal Key — em produção
- **Conteúdo**: textos do briefing + placeholders para fotos (Dr. Guilherme, clínica, equipamentos)
- **WhatsApp flutuante**: número real (11) 91996-4646
- **Formulário B2B**: salva em MongoDB e mostra tela de sucesso
- **Logomarca**: cliente vai enviar; usar versão SVG provisória em destaque até lá

## Arquitetura
**Backend (FastAPI + MongoDB)**
- `POST /api/quiz/submit` — recebe perfil + respostas + dados de contato; chama Claude (`claude-sonnet-4-6`)
  via `emergentintegrations.llm.chat.LlmChat`; retorna `{title, analysis, recommendations, disclaimer}`
  e persiste em `quiz_submissions`.
- `POST /api/leads/partnership` — salva em `partnership_leads`.
- `POST /api/leads/contact` — salva em `contact_leads`.
- `GET /api/leads/summary` — counts agregados.

**Frontend (React + Tailwind + shadcn/ui)**
- Brand Book AEVOS aplicado em `index.css` (vars CSS, Poppins + Inter via Google Fonts).
- Header sticky, Footer institucional preto, WhatsApp float fixo.
- Quiz multi-step com progresso, consentimento LGPD, disclaimer CFM.
- Switch shadcn no /planos para alternar "Essencial"/"Completa".
- Selects shadcn em parcerias/contato; toasts via sonner.

## Personas
- **Praticante de academia** — busca otimizar composição corporal
- **Atleta amador** — quer evoluir performance com base científica
- **Dificuldade de emagrecer** — quer entender biologia metabólica
- **Executivo de alta performance** — energia, foco, longevidade
- **Saúde desorganizada** — reorganizar hábitos e exames

## Requisitos centrais (estáticos)
- Aderência rígida ao Brand Book: paleta #000000/#00C4FF/#FFFFFF/#333/#E0E0E0/#E6F8FF; Poppins
  (títulos), Inter (corpo); SEM gradientes, sombras excessivas ou cores fora da paleta.
- Tom de voz sóbrio, científico, encorajador.
- Conformidade CFM: disclaimer explícito no quiz; sem promessa de resultado; sem "antes e depois".
- LGPD: consentimento explícito antes do quiz; texto sobre uso de dados.

## O que foi implementado (Dec/2025)
- [x] 8 páginas funcionais com rotas
- [x] Header sticky + mobile menu + Footer institucional
- [x] WhatsApp float com número real
- [x] Hero molecular com slogan "Ciência que multiplica vida"
- [x] Cards de tecnologia (BodyMetrix, Calorimetria, EXION, Laser)
- [x] Página de Planos com Switch Essencial/Completa + AEVOS 365 + Flex Online
- [x] Quiz Metabólico Multi-step (perfil → 7 perguntas → captura LGPD → IA Claude → resultado)
- [x] Formulário B2B persistido no Mongo (estúdio/academia/marca/RH/influenciador/médico)
- [x] Formulário de Contato persistido no Mongo
- [x] Backend 100% testado · Frontend 100% testado (iteration_1.json)

## Backlog priorizado (Fase 2)
- **P0**: Substituir placeholders por fotos reais do Dr. Guilherme, clínica, equipamentos; substituir
  logo SVG provisória pela versão oficial assim que cliente enviar.
- **P1**: Subpáginas dedicadas por tecnologia (BodyMetrix, Calorimetria, EXION, Laser) com FAQ.
- **P1**: Página de Depoimentos em vídeo (com autorização LGPD).
- **P1**: Integração Email/WhatsApp automático ao receber lead (Zapier/n8n/Make).
- **P2**: Blog/Hub de conteúdo com categorias.
- **P2**: Landings de SEO local (/medicina-longevidade-mogi-das-cruzes, /saude-metabolica-alto-tiete).
- **P2**: Schema.org (Physician, MedicalClinic, FAQPage, LocalBusiness).
- **P2**: Chatbot informativo (com validação jurídica).
- **P2**: Política de Privacidade e Termos de Uso revisados por advogado.

## Próximos passos
1. Receber e integrar fotos reais + logomarca oficial AEVOS
2. Configurar GA4 + GTM + Meta Pixel
3. Construir landings de SEO local
