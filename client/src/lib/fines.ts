/**
 * Purposes (fines) of Inicia Foundation — article 6 of the updated statutes (text v4 of 08.12.2026,
 * on top of v3 approved by the General Assembly on 05.12.2026; registration pending).
 * Kept verbatim: this is the organisation's own legal text. Each group links to the pages where
 * the purpose becomes work, so every purpose of the statutes is findable on the site.
 */
export type FinGroup = { letter: string; title: string; fines: [number, string][]; links: { href: string; label: string }[] };

export const FINES_VISION = "La Asociación aspira a una sociedad en desarrollo permanente y no autodestructiva, que viva en armonía entre las personas, los pueblos y la naturaleza, y en la que el progreso mejore la vida sin comprometer la de las generaciones futuras.";

export const FINES_ORIENTATION: string[] = [
  "Prevenir los daños antes de tener que repararlos, atendiendo a las causas de los problemas y no solo a sus consecuencias.",
  "Restaurar y regenerar lo deteriorado, en las personas, las comunidades y el medio natural.",
  "Desarrollar las capacidades y el potencial de cada persona.",
  "Favorecer la cooperación, el diálogo y la cultura de paz frente a la confrontación y la violencia.",
  "Poner la ciencia, la tecnología y la inteligencia artificial al servicio de las personas y de la vida.",
  "Aprender y mejorar de forma continua, evaluando los efectos de las decisiones a corto y largo plazo.",
];

export const FINES_PRIORITY = "Fin prioritario y transversal: el uso eficiente, responsable y sostenible de los recursos materiales, naturales, económicos, tecnológicos, humanos y de conocimiento, aprovechando al máximo los ya existentes para generar el mayor beneficio social y ambiental posible con el menor daño.";

export const FIN_GROUPS: FinGroup[] = [
  {
    letter: "A", title: "Derechos humanos, igualdad y protección",
    fines: [
      [1, "La defensa, promoción y difusión de los derechos humanos, de los derechos fundamentales reconocidos en la Constitución Española y en la Carta de los Derechos Fundamentales de la Unión Europea, de los derechos sociales reconocidos en la Carta Social Europea, del Derecho internacional humanitario y de la cultura de paz; así como la lucha contra la impunidad y la promoción de la verdad, la justicia, la reparación y la rendición de cuentas por las violaciones graves de los derechos humanos y por los crímenes de guerra, de lesa humanidad y de agresión, incluido el apoyo a las víctimas en el acceso a los mecanismos nacionales, europeos e internacionales de justicia y reparación."],
      [2, "La prevención y erradicación de la violencia de género y de cualquier forma de violencia contra las mujeres, incluida la violencia digital y la ejercida a través de la tecnología, la protección y atención integral de las víctimas y supervivientes y de sus hijas e hijos, y la promoción de la igualdad efectiva entre mujeres y hombres."],
      [3, "La protección y promoción de los derechos de la infancia, la adolescencia y la juventud, y la prevención de la violencia contra niñas, niños y adolescentes."],
      [4, "La lucha contra el racismo, la xenofobia, la discriminación y los delitos de odio, y el fomento de la tolerancia, la diversidad y la convivencia intercultural."],
      [5, "La promoción de los valores de la Unión Europea, la ciudadanía europea activa, la participación democrática, el Estado de Derecho, un espacio cívico abierto y la protección de las personas defensoras de derechos humanos, así como la transparencia, el buen gobierno, la integridad en los ámbitos público y privado y la prevención y la lucha contra la corrupción."],
      [6, "La atención y apoyo a víctimas de delitos, de trata, de explotación y de actos violentos."],
      [7, "La información, formación y educación de las personas consumidoras y usuarias, especialmente de las que se encuentran en situación de vulnerabilidad, y la promoción de su inclusión financiera."],
    ],
    links: [{ href: "/areas/derechos-justicia", label: "Derechos y justicia" }, { href: "/proyectos/before-harm-europe", label: "BEFORE HARM" }, { href: "/proyectos/punto-derechos-red-civica", label: "Punto de Derechos" }, { href: "/proyectos/iniciativa-internacional-anticorrupcion", label: "Transparencia y anticorrupción" }],
  },
  {
    letter: "B", title: "Inclusión, acción social y servicios sociales",
    fines: [
      [8, "La inclusión social y el desarrollo humano integral de personas, familias y colectivos en situación de vulnerabilidad o en riesgo de exclusión por razones físicas, económicas, sociales o culturales."],
      [9, "La acción social, la prestación de servicios sociales y la atención a personas con discapacidad, personas mayores, personas en situación de dependencia, personas sin hogar y familias monoparentales."],
      [10, "La acogida, integración, participación y autonomía de las personas migrantes, refugiadas, desplazadas y solicitantes de protección internacional."],
      [11, "El acceso a una vivienda digna y adecuada, y la lucha contra la pobreza, la pobreza energética y la exclusión residencial."],
      [12, "La seguridad alimentaria, la ayuda alimentaria y material y la lucha contra el desperdicio de alimentos."],
      [13, "La acción humanitaria y la ayuda a las personas afectadas por conflictos armados, catástrofes y situaciones de emergencia."],
    ],
    links: [{ href: "/areas/inclusion-social", label: "Inclusión y familias" }, { href: "/proyectos/integracion-humanitaria-familias", label: "Programa humanitario y de integración" }, { href: "/proyectos/apoyo-alimentario", label: "Ayuda alimentaria" }, { href: "/proyectos/proteccion-habitacional", label: "Vivienda digna" }, { href: "/proyectos/rescate-alimentos", label: "Contra el desperdicio de alimentos" }, { href: "/areas/cooperacion-internacional", label: "Acción humanitaria" }],
  },
  {
    letter: "C", title: "Empleo, educación y economía social",
    fines: [
      [14, "La educación, la formación profesional y para el empleo, la orientación laboral, la intermediación laboral y la inserción sociolaboral, con especial atención a las personas con mayores dificultades de acceso al empleo."],
      [15, "El fomento del emprendimiento, el autoempleo, la economía social y solidaria, el cooperativismo y las empresas de inserción."],
      [16, "La educación no formal, la educación para el desarrollo y la ciudadanía global, la educación ambiental y la alfabetización mediática, digital y en inteligencia artificial, y la lucha contra la desinformación y la manipulación informativa mediante el fomento del pensamiento crítico, la verificación de la información y el periodismo de investigación independiente."],
    ],
    links: [{ href: "/areas/empleo-economia-social", label: "Empleo y economía social" }, { href: "/areas/juventud-educacion", label: "Juventud y educación" }, { href: "/laboratorio", label: "Laboratorio de empleo" }, { href: "/economia-social", label: "Economía social y empresa de inserción" }, { href: "/proyectos/etica-ia-calidad-informacion", label: "Contra la desinformación" }],
  },
  {
    letter: "D", title: "Desarrollo sostenible, territorio y medio ambiente",
    fines: [
      [17, "El desarrollo rural sostenible, la agroecología, la soberanía alimentaria, el turismo sostenible y responsable, el relevo generacional y la lucha contra la despoblación."],
      [18, "La protección del medio ambiente y de la biodiversidad, la lucha contra el cambio climático, la transición energética justa, la movilidad sostenible y compartida, la gestión sostenible de los recursos y la economía circular."],
      [19, "El desarrollo comunitario, la cohesión territorial y la cooperación entre territorios, incluido el hermanamiento de ciudades."],
    ],
    links: [{ href: "/areas/rural-medio-ambiente", label: "Rural y medio ambiente" }, { href: "/proyectos/inicia-en-ruta", label: "Movilidad solidaria compartida" }, { href: "/proyectos/eco-citizens-educacion-ambiental", label: "Educación ambiental" }, { href: "/proyectos/reciclaje-residuos-construccion", label: "Economía circular" }, { href: "/proyectos/coopastur-agrosocial", label: "Agroecología" }],
  },
  {
    letter: "E", title: "Salud, cultura, deporte y conocimiento",
    fines: [
      [20, "La promoción de la salud, incluida la salud mental, el bienestar emocional, la prevención de adicciones, el envejecimiento activo y la relación entre generaciones."],
      [21, "La promoción y difusión de la cultura, el patrimonio cultural material e inmaterial y las lenguas, y el acceso de todas las personas a la cultura y al deporte."],
      [22, "La investigación científica, el desarrollo y la innovación social y tecnológica, la ciberseguridad y el uso ético, seguro y responsable de la tecnología y de la inteligencia artificial, y la sensibilización sobre los riesgos globales para la humanidad."],
      [23, "La inclusión digital y el desarrollo de la sociedad de la información."],
    ],
    links: [{ href: "/areas/inicia-lab", label: "INICIA Lab: investigación" }, { href: "/areas/digital-ia", label: "Digital e IA" }, { href: "/proyectos/patrimonio-comunidad-restauracion", label: "Patrimonio y comunidad" }, { href: "/proyectos/acompanamiento-social-sociosanitario", label: "Acompañamiento sociosanitario" }],
  },
  {
    letter: "F", title: "Participación y cooperación",
    fines: [
      [24, "El fomento del voluntariado, del asociacionismo, de la participación ciudadana y de la participación juvenil."],
      [25, "La cooperación para el desarrollo sostenible y la solidaridad global, conforme a los principios y objetivos de la Ley 1/2023, de 20 de febrero, de Cooperación para el Desarrollo Sostenible y la Solidaridad Global, o de la norma que la sustituya, mediante proyectos y programas de desarrollo y de acción humanitaria en los países y territorios receptores de Ayuda Oficial al Desarrollo según el Comité de Ayuda al Desarrollo de la OCDE, la educación para el desarrollo sostenible y la ciudadanía global y la sensibilización de la sociedad, así como la cooperación europea e internacional entre organizaciones de la sociedad civil."],
      [26, "El fortalecimiento institucional de las entidades sin ánimo de lucro y de la sociedad civil organizada."],
    ],
    links: [{ href: "/areas/voluntariado", label: "Voluntariado" }, { href: "/areas/cooperacion-internacional", label: "Cooperación internacional" }, { href: "/proyectos/juventud-europea", label: "Juventud europea" }, { href: "/proyectos/inicia-automatizacion-digital", label: "Apoyo digital a ONG" }, { href: "/convenios", label: "Convenios y colaboración" }],
  },
];
