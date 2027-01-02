// ================================================================
// CONTENT.JS — Edit everything here. No coding tools needed.
// Every text field is { en: "English version", es: "Spanish version" }
// Fields marked [ADD] or [CONFIRM] are placeholders – fill them in.
// ================================================================

const CONTENT = {

  // ── SITE-WIDE ──────────────────────────────────────────────────
  // Title, description, contact links, file paths used across the whole site
  site: {
    title: { en: "Luisa Garcia-B. | Digital Marketing Executive", es: "Luisa Garcia-B. | Ejecutiva de Marketing Digital" },
    description: { en: "UK-based digital marketing executive. Content strategy, copywriting and social media, backed by data. Bilingual English/Spanish.", es: "Ejecutiva de marketing digital basada en el Reino Unido. Estrategia de contenidos, copywriting y redes sociales, respaldados por datos. Bilingüe inglés/español." },
    name: "Luisa Garcia-B.",
    email: "lfgbarzanallana@gmail.com",
    linkedin: "https://www.linkedin.com/in/luisa-garcia-b-way",
    cvFile: "files/CV_LFGBW.pdf",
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
    role:          { en: "Digital Marketing Executive", es: "Ejecutiva de Marketing Digital" },
    locationLabel: { en: "LOCATION", es: "UBICACIÓN" },
    location:      { en: "Crawley, UK", es: "Crawley, UK" },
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
      result:   { en: "150 LinkedIn followers, Instagram followers up 32.7%, and 61 Career Toolkits delivered.", es: "150 seguidores en LinkedIn, seguidores de Instagram +32.7% y 61 Career Toolkits entregados." },
      images:  ["cc-post-1.jpg","cc-post-2.jpg","cc-post-3.jpg","cc-calendar.jpg"],
      linkLabel: { en: "See the Instagram", es: "Ver Instagram" },
      link:    "https://www.instagram.com/cc.careerconnect",
    },
    {
      number:  "02",
      title:   { en: "By Natalia Nutrición: social media for a nutrition clinic", es: "By Natalia Nutrición: redes sociales para una clínica de nutrición" },
      context: { en: "Nutrition clinic · Guatemala · Remote · Nov 2026–present", es: "Clínica de nutrición · Guatemala · Remoto · Nov 2026–presente" },
      esNote:  { en: "Content written in Spanish for a Guatemalan audience – managed remotely from the UK.", es: "Contenido redactado en español para audiencia guatemalteca, gestionado en remoto desde el Reino Unido." },
      tags:    ["Instagram",{ en:"Spanish copywriting",es:"Copywriting en español" },{ en:"Content calendar",es:"Calendario de contenidos" },"Design","Canva","Remote"],
      problem:  { en: "Inconsistent posting, no clear visual identity, wanted to reach new patients.", es: "Publicaciones inconsistentes, sin identidad visual clara, quería alcanzar nuevos pacientes." },
      whatIDid: { en: "Plan the monthly content calendar; write captions and copy in Spanish; design the posts in Canva; keep the visual style consistent.", es: "Planificar el calendario de contenidos mensual; redactar copies y textos en español; diseñar los posts en Canva; mantener el estilo visual coherente." },
      result:   { en: "Within weeks of the first posts at the end of November: 8,395 views in 30 days (+356%), 816 viewers (+392%), new followers and two new patients in the first month.", es: "A las pocas semanas de los primeros posts a finales de noviembre: 8,395 vistas en 30 días (+356%), 816 espectadores (+392%), nuevos seguidores y dos nuevas pacientes en el primer mes." },
      images:  ["nat-post-1.jpg","nat-post-2.jpg","nat-post-3.jpg","nat-post-4.jpg","nat-brand-1.jpg","nat-calendar.jpg"],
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
      whatIDid: { en: "Defined the tone of voice, built Canva templates, and set colour and type rules for the club.", es: "Definí la voz de marca, creé plantillas en Canva y establecí las reglas de color y tipografía del club." },
      result:   { en: "Increased event attendance by around 33% and professionals invited to share with the community.", es: "Asistencia a eventos un 33% mayor aproximadamente y profesionales invitados a compartir con la comunidad." },
      images:  ["cc-post-4.jpg","cc-post-5.jpg"],
      link:    null,
    },
    {
      number:  "04",
      title:   { en: "Two audiences at once: Hult Investment Club & Football Club", es: "Dos audiencias a la vez: Hult Investment Club y Football Club" },
      context: { en: "Head of Marketing for both clubs · 2025–2026", es: "Head of Marketing de ambos clubs · 2025–2026" },
      esNote:  false,
      tags:    ["Instagram",{ en:"Content planning",es:"Planificación de contenidos" },"Events","Design"],
      problem:  { en: "Two very different audiences – finance students and sports fans – with one person running marketing for both.", es: "Dos audiencias muy distintas (estudiantes de finanzas y aficionados al fútbol) con una sola persona gestionando el marketing de ambos." },
      whatIDid: { en: "Separate content plans, tone of voice and visuals for each club, run in parallel. Took the photos and created the posts for both.", es: "Planes de contenido, tono de voz y visual separados para cada club, gestionados en paralelo. Tomé las fotos y creé los posts para ambos." },
      result:   { en: "Increased attendance to football matches and finance events planned.", es: "Mayor asistencia a los partidos de fútbol y a los eventos de finanzas planificados." },
      images:  ["hult-ic-1.jpg","football-1.jpg"],
      link:    null,
    },
    {
      number:  "05",
      title:   { en: "MAS Digital: performance reporting for agency clients", es: "MAS Digital: reporting de rendimiento para clientes de agencia" },
      context: { en: "Digital agency · Guatemala City · Trainee → Junior Marketing Specialist · Aug 2022–May 2023", es: "Agencia digital · Ciudad de Guatemala · Trainee → Junior Marketing Specialist · Ago 2022–May 2023" },
      esNote:  false,
      tags:    ["Meta Ads","Google Ads","HubSpot","Dashboards","Reporting"],
      problem:  { en: "3–4 client accounts (home security, real estate, nonprofits) needed clear, regular reporting on ROI, budget and campaign performance.", es: "3–4 cuentas de clientes (seguridad para el hogar, inmobiliaria, ONGs) necesitaban reportes claros y regulares sobre ROI, presupuesto y rendimiento de campañas." },
      whatIDid: { en: "Helped build and track campaigns; designed and maintained weekly dashboards in Google Ads, Meta Business Suite and HubSpot CRM; turned results into recommendations for each client.", es: "Ayudé a construir y seguir campañas; diseñé y mantuve dashboards semanales en Google Ads, Meta Business Suite y HubSpot CRM; convertí resultados en recomendaciones para cada cliente." },
      result:   { en: "Weekly recommendations and competitor analysis that clients used to decide their next campaign steps.", es: "Recomendaciones semanales y análisis de competencia que los clientes usaron para decidir sus siguientes pasos de campaña." },
      images:  [],
      link:    null,
    },
    {
      number:  "06",
      title:   { en: "Bachelor's projects: social media work", es: "Proyectos de licenciatura: trabajo en redes sociales" },
      context: { en: "Bachelor's in International Marketing & Business Analytics · Universidad del Valle de Guatemala · 4 years 6 months", es: "Licenciatura en Marketing Internacional y Analítica de Negocios · Universidad del Valle de Guatemala · 4 años y 6 meses" },
      esNote:  { en: "Some of my bachelor's projects were written in Spanish, since I studied at Universidad del Valle de Guatemala.", es: "Algunos de mis proyectos de licenciatura están escritos en español, ya que estudié en la Universidad del Valle de Guatemala." },
      tags:    [{ en:"Academic projects",es:"Proyectos académicos" },"Social media","Strategy","Campaigns","Creative","Design"],
      labels:   { problem: { en: "ABOUT THESE PROJECTS", es: "SOBRE ESTOS PROYECTOS" }, whatIDid: { en: "SOCIAL MEDIA WORK", es: "TRABAJO EN REDES SOCIALES" } },
      problem:  { en: "Over four and a half years of my degree, several projects had me doing the work of a social media manager. A selection is shown here.", es: "Durante cuatro años y medio de carrera, varios proyectos me pusieron a hacer el trabajo de una social media manager. Aquí se muestra una selección." },
      whatIDid: { en: "Content strategy, content calendars, post and story design, campaign plans and analytics. Alongside it: pitches, customer journey presentations, buyer personas, launch strategies, A/B-tested ads, SEO and much more.", es: "Estrategia de contenido, calendarios de contenido, diseño de posts y stories, planes de campaña y analítica. Además: pitches, presentaciones de customer journey, buyer personas, estrategias de lanzamiento, anuncios con pruebas A/B, SEO y mucho más." },
      result:   null,
      images:  ["school-project-1.jpg","school-project-2.jpg","school-project-3.jpg"],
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
        { slides: ["cc-post-1.jpg", "cc-post-1-2.jpg", "cc-post-1-3.jpg", "cc-post-1-4.jpg"],
          caption: { en: "Your CV says what you did. Your Career Toolkit says why it matters.\n\nFour documents, built 1:1 with you: a full CV, a cover letter, a LinkedIn guide and interview prep. Send us your CV, have a real conversation with our team and get four editable documents back.\n\nRegistrations are open. Link in bio.\n\n#CareerConnect #StudentCommunity #CareerToolkit #CVTips", es: "Tu CV dice lo que hiciste. Tu Career Toolkit explica por qué importa.\n\nCuatro documentos construidos contigo en sesiones 1:1: un CV completo, una carta de presentación, una guía de LinkedIn y preparación para entrevistas. Envíanos tu CV, ten una conversación real con nuestro equipo y recibe cuatro documentos editables.\n\nLas inscripciones están abiertas. Link en bio.\n\n#CareerConnect #ComunidadEstudiantil #CareerToolkit #CVTips" }, alt: { en: "CareerConnect post 1", es: "Post 1 de CareerConnect" } },
        { file: "cc-post-2.jpg", caption: { en: "If your cover letter starts with \"I am writing to apply for...\", the recruiter has already stopped reading.\n\nOpen with something you did, what it taught you, and why this company caught your eye. Steal the template on the slide.\n\n#CareerConnect #StudentCommunity #CoverLetter #CareerTips", es: "Si tu carta de presentación empieza con \"Por medio de la presente me dirijo a usted...\", el reclutador ya dejó de leer.\n\nAbre con algo que hayas hecho, lo que te enseñó y por qué esta empresa te llamó la atención. Usa la plantilla del slide.\n\n#CareerConnect #ComunidadEstudiantil #CartaDePresentación #ConsejosProfesionales" }, alt: { en: "CareerConnect post 2", es: "Post 2 de CareerConnect" } },
        { slides: ["cc-post-3.jpg", "cc-post-3-2.jpg", "cc-post-3-3.jpg"],
          caption: { en: "\"So, tell me about yourself.\" The question everyone expects and most people wing.\n\nTry Present, Past, Future: what you're doing now, what led you here, and why this role is the next step. Keep it under a minute and rehearse it out loud.\n\nOur Interview Prep Guide builds this answer with you. Link in bio.\n\n#CareerConnect #StudentCommunity #InterviewTips #Careers", es: "\"Háblame de ti.\" La pregunta que todos esperan y la mayoría improvisa.\n\nPrueba Presente, Pasado, Futuro: qué estás haciendo ahora, qué te trajo hasta aquí y por qué este puesto es el siguiente paso. Que no pase de un minuto y ensáyalo en voz alta.\n\nNuestra Guía de Preparación para Entrevistas construye esta respuesta contigo. Link en bio.\n\n#CareerConnect #ComunidadEstudiantil #Entrevistas #Empleo" }, alt: { en: "CareerConnect post 3", es: "Post 3 de CareerConnect" } },
        { file: "cc-post-4.jpg", caption: { en: "Five checks before you send that application. Takes two minutes, saves you a rejection.\n\nTailored CV, correct company name, a LinkedIn that matches, one person to message, and an answer ready for \"Why us?\"\n\nSave it and send it to the friend who applies at 2am.\n\n#CareerConnect #StudentCommunity #JobApplications #CareerTips", es: "Cinco revisiones antes de enviar esa solicitud. Dos minutos de tu tiempo, una menos de las que te van a rechazar.\n\nCV personalizado, nombre correcto de la empresa, un LinkedIn que coincida, una persona a quien escribirle y una respuesta lista para \"¿Por qué nosotros?\"\n\nGuárdalo y mándaselo al amigo que aplica a las 2am.\n\n#CareerConnect #ComunidadEstudiantil #BúsquedaDeEmpleo #ConsejosProfesionales" }, alt: { en: "CareerConnect post 4", es: "Post 4 de CareerConnect" } },
        { slides: ["cc-post-5.jpg", "cc-post-5-2.jpg", "cc-post-5-3.jpg", "cc-post-5-4.jpg"], caption: { en: "Recruiters check your LinkedIn before they reply. Give them something worth reading.\n\nThree fixes, 20 minutes:\n\n1. A headline that says what you do and what you want\n2. An About section in first person: who, proof, next\n3. Experience bullets that show results, not duties\n\nSave this for Sunday. Want help rewriting yours? The LinkedIn guide is part of our Career Toolkit. Link in bio.\n\n#CareerConnect #StudentCommunity #LinkedInTips #PersonalBrand", es: "Los reclutadores revisan tu LinkedIn antes de responderte. Dale algo que valga la pena leer.\n\nTres cambios, 20 minutos:\n\n1. Un titular que diga qué haces y qué buscas\n2. Una sección Acerca de en primera persona: quién eres, evidencia, próximo paso\n3. Bullets de experiencia que muestren resultados, no tareas\n\nGuárdalo para el domingo. ¿Quieres ayuda para reescribir el tuyo? La guía de LinkedIn es parte de nuestro Career Toolkit. Link en bio.\n\n#CareerConnect #ComunidadEstudiantil #LinkedInTips #MarcaPersonal" }, alt: { en: "CareerConnect post 5", es: "Post 5 de CareerConnect" } },
        { file: "cc-post-6.jpg", caption: { en: "Messaging a recruiter doesn't have to be awkward. Keep it short, specific and easy to say yes to.\n\nCopy the template, swap in your details, and ask for 10 minutes, not a job.\n\n#CareerConnect #StudentCommunity #Networking #LinkedInTips", es: "Escribirle a un reclutador no tiene que ser incómodo. Que sea corto, específico y fácil de responder con un sí.\n\nCopia la plantilla, cambia tus datos y pide 10 minutos, no un trabajo.\n\n#CareerConnect #ComunidadEstudiantil #Networking #LinkedInTips" }, alt: { en: "CareerConnect post 6", es: "Post 6 de CareerConnect" } },
      ],
    },
    nat: {
      avatar:   "N",
      handle:   "bynatalianutricion",
      subtitle: { en: "Nutrition clinic · Guatemala", es: "Clínica de nutrición · Guatemala" },
      posts: [
        { slides: ["nat-post-1.jpg", "nat-post-1-2.jpg", "nat-post-1-3.jpg", "nat-post-1-4.jpg", "nat-post-1-5.jpg"], caption: { en: "Eating well shouldn't feel like a punishment.\n\nI'm Natalia Nájera, a licensed Clinical Nutritionist with a master's in Health and Nutritional Coaching. I see patients at Multimédica, zone 15.\n\nIn this space you'll find science-based nutrition, explained simply and designed for real life: office lunches, snacks, family meals, and eating out too.\n\nNo forbidden foods, no fad diets. Just useful information so you can make decisions calmly and without guilt.\n\nWhat topic would you like us to cover first? I'm reading in the comments. 🤍\n\n#NutritionWithoutGuilt #GuatemalaRD #ClinicalNutrition", es: "Comer bien no debería sentirse como un castigo.\n\nSoy Natalia Nájera, licenciada en Nutrición Clínica con maestría en Health and Nutritional Coaching. Atiendo en Multimédica, zona 15.\n\nEn este espacio vas a encontrar nutrición basada en ciencia, explicada de forma sencilla y pensada para tu vida real: los almuerzos de oficina, las refacciones, las comidas en familia y también las salidas a comer.\n\nAquí no hay alimentos prohibidos ni dietas de moda. Hay información útil para que tomes decisiones con calma y sin culpa.\n\n¿Qué tema te gustaría que tratemos primero? Te leo en los comentarios. 🤍\n\n#NutriciónSinCulpa #NutricionistaGuatemala #NutriciónClínica" }, alt: { en: "By Natalia post 1", es: "Post 1" } },
        { slides: ["nat-post-2.jpg", "nat-post-2-2.jpg", "nat-post-2-3.jpg", "nat-post-2-4.jpg", "nat-post-2-5.jpg"], caption: { en: "Can a Christmas dinner undo everything you've done for your health? No.\n\nA study that followed adults through the holiday season found the average change was much smaller than what's usually claimed. What's worth protecting is the pattern: what you do most days of the year.\n\nSo you don't need to skip meals before dinner or \"make up for it\" after. Eat your regular meals, rest, and enjoy the table with your family.\n\nSave this for when the December pressure starts and send it to whoever needs it.\n\n#NutritionWithoutGuilt #ChristmasInGuatemala #GuatemalaRD", es: "¿Una cena de Navidad puede arruinar todo lo que has hecho por tu salud? No.\n\nUn estudio que siguió a adultos durante la temporada de fiestas encontró que el cambio promedio fue mucho menor de lo que se suele decir. Lo que sí vale la pena cuidar es el patrón: lo que haces la mayoría de los días del año.\n\nAsí que no necesitas saltarte comidas antes de la cena ni \"compensar\" después. Come tus tiempos, descansa y disfruta la mesa con tu familia.\n\nGuárdalo para cuando empiece la presión de diciembre y mándaselo a quien lo necesite.\n\n#NutriciónSinCulpa #NavidadEnGuate #NutricionistaGuatemala" }, alt: { en: "By Natalia post 2", es: "Post 2" } },
        { slides: ["nat-post-3.jpg", "nat-post-3-2.jpg", "nat-post-3-3.jpg", "nat-post-3-4.jpg", "nat-post-3-5.jpg"], caption: { en: "Has it happened to you that you don't eat all day \"to save room\" and show up to the party so hungry you can't enjoy it?\n\nArriving extremely hungry makes it harder to eat calmly and listen to your body. Keeping your normal meal schedule actually helps you enjoy more, not less.\n\nBefore: eat your meals as usual. During: serve yourself what you love most first, and talk. After: no punishment — your next meal is a normal meal.\n\nSend this to your office group before the holiday party. 🎄\n\n#NutritionWithoutGuilt #HolidayParty #GuatemalaRD", es: "¿Te ha pasado que no comes nada en todo el día \"para guardar espacio\" y llegas al convivio con un hambre que no te deja disfrutar?\n\nLlegar con hambre extrema hace más difícil comer con calma y escuchar a tu cuerpo. Mantener tus tiempos de comida normales te ayuda a disfrutar más, no menos.\n\nAntes, haz tus comidas como siempre. Durante, sírvete primero lo que más te gusta y platica. Después, nada de castigos: tu siguiente comida es una comida normal.\n\nMándaselo al grupo de la oficina antes del convivio. 🎄\n\n#NutriciónSinCulpa #ConvivioNavideño #NutricionistaGuatemala" }, alt: { en: "By Natalia post 3", es: "Post 3" } },
        { slides: ["nat-post-4.jpg", "nat-post-4-2.jpg", "nat-post-4-3.jpg"], caption: { en: "Ponche is non-negotiable. It's one of the best things about December, and there's no need to swap it for a \"light\" version.\n\nI'm sharing the base recipe with just one tip: sweeten at the end, little by little. The fruit already brings its own sweetness, so taste as you go and find your sweet spot.\n\nToday's the day the devil burns — is your pot ready?\n\nSave the recipe and tell me: does your ponche have coconut or not?\n\n#NutritionWithoutGuilt #FruitPonche #GuatemalanRecipes", es: "El ponche no se negocia. Es de las cosas más ricas de diciembre, y no hace falta cambiarlo por una versión \"light\".\n\nTe comparto la receta base, con un solo truco: endulzar al final y poco a poco. La fruta ya aporta su propio dulzor, así que probando vas a encontrar tu punto.\n\nHoy que se quema el diablo, ¿ya tienes lista la olla?\n\nGuarda la receta y dime: ¿tu ponche lleva coco o no?\n\n#NutriciónSinCulpa #PoncheDeFrutas #RecetasChapinas" }, alt: { en: "By Natalia post 4", es: "Post 4" } },
        { slides: ["nat-post-5.jpg", "nat-post-5-2.jpg", "nat-post-5-3.jpg", "nat-post-5-4.jpg", "nat-post-5-5.jpg"], caption: { en: "Do you notice you're hungrier after a late night? It's not your imagination.\n\nA review of studies found that when people slept less than usual, they tended to eat more during the day. These are short studies, but they help explain something many of us feel in December.\n\nThis isn't about skipping posadas. It's about protecting your rest when you can, and if you do stay up late, getting back to your routine without punishing yourself.\n\nRest is also part of eating well. How many hours are you sleeping this week?\n\n#NutritionWithoutGuilt #NutritionScience #GuatemalaRD", es: "¿Notas que después de desvelarte tienes más hambre? No es tu imaginación.\n\nUna revisión de estudios en personas encontró que, al dormir menos de lo habitual, se tendió a comer más durante el día. Son estudios cortos, pero ayudan a entender algo que muchos vivimos en diciembre.\n\nNo se trata de dejar de ir a las posadas. Se trata de cuidar tu descanso cuando puedas y, si te desvelas, volver a tu rutina sin castigarte.\n\nDescansar también es parte de comer bien. ¿Cuántas horas estás durmiendo esta semana?\n\n#NutriciónSinCulpa #CienciaDeLaNutrición #NutricionistaGuatemala" }, alt: { en: "By Natalia post 5", es: "Post 5" } },
        { file: "nat-post-6.jpg", caption: { en: "December is for enjoying, not compensating.\n\nYou don't need to earn the tamale by working out extra, or pay for Friday's dinner by eating less on Saturday. Food is not a debt.\n\nSend this to that person who always says \"I'll start tomorrow.\"\n\n#NutritionWithoutGuilt #ChristmasInGuatemala", es: "Diciembre se disfruta, no se compensa.\n\nNo necesitas ganarte el tamal haciendo ejercicio de más, ni pagar la cena del viernes comiendo menos el sábado. Comer no es una deuda.\n\nMándale esto a esa persona que siempre dice \"mañana empiezo\".\n\n#NutriciónSinCulpa #NavidadEnGuate" }, alt: { en: "By Natalia post 6", es: "Post 6" } },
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
    { value: "150", suffix: "",  label: { en: "LinkedIn followers for CareerConnect, plus Instagram followers up 32.7%", es: "seguidores en LinkedIn para CareerConnect, y seguidores de Instagram +32.7%" } },
    { value: "61",  suffix: "",  label: { en: "Career Toolkits delivered to students (CareerConnect)", es: "Career Toolkits entregados a estudiantes (CareerConnect)" } },
    { value: "3–4",   suffix: "",  label: { en: "client accounts reported on every week (MAS Digital)", es: "cuentas de clientes con reporte semanal (MAS Digital)" } },
    { value: "20",    suffix: "%", label: { en: "less reporting time after I built a KPI tracking system (Autos & Casas de Guate)", es: "menos tiempo de reporting tras crear un sistema de seguimiento de KPIs (Autos & Casas de Guate)" } },
  ],

  // ── DATA PROJECTS ──────────────────────────────────────────────
  // 3 R Studio / R Shiny project cards
  dataProjects: [
    {
      title:   { en: "Sales analysis: from monthly sales to pricing, margin and discount decisions", es: "Análisis de ventas: de las ventas mensuales a decisiones de precio, margen y descuento" },
      context: { en: "Data Visualization course · Universidad del Valle de Guatemala · 2nd term 2024", es: "Curso de Visualización de Datos · Universidad del Valle de Guatemala · 2.º ciclo 2024" },
      esNote:   { en: "Completed in Spanish in Guatemala, so the dashboards and reports are in Spanish.", es: "Realizado en español en Guatemala, por lo que los dashboards y reportes están en español." },
      tools:   ["R Studio","SQL","ggplot2"],
      question: { en: "Which product lines drive sales, and how do prices, discounts and margins move over time so the business can decide what to push, stock and price?", es: "¿Qué líneas de producto impulsan las ventas y cómo se mueven los precios, descuentos y márgenes en el tiempo para decidir qué impulsar, tener en inventario y a qué precio vender?" },
      whatIDid: { en: "Queried a sales database with SQL (shipped orders only) to build a monthly summary by product line: units sold, sales value and average price per unit. Extended it with gross sales at list price, total cost, discount % and margin %. Then summarised it by month in R and charted the trends in ggplot2: sales by product line, average prices, gross vs net sales vs cost, and discount vs margin.", es: "Consulté una base de datos de ventas con SQL (solo órdenes enviadas) para crear un resumen mensual por línea de producto: unidades vendidas, valor de ventas y precio promedio por unidad. Lo amplié con ventas brutas a precio de lista, costo total, % de descuento y % de margen. Luego lo resumí por mes en R y grafiqué las tendencias en ggplot2: ventas por línea de producto, precios promedio, ventas brutas vs netas vs costo, y descuento vs margen." },
      impact:   { en: "Showed when and where sales concentrate (strong peaks each October–November, led by Classic Cars) and that discounts stayed around 10% below list price with margins around 40%. That gives a basis for decisions on inventory, promotions and pricing.", es: "Mostró cuándo y dónde se concentran las ventas (picos fuertes cada octubre–noviembre, liderados por Classic Cars) y que los descuentos se mantuvieron alrededor de 10% bajo el precio de lista con márgenes cercanos a 40%. Eso da una base para decidir inventario, promociones y precios." },
      images:   ["data-project-1.png","data-project-1-2.png"],
      imageAlt: { en: "Sales analysis charts", es: "Gráficas del análisis de ventas" },
    },
    {
      title:   { en: "Search interest over time: the 'wordle' trend", es: "Interés de búsqueda en el tiempo: la tendencia de 'wordle'" },
      context: { en: "Data analysis assignment · Universidad del Valle de Guatemala · Jul 2024", es: "Tarea de análisis de datos · Universidad del Valle de Guatemala · jul 2024" },
      esNote:   { en: "Completed in Spanish in Guatemala, so the dashboards and reports are in Spanish.", es: "Realizado en español en Guatemala, por lo que los dashboards y reportes están en español." },
      tools:   ["R Studio","ggplot2"],
      question: { en: "How did search interest in 'wordle' change over time, and what does that trend tell us?", es: "¿Cómo cambió el interés de búsqueda de 'wordle' en el tiempo y qué nos dice esa tendencia?" },
      whatIDid: { en: "Cleaned and prepared weekly search data in R, then built time-series charts in ggplot2. Smoothed the line to show a clearer trend, highlighted the peak, and chose strong colours and a clear legend so the chart is easy to read without overwhelming the reader.", es: "Limpié y preparé datos semanales de búsquedas en R y construí gráficas de series de tiempo en ggplot2. Suavicé la línea para mostrar una tendencia más clara, destaqué el pico y elegí colores intensos y una leyenda clara para que la gráfica se lea fácilmente sin abrumar." },
      impact:   { en: "Showed a viral life cycle: a rapid rise in late 2021, a peak in January 2022, then a gradual decline and a stable, lower level. Identifying the events behind peaks is key to keeping interest alive.", es: "Mostró un ciclo de vida viral: un aumento rápido a finales de 2021, un pico en enero de 2022 y luego una disminución gradual hasta un nivel más bajo y estable. Identificar los eventos detrás de los picos es clave para mantener el interés." },
      image:    "data-project-2.png",
      imageAlt: { en: "Wordle search trend chart", es: "Gráfica de la tendencia de búsquedas de wordle" },
    },
    {
      title:   { en: "Market basket analysis & Shiny dashboards: McDonald's Mesoamérica", es: "Análisis de canasta de mercado y dashboards en Shiny: McDonald's Mesoamérica" },
      context: { en: "Business Intelligence project · Universidad del Valle de Guatemala · Apr–Jun 2024", es: "Proyecto de Business Intelligence · Universidad del Valle de Guatemala · abr–jun 2024" },
      ndaNote:  { en: "Dashboard not included, due to the confidentiality terms of the NDA.", es: "Dashboard no incluido, debido a los términos de confidencialidad del NDA." },
      tools:   ["R","R Shiny"],
      question: { en: "Which products do customers buy together, and how can that shape inventory and promotions?", es: "¿Qué productos compran juntos los clientes y cómo puede eso guiar el inventario y las promociones?" },
      whatIDid: { en: "Performed a market basket analysis in R to optimise inventory management and design data-driven promotions based on consumer purchasing patterns. Built interactive dashboards in R Shiny to visualise the insights.", es: "Realicé un análisis de canasta de mercado en R para optimizar la gestión de inventario y diseñar promociones basadas en datos según los patrones de compra de los consumidores. Desarrollé dashboards interactivos en R Shiny para visualizar los hallazgos." },
      impact:   { en: "Insights to support strategic decisions across marketing and supply chain operations.", es: "Hallazgos para apoyar decisiones estratégicas en marketing y cadena de suministro." },
      image:    null,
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
    { title: { en:"Bilingual & cross-cultural",es:"Bilingüe y multicultural" }, proof: { en:"Native Spanish, fluent English. Managing a Guatemalan clinic's Spanish content from the UK right now.", es:"Español nativo, inglés fluido. Ahora mismo gestionando el contenido en español de una clínica guatemalteca desde el Reino Unido." }, icon: "globe"   },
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
        desc:    { en:"Campaign tracking and weekly performance dashboards (Google Ads, Meta Business Suite, HubSpot CRM) for 3–4 client accounts in home security, real estate and nonprofits.", es:"Seguimiento de campañas y dashboards de rendimiento semanales para 3–4 cuentas de clientes en seguridad para el hogar, inmobiliaria y ONGs." },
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
        dates:   "Sep 2025–Aug 2026",
        role:    { en:"Head of Marketing",es:"Head of Marketing" },
        company: { en:"Hult Investment Club",es:"Hult Investment Club" },
        desc:    null,
      },
      {
        dates:   { en:"Sep 2025–Aug 2026",es:"Sep 2025–ago 2026" },
        role:    { en:"Head of Marketing",es:"Head of Marketing" },
        company: { en:"Hult PG Football Club",es:"Hult PG Football Club" },
        desc:    null,
      },
    ],
    education: [
      { dates: "2025–2026", degree: { en:"MFin, Master of Finance",es:"MFin, Máster en Finanzas" }, school: { en:"Hult International Business School, London",es:"Hult International Business School, Londres" }, grade: { en:"Distinction",es:"Matrícula de Honor" } },
      { dates: "2021–2025", degree: { en:"Bachelor's in International Marketing & Business Analytics",es:"Licenciatura en Marketing Internacional y Analítica de Negocios" }, school: "Universidad del Valle de Guatemala", grade: { en:"Summa Cum Laude",es:"Summa Cum Laude" } },
    ],
    certifications: [
      { en:"Investment Banking: M&A and Initial Public Offerings · University of Illinois Urbana-Champaign", es:"Banca de inversión: fusiones y adquisiciones y OPIs · University of Illinois Urbana-Champaign" },
      { en:"Investment Banking: Financial Analysis and Valuation · University of Illinois Urbana-Champaign", es:"Banca de inversión: análisis financiero y valoración · University of Illinois Urbana-Champaign" },
      { en:"Global Financial Markets and Instruments · Rice University", es:"Mercados e instrumentos financieros globales · Rice University" },
      { en:"Portfolio Selection and Risk Management · Rice University", es:"Selección de portafolios y gestión de riesgos · Rice University" },
      { en:"Financial Modeling in Excel · DataCamp", es:"Modelado financiero en Excel · DataCamp" },
      { en:"Financial Statement and Ratio Analysis for Accountants · University of Illinois Urbana-Champaign", es:"Análisis de estados financieros y ratios para contadores · University of Illinois Urbana-Champaign" },
      { en:"Introduction to Financial Accounting · University of Pennsylvania", es:"Introducción a la contabilidad financiera · University of Pennsylvania" },
      { en:"Marketing de contenidos · HubSpot Academy", es:"Marketing de contenidos · HubSpot Academy" },
      { en:"Introduction to the Tidyverse · DataCamp", es:"Introducción al Tidyverse · DataCamp" },
      { en:"Introduction to Power BI · DataCamp", es:"Introducción a Power BI · DataCamp" },
      { en:"Introduction to R · DataCamp", es:"Introducción a R · DataCamp" },
      { en:"Business Analytics for Decision Making · University of Colorado Boulder", es:"Analítica de negocio para la toma de decisiones · University of Colorado Boulder" },
      { en:"Marketing estratégico: claves para competir con éxito · IESE Business School", es:"Marketing estratégico: claves para competir con éxito · IESE Business School" },
      { en:"Marketing Analytics: Know Your Customers · Macquarie University", es:"Marketing Analytics: conoce a tus clientes · Macquarie University" },
      { en:"Marketing in a Digital World · University of Illinois Urbana-Champaign", es:"Marketing en el mundo digital · University of Illinois Urbana-Champaign" },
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
    { file: "cc-post-1.jpg",        x:  2, y:  5, width: 205, rotation: -3 },
    { file: "cc-post-2.jpg",        x: 20, y: 14, width: 215, rotation:  2 },
    { file: "cc-post-3.jpg",        x: 38, y:  3, width: 195, rotation: -1 },
    { file: "cc-story-1.jpg",       x: 56, y:  7, width: 125, rotation:  2 },
    { file: "nat-post-1.jpg",       x: 68, y:  3, width: 200, rotation: -2 },
    { file: "nat-post-2.jpg",       x: 83, y: 12, width: 190, rotation:  3 },
    { file: "hult-ic-1.jpg",        x:  5, y: 44, width: 210, rotation:  3 },
    { file: "football-1.jpg",       x: 22, y: 52, width: 220, rotation: -2 },
    { file: "hult-story-1.jpg",     x: 40, y: 40, width: 120, rotation: -1 },
    { file: "football-story-1.mp4", x: 54, y: 46, width: 120, rotation:  2 },
    { file: "nat-post-3.jpg",       x: 68, y: 44, width: 195, rotation: -3 },
    { file: "nat-post-4.jpg",       x: 83, y: 55, width: 190, rotation:  1 },
    { file: "nat-story-1.jpg",        x: 12, y: 72, width: 120, rotation:  3 },
    { file: "nat-post-5.jpg",         x: 32, y: 70, width: 200, rotation: -2 },
    { file: "nat-post-6.jpg",         x: 54, y: 68, width: 185, rotation:  2 },
    { file: "school-project-1.jpg",   x: 72, y: 66, width: 205, rotation: -3 },
    { file: "school-project-2.jpg",   x:  5, y: 88, width: 195, rotation:  2 },
    { file: "school-project-3.jpg",   x: 28, y: 86, width: 210, rotation: -1 },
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
