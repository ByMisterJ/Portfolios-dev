import { useEffect, useRef, useState } from "react";

// ─── TYPES ───────────────────────────────
interface Stat       { num: string; label: string }
interface StackGroup { category: string; tags: string[] }
interface Project    { lang: string; name: string; desc: string; url: string }
interface Job        { role: string; company: string; date: string }
interface School     { school: string; degree: string; date: string }
interface Cert       { name: string; issuer: string; url: string; inProgress: boolean }

// ─── DATA ────────────────────────────────
const STATS: Stat[] = [
  { num: "120+", label: "Repositorios"   },
  { num: "3+",   label: "Años activo"    },
  { num: "30+",  label: "Tecnologías"    },
  { num: "3",    label: "Certificaciones"},
];

const STACK: StackGroup[] = [
  { category: "Frontend",         tags: ["HTML5","CSS","JavaScript","Angular","WordPress","PrestaShop"] },
  { category: "Backend",          tags: ["Java","Kotlin","PHP","Python","Kotlin Multiplatform","JWT"]   },
  { category: "Bases de datos",   tags: ["MySQL","PostgreSQL","SQLite","DynamoDB","NoSQL"]              },
  { category: "DevOps & Cloud",   tags: ["Docker","AWS","Git","GitHub"]                                },
  { category: "Automatización",   tags: ["n8n","Workflows"]                                            },
  { category: "Sistemas & Redes", tags: ["Redes","SSOO","Hardware"]                                    },
];

const PROJECTS: Project[] = [
  {
    lang: "Kotlin",
    name: "App Gestión Reservas NTTData",
    desc: "Aplicación de gestión de reservas para NTTData. Proyecto intermodular en equipo (2DAM) con arquitectura limpia y UI nativa Android.",
    url:  "https://github.com/ByMisterJ/App_Gestion_Reservas_NTTData",
  },
  {
    lang: "Java",
    name: "Java Hybrid Database Service",
    desc: "Sistema de historial de streaming con persistencia políglota. Arquitectura híbrida PostgreSQL (RDS) + Jackson para ingesta JSON a escala.",
    url:  "https://github.com/ByMisterJ/Java-Hybrid-Database-Service",
  },
  {
    lang: "Kotlin",
    name: "Actividades Corrutinas Kotlin",
    desc: "Ejercicios prácticos sobre programación asíncrona: suspending functions, flows, scopes y patrones de concurrencia en Kotlin.",
    url:  "https://github.com/ByMisterJ/Actividades-corrutinas-Kotlin",
  },
  {
    lang: "Kotlin",
    name: "App Permiso Contactos",
    desc: "App Android demostrativa del sistema de permisos en tiempo de ejecución para acceso a contactos del dispositivo.",
    url:  "https://github.com/ByMisterJ/App_Permiso_Contactos",
  },
  {
    lang: "Kotlin",
    name: "Mini Proyecto Persistencia Datos",
    desc: "Proyecto colaborativo con múltiples estrategias de almacenamiento en aplicaciones Kotlin multiplataforma.",
    url:  "https://github.com/riggssssss/MiniProyectoPersistenciaDatos",
  },
];

const EXPERIENCE: Job[] = [
  { role: "Desarrollador de aplicaciones", company: "Clicacs · Castellón",                date: "Feb 2026 → Presente" },
  { role: "Desarrollador web",             company: "Angal Informática S.L. · Castellón", date: "Mar – Jun 2024"      },
  { role: "Técnico informático",           company: "Inforcopy Planelles · Borriana",      date: "Mar – Jun 2022"      },
];

const EDUCATION: School[] = [
  { school: "IES Álvaro Falomir", degree: "CFGS — Desarrollo de Aplicaciones Multiplataforma (DAM)", date: "Sep 2025 → Jun 2026" },
  { school: "IES Álvaro Falomir", degree: "CFGS — Desarrollo de Aplicaciones Web + SMR/SMX",         date: "Sep 2021 → Jun 2023" },
  { school: "freeCodeCamp",       degree: "Relational Databases — Fundamentals",                      date: "Mar 2026 → En curso"  },
];

const CERTS: Cert[] = [
  { name: "PHP: Fundamentos",    issuer: "OpenWebinars · Abr 2024",           url: "https://openwebinars.net/cert/ylGU", inProgress: false },
  { name: "PHP",                 issuer: "OpenWebinars · Abr 2024",           url: "https://openwebinars.net/cert/bfSZ", inProgress: false },
  { name: "AWS Cloud Practitioner", issuer: "Amazon Web Services · En progreso", url: "#",                              inProgress: true  },
];

// ─── HOOK: useReveal ─────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

// ─── COMPONENT: Reveal wrapper ───────────
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── COMPONENT: Nav ──────────────────────
function Nav({ progress }: { progress: number }) {
  const links = ["about","stack","projects","experience","contact"];
  const labels: Record<string, string> = {
    about: "Sobre mí", stack: "Stack", projects: "Proyectos",
    experience: "Experiencia", contact: "Contacto",
  };
  return (
    <>
      <div style={{ position:"fixed",top:0,left:0,height:3,zIndex:200,
        background:"linear-gradient(90deg,#2563eb,#7c3aed)",
        width:`${progress}%`, transition:"width 0.1s", borderRadius:"0 2px 2px 0" }} />
      <nav style={{ position:"fixed",top:0,left:0,right:0,zIndex:100,
        padding:"18px 52px",display:"flex",justifyContent:"space-between",alignItems:"center",
        background:"rgba(245,247,250,0.85)",backdropFilter:"blur(24px)",
        borderBottom:"1px solid rgba(180,195,220,0.45)",
        boxShadow:"0 1px 0 rgba(0,0,0,0.04)" }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace",fontSize:"1rem",fontWeight:500,color:"#0f172a" }}>
          <span style={{ color:"#2563eb" }}>ja</span>.dev
        </div>
        <div style={{ display:"flex",gap:32 }}>
          {links.map(id => (
            <a key={id} href={`#${id}`}
              style={{ color:"#64748b",textDecoration:"none",fontSize:"0.84rem",fontWeight:600,
                letterSpacing:"0.03em",transition:"color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color="#2563eb")}
              onMouseLeave={e => (e.currentTarget.style.color="#64748b")}>
              {labels[id]}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}

// ─── COMPONENT: Hero ─────────────────────
function Hero() {
  return (
    <section id="hero" style={{ minHeight:"100vh",display:"flex",flexDirection:"column",
      justifyContent:"center",paddingTop:120,position:"relative",zIndex:1,
      maxWidth:1080,margin:"0 auto",padding:"120px 48px" }}>
      <p style={{ fontFamily:"'JetBrains Mono',monospace",fontSize:"0.78rem",color:"#2563eb",
        letterSpacing:"0.18em",textTransform:"uppercase",marginBottom:22,
        display:"inline-flex",alignItems:"center",gap:10,
        animation:"fadeUp 0.6s 0.1s forwards",opacity:0 }}>
        <span style={{ display:"inline-block",width:30,height:2,background:"#2563eb",borderRadius:2 }}/>
        Full-Stack &amp; Multiplatform Developer
      </p>
      <h1 style={{ fontSize:"clamp(3.2rem,8vw,6.5rem)",fontWeight:800,lineHeight:1.0,
        letterSpacing:"-0.04em",color:"#0f172a",
        animation:"fadeUp 0.7s 0.25s forwards",opacity:0 }}>
        Jose<br/>
        <span style={{ background:"linear-gradient(135deg,#2563eb,#7c3aed)",
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>
          Aranda.
        </span>
      </h1>
      <p style={{ marginTop:24,fontSize:"1.08rem",color:"#334155",fontWeight:400,
        maxWidth:500,lineHeight:1.78,animation:"fadeUp 0.7s 0.4s forwards",opacity:0 }}>
        Desarrollo aplicaciones web y multiplataforma con una visión técnica integral —
        desde la interfaz hasta la infraestructura.
      </p>
      <div style={{ marginTop:44,display:"flex",gap:14,flexWrap:"wrap",
        animation:"fadeUp 0.7s 0.55s forwards",opacity:0 }}>
        <a href="#projects" style={btnPrimary}>Ver proyectos</a>
        <a href="#contact"  style={btnGhost}>Contactar</a>
      </div>
      <div style={{ marginTop:64,display:"flex",flexWrap:"wrap",
        animation:"fadeUp 0.7s 0.7s forwards",opacity:0 }}>
        {STATS.map((s, i) => (
          <div key={i} style={{ display:"flex",flexDirection:"column",gap:4,
            padding:"22px 34px",background:"rgba(255,255,255,0.72)",
            border:"1px solid rgba(180,195,220,0.45)",backdropFilter:"blur(16px)",
            boxShadow:"0 4px 24px rgba(37,99,235,0.07)",
            borderRadius: i===0 ? "14px 0 0 14px" : i===STATS.length-1 ? "0 14px 14px 0" : 0,
            borderLeft: i > 0 ? "none" : undefined }}>
            <span style={{ fontSize:"1.9rem",fontWeight:800,letterSpacing:"-0.03em",color:"#2563eb" }}>{s.num}</span>
            <span style={{ fontSize:"0.72rem",color:"#64748b",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em" }}>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── COMPONENT: SectionHeader ────────────
function SectionHeader({ tag, title }: { tag: string; title: string }) {
  return (
    <Reveal>
      <div style={{ marginBottom:52 }}>
        <span style={{ fontFamily:"'JetBrains Mono',monospace",fontSize:"0.73rem",color:"#2563eb",
          letterSpacing:"0.18em",textTransform:"uppercase",marginBottom:10,display:"block" }}>
          {tag}
        </span>
        <h2 style={{ fontSize:"clamp(1.9rem,4vw,2.8rem)",fontWeight:800,letterSpacing:"-0.03em",
          color:"#0f172a",lineHeight:1.1 }}>
          {title}
        </h2>
      </div>
    </Reveal>
  );
}

// ─── COMPONENT: GlassCard ────────────────
function GlassCard({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background:    hovered ? "rgba(255,255,255,0.90)" : "rgba(255,255,255,0.72)",
        border:        "1px solid rgba(180,195,220,0.45)",
        borderRadius:  18,
        backdropFilter:"blur(16px)",
        boxShadow:     hovered
          ? "0 12px 40px rgba(37,99,235,0.11), 0 2px 8px rgba(0,0,0,0.07)"
          : "0 4px 24px rgba(37,99,235,0.07), 0 1px 4px rgba(0,0,0,0.05)",
        transform:     hovered ? "translateY(-3px)" : "translateY(0)",
        transition:    "all 0.3s",
        ...style,
      }}>
      {children}
    </div>
  );
}

// ─── COMPONENT: About ────────────────────
function About() {
  return (
    <Section id="about">
      <SectionHeader tag="// 01 — Sobre mí" title="Quién soy" />
      <Reveal>
        <GlassCard style={{ padding:"40px 44px" }}>
          <p style={{ fontSize:"1.05rem",lineHeight:1.82,color:"#334155",fontWeight:400 }}>
            Soy <strong style={{ color:"#0f172a" }}>Jose Aranda Paricio</strong>, desarrollador Full-Stack &amp; Multiplataforma con
            formación en el IES Álvaro Falomir (Castellón). Mi trayectoria combina tres ciclos —{" "}
            <strong style={{ color:"#0f172a" }}>SMR/SMX, DAW y DAM</strong> — lo que me da una perspectiva técnica 360°:
            desde sistemas y redes hasta el frontend y el backend de aplicaciones modernas.<br/><br/>
            Me apasiona construir soluciones eficientes que funcionen en cualquier dispositivo.
            Actualmente trabajo como desarrollador en <strong style={{ color:"#0f172a" }}>Clicacs</strong> y dedico
            tiempo libre a explorar automatización con <strong style={{ color:"#0f172a" }}>n8n</strong>, arquitecturas de datos y
            desarrollo multiplataforma con Kotlin.
          </p>
        </GlassCard>
      </Reveal>
    </Section>
  );
}

// ─── COMPONENT: Stack ────────────────────
function Stack() {
  return (
    <Section id="stack">
      <SectionHeader tag="// 02 — Stack tecnológico" title="Tecnologías" />
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:18 }}>
        {STACK.map((g, i) => (
          <Reveal key={i} delay={i * 60}>
            <GlassCard style={{ padding:"26px 30px" }}>
              <div style={{ fontFamily:"'JetBrains Mono',monospace",fontSize:"0.7rem",fontWeight:500,
                letterSpacing:"0.15em",textTransform:"uppercase",color:"#2563eb",marginBottom:16 }}>
                {g.category}
              </div>
              <div style={{ display:"flex",flexWrap:"wrap",gap:7 }}>
                {g.tags.map(tag => <Tag key={tag} label={tag} />)}
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

// ─── COMPONENT: Tag ──────────────────────
function Tag({ label }: { label: string }) {
  const [hov, setHov] = useState(false);
  return (
    <span
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding:"5px 12px",borderRadius:6,
        background: hov ? "rgba(37,99,235,0.12)" : "rgba(37,99,235,0.06)",
        border:`1px solid ${hov ? "rgba(37,99,235,0.3)" : "rgba(37,99,235,0.12)"}`,
        fontSize:"0.79rem",color: hov ? "#2563eb" : "#334155",
        fontWeight:600,fontFamily:"'JetBrains Mono',monospace",
        transition:"all 0.2s",cursor:"default",
      }}>
      {label}
    </span>
  );
}

// ─── COMPONENT: Projects ─────────────────
function Projects() {
  return (
    <Section id="projects">
      <SectionHeader tag="// 03 — Proyectos" title="Lo que he construido" />
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))",gap:22 }}>
        {PROJECTS.map((p, i) => (
          <Reveal key={i} delay={i * 60}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
        <Reveal delay={PROJECTS.length * 60}>
          <GlassCard style={{ padding:30,display:"flex",flexDirection:"column",
            justifyContent:"center",alignItems:"center",textAlign:"center",minHeight:196,
            background:"linear-gradient(135deg,rgba(37,99,235,0.04),rgba(124,58,237,0.04))" }}>
            <span style={{ fontSize:"1.8rem",marginBottom:14 }}>📂</span>
            <h3 style={{ color:"#334155",marginBottom:8,fontWeight:700,fontSize:"0.97rem" }}>+60 repositorios</h3>
            <p style={{ fontSize:"0.83rem",color:"#64748b",marginBottom:20,lineHeight:1.65 }}>Explora todos mis proyectos en GitHub.</p>
            <a href="https://github.com/ByMisterJ" target="_blank" style={{ ...btnPrimary,fontSize:"0.82rem",padding:"10px 22px" }}>Ver GitHub</a>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  const [hov, setHov] = useState(false);
  return (
    <GlassCard style={{ padding:30,position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",top:0,left:0,right:0,height:3,
        background:"linear-gradient(90deg,#2563eb,#7c3aed)",
        borderRadius:"18px 18px 0 0",opacity: hov ? 1 : 0,transition:"opacity 0.3s" }}/>
      <span style={{ display:"inline-block",padding:"3px 11px",borderRadius:5,
        fontSize:"0.72rem",fontWeight:700,fontFamily:"'JetBrains Mono',monospace",
        marginBottom:14,background:"rgba(37,99,235,0.08)",
        border:"1px solid rgba(37,99,235,0.16)",color:"#2563eb" }}>
        {p.lang}
      </span>
      <h3 style={{ fontSize:"0.97rem",fontWeight:700,color:"#0f172a",marginBottom:10,lineHeight:1.4 }}>{p.name}</h3>
      <p style={{ fontSize:"0.84rem",color:"#64748b",lineHeight:1.65,marginBottom:20 }}>{p.desc}</p>
      <a href={p.url} target="_blank"
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{ fontSize:"0.8rem",color:"#2563eb",textDecoration:"none",
          fontWeight:700,display:"inline-flex",alignItems:"center",
          gap: hov ? 9 : 5,transition:"gap 0.2s" }}>
        Ver repositorio →
      </a>
    </GlassCard>
  );
}

// ─── COMPONENT: Experience ───────────────
function Experience() {
  return (
    <Section id="experience">
      <SectionHeader tag="// 04 — Experiencia & Educación" title="Trayectoria" />
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:52,alignItems:"start" }}>
        <div>
          <MonoLabel color="#2563eb" style={{ marginBottom:28 }}>Experiencia</MonoLabel>
          <div style={{ position:"relative",paddingLeft:4 }}>
            <div style={{ position:"absolute",left:19,top:8,bottom:0,width:1.5,
              background:"linear-gradient(to bottom,#2563eb,rgba(37,99,235,0.1))" }}/>
            {EXPERIENCE.map((job, i) => (
              <Reveal key={i} delay={i * 80}>
                <div style={{ padding:"0 0 30px 56px",position:"relative" }}>
                  <div style={{ position:"absolute",left:10,top:6,width:18,height:18,borderRadius:"50%",
                    background:"#fff",border:"2.5px solid #2563eb",
                    boxShadow:"0 0 0 4px rgba(37,99,235,0.1)" }}/>
                  <GlassCard style={{ padding:"22px 26px" }}>
                    <div style={{ display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8,marginBottom:4 }}>
                      <span style={{ fontSize:"0.93rem",fontWeight:700,color:"#0f172a" }}>{job.role}</span>
                      <span style={{ fontSize:"0.7rem",fontFamily:"'JetBrains Mono',monospace",color:"#2563eb",
                        background:"rgba(37,99,235,0.07)",padding:"3px 9px",borderRadius:5,
                        border:"1px solid rgba(37,99,235,0.14)" }}>{job.date}</span>
                    </div>
                    <div style={{ fontSize:"0.83rem",color:"#64748b",fontWeight:500 }}>{job.company}</div>
                  </GlassCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <MonoLabel color="#7c3aed" style={{ marginBottom:28 }}>Educación</MonoLabel>
          <div style={{ display:"flex",flexDirection:"column",gap:12,marginBottom:36 }}>
            {EDUCATION.map((edu, i) => (
              <Reveal key={i} delay={i * 70}>
                <GlassCard style={{ padding:"22px 26px" }}>
                  <div style={{ fontSize:"0.93rem",fontWeight:700,color:"#0f172a",marginBottom:5 }}>{edu.school}</div>
                  <div style={{ fontSize:"0.83rem",color:"#64748b",lineHeight:1.5,marginBottom:10 }}>{edu.degree}</div>
                  <span style={{ fontSize:"0.7rem",fontFamily:"'JetBrains Mono',monospace",color:"#7c3aed",
                    background:"rgba(124,58,237,0.07)",display:"inline-block",padding:"3px 9px",borderRadius:5,
                    border:"1px solid rgba(124,58,237,0.14)" }}>{edu.date}</span>
                </GlassCard>
              </Reveal>
            ))}
          </div>
          <MonoLabel color="#059669" style={{ marginBottom:16 }}>Certificaciones</MonoLabel>
          {CERTS.map((cert, i) => (
            <Reveal key={i} delay={i * 70}>
              <CertRow cert={cert} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function CertRow({ cert }: { cert: Cert }) {
  const [hov, setHov] = useState(false);
  const El = cert.inProgress ? "div" : "a";
  return (
    <El
      {...(!cert.inProgress ? { href: cert.url, target: "_blank" } : {})}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ display:"flex",alignItems:"center",gap:16,padding:"16px 22px",marginBottom:10,
        borderRadius:12,background: hov && !cert.inProgress ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.72)",
        border:`1px ${cert.inProgress ? "dashed" : "solid"} rgba(180,195,220,0.45)`,
        backdropFilter:"blur(12px)",boxShadow:"0 4px 24px rgba(37,99,235,0.07)",
        textDecoration:"none",color:"#0f172a",
        transform: hov && !cert.inProgress ? "translateX(5px)" : "translateX(0)",
        opacity: cert.inProgress ? 0.85 : 1,
        transition:"all 0.25s",cursor: cert.inProgress ? "default" : "pointer" }}>
      <div style={{ width:36,height:36,borderRadius:9,flexShrink:0,display:"flex",
        alignItems:"center",justifyContent:"center",fontSize:"1rem",
        background: cert.inProgress ? "rgba(245,158,11,0.1)" : "rgba(5,150,105,0.09)",
        border:`1px solid ${cert.inProgress ? "rgba(245,158,11,0.25)" : "rgba(5,150,105,0.2)"}` }}>
        {cert.inProgress ? "⏳" : "🏅"}
      </div>
      <div>
        <strong style={{ fontSize:"0.87rem",display:"block",color:"#0f172a",fontWeight:700 }}>{cert.name}</strong>
        <span style={{ fontSize:"0.75rem",color:"#64748b" }}>{cert.issuer}</span>
      </div>
      <span style={{ marginLeft:"auto",color: hov ? "#2563eb" : "#94a3b8",fontSize:"0.85rem",transition:"color 0.2s" }}>
        {cert.inProgress ? "pronto" : "↗"}
      </span>
    </El>
  );
}

// ─── COMPONENT: Contact ──────────────────
function Contact() {
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [message, setMessage] = useState("");
  const [status,  setStatus]  = useState<"idle"|"sending"|"success"|"error">("idle");

  const handleSubmit = async () => {
    if (status !== "idle") return;
    if (!name.trim() || !email.includes("@") || !message.trim()) return;
    setStatus("sending");
    await new Promise(r => setTimeout(r, 1200));
    setStatus("success");
    setName(""); setEmail(""); setMessage("");
    setTimeout(() => setStatus("idle"), 3000);
  };

  const submitLabels = { idle:"Enviar mensaje", sending:"Enviando...", success:"¡Enviado! ✓", error:"Error — inténtalo de nuevo" };

  return (
    <Section id="contact">
      <SectionHeader tag="// 05 — Contacto" title="Hablemos" />
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,alignItems:"start" }}>
        <Reveal>
          <GlassCard style={{ padding:"36px 40px" }}>
            <h3 style={{ fontSize:"1.25rem",fontWeight:800,color:"#0f172a",marginBottom:12,letterSpacing:"-0.02em" }}>
              ¿Tienes un proyecto en mente?
            </h3>
            <p style={{ color:"#64748b",lineHeight:1.72,fontSize:"0.9rem",marginBottom:28 }}>
              Estoy abierto a nuevas oportunidades, colaboraciones y proyectos interesantes.
            </p>
            <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
              {[
                { icon:"GH", text:"github.com/ByMisterJ",     href:"https://github.com/ByMisterJ" },
                { icon:"in", text:"jose-aranda-paricio",       href:"https://www.linkedin.com/in/jose-aranda-paricio-ab70412a2/" },
                { icon:"📍", text:"Borriana, Castellón — España", href:undefined },
              ].map(({ icon, text, href }) => {
                const El = href ? "a" : "span";
                return (
                  <El key={text} {...(href ? { href, target:"_blank" } : {})}
                    style={{ display:"flex",alignItems:"center",gap:12,
                      textDecoration:"none",color:"#334155",fontSize:"0.87rem",fontWeight:500 }}>
                    <div style={{ width:34,height:34,borderRadius:8,display:"flex",alignItems:"center",
                      justifyContent:"center",fontSize:"0.78rem",fontFamily:"'JetBrains Mono',monospace",
                      fontWeight:600,color:"#2563eb",background:"rgba(37,99,235,0.07)",
                      border:"1px solid rgba(37,99,235,0.13)" }}>
                      {icon}
                    </div>
                    {text}
                  </El>
                );
              })}
            </div>
          </GlassCard>
        </Reveal>
        <Reveal delay={100}>
          <GlassCard style={{ padding:"36px 40px" }}>
            {[
              { label:"Nombre",  value:name,    set:setName,    type:"text",  placeholder:"Tu nombre" },
              { label:"Email",   value:email,   set:setEmail,   type:"email", placeholder:"tu@email.com" },
            ].map(({ label, value, set, type, placeholder }) => (
              <div key={label} style={{ marginBottom:18 }}>
                <label style={{ display:"block",fontSize:"0.74rem",color:"#64748b",
                  textTransform:"uppercase",letterSpacing:"0.09em",marginBottom:7,fontWeight:600 }}>
                  {label}
                </label>
                <input type={type} value={value} placeholder={placeholder}
                  onChange={e => set(e.target.value)}
                  style={{ width:"100%",padding:"11px 15px",borderRadius:9,
                    background:"#fff",border:"1.5px solid rgba(180,195,220,0.45)",
                    color:"#0f172a",fontFamily:"'Plus Jakarta Sans',sans-serif",
                    fontSize:"0.9rem",outline:"none" }}/>
              </div>
            ))}
            <div style={{ marginBottom:18 }}>
              <label style={{ display:"block",fontSize:"0.74rem",color:"#64748b",
                textTransform:"uppercase",letterSpacing:"0.09em",marginBottom:7,fontWeight:600 }}>
                Mensaje
              </label>
              <textarea value={message} placeholder="Cuéntame sobre tu proyecto..."
                onChange={e => setMessage(e.target.value)}
                style={{ width:"100%",padding:"11px 15px",borderRadius:9,height:106,resize:"none",
                  background:"#fff",border:"1.5px solid rgba(180,195,220,0.45)",
                  color:"#0f172a",fontFamily:"'Plus Jakarta Sans',sans-serif",
                  fontSize:"0.9rem",outline:"none" }}/>
            </div>
            <button onClick={handleSubmit}
              style={{ ...btnPrimary, width:"100%",fontSize:"0.9rem",
                background: status==="success" ? "#059669" : status==="error" ? "#ef4444" : "#2563eb",
                cursor: status==="sending" ? "not-allowed" : "pointer" }}>
              {submitLabels[status]}
            </button>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  );
}

// ─── HELPERS ─────────────────────────────
function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ position:"relative",zIndex:1,maxWidth:1080,margin:"0 auto",padding:"120px 48px" }}>
      {children}
    </section>
  );
}

function MonoLabel({ children, color, style }: { children: React.ReactNode; color: string; style?: React.CSSProperties }) {
  return (
    <span style={{ fontFamily:"'JetBrains Mono',monospace",fontSize:"0.7rem",textTransform:"uppercase",
      letterSpacing:"0.15em",color,display:"block",...style }}>
      {children}
    </span>
  );
}

const btnPrimary: React.CSSProperties = {
  padding:"13px 30px",borderRadius:10,background:"#2563eb",color:"#fff",
  fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,fontSize:"0.88rem",
  border:"none",cursor:"pointer",textDecoration:"none",display:"inline-block",
  boxShadow:"0 4px 16px rgba(37,99,235,0.28)",transition:"all 0.2s",
};

const btnGhost: React.CSSProperties = {
  padding:"13px 30px",borderRadius:10,background:"#fff",
  border:"1.5px solid rgba(180,195,220,0.45)",color:"#334155",
  fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,fontSize:"0.88rem",
  cursor:"pointer",textDecoration:"none",display:"inline-block",transition:"all 0.2s",
};

// ─── APP ─────────────────────────────────
export default function App() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const p = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      setProgress(p);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        body { font-family:'Plus Jakarta Sans',sans-serif; background:#f5f7fa; color:#0f172a; overflow-x:hidden; line-height:1.6; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
      `}</style>
      <div style={{ position:"fixed",inset:0,zIndex:0,pointerEvents:"none",
        background:`radial-gradient(ellipse 70% 50% at 10% 0%, rgba(37,99,235,0.06) 0%, transparent 60%),
                    radial-gradient(ellipse 50% 40% at 90% 90%, rgba(124,58,237,0.05) 0%, transparent 60%),
                    radial-gradient(ellipse 60% 40% at 50% 50%, rgba(5,150,105,0.03) 0%, transparent 70%)` }}/>
      <div style={{ position:"fixed",inset:0,zIndex:0,pointerEvents:"none",
        backgroundImage:"linear-gradient(rgba(37,99,235,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,0.04) 1px,transparent 1px)",
        backgroundSize:"64px 64px" }}/>
      <Nav progress={progress} />
      <Hero />
      <About />
      <Stack />
      <Projects />
      <Experience />
      <Contact />
      <footer style={{ position:"relative",zIndex:1,borderTop:"1px solid rgba(180,195,220,0.45)",
        padding:"28px 52px",display:"flex",justifyContent:"space-between",alignItems:"center",
        maxWidth:1080,margin:"0 auto",fontSize:"0.78rem",color:"#64748b" }}>
        <span>© 2026 Jose Aranda Paricio</span>
        <span style={{ color:"#94a3b8" }}>Castellón, España</span>
        <a href="https://github.com/ByMisterJ" target="_blank"
          style={{ color:"#64748b",textDecoration:"none" }}>GitHub ↗</a>
      </footer>
    </>
  );
}
