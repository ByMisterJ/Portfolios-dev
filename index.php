<?php
declare(strict_types=1);

// ══════════════════════════════════════════
// DATA
// ══════════════════════════════════════════

$profile = [
    'name'     => 'Jose Aranda Paricio',
    'title'    => 'Full-Stack & Multiplatform Developer',
    'tagline'  => 'Desarrollo aplicaciones web y multiplataforma con una visión técnica integral — desde la interfaz hasta la infraestructura.',
    'location' => 'Borriana, Castellón — España',
    'github'   => 'https://github.com/ByMisterJ',
    'linkedin' => 'https://www.linkedin.com/in/jose-aranda-paricio-ab70412a2/',
];

$stats = [
    ['num' => '120+', 'label' => 'Repositorios'   ],
    ['num' => '3+',   'label' => 'Años activo'     ],
    ['num' => '30+',  'label' => 'Tecnologías'     ],
    ['num' => '3',    'label' => 'Certificaciones' ],
];

$stack = [
    'Frontend'         => ['HTML5', 'CSS', 'JavaScript', 'Angular', 'WordPress', 'PrestaShop'],
    'Backend'          => ['Java', 'Kotlin', 'PHP', 'Python', 'Kotlin Multiplatform', 'JWT'],
    'Bases de datos'   => ['MySQL', 'PostgreSQL', 'SQLite', 'DynamoDB', 'NoSQL'],
    'DevOps & Cloud'   => ['Docker', 'AWS', 'Git', 'GitHub'],
    'Automatización'   => ['n8n', 'Workflows'],
    'Sistemas & Redes' => ['Redes', 'SSOO', 'Hardware'],
];

$projects = [
    ['lang' => 'Kotlin', 'name' => 'App Gestión Reservas NTTData',
     'desc' => 'Aplicación de gestión de reservas para NTTData. Proyecto intermodular en equipo (2DAM) con arquitectura limpia y UI nativa Android.',
     'url'  => 'https://github.com/ByMisterJ/App_Gestion_Reservas_NTTData'],

    ['lang' => 'Java',   'name' => 'Java Hybrid Database Service',
     'desc' => 'Sistema de historial de streaming con persistencia políglota. Arquitectura híbrida PostgreSQL (RDS) + Jackson para ingesta JSON a escala.',
     'url'  => 'https://github.com/ByMisterJ/Java-Hybrid-Database-Service'],

    ['lang' => 'Kotlin', 'name' => 'Actividades Corrutinas Kotlin',
     'desc' => 'Ejercicios prácticos sobre programación asíncrona: suspending functions, flows, scopes y patrones de concurrencia en Kotlin.',
     'url'  => 'https://github.com/ByMisterJ/Actividades-corrutinas-Kotlin'],

    ['lang' => 'Kotlin', 'name' => 'App Permiso Contactos',
     'desc' => 'App Android demostrativa del sistema de permisos en tiempo de ejecución para acceso a contactos del dispositivo.',
     'url'  => 'https://github.com/ByMisterJ/App_Permiso_Contactos'],

    ['lang' => 'Kotlin', 'name' => 'Mini Proyecto Persistencia Datos',
     'desc' => 'Proyecto colaborativo con múltiples estrategias de almacenamiento en aplicaciones Kotlin multiplataforma.',
     'url'  => 'https://github.com/riggssssss/MiniProyectoPersistenciaDatos'],
];

$experience = [
    ['role' => 'Desarrollador de aplicaciones', 'company' => 'Clicacs · Castellón',                'date' => 'Feb 2026 → Presente'],
    ['role' => 'Desarrollador web',             'company' => 'Angal Informática S.L. · Castellón', 'date' => 'Mar – Jun 2024'     ],
    ['role' => 'Técnico informático',           'company' => 'Inforcopy Planelles · Borriana',      'date' => 'Mar – Jun 2022'     ],
];

$education = [
    ['school' => 'IES Álvaro Falomir', 'degree' => 'CFGS — Desarrollo de Aplicaciones Multiplataforma (DAM)', 'date' => 'Sep 2025 → Jun 2026'],
    ['school' => 'IES Álvaro Falomir', 'degree' => 'CFGS — Desarrollo de Aplicaciones Web + SMR/SMX',         'date' => 'Sep 2021 → Jun 2023'],
    ['school' => 'freeCodeCamp',       'degree' => 'Relational Databases — Fundamentals',                      'date' => 'Mar 2026 → En curso' ],
];

$certifications = [
    ['name' => 'PHP: Fundamentos',      'issuer' => 'OpenWebinars · Abr 2024',           'url' => 'https://openwebinars.net/cert/ylGU', 'done' => true ],
    ['name' => 'PHP',                   'issuer' => 'OpenWebinars · Abr 2024',           'url' => 'https://openwebinars.net/cert/bfSZ', 'done' => true ],
    ['name' => 'AWS Cloud Practitioner','issuer' => 'Amazon Web Services · En progreso', 'url' => '#',                                  'done' => false],
];

// ══════════════════════════════════════════
// HELPERS
// ══════════════════════════════════════════

function e(string $str): string {
    return htmlspecialchars($str, ENT_QUOTES | ENT_HTML5, 'UTF-8');
}

function render_tags(array $tags): string {
    return implode('', array_map(
        fn(string $t) => '<span class="tag">' . e($t) . '</span>',
        $tags
    ));
}

function render_stat(array $stat): string {
    return sprintf(
        '<div class="stat"><span class="stat__num">%s</span><span class="stat__label">%s</span></div>',
        e($stat['num']), e($stat['label'])
    );
}

function render_timeline_item(array $job): string {
    return sprintf('
        <div class="timeline-item reveal">
            <div class="timeline-item__dot"></div>
            <div class="glass-card timeline-card">
                <div class="timeline-card__meta">
                    <span class="timeline-card__role">%s</span>
                    <span class="timeline-card__date">%s</span>
                </div>
                <div class="timeline-card__company">%s</div>
            </div>
        </div>',
        e($job['role']), e($job['date']), e($job['company'])
    );
}

function render_edu_card(array $edu): string {
    return sprintf('
        <div class="glass-card edu-card reveal">
            <div class="edu-card__school">%s</div>
            <div class="edu-card__degree">%s</div>
            <div class="edu-card__date">%s</div>
        </div>',
        e($edu['school']), e($edu['degree']), e($edu['date'])
    );
}

function render_cert_row(array $cert): string {
    $done      = $cert['done'];
    $modClass  = $done ? '' : ' cert-row--progress';
    $tag       = $done ? 'a' : 'div';
    $hrefAttr  = $done ? sprintf(' href="%s" target="_blank"', e($cert['url'])) : '';
    $badge     = $done ? '🏅' : '⏳';
    $arrow     = $done ? '↗' : 'pronto';

    return sprintf('
        <%s class="cert-row%s reveal"%s>
            <div class="cert-row__badge">%s</div>
            <div>
                <strong class="cert-row__name">%s</strong>
                <span class="cert-row__issuer">%s</span>
            </div>
            <span class="cert-row__arrow">%s</span>
        </%s>',
        $tag, $modClass, $hrefAttr,
        $badge, e($cert['name']), e($cert['issuer']), $arrow,
        $tag
    );
}

// ══════════════════════════════════════════
// OUTPUT
// ══════════════════════════════════════════
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= e($profile['name']) ?> — Developer</title>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles/main.css">
</head>
<body>

<div class="bg-canvas"></div>
<div class="grid-lines"></div>
<div class="progress-bar" id="progress"></div>

<!-- NAV -->
<nav class="nav">
  <div class="nav__logo"><span>ja</span>.dev</div>
  <div class="nav__links">
    <a href="#about">Sobre mí</a>
    <a href="#stack">Stack</a>
    <a href="#projects">Proyectos</a>
    <a href="#experience">Experiencia</a>
    <a href="#contact">Contacto</a>
  </div>
</nav>

<!-- HERO -->
<section class="section" id="hero" style="min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding-top:120px;">
  <p class="hero__label"><?= e($profile['title']) ?></p>
  <h1 class="hero__name">
    Jose<br>
    <span class="accent"><?= e('Aranda.') ?></span>
  </h1>
  <p class="hero__tagline"><?= e($profile['tagline']) ?></p>
  <div class="hero__ctas">
    <a href="#projects" class="btn btn--primary">Ver proyectos</a>
    <a href="#contact"  class="btn btn--ghost">Contactar</a>
  </div>
  <div class="hero__stats">
    <?php foreach ($stats as $stat): ?>
      <?= render_stat($stat) ?>
    <?php endforeach; ?>
  </div>
</section>

<!-- ABOUT -->
<section class="section" id="about">
  <span class="section__tag">// 01 — Sobre mí</span>
  <h2 class="section__title reveal">Quién soy</h2>
  <div class="glass-card about reveal">
    <p>
      Soy <strong>Jose Aranda Paricio</strong>, desarrollador Full-Stack &amp; Multiplataforma con
      formación en el IES Álvaro Falomir (Castellón). Mi trayectoria combina tres ciclos —
      <strong>SMR/SMX, DAW y DAM</strong> — lo que me da una perspectiva técnica 360°:
      desde sistemas y redes hasta el frontend y el backend de aplicaciones modernas.<br><br>
      Me apasiona construir soluciones eficientes que funcionen en cualquier dispositivo.
      Actualmente trabajo como desarrollador en <strong>Clicacs</strong> y dedico tiempo libre
      a explorar automatización con <strong>n8n</strong>, arquitecturas de datos y desarrollo
      multiplataforma con Kotlin.
    </p>
  </div>
</section>

<!-- STACK -->
<section class="section" id="stack">
  <span class="section__tag">// 02 — Stack tecnológico</span>
  <h2 class="section__title reveal">Tecnologías</h2>
  <div class="stack-grid">
    <?php foreach ($stack as $category => $tags): ?>
    <div class="glass-card stack-group reveal">
      <div class="stack-group__title"><?= e($category) ?></div>
      <div class="stack-group__tags"><?= render_tags($tags) ?></div>
    </div>
    <?php endforeach; ?>
  </div>
</section>

<!-- PROJECTS -->
<section class="section" id="projects">
  <span class="section__tag">// 03 — Proyectos</span>
  <h2 class="section__title reveal">Lo que he construido</h2>
  <div class="projects-grid">
    <?php foreach ($projects as $project): ?>
    <div class="glass-card project-card reveal">
      <div class="project-card__stripe"></div>
      <span class="project-card__lang"><?= e($project['lang']) ?></span>
      <h3><?= e($project['name']) ?></h3>
      <p><?= e($project['desc']) ?></p>
      <a href="<?= e($project['url']) ?>" target="_blank" class="project-card__link">Ver repositorio →</a>
    </div>
    <?php endforeach; ?>
    <div class="glass-card project-card project-card--cta reveal">
      <div class="project-card__stripe"></div>
      <span class="icon">📂</span>
      <h3>+60 repositorios</h3>
      <p>Explora todos mis proyectos en GitHub.</p>
      <a href="<?= e($profile['github']) ?>" target="_blank" class="btn btn--primary btn--sm">Ver GitHub</a>
    </div>
  </div>
</section>

<!-- EXPERIENCE & EDUCATION -->
<section class="section" id="experience">
  <span class="section__tag">// 04 — Experiencia &amp; Educación</span>
  <h2 class="section__title reveal">Trayectoria</h2>
  <div class="trayectoria-grid">

    <div>
      <span class="tray-label tray-label--exp">Experiencia</span>
      <div class="timeline">
        <?php foreach ($experience as $job): ?>
          <?= render_timeline_item($job) ?>
        <?php endforeach; ?>
      </div>
    </div>

    <div>
      <span class="tray-label tray-label--edu">Educación</span>
      <div class="edu-list">
        <?php foreach ($education as $edu): ?>
          <?= render_edu_card($edu) ?>
        <?php endforeach; ?>
      </div>

      <span class="tray-label tray-label--certs">Certificaciones</span>
      <?php foreach ($certifications as $cert): ?>
        <?= render_cert_row($cert) ?>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- CONTACT -->
<section class="section" id="contact">
  <span class="section__tag">// 05 — Contacto</span>
  <h2 class="section__title reveal">Hablemos</h2>
  <div class="contact-grid">
    <div class="glass-card contact-info reveal">
      <h3>¿Tienes un proyecto en mente?</h3>
      <p>Estoy abierto a nuevas oportunidades, colaboraciones y proyectos interesantes. No dudes en escribirme.</p>
      <div class="contact-links">
        <a href="<?= e($profile['github'])   ?>" target="_blank" class="contact-link">
          <div class="contact-link__icon">GH</div>
          github.com/ByMisterJ
        </a>
        <a href="<?= e($profile['linkedin']) ?>" target="_blank" class="contact-link">
          <div class="contact-link__icon">in</div>
          jose-aranda-paricio
        </a>
        <span class="contact-link">
          <div class="contact-link__icon">📍</div>
          <?= e($profile['location']) ?>
        </span>
      </div>
    </div>
    <div class="glass-card contact-form reveal">
      <div class="form-group">
        <label for="name">Nombre</label>
        <input type="text" id="name" name="name" placeholder="Tu nombre" autocomplete="name">
      </div>
      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" id="email" name="email" placeholder="tu@email.com" autocomplete="email">
      </div>
      <div class="form-group">
        <label for="message">Mensaje</label>
        <textarea id="message" name="message" placeholder="Cuéntame sobre tu proyecto..."></textarea>
      </div>
      <button type="button" class="btn btn--primary" id="submit-btn" style="width:100%;font-size:0.9rem;">
        Enviar mensaje
      </button>
    </div>
  </div>
</section>

<footer class="footer">
  <span>&copy; <?= date('Y') ?> <?= e($profile['name']) ?></span>
  <span class="footer__muted"><?= e($profile['location']) ?></span>
  <a href="<?= e($profile['github']) ?>" target="_blank">GitHub ↗</a>
</footer>

<script>
  // Scroll progress
  const bar = document.getElementById('progress');
  window.addEventListener('scroll', () => {
    bar.style.width = (window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100) + '%';
  }, { passive: true });

  // Reveal on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Nav active
  const navLinks = document.querySelectorAll('.nav__links a');
  const sections = [...navLinks].map(a => document.querySelector(a.getAttribute('href')));
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 100;
    let current = '';
    sections.forEach(s => { if (s && s.offsetTop <= y) current = '#' + s.id; });
    navLinks.forEach(a => { a.style.color = a.getAttribute('href') === current ? '#2563eb' : ''; });
  }, { passive: true });

  // Contact button feedback
  document.getElementById('submit-btn').addEventListener('click', function() {
    this.textContent = 'Enviando...';
    this.disabled = true;
    setTimeout(() => {
      this.textContent = '¡Enviado! ✓';
      this.style.background = '#059669';
      setTimeout(() => {
        this.textContent = 'Enviar mensaje';
        this.style.background = '';
        this.disabled = false;
      }, 3000);
    }, 1200);
  });
</script>
</body>
</html>
