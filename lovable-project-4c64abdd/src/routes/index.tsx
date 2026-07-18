import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Heart,
  Ear,
  Brain,
  Sparkles,
  ShieldCheck,
  UserRound,
  Leaf,
  Lock,
  MessageCircle,
  MapPin,
  Clock,
  Phone,
  Star,
  ChevronRight,
  GraduationCap,
  Quote,
  ArrowRight,
} from "lucide-react";

import type { Variants } from "framer-motion";
import heroOffice from "@/assets/hero-office.jpg";
import cristinaAsset from "@/assets/cristina.png.asset.json";

export const Route = createFileRoute("/")({
  component: Home,
});

const WHATSAPP_URL =
  "https://wa.me/5511995338626?text=" +
  encodeURIComponent("Olá! Gostaria de agendar uma consulta.");
const GOOGLE_URL = "https://share.google/yFBKQfUyTvXeJaCV2";
const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("R. Niterói, 385 - Centro, São Caetano do Sul - SP, 09510-200");

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.08 } },
};

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Differentials />
      <About />
      <Areas />
      <HowItWorks />
      <Benefits />
      <Testimonials />
      <LocationHours />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ---------------- NAV ---------------- */

function Nav() {
  const links = [
    { label: "Sobre", href: "#sobre" },
    { label: "Áreas", href: "#areas" },
    { label: "Atendimento", href: "#atendimento" },
    { label: "Contato", href: "#contato" },
  ];
  return (
    <header className="fixed top-0 z-40 w-full backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="container-x flex items-center justify-between h-16">
        <a href="#top" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sage/15 text-sage">
            <Leaf className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <div className="font-serif text-[15px] text-ink">Cristina D. Morellato</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Psicóloga · CRP
            </div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink/80 hover:text-sage transition-colors relative after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-sage after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-sage text-white text-sm px-4 py-2 hover:bg-sage/90 transition-all soft-shadow"
        >
          <MessageCircle className="h-4 w-4" />
          Agendar
        </a>
      </div>
    </header>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section id="top" ref={ref} className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden grain-bg">
      <div className="container-x grid md:grid-cols-2 gap-12 items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white/70 px-3 py-1 text-xs text-sage mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-sage animate-pulse" />
            Atendimento presencial · São Caetano do Sul
          </div>
          <h1 className="font-serif text-4xl md:text-[54px] leading-[1.05] text-ink">
            Sua saúde emocional merece{" "}
            <span className="italic text-sage">cuidado</span>, acolhimento e{" "}
            <span className="italic text-petrol">atenção especializada</span>.
          </h1>
          <p className="mt-6 text-[17px] leading-relaxed text-ink/70 max-w-xl">
            Atendimento psicológico para jovens, adultos e idosos, promovendo autoconhecimento,
            equilíbrio emocional e qualidade de vida através de um acompanhamento ético,
            humanizado e personalizado.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-sage text-white px-6 py-3 text-sm font-medium hover:bg-sage/90 transition-all soft-shadow hover:-translate-y-0.5"
            >
              Agendar Consulta
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 text-ink px-6 py-3 text-sm font-medium hover:border-sage hover:text-sage transition-all"
            >
              Conheça Meu Trabalho
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-xs text-ink/60">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold" /> Ética e sigilo
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-gold" /> CRP · Especialista
            </div>
          </div>
        </motion.div>

        <motion.div style={{ y, opacity }} className="relative">
          <div className="relative rounded-3xl overflow-hidden soft-shadow border border-white/60">
            <img
              src={heroOffice}
              alt="Consultório de psicologia moderno e acolhedor"
              width={1280}
              height={1280}
              className="w-full h-[520px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-sage/20 via-transparent to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute -bottom-6 -left-6 md:-left-10 bg-white rounded-2xl p-4 pr-6 soft-shadow flex items-center gap-3 border border-border/60"
          >
            <div className="h-10 w-10 rounded-full bg-beige flex items-center justify-center">
              <Heart className="h-5 w-5 text-gold" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Atendimento
              </div>
              <div className="text-sm font-medium text-ink">Humanizado & Individualizado</div>
            </div>
          </motion.div>
          <div className="absolute -top-8 -right-8 h-40 w-40 rounded-full bg-sage/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 right-10 h-32 w-32 rounded-full bg-gold/15 blur-3xl pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- DIFFERENTIALS ---------------- */

function Differentials() {
  const items = [
    { icon: Heart, title: "Atendimento Humanizado", desc: "Escuta empática que respeita seu tempo." },
    { icon: Ear, title: "Escuta Qualificada", desc: "Atenção plena à sua história." },
    { icon: Brain, title: "Psicologia Clínica", desc: "Fundamentação teórica e experiência." },
    { icon: Sparkles, title: "Analítica Junguiana", desc: "Abordagem profunda de autoconhecimento." },
    { icon: ShieldCheck, title: "Saúde Mental", desc: "Especialista em cuidado integral." },
    { icon: UserRound, title: "Personalizado", desc: "Plano terapêutico único para você." },
    { icon: Leaf, title: "Ambiente Seguro", desc: "Espaço acolhedor e reservado." },
    { icon: Lock, title: "Ética & Sigilo", desc: "Compromisso absoluto com sua privacidade." },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-x">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Diferenciais</div>
          <h2 className="font-serif text-3xl md:text-4xl text-ink">
            Um cuidado construído com <span className="italic text-sage">presença</span>
          </h2>
        </Reveal>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {items.map((it) => (
            <motion.div
              key={it.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group rounded-2xl border border-border/70 bg-white p-6 hover:border-sage/60 hover:shadow-[0_20px_40px_-20px_rgba(143,175,154,0.35)] transition-all"
            >
              <div className="h-11 w-11 rounded-xl bg-sage/10 text-sage flex items-center justify-center mb-4 group-hover:bg-sage group-hover:text-white transition-colors">
                <it.icon className="h-5 w-5" />
              </div>
              <div className="font-serif text-lg text-ink">{it.title}</div>
              <p className="text-sm text-ink/60 mt-1">{it.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */

function About() {
  const specs = [
    "Psicologia Clínica",
    "Psicologia Analítica Junguiana",
    "Recursos Humanos",
    "Psiquiatria",
    "Saúde Mental",
    "Dependência Química",
  ];
  return (
    <section id="sobre" className="py-24 bg-beige/40">
      <div className="container-x grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-sage/10 rotate-[-3deg]" />
            <div className="relative rounded-[1.75rem] overflow-hidden soft-shadow border border-white">
              <img
                src={cristinaAsset.url}
                alt="Psicóloga Cristina D. Morellato"
                loading="lazy"
                className="w-full h-[560px] object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl px-5 py-4 soft-shadow border border-border/60">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Desde</div>
              <div className="font-serif text-2xl text-sage">2007</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Sobre mim</div>
          <h2 className="font-serif text-3xl md:text-[42px] leading-tight text-ink">
            Conheça <span className="italic text-sage">Cristina D. Morellato</span>
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink/75">
            <p>
              Cristina D. Morellato é <strong className="text-ink">Psicóloga Clínica</strong>,
              formada em Psicologia pela UNIABC em 2007, com sólida trajetória dedicada ao cuidado
              da saúde mental.
            </p>
            <p>
              Possui Pós-graduação em Psicologia Analítica Junguiana pela Universidade Municipal de
              São Caetano do Sul (USCS), além de especializações em Recursos Humanos, Psiquiatria,
              Saúde Mental e Dependência Química.
            </p>
            <p>
              Reconhecida como <strong className="text-ink">Especialista em Psicologia Clínica</strong>{" "}
              pelo Conselho Regional de Psicologia, oferece um atendimento acolhedor, ético e
              individualizado — auxiliando jovens, adultos e idosos a enfrentarem desafios
              emocionais, desenvolverem o autoconhecimento e conquistarem maior qualidade de vida.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-border bg-white p-6">
            <div className="flex items-center gap-2 text-sm font-medium text-ink mb-4">
              <GraduationCap className="h-4 w-4 text-gold" />
              Formação e Especializações
            </div>
            <div className="flex flex-wrap gap-2">
              {specs.map((s) => (
                <span
                  key={s}
                  className="text-xs px-3 py-1.5 rounded-full bg-sage/10 text-sage border border-sage/20"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border text-xs text-ink/60">
              Especialista em Psicologia Clínica reconhecida pelo CRP.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- AREAS ---------------- */

function Areas() {
  const areas = [
    { title: "Ansiedade", desc: "Compreender e regular emoções intensas.", tone: "from-sage/25 to-sage/5" },
    { title: "Depressão", desc: "Reconstruir sentido, energia e esperança.", tone: "from-petrol/25 to-petrol/5" },
    { title: "Conflitos Familiares", desc: "Diálogo, escuta e reconexão.", tone: "from-beige to-white" },
    { title: "Insegurança", desc: "Fortalecer autoestima e autoconfiança.", tone: "from-gold/20 to-white" },
    { title: "Sexualidade", desc: "Acolhimento sem julgamentos.", tone: "from-sage/20 to-white" },
    { title: "Orientação Profissional", desc: "Clareza para escolhas de carreira.", tone: "from-petrol/20 to-white" },
    { title: "Psicoterapia para Jovens", desc: "Autoconhecimento na adolescência.", tone: "from-sage/25 to-white" },
    { title: "Psicoterapia para Adultos", desc: "Novos caminhos para o dia a dia.", tone: "from-beige to-white" },
    { title: "Psicoterapia para Idosos", desc: "Cuidado emocional em todas as fases.", tone: "from-gold/15 to-white" },
  ];
  return (
    <section id="areas" className="py-24 bg-white">
      <div className="container-x">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Áreas de atendimento</div>
          <h2 className="font-serif text-3xl md:text-4xl text-ink">
            Um espaço para <span className="italic text-sage">cada momento</span> da sua vida
          </h2>
        </Reveal>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {areas.map((a) => (
            <motion.article
              key={a.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group rounded-2xl overflow-hidden border border-border bg-white hover:border-sage/50 hover:shadow-[0_24px_50px_-24px_rgba(111,143,157,0.35)] transition-all"
            >
              <div className={`h-40 bg-gradient-to-br ${a.tone} relative flex items-end p-5`}>
                <div className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center text-sage group-hover:bg-sage group-hover:text-white transition-colors">
                  <Leaf className="h-4 w-4" />
                </div>
                <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.7),transparent_60%)]" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl text-ink">{a.title}</h3>
                <p className="text-sm text-ink/60 mt-2">{a.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sage">
                  Saiba mais
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- HOW IT WORKS ---------------- */

function HowItWorks() {
  const steps = [
    { icon: MessageCircle, title: "Primeiro contato via WhatsApp", desc: "Converse comigo diretamente e tire suas dúvidas iniciais." },
    { icon: Clock, title: "Agendamento", desc: "Escolha o horário mais confortável para a primeira conversa." },
    { icon: UserRound, title: "Primeira sessão", desc: "Um encontro para nos conhecermos e alinharmos objetivos." },
    { icon: Sparkles, title: "Plano terapêutico individualizado", desc: "Construído a partir das suas necessidades." },
    { icon: Heart, title: "Acompanhamento contínuo", desc: "Um caminho de evolução com presença e cuidado." },
  ];
  return (
    <section id="atendimento" className="py-24 bg-beige/40">
      <div className="container-x">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Como funciona</div>
          <h2 className="font-serif text-3xl md:text-4xl text-ink">
            Uma jornada com <span className="italic text-sage">clareza</span>
          </h2>
        </Reveal>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-sage via-gold/40 to-transparent md:left-1/2" />
          <div className="space-y-10">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className={`relative md:grid md:grid-cols-2 md:gap-12 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <div className={`pl-16 md:pl-0 ${i % 2 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"}`}>
                    <div className="text-xs uppercase tracking-widest text-gold mb-1">
                      Etapa {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="font-serif text-xl text-ink">{s.title}</h3>
                    <p className="text-sm text-ink/60 mt-2">{s.desc}</p>
                  </div>
                  <div className="absolute left-0 top-1 md:left-1/2 md:-translate-x-1/2">
                    <div className="h-12 w-12 rounded-full bg-white border border-sage/40 text-sage flex items-center justify-center soft-shadow">
                      <s.icon className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- BENEFITS ---------------- */

function Benefits() {
  const items = [
    "Atendimento Humanizado",
    "Escuta Ativa",
    "Sigilo Profissional",
    "Ambiente Seguro",
    "Tratamento Individualizado",
    "Desenvolvimento Emocional",
    "Qualidade de Vida",
    "Bem-estar Mental",
  ];
  return (
    <section className="py-24 bg-white">
      <div className="container-x grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Benefícios</div>
          <h2 className="font-serif text-3xl md:text-4xl text-ink">
            O que você pode esperar do <span className="italic text-sage">acompanhamento</span>
          </h2>
          <p className="mt-5 text-ink/70">
            Cada sessão é pensada para promover autoconsciência, equilíbrio e melhora contínua da
            sua qualidade de vida.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-sage text-white px-6 py-3 text-sm font-medium hover:bg-sage/90 transition-all soft-shadow"
          >
            Começar agora
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {items.map((b) => (
            <motion.li
              key={b}
              variants={fadeUp}
              className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 hover:border-sage/50 transition-colors"
            >
              <div className="h-8 w-8 rounded-full bg-sage/10 flex items-center justify-center text-sage">
                <Heart className="h-4 w-4" />
              </div>
              <span className="text-sm text-ink">{b}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */

function Testimonials() {
  const items = [
    {
      name: "Paciente A.",
      text: "Depoimento ilustrativo para demonstração do layout — encontrei um espaço de escuta que fez toda a diferença.",
    },
    {
      name: "Paciente B.",
      text: "Depoimento ilustrativo para demonstração do layout — atendimento acolhedor, ético e profissional.",
    },
    {
      name: "Paciente C.",
      text: "Depoimento ilustrativo para demonstração do layout — desde as primeiras sessões percebi mudanças significativas.",
    },
  ];
  return (
    <section className="py-24 bg-beige/40 overflow-hidden">
      <div className="container-x">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Depoimentos</div>
          <h2 className="font-serif text-3xl md:text-4xl text-ink">
            Histórias que traduzem a <span className="italic text-sage">experiência</span>
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <figure className="h-full rounded-2xl bg-white border border-border p-7 soft-shadow relative">
                <Quote className="h-8 w-8 text-sage/30 absolute top-5 right-5" />
                <div className="flex gap-0.5 text-gold mb-4">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-gold" />
                  ))}
                </div>
                <blockquote className="text-[15px] leading-relaxed text-ink/75 italic">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-5 pt-5 border-t border-border text-sm text-ink font-medium">
                  {t.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- LOCATION + HOURS ---------------- */

function LocationHours() {
  const hours = [
    ["Segunda-feira", "10:30 às 20:30"],
    ["Terça-feira", "08:00 às 20:30"],
    ["Quarta-feira", "10:30 às 21:00"],
    ["Quinta-feira", "08:00 às 21:00"],
    ["Sexta-feira", "09:00 às 18:00"],
    ["Sábado", "Fechado"],
    ["Domingo", "Fechado"],
  ] as const;

  return (
    <section className="py-24 bg-white">
      <div className="container-x grid lg:grid-cols-2 gap-10">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Localização</div>
          <h2 className="font-serif text-3xl md:text-4xl text-ink mb-6">
            Consultório em <span className="italic text-sage">São Caetano do Sul</span>
          </h2>
          <div className="rounded-2xl overflow-hidden soft-shadow border border-border">
            <iframe
              title="Mapa do consultório"
              src="https://www.google.com/maps?q=R.%20Niter%C3%B3i%2C%20385%20-%20Centro%2C%20S%C3%A3o%20Caetano%20do%20Sul%20-%20SP%2C%2009510-200&output=embed"
              className="w-full h-[360px] border-0"
              loading="lazy"
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-start gap-3 text-sm text-ink/80">
              <MapPin className="h-5 w-5 text-sage mt-0.5" />
              <div>
                R. Niterói, 385 — Centro
                <br />
                São Caetano do Sul – SP, 09510-200
              </div>
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-sage/40 text-sage px-5 py-2.5 text-sm font-medium hover:bg-sage hover:text-white transition-colors"
            >
              Como chegar
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Horários</div>
          <h2 className="font-serif text-3xl md:text-4xl text-ink mb-6">
            Horário de <span className="italic text-sage">funcionamento</span>
          </h2>
          <div className="rounded-2xl border border-border overflow-hidden">
            {hours.map(([day, time], i) => {
              const closed = time === "Fechado";
              return (
                <div
                  key={day}
                  className={`flex items-center justify-between px-6 py-4 text-sm ${
                    i % 2 ? "bg-beige/40" : "bg-white"
                  }`}
                >
                  <span className="text-ink font-medium">{day}</span>
                  <span className={closed ? "text-ink/40" : "text-sage font-medium"}>{time}</span>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */

function Contact() {
  return (
    <section id="contato" className="py-24 grain-bg">
      <div className="container-x">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-3">Contato</div>
          <h2 className="font-serif text-4xl md:text-5xl text-ink">
            Vamos <span className="italic text-sage">conversar</span>?
          </h2>
          <p className="mt-4 text-ink/70">
            O primeiro passo é sempre o mais importante. Estou à disposição para te acolher.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="group rounded-2xl bg-white border border-border p-8 hover:border-sage/60 hover:-translate-y-1 transition-all soft-shadow"
          >
            <div className="h-11 w-11 rounded-xl bg-sage/10 text-sage flex items-center justify-center mb-4 group-hover:bg-sage group-hover:text-white transition-colors">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</div>
            <div className="font-serif text-xl text-ink mt-1">(11) 99533-8626</div>
            <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-sage">
              Agendar pelo WhatsApp <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </a>
          <a
            href={GOOGLE_URL}
            target="_blank"
            rel="noreferrer"
            className="group rounded-2xl bg-white border border-border p-8 hover:border-gold/60 hover:-translate-y-1 transition-all soft-shadow"
          >
            <div className="h-11 w-11 rounded-xl bg-gold/10 text-gold flex items-center justify-center mb-4 group-hover:bg-gold group-hover:text-white transition-colors">
              <Star className="h-5 w-5" />
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Google Meu Negócio</div>
            <div className="font-serif text-xl text-ink mt-1">Avaliações</div>
            <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold">
              Ver avaliações no Google <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </a>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="group rounded-2xl bg-white border border-border p-8 hover:border-petrol/60 hover:-translate-y-1 transition-all soft-shadow"
          >
            <div className="h-11 w-11 rounded-xl bg-petrol/10 text-petrol flex items-center justify-center mb-4 group-hover:bg-petrol group-hover:text-white transition-colors">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Localização</div>
            <div className="font-serif text-xl text-ink mt-1">R. Niterói, 385</div>
            <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-petrol">
              Centro · São Caetano do Sul <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FLOATING WHATSAPP ---------------- */

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Agendar consulta pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-whatsapp/50 animate-ping" />
      <span className="relative flex items-center gap-2 rounded-full bg-whatsapp text-white pl-4 pr-5 py-3.5 soft-shadow hover:scale-105 transition-transform">
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline text-sm font-medium">Fale comigo</span>
      </span>
    </a>
  );
}

/* ---------------- FOOTER ---------------- */

function Footer() {
  return (
    <footer className="bg-ink text-white/80 pt-16 pb-8">
      <div className="container-x grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sage/25 text-sage">
              <Leaf className="h-4 w-4" />
            </span>
            <div>
              <div className="font-serif text-white text-lg">Cristina D. Morellato</div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/50">Psicóloga · CRP</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-white/60 max-w-md">
            Psicologia Clínica e Analítica Junguiana. Um espaço de escuta, cuidado e acolhimento
            em São Caetano do Sul.
          </p>
        </div>
        <div>
          <div className="text-white text-sm font-medium mb-4">Contato</div>
          <ul className="space-y-2 text-sm text-white/60">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-sage" /> (11) 99533-8626
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-sage mt-0.5" /> R. Niterói, 385 · São Caetano do Sul
            </li>
            <li>
              <a href={GOOGLE_URL} target="_blank" rel="noreferrer" className="hover:text-sage">
                Google Meu Negócio
              </a>
            </li>
            <li>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="hover:text-sage">
                Google Maps
              </a>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-white text-sm font-medium mb-4">Horário</div>
          <ul className="space-y-1 text-sm text-white/60">
            <li>Seg 10:30–20:30</li>
            <li>Ter 08:00–20:30</li>
            <li>Qua 10:30–21:00</li>
            <li>Qui 08:00–21:00</li>
            <li>Sex 09:00–18:00</li>
            <li>Sáb & Dom · Fechado</li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-12 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-4 text-xs text-white/40">
        <div>© {new Date().getFullYear()} Cristina D. Morellato. Todos os direitos reservados.</div>
        <div className="flex gap-5">
          <a href="#" className="hover:text-white">Política de Privacidade</a>
          <a href="#" className="hover:text-white">LGPD</a>
          <a href="#top" className="hover:text-white">Mapa do Site</a>
        </div>
      </div>
    </footer>
  );
}
