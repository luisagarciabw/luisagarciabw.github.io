// ================================================================
// CONTENT.JS — Edit everything here. No coding tools needed.
// Every text field is { en: "English version", es: "Spanish version" }
// Fields marked [ADD] or [CONFIRM] are placeholders – fill them in.
// ================================================================

const CONTENT = {

  // ── SITE-WIDE ──────────────────────────────────────────────────
  // Title, description, contact links, file paths used across the whole site
  site: {
    title: { en: "Luisa Garcia-B. | Marketing & Social Media Executive", es: "Luisa Garcia-B. | Ejecutiva de Marketing y Redes Sociales" },
    description: { en: "London-based marketing and social media executive. Content strategy, copywriting and social media, backed by data. Bilingual English/Spanish.", es: "Ejecutiva de marketing y redes sociales basada en Londres. Estrategia de contenidos, copywriting y redes sociales, respaldados por datos. Bilingüe inglés/español." },
    name: "Luisa Garcia-B.",
    email: "lfgbarzanallana@gmail.com",
    linkedin: "https://www.linkedin.com/in/luisa-garcia-b-way",
    cvFile: "/files/Luisa-Garcia-B-CV.pdf",
    ogImage: "images/og-image.jpg",
  },

  // ── NAVIGATION ─────────────────────────────────────────────────
  // Links in the top bar; cvButton = "Download CV" button text
  nav: {
    cvButton: { en: "Download CV", es: "Descargar CV" },
    links: [
      { label: { en: "Work",       es: "Trabajo"     }, href: "#work"       },
      { label: { en: "Data",       es: "Datos"        }, href: "#data"       },
      { label: { en: "About",      es: "Sobre mí"     }, href: "#about"      },
      { label: { en: "Experience", es: "Experiencia"  }, href: "#experience" },
      { label: { en: "Contact",    es: "Contacto"     }, href: "#contact"    },
    ],
  },

  // ── HERO ───────────────────────────────────────────────────────
  // The burgundy opening section with your name and the lanyard badge
  hero: {
    greeting:  { en: "HI, I'M",   es: "HOLA, SOY"  },
    name:      "Luisa Garcia-B.",
    tagline:   { en: "Social media & content marketer who actually reads the numbers.", es: "Marketer de redes sociales y contenido que de verdad lee los números." },
    btn1:      { en: "See my work",    es: "Ver mi trabajo" },
    btn2:      { en: "Get in touch",   es: "Hablemos"       },
    dragHint:  { en: "drag me ↓",      es: "arrástrame ↓"   },
  },

  // ── LANYARD BADGE ──────────────────────────────────────────────
  // The interactive ID card that hangs from a rope in the hero
  badge: {
    nameLabel:     { en: "NAME",     es: "NOMBRE"    },
    name:          "Luisa Garcia-B.",
    roleLabel:     { en: "ROLE",     es: "ROL"       },
    role:          { en: "Marketing & Social Media Executive", es: "Ejecutiva de Marketing y Redes Sociales" },
    locationLabel: { en: "LOCATION", es: "UBICACIÓN" },
    location:      { en: "London, UK", es: "Londres, UK" },
    openToWork:    { en: "Open to work", es: "Buscando trabajo" },
    headshotFile:  "headshot.jpg",
    headshotAlt:   { en: "Luisa Garcia-B.", es: "Luisa Garcia-B." },
    // Back of the badge (flips on click/tap)
    backTitle:     { en: "Let's talk",    es: "Hablemos"       },
    backEmail:     { en: "Email me",      es: "Escríbeme"      },
    backLinkedIn:  "LinkedIn",
    backCV:        { en: "Download CV",   es: "Descargar CV"   },
    backFlipHint:  { en: "Tap to flip back", es: "Toca para girar" },
  },

  // ── EXPLORE / BAG SECTION ──────────────────────────────────────
  // The tote bag with 8 objects linking to sections
  bag: {
    title:   { en: "Explore My Portfolio", es: "Explora Mi Portfolio" },
    bagFile: "bag-tote.png",
    bagAlt:  { en: "tote bag", es: "bolsa de tela" },
    // Each item: image file, label text, the section it links to, alt text
    items: [
      { file: "bag-laptop.png",       label: { en: "THE WORK",        es: "EL TRABAJO"       }, href: "#work",       alt: { en: "laptop",           es: "laptop"           } },
      { file: "bag-highlighters.png", label: { en: "CREATIVE WORK",   es: "CREATIVIDAD"      }, href: "#collage",    alt: { en: "highlighters",     es: "rotuladores"      } },
      { file: "bag-powerbank.png",    label: { en: "NUMBERS",         es: "NÚMEROS"          }, href: "#numbers",    alt: { en: "power bank",       es: "batería portátil" } },
      { file: "bag-notebook.png",     label: { en: "DATA PROJECTS",   es: "PROYECTOS DATOS"  }, href: "#data",       alt: { en: "notebook",         es: "cuaderno"         } },
      { file: "bag-airpods.png",      label: { en: "SKILLS",          es: "HABILIDADES"      }, href: "#skills",     alt: { en: "AirPods",          es: "AirPods"          } },
      { file: "bag-mirror.png",       label: { en: "ABOUT ME",        es: "SOBRE MÍ"         }, href: "#about",      alt: { en: "mirror",           es: "espejo"           } },
      { file: "bag-umbrella.png",     label: { en: "EXPERIENCE",      es: "EXPERIENCIA"      }, href: "#experience", alt: { en: "umbrella",         es: "paraguas"         } },
      { file: "bag-lipgloss.png",     label: { en: "CONTACT",         es: "CONTACTO"         }, href: "#contact",    alt: { en: "lip gloss",        es: "brillo labial"    } },
    ],
  },

  // ── CASE STUDIES ───────────────────────────────────────────────
  // The 5 cards in THE WORK section. Add images to images/ as listed.
  caseStudies: [
    {
      number:  "01",
      title:   { en: "CareerConnect: building a club's comms from zero", es: "CareerConnect: construyendo las comunicaciones de un club desde cero" },
      context: { en: "Hult International Business School student club (volunteer) · Feb–Aug 2026 · Alumni advisor ongoing", es: "Club estudiantil Hult (voluntariado) · Feb–ago 2026 · Asesora alumni" },
      esNote:  false,
      tags:    ["Instagram","LinkedIn","Copywriting",{ en:"Content calendar",es:"Calendario de contenidos" },"Design","Canva"],
      problem:  { en: "A brand-new club with no audience, no budget and no marketing team.", es: "Un club completamente nuevo sin audiencia, sin presupuesto y sin equipo de marketing." },
      whatIDid: { en: "Planned the content calendar; wrote all the copy; designed posts, posters and newsletters in Canva; ran LinkedIn and Instagram; wrote the weekly newsletter; promoted career events and bootcamps.", es: "Planifiqué el calendario de contenidos; redacté todo el copy; diseñé posts, pósters y newsletters en Canva; gestioné LinkedIn e Instagram; escribí el newsletter semanal; promocioné eventos de carrera y bootcamps." },
      result:   { en: "[ADD: follower growth, newsletter open rate, event sign-ups]", es: "[ADD: crecimiento de seguidores, tasa de apertura del newsletter, inscripciones a eventos]" },
      images:  ["cc-post-1.jpg","cc-post-2.jpg","cc-post-3.jpg","cc-newsletter.jpg","cc-poster-1.jpg","cc-calendar.jpg"],
      linkLabel: { en: "See the Instagram", es: "Ver Instagram" },
      link:    "https://www.instagram.com/cc.careerconnect",
    },
    {
      number:  "02",
      title:   { en: "By Natalia Nutrición: social media for a nutrition clinic", es: "By Natalia Nutrición: redes sociales para una clínica de nutrición" },
      context: { en: "Nutrition clinic · Guatemala · Remote · Nov 2026–present", es: "Clínica de nutrición · Guatemala · Remoto · Nov 2026–presente" },
      esNote:  { en: "Content written in Spanish for a Guatemalan audience – managed remotely from London.", es: "Contenido redactado en español para audiencia guatemalteca, gestionado en remoto desde Londres." },
      tags:    ["Instagram",{ en:"Spanish copywriting",es:"Copywriting en español" },{ en:"Content calendar",es:"Calendario de contenidos" },"Design","Canva","Remote"],
      problem:  { en: "[ADD: e.g. inconsistent posting, no clear visual identity, wanted to reach new patients]", es: "[ADD: p. ej. publicaciones inconsistentes, sin identidad visual clara, quería alcanzar nuevos pacientes]" },
      whatIDid: { en: "Plan the monthly content calendar; write captions and copy in Spanish; design the posts in Canva; keep the visual style consistent.", es: "Planificar el calendario de contenidos mensual; redactar copies y textos en español; diseñar los posts en Canva; mantener el estilo visual coherente." },
      result:   { en: "Just started – [ADD early results, e.g. reach or follower change since Nov 2026]", es: "Recién empezamos – [ADD resultados iniciales, p.ej. alcance o cambio en seguidores desde nov 2026]" },
      images:  ["nat-post-1.jpg","nat-post-2.jpg","nat-post-3.jpg","nat-post-4.jpg","nat-calendar.jpg"],
      linkLabel: { en: "See the Instagram", es: "Ver Instagram" },
      link:    "https://www.instagram.com/bynatalianutricion",
    },
    {
      number:  "03",
      title:   { en: "CareerConnect: brand voice & guidelines", es: "CareerConnect: voz de marca y guías de estilo" },
      context: { en: "CareerConnect, Hult student club · 2026", es: "CareerConnect, club estudiantil Hult · 2026" },
      esNote:  false,
      tags:    [{ en:"Brand voice",es:"Voz de marca" },"Copywriting","Templates","Canva"],
      problem:  { en: "Several people posting, with no consistent look or tone.", es: "Varias personas publicando sin un estilo o tono coherente." },
      whatIDid: { en: "[ADD: e.g. defined the tone of voice, built Canva templates, set colour and type rules]", es: "[ADD: p. ej. definí la voz de marca, creé plantillas en Canva, establecí reglas de color y tipografía]" },
      result:   { en: "[ADD]", es: "[ADD]" },
      images:  ["brand-guide-1.jpg","cc-post-4.jpg","cc-post-5.jpg"],
      link:    null,
    },
    {
      number:  "04",
      title:   { en: "Two audiences at once: Hult Investment Club & Football Club", es: "Dos audiencias a la vez: Hult Investment Club y Football Club" },
      context: { en: "Head of Marketing for both clubs · 2025–2026", es: "Head of Marketing de ambos clubs · 2025–2026" },
      esNote:  false,
      tags:    ["Instagram",{ en:"Content planning",es:"Planificación de contenidos" },"Events","Design"],
      problem:  { en: "Two very different audiences – finance students and sports fans – with one person running marketing for both.", es: "Dos audiencias muy distintas (estudiantes de finanzas y aficionados al fútbol) con una sola persona gestionando el marketing de ambos." },
      whatIDid: { en: "Separate content plans, tone of voice and visuals for each club, run in parallel.", es: "Planes de contenido, tono de voz y visual separados para cada club, gestionados en paralelo." },
      result:   { en: "[ADD]", es: "[ADD]" },
      images:  ["hult-ic-1.jpg","football-1.jpg"],
      link:    null,
    },
    {
      number:  "05",
      title:   { en: "MAS Digital: performance reporting for agency clients", es: "MAS Digital: reporting de rendimiento para clientes de agencia" },
      context: { en: "Digital agency · Guatemala City · Trainee → Junior Marketing Specialist · Aug 2022–May 2023", es: "Agencia digital · Ciudad de Guatemala · Trainee → Junior Marketing Specialist · Ago 2022–May 2023" },
      esNote:  false,
      tags:    ["Meta Ads","Google Ads","HubSpot","Dashboards","Reporting"],
      problem:  { en: "3–4 client accounts (tech, real estate, nonprofits) needed clear, regular reporting on ROI, budget and campaign performance.", es: "3–4 cuentas de clientes necesitaban reportes claros y regulares sobre ROI, presupuesto y rendimiento de campañas." },
      whatIDid: { en: "Helped build and track campaigns; designed and maintained weekly dashboards in Google Ads, Meta Business Suite and HubSpot CRM; turned results into recommendations for each client.", es: "Ayudé a construir y seguir campañas; diseñé y mantuve dashboards semanales en Google Ads, Meta Business Suite y HubSpot CRM; convertí resultados en recomendaciones para cada cliente." },
      result:   { en: "Data-backed insights that improved engagement and cost efficiency across accounts. [ADD specifics if any]", es: "Insights basados en datos que mejoraron el engagement y la eficiencia de costes en las cuentas. [ADD detalles si los hay]" },
      images:  ["masdigital-dashboard.jpg"],
      link:    null,
    },
  ],

  // ── PHONE FEED MOCKUP ──────────────────────────────────────────
  // The CSS phone showing your Instagram feeds
  phoneFeeds: {
    tabs: [
      { label: "CareerConnect", key: "cc"  },
      { label: "By Natalia",    key: "nat" },
    ],
    cc: {
      avatar:   "CC",
      handle:   "cc.careerconnect",
      subtitle: { en: "Hult student club", es: "Club estudiantil Hult" },
      // Each post: "file" for one image, or "slides" for a swipeable carousel (add as many as you like).
      // "caption" = the copy you wrote. Use \n for a line break. Long captions get a "more" button.
      posts: [
        { slides: ["cc-post-1.jpg", "cc-post-1-2.jpg", "cc-post-1-3.jpg"],
          caption: { en: "[ADD caption – paste the copy you wrote for this post]", es: "[ADD texto – pega el copy que escribiste]" }, alt: { en: "CareerConnect post 1", es: "Post 1 de CareerConnect" } },
        { file: "cc-post-2.jpg", caption: { en: "[ADD caption]", es: "[ADD texto]" }, alt: { en: "CareerConnect post 2", es: "Post 2 de CareerConnect" } },
        { slides: ["cc-post-3.jpg", "cc-post-3-2.jpg"],
          caption: { en: "[ADD caption]", es: "[ADD texto]" }, alt: { en: "CareerConnect post 3", es: "Post 3 de CareerConnect" } },
        { file: "cc-post-4.jpg", caption: { en: "[ADD caption]", es: "[ADD texto]" }, alt: { en: "CareerConnect post 4", es: "Post 4 de CareerConnect" } },
        { file: "cc-post-5.jpg", caption: { en: "[ADD caption]", es: "[ADD texto]" }, alt: { en: "CareerConnect post 5", es: "Post 5 de CareerConnect" } },
        { file: "cc-post-6.jpg", caption: { en: "[ADD caption]", es: "[ADD texto]" }, alt: { en: "CareerConnect post 6", es: "Post 6 de CareerConnect" } },
      ],
    },
    nat: {
      avatar:   "N",
      handle:   "bynatalianutricion",
      subtitle: { en: "Nutrition clinic · Guatemala", es: "Clínica de nutrición · Guatemala" },
      posts: [
        { slides: ["nat-post-1.jpg", "nat-post-1-2.jpg", "nat-post-1-3.jpg"], caption: { en: "[ADD caption – the Spanish copy you wrote, plus an English line if you like]", es: "[ADD texto – el copy que escribiste]" }, alt: { en: "By Natalia post 1", es: "Post 1" } },
        { file: "nat-post-2.jpg", caption: { en: "[ADD caption]", es: "[ADD texto]" }, alt: { en: "By Natalia post 2", es: "Post 2" } },
        { file: "nat-post-3.jpg", caption: { en: "[ADD caption]", es: "[ADD texto]" }, alt: { en: "By Natalia post 3", es: "Post 3" } },
        { file: "nat-post-4.jpg", caption: { en: "[ADD caption]", es: "[ADD texto]" }, alt: { en: "By Natalia post 4", es: "Post 4" } },
      ],
    },
    // The 3 bullet points beside the phone
    points: [
      { number: "1", text: { en: "Plan first: every post sits in a content calendar.", es: "Primero el plan: cada post va en un calendario de contenidos." } },
      { number: "2", text: { en: "Write for the platform and the audience: LinkedIn, Instagram, English or Spanish.", es: "Escribe para la plataforma y la audiencia: LinkedIn, Instagram, inglés o español." } },
      { number: "3", text: { en: "Check the numbers: I look at what performed and adjust.", es: "Mira los números: analizo qué funcionó y ajusto." } },
    ],
  },

  // ── NUMBERS BAND ───────────────────────────────────────────────
  // The 4 big stats on the burgundy band. Set value to "[ADD]" until you have the number.
  numbers: [
    { value: "[ADD]", suffix: "",  label: { en: "[ADD CareerConnect social metric]",           es: "[ADD métrica de redes CareerConnect]"              } },
    { value: "[ADD]", suffix: "",  label: { en: "[ADD CareerConnect newsletter/event metric]",  es: "[ADD métrica de newsletter/evento CareerConnect]"  } },
    { value: "3–4",   suffix: "",  label: { en: "client accounts reported on every week (MAS Digital)", es: "cuentas de clientes con reporte semanal (MAS Digital)" } },
    { value: "20",    suffix: "%", label: { en: "less reporting time after I built a KPI tracking system (Autos & Casas de Guate)", es: "menos tiempo de reporting tras crear un sistema de seguimiento de KPIs (Autos & Casas de Guate)" } },
  ],

  // ── DATA PROJECTS ──────────────────────────────────────────────
  // 3 R Studio / R Shiny project cards
  dataProjects: [
    {
      title:   { en: "Pricing & vendor performance dashboards", es: "Dashboards de precios y rendimiento de proveedores" },
      context: { en: "Autos & Casas de Guate · 2023",   es: "Autos & Casas de Guate · 2023"   },
      tools:   ["R Studio"],
      question: { en: "Which vendors, products and price points were performing best?", es: "¿Qué proveedores, productos y precios tenían mejor rendimiento?" },
      whatIDid: { en: "Analysed operational data and historical pricing trends; built statistical reports and visual dashboards on vendor and product performance.", es: "Analicé datos operacionales y tendencias de precios históricas; creé reportes estadísticos y dashboards visuales sobre rendimiento de proveedores y productos." },
      impact:   { en: "Informed pricing adjustments, marketing spend allocation and staffing decisions.", es: "Contribuyó a ajustes de precios, asignación de presupuesto de marketing y decisiones de personal." },
      image:    "data-project-1.png",
      imageAlt: { en: "Dashboard screenshot", es: "Captura de dashboard" },
    },
    {
      title:   { en: "[ADD title]", es: "[ADD título]" },
      context: { en: "[ADD context]", es: "[ADD contexto]" },
      tools:   ["R Studio"],
      question: { en: "[ADD: what question did this answer?]", es: "[ADD: ¿qué pregunta respondió esto?]" },
      whatIDid: { en: "[ADD: what I built / analysed]", es: "[ADD: qué construí / analicé]" },
      impact:   { en: "[ADD: what it showed or informed]", es: "[ADD: qué mostró o informó]" },
      image:    "data-project-2.png",
      imageAlt: { en: "R Studio project 2", es: "Proyecto R Studio 2" },
    },
    {
      title:   { en: "[ADD title]", es: "[ADD título]" },
      context: { en: "[ADD context]", es: "[ADD contexto]" },
      tools:   ["R Shiny"],
      question: { en: "[ADD: what question did this answer?]", es: "[ADD: ¿qué pregunta respondió esto?]" },
      whatIDid: { en: "[ADD: what I built / analysed]", es: "[ADD: qué construí / analicé]" },
      impact:   { en: "[ADD: what it showed or informed]", es: "[ADD: qué mostró o informó]" },
      image:    "data-project-3.png",
      imageAlt: { en: "R Shiny project 3", es: "Proyecto R Shiny 3" },
    },
  ],

  // ── ABOUT ──────────────────────────────────────────────────────
  // The WHY ME section
  about: {
    statement: { en: "I plan, write and design content that people engage with, then check the data to see what's working.", es: "Planeo, escribo y diseño contenido con el que la gente conecta, y luego reviso los datos para ver qué funciona." },
    bio:       { en: "I grew up in Guatemala and have worked across a digital agency, a startup and a research lab. Now I'm based in the UK with an MFin from Hult London. Most marketers hand the numbers to someone else. I build the content calendar, write the posts, design them, read the analytics and come back with a plan.", es: "Crecí en Guatemala y he trabajado en una agencia digital, una startup y un laboratorio de investigación. Ahora estoy en el Reino Unido con un MFin de Hult Londres. La mayoría de los marketers delegan los números. Yo construyo el calendario de contenidos, escribo los posts, los diseño, leo las analíticas y vuelvo con un plan." },
    photoFile: "about-london.jpg",
    photoAlt:  { en: "Luisa in London", es: "Luisa en Londres" },
    // 4 small info cards below the bio
    cards: [
      { title: { en: "Guatemala → London",    es: "Guatemala → Londres"      }, text: { en: "Cross-cultural teams and international clients are my comfort zone.", es: "Los equipos multiculturales y los clientes internacionales son mi zona de confort." } },
      { title: { en: "Built from zero",        es: "Construido desde cero"    }, text: { en: "Launched a startup's first digital presence and co-founded a student club's whole comms function.", es: "Lancé la primera presencia digital de una startup y cofundé toda la función de comunicaciones de un club estudiantil." } },
      { title: { en: "Unexpected rigour",      es: "Rigor inesperado"         }, text: { en: "9 months in a research lab on a USAID-funded project with MIT researchers. The attention to detail stuck.", es: "9 meses en un laboratorio de investigación en un proyecto financiado por USAID con investigadores del MIT. La atención al detalle se quedó." } },
      { title: { en: "I take on a lot",        es: "Me lo tomo en serio"      }, text: { en: "Head of Marketing for two Hult clubs at the same time. Everything got done.", es: "Head of Marketing de dos clubs de Hult al mismo tiempo. Todo se hizo." } },
    ],
    // Skills organised by group. String = same in both languages; object = translated.
    skillGroups: [
      {
        title: { en: "Content & Social", es: "Contenidos y Redes" },
        skills: [
          { en:"Content calendars",es:"Calendarios de contenidos" }, { en:"LinkedIn strategy",es:"Estrategia en LinkedIn" },
          { en:"Instagram strategy",es:"Estrategia en Instagram" }, { en:"Copywriting (EN & ES)",es:"Copywriting (EN & ES)" },
          { en:"Newsletter writing",es:"Redacción de newsletters" }, { en:"Community management",es:"Gestión de comunidades" },
          { en:"Brand voice & guidelines",es:"Voz de marca y guías de estilo" }, { en:"Social graphics & posters",es:"Gráficas y pósters para redes" },
          { en:"Short-form video editing",es:"Edición de vídeo corto" }, { en:"Video advertising",es:"Publicidad en vídeo" },
          { en:"Canva (advanced)",es:"Canva (avanzado)" },
        ],
      },
      {
        title: { en: "Paid & CRM", es: "Publicidad y CRM" },
        skills: [
          "Meta Ads","Meta Business Suite","Google Ads","HubSpot CRM","HubSpot Marketing Hub",
          { en:"Inbound marketing",es:"Marketing inbound" },"Microsoft Dynamics CRM",
        ],
      },
      {
        title: { en: "Research & Data", es: "Investigación y Datos" },
        skills: [
          { en:"Market research",es:"Investigación de mercado" },{ en:"Excel (advanced)",es:"Excel (avanzado)" },
          "R / R Studio","R Shiny dashboards","Power BI","SQL","Market Basket Analysis",
          { en:"Data visualisation",es:"Visualización de datos" },{ en:"KPI frameworks & reporting",es:"Frameworks de KPIs y reporting" },
        ],
      },
      {
        title: { en: "Ways of working", es: "Forma de trabajar" },
        skills: [
          { en:"Project management",es:"Gestión de proyectos" },{ en:"Team leadership",es:"Liderazgo de equipos" },
          { en:"Cross-functional teams",es:"Equipos multifuncionales" },{ en:"Budget & ROI tracking",es:"Seguimiento de presupuesto y ROI" },
        ],
      },
    ],
    // Language bars: pct = percentage fill (0–100)
    languages: [
      { name: { en:"Spanish",es:"Español" }, level: { en:"Native",    es:"Nativa"       }, pct: 100 },
      { name: { en:"English",es:"Inglés"  }, level: { en:"Fluent",    es:"Fluido"       }, pct:  80 },
      { name: { en:"German", es:"Alemán"  }, level: { en:"Beginner",  es:"Principiante" }, pct:  20 },
    ],
    // Tools in the scrolling marquee
    tools: ["Canva","Instagram","LinkedIn","Meta","Google Ads","HubSpot","Excel","R Studio","Power BI","SQL"],
  },

  // ── TEAM TILES ─────────────────────────────────────────────────
  // 6 flip tiles in the WHAT I BRING section
  team: [
    { title: { en:"Creative + analytical",    es:"Creativa + analítica"      }, proof: { en:"I design the post, write the copy, then check the analytics in R or Excel. No hand-off needed.", es:"Diseño el post, escribo el copy y luego compruebo las analíticas en R o Excel. Sin delegación." }, icon: "brain"   },
    { title: { en:"Bilingual & cross-cultural",es:"Bilingüe y multicultural" }, proof: { en:"Native Spanish, fluent English. Managing a Guatemalan clinic's Spanish content from London right now.", es:"Español nativo, inglés fluido. Ahora mismo gestionando el contenido en español de una clínica guatemalteca desde Londres." }, icon: "globe"   },
    { title: { en:"Builder from zero",         es:"Constructora desde cero"  }, proof: { en:"Launched a company's first digital presence and co-founded a student club's whole comms function.", es:"Lancé la primera presencia digital de una empresa y cofundé toda la función de comunicaciones de un club estudiantil." }, icon: "rocket"  },
    { title: { en:"Organised",                 es:"Organizada"               }, proof: { en:"Content calendars, weekly reporting for 3–4 client accounts and two club marketing roles at once.", es:"Calendarios de contenidos, reportes semanales para 3–4 cuentas y dos roles de marketing de clubs a la vez." }, icon: "calendar"},
    { title: { en:"Commercial sense",          es:"Visión comercial"         }, proof: { en:"MFin with Distinction: I think about budgets, ROI and cost per result, not just likes.", es:"MFin con Distinción: pienso en presupuestos, ROI y coste por resultado, no solo en likes." }, icon: "chart"   },
    { title: { en:"People & community",        es:"Personas y comunidad"     }, proof: { en:"Partner outreach calls, CRM upkeep, CV and LinkedIn support for students, and teamwork with MIT researchers.", es:"Llamadas a socios, mantenimiento de CRM, apoyo a estudiantes con CV y LinkedIn, y trabajo en equipo con investigadores del MIT." }, icon: "people"  },
  ],

  // ── EXPERIENCE ─────────────────────────────────────────────────
  // Timeline entries, newest first. 'type' = small label shown after the role.
  experience: {
    paid: [
      {
        dates:   "Jul–Sep 2026",
        role:    { en:"Contact Research Associate (part-time)",es:"Contact Research Associate (a tiempo parcial)" },
        type:    null,
        company: "Westcon-Comstor",
        location:{ en:"London, UK",es:"Londres, UK" },
        desc:    { en:"Contacted reseller partners by phone and kept account records accurate in Microsoft Dynamics CRM.", es:"Contacté a socios revendedores por teléfono y mantuve registros de cuentas precisos en Microsoft Dynamics CRM." },
      },
      {
        dates:   "Apr–Dec 2024",
        role:    { en:"Research Assistant",es:"Asistente de Investigación" },
        type:    null,
        company: { en:"Universidad del Valle de Guatemala (USAID-funded, with MIT researchers)",es:"Universidad del Valle de Guatemala (financiado por USAID, con investigadores del MIT)" },
        location:{ en:"Guatemala",es:"Guatemala" },
        desc:    { en:"Market and data analysis to assess project feasibility and funding opportunities; improved funding-report consistency by ~15% across cross-disciplinary teams.", es:"Análisis de mercado y datos para evaluar la viabilidad del proyecto; mejoré la coherencia de los informes en un ~15% en equipos multidisciplinarios." },
      },
      {
        dates:   "Aug–Oct 2023",
        role:    { en:"Marketing Manager",es:"Marketing Manager" },
        type:    null,
        company: "Autos & Casas de Guate S.A.",
        location:{ en:"Guatemala City",es:"Ciudad de Guatemala" },
        desc:    { en:"Built the company's first digital presence and enabled its first online car rentals; set up KPI tracking that cut reporting time by 20%; used R Studio to analyse pricing and vendor performance.", es:"Construí la primera presencia digital de la empresa y habilité sus primeros alquileres online; configuré un seguimiento de KPIs que redujo el tiempo de reporting en un 20%; usé R Studio para analizar precios y rendimiento de proveedores." },
      },
      {
        dates:   "Aug 2022–May 2023",
        role:    { en:"Junior Marketing Specialist (promoted from Trainee, Feb 2023)",es:"Junior Marketing Specialist (ascendida de Trainee, feb 2023)" },
        type:    null,
        company: "MAS Digital",
        location:{ en:"Guatemala City",es:"Ciudad de Guatemala" },
        desc:    { en:"Campaign tracking and weekly performance dashboards (Google Ads, Meta Business Suite, HubSpot CRM) for 3–4 client accounts in tech, real estate and nonprofits.", es:"Seguimiento de campañas y dashboards de rendimiento semanales para 3–4 cuentas de clientes en tecnología, inmobiliaria y ONGs." },
      },
    ],
    leadership: [
      {
        dates:   { en:"Nov 2026–present",es:"Nov 2026–presente" },
        role:    { en:"Social Media & Content (volunteer)",es:"Redes Sociales y Contenidos (voluntaria)" },
                company: { en:"By Natalia Nutrición · Guatemala · Remote",es:"By Natalia Nutrición · Guatemala · Remoto" },
        desc:    { en:"Content calendar, Spanish copywriting and post design in Canva for a nutrition clinic's Instagram.", es:"Calendario de contenidos, copywriting en español y diseño de posts en Canva para el Instagram de una clínica de nutrición." },
      },
      {
        dates:   { en:"Sep 2026–present",es:"Sep 2026–presente" },
        role:    { en:"Alumni Advisor (volunteer)",es:"Asesora Alumni (voluntaria)" },
        company: { en:"CareerConnect, Hult student club",es:"CareerConnect, club estudiantil Hult" },
        desc:    { en:"Supporting the new committee when needed.", es:"Apoyando al nuevo comité cuando es necesario." },
      },
      {
        dates:   "Feb–Aug 2026",
        role:    { en:"Co-Founder & Chief Marketing Officer (volunteer)",es:"Cofundadora y Chief Marketing Officer (voluntaria)" },
        company: { en:"CareerConnect, Hult student club",es:"CareerConnect, club estudiantil Hult" },
        desc:    { en:"Built the club's marketing and communications from scratch: content calendar, LinkedIn, Instagram, weekly newsletter, event promotion, plus CV and LinkedIn support for students.", es:"Construí el marketing y las comunicaciones del club desde cero: calendario de contenidos, LinkedIn, Instagram, newsletter semanal, promoción de eventos, más apoyo con CV y LinkedIn a los estudiantes." },
      },
      {
        dates:   "Oct 2025–Aug 2026",
        role:    { en:"Head of Marketing",es:"Head of Marketing" },
        company: { en:"Hult Investment Club",es:"Hult Investment Club" },
        desc:    null,
      },
      {
        dates:   { en:"[CONFIRM: Sep 2025–Aug 2026]",es:"[CONFIRMAR: sep 2025–ago 2026]" },
        role:    { en:"Head of Marketing",es:"Head of Marketing" },
        company: { en:"Hult PG Football Club",es:"Hult PG Football Club" },
        desc:    null,
      },
    ],
    education: [
      { dates: "2025–2026", degree: { en:"MFin, Master of Finance",es:"MFin, Máster en Finanzas" }, school: { en:"Hult International Business School, London",es:"Hult International Business School, Londres" }, grade: { en:"Distinction",es:"Matrícula de Honor" } },
      { dates: "2021–2025", degree: { en:"Bachelor's in International Marketing & Business Analytics",es:"Licenciatura en Marketing Internacional y Analítica de Negocios" }, school: "Universidad del Valle de Guatemala", grade: { en:"First Class Honours (Summa Cum Laude)",es:"Sobresaliente (Summa Cum Laude)" } },
    ],
    certifications: [
      { en:"Marketing in a Digital World",                        es:"Marketing en el mundo digital"                    },
      { en:"Marketing Analytics: Know Your Customers",            es:"Marketing Analytics: conoce a tus clientes"       },
      { en:"Business Analytics for Decision Making",              es:"Analítica de negocio para la toma de decisiones"  },
      { en:"Introduction to the Tidyverse (DataCamp)",            es:"Introducción al Tidyverse (DataCamp)"             },
      { en:"Introduction to R & Power BI (DataCamp)",             es:"Introducción a R y Power BI (DataCamp)"           },
    ],
  },

  // ── TESTIMONIAL ────────────────────────────────────────────────
  // Leave quote empty ("") to automatically hide this section
  testimonial: {
    quote: { en: "", es: "" },
    name:  { en: "[ADD name, role]", es: "[ADD nombre, rol]" },
  },

  // ── CONTACT ────────────────────────────────────────────────────
  // The dark bottom section
  contact: {
    eyebrow:  { en: "if you've made it this far...", es: "si has llegado hasta aquí..." },
    bodyText: { en: "Open to marketing, social media and brand roles in London, Brighton and the South East, or remote. Graduate visa – no sponsorship needed. Always happy to grab a coffee first.", es: "Abierta a roles de marketing, redes sociales y marca en Londres, Brighton y el sureste, o en remoto. Visa de graduado – sin necesidad de patrocinio. Siempre dispuesta a tomar un café primero." },
    emailLabel:   { en: "Email me",     es: "Escríbeme"     },
    linkedinLabel: "LinkedIn",
    cvLabel:       { en: "Download CV", es: "Descargar CV"  },
    copyLabel:     { en: "Copy",        es: "Copiar"        },
    copiedLabel:   { en: "Copied!",     es: "¡Copiado!"     },
    footer:        { en: "© 2026 Luisa Garcia-B. · Guatemala → London", es: "© 2026 Luisa Garcia-B. · Guatemala → Londres" },
    backToTop:     { en: "Back to top ↑", es: "Volver arriba ↑" },
  },

  // ── COLLAGE LAYOUT ─────────────────────────────────────────────
  // Starting positions for the moodboard images.
  // x, y = percentage from container top-left corner.
  // width = pixels. rotation = degrees (use −6 to 6).
  // TIP: Use ?edit in the URL to drag/resize images and copy the new layout.
  collageLayout: [
    { file: "cc-post-1.jpg",     x:  2, y:  5, width: 200, rotation: -3 },
    { file: "cc-post-2.jpg",     x: 20, y: 18, width: 215, rotation:  2 },
    { file: "cc-post-3.jpg",     x: 38, y:  3, width: 190, rotation: -1 },
    { file: "cc-newsletter.jpg", x: 56, y: 12, width: 240, rotation:  3 },
    { file: "cc-poster-1.jpg",   x: 74, y:  2, width: 210, rotation: -2 },
    { file: "cc-poster-2.jpg",   x:  5, y: 55, width: 230, rotation:  4 },
    { file: "cc-calendar.jpg",   x: 24, y: 50, width: 260, rotation: -3 },
    { file: "nat-post-1.jpg",    x: 46, y: 52, width: 200, rotation:  2 },
    { file: "nat-post-2.jpg",    x: 63, y: 46, width: 215, rotation: -4 },
    { file: "nat-post-3.jpg",    x: 78, y: 55, width: 195, rotation:  1 },
    { file: "nat-post-4.jpg",    x: 88, y: 12, width: 190, rotation: -5 },
    { file: "hult-ic-1.jpg",     x: 10, y: 30, width: 205, rotation:  3 },
    { file: "football-1.jpg",    x: 31, y: 35, width: 220, rotation: -2 },
    { file: "brand-guide-1.jpg", x: 55, y: 30, width: 250, rotation:  2 },
  ],
};

// ── KEYCHAINS ON THE LANYARD ───────────────────────────────────────
// The little charms hanging from the badge clip. Change the name tag text here.
CONTENT.keychains = {
  nameTag: "Luisa",
};

// ── SECTION TITLES & SMALL INTERFACE TEXT ──────────────────────────
// "Serif" = the thin capitals line, "Script" = the big handwritten word after it.
CONTENT.ui = {
  collageSerif:  { en: "STRATEGY WITHOUT EXECUTION IS JUST A", es: "UNA ESTRATEGIA SIN EJECUCIÓN ES SOLO UN" },
  collageScript: { en: "PowerPoint.", es: "PowerPoint." },
  collageIntro:  { en: "I also make the actual things: posts, captions, posters, newsletters and content calendars.", es: "También hago las cosas de verdad: posts, captions, pósters, newsletters y calendarios de contenido." },
  collageShuffle:{ en: "Shuffle", es: "Mezclar" },
  collageReset:  { en: "Reset", es: "Reiniciar" },
  editMode:      { en: "Edit mode", es: "Modo edición" },
  copyLayout:    { en: "Copy layout", es: "Copiar diseño" },
  workSerif:     { en: "THE", es: "EL" },
  workScript:    { en: "work", es: "trabajo" },
  feedSerif:     { en: "A PEEK AT THE", es: "UN VISTAZO AL" },
  feedScript:    { en: "feed", es: "feed" },
  numbersSerif:  { en: "THE NUMBERS", es: "LOS NÚMEROS" },
  numbersScript: { en: "speak", es: "hablan" },
  dataSerif:     { en: "THE DATA BEHIND THE", es: "LOS DATOS DETRÁS DEL" },
  dataScript:    { en: "content", es: "contenido" },
  dataIntro:     { en: "I don't just post – I measure. Here's some of my analysis work in R Studio.", es: "No solo publico: también mido. Aquí hay parte de mi trabajo de análisis en R Studio." },
  aboutSerif:    { en: "WHY", es: "POR QUÉ" },
  aboutScript:   { en: "me", es: "yo" },
  skillsSerif:   { en: "WHAT I", es: "LO QUE" },
  skillsScript:  { en: "know", es: "sé" },
  languagesLabel:{ en: "Languages", es: "Idiomas" },
  teamSerif:     { en: "WHAT I BRING TO A", es: "LO QUE APORTO A UN" },
  teamScript:    { en: "team", es: "equipo" },
  expSerif:      { en: "WHERE I'VE", es: "DÓNDE HE" },
  expScript:     { en: "worked.", es: "trabajado." },
  expPaidLabel:  { en: "Paid Experience", es: "Experiencia profesional" },
  expLeadLabel:  { en: "Leadership & Volunteering", es: "Liderazgo y voluntariado" },
  expEduLabel:   { en: "Education", es: "Educación" },
  expCertLabel:  { en: "Certifications", es: "Certificaciones" },
  contactSerif:  { en: "LET'S ACTUALLY", es: "HABLEMOS" },
  contactScript: { en: "talk.", es: "de verdad." },
};
