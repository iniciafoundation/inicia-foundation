import type { ProgramFormConfig } from "@/components/ProgramForm";

const AREAS = ["Tecnología y digital", "Ciberseguridad", "Idiomas", "Emprendimiento", "Oficios", "Atención a personas", "Administración", "Otra"];
const PROPOSAL = { name: "propuesta", label: "¿Tienes alguna propuesta para que el proyecto crezca y llegue a más personas?", kind: "textarea" as const };
const NO_DEADLINE = "Estudiaremos tu solicitud y te escribiremos cuando encaje con alguna actividad o necesidad del programa. Si tienes ideas para que el proyecto crezca, envíanoslas cuando quieras.";

/** Laboratorio de Innovación Social: participants. */
export const APRENDER: ProgramFormConfig = {
  tipo: "aprender", adult: true, submit: "Quiero participar", done: NO_DEADLINE,
  fields: [
    { name: "situacion", label: "¿Cuál es tu situación actual?", kind: "one", required: true, options: ["Trabajando", "Buscando empleo", "Estudiando", "Quiero cambiar de profesión", "Otra"] },
    { name: "dedicacion", label: "¿A qué te dedicas o te has dedicado?", kind: "text", required: true },
    { name: "habilidades", label: "¿Qué sabes hacer bien? Habilidades, experiencia, conocimientos", kind: "textarea", required: true },
    { name: "crecer", label: "¿En qué te gustaría formarte o crecer?", kind: "many", required: true, options: AREAS },
    { name: "espera", label: "¿Qué esperas del programa?", kind: "many", options: ["Formación", "Mentoría", "Prácticas", "Encontrar empleo", "Emprender", "Conocer gente del sector"] },
    { name: "formato", label: "Formato preferido", kind: "one", options: ["Presencial en Gijón", "Online", "Me da igual"] },
    { name: "como_conocio", label: "¿Cómo nos has conocido?", kind: "one", options: ["Redes sociales", "Web", "Recomendación", "Servicio de empleo", "Otro"] },
    PROPOSAL,
  ],
};

/** Laboratorio de Innovación Social: mentors and experts. */
export const ENSENAR: ProgramFormConfig = {
  tipo: "ensenar", adult: true, submit: "Quiero compartir lo que sé", done: NO_DEADLINE,
  fields: [
    { name: "profesion", label: "Profesión o cargo actual", kind: "text", required: true },
    { name: "areas", label: "Área de experiencia", kind: "many", required: true, options: AREAS },
    { name: "experiencia", label: "Años de experiencia en esa área", kind: "one", required: true, options: ["Menos de 3", "3–10", "Más de 10"] },
    { name: "ensenaria", label: "Describe brevemente lo que podrías enseñar", kind: "textarea", required: true },
    { name: "colaboracion", label: "¿Cómo te gustaría colaborar?", kind: "many", required: true, options: ["Mentoría individual", "Taller o charla", "Curso", "Revisar CV y preparar entrevistas", "Abrir contactos profesionales"] },
    { name: "tiempo", label: "Tiempo disponible", kind: "one", options: ["Unas horas al mes", "Unas horas a la semana", "Para proyectos puntuales"] },
    { name: "formato", label: "Formato", kind: "one", options: ["Presencial en Gijón", "Online", "Ambos"] },
    { name: "web", label: "Perfil de LinkedIn o web", kind: "text" },
    PROPOSAL,
  ],
};

/** Laboratorio de Innovación Social: companies and organisations that open doors to participants. */
export const COLABORA_LAB: ProgramFormConfig = {
  tipo: "colabora_lab", submit: "Quiero colaborar con el laboratorio", done: NO_DEADLINE,
  fields: [
    { name: "tipo_entidad", label: "Colaboro como", kind: "one", required: true, options: ["Empresa", "Entidad social o pública", "Centro educativo", "Profesional independiente"] },
    { name: "entidad", label: "Nombre de la empresa o entidad", kind: "text" },
    { name: "cargo", label: "Tu cargo", kind: "text" },
    { name: "colaboracion", label: "¿Cómo te gustaría colaborar con el programa?", kind: "many", required: true, options: ["Ofrecer prácticas", "Proponer retos reales", "Contratar participantes", "Ceder espacios", "Difundir el programa", "Otra"] },
    { name: "sector", label: "Sector de actividad", kind: "text" },
    { name: "mensaje", label: "Cuéntanos tu idea o propuesta", kind: "textarea" },
  ],
};

/** Economía social: cooperative, empresa de inserción and second-hand shops. */
export const ECONOMIA: ProgramFormConfig = {
  tipo: "economia", submit: "Quiero sumarme", done: NO_DEADLINE,
  fields: [
    { name: "iniciativa", label: "¿Qué iniciativa te interesa?", kind: "many", required: true, options: ["Cooperativa", "Empresa de inserción", "Tiendas de segunda mano", "Todas"] },
    { name: "participacion", label: "¿Cómo te gustaría participar?", kind: "many", required: true, options: ["Trabajar en el proyecto", "Ser socio/a cooperativista", "Voluntariado en la tienda", "Donar objetos para la tienda", "Colaborar como empresa o entidad", "Aportar experiencia o asesoramiento"] },
    { name: "experiencia", label: "¿Qué experiencia o habilidades aportarías?", kind: "textarea" },
    PROPOSAL,
  ],
};

/** "Tu idea cuenta": one inviting question first, the rest appears when the person starts writing. */
export const IDEA: ProgramFormConfig = {
  tipo: "idea", reveal: true, submit: "Enviar mi idea",
  done: "Leeremos tu idea con atención. Si encaja con lo que estamos haciendo o con algo que podemos empezar, te escribiremos. Gracias por pensar con nosotros.",
  fields: [
    { name: "idea", label: "¿Qué harías tú para que Inicia llegue más lejos?", kind: "textarea", required: true, placeholder: "Una idea, una mejora, una crítica constructiva, algo que echas en falta…" },
    { name: "tipo_idea", label: "¿De qué tipo es tu idea?", kind: "one", options: ["Nuevo proyecto", "Mejorar un proyecto", "Colaboración", "Otra"] },
    { name: "participar", label: "¿Te gustaría ayudar a hacerla realidad?", kind: "one", options: ["Sí", "Quizá", "No, solo la comparto"] },
  ],
};

const SEVERAL = "Opcional. Puedes elegir varias.";
const ONE = "Opcional. Elige una.";
const COMO = ["Instagram", "TikTok", "Facebook", "WhatsApp", "Web de Inicia", "Amigos o familia", "Servicio de empleo (ECYL)", "Centro de juventud o entidad", "Cámara de Comercio", "Un/a voluntario/a de Inicia", "Búsqueda en Google", "Otro"];

/** Cursos gratuitos de competencias digitales para jóvenes de Castilla y León: participants.
 *  Only name, e-mail and the course are required; every other question is optional and answered by choosing. */
export const CURSOS_CYL: ProgramFormConfig = {
  tipo: "cursos_cyl", submit: "Quiero apuntarme", done: "Hemos recibido tu solicitud. Te escribiremos cuando se forme el grupo de tu curso y tengamos las fechas y el lugar.",
  fields: [
    { name: "curso", label: "¿Qué curso te interesa?", kind: "many", required: true, hint: "Puedes elegir varios.", options: ["Básico · Palencia", "Básico · Valladolid", "Avanzado · Valladolid", "Aún no lo sé"] },
    { name: "aprender", label: "¿Qué te gustaría aprender?", kind: "many", hint: SEVERAL, options: ["Buscar empleo por internet", "Currículum y perfil profesional", "Trámites online (Cl@ve, certificado digital)", "Correo y videollamadas", "Seguridad en internet", "Documentos y hojas de cálculo", "Inteligencia artificial", "Programación"] },
    { name: "edad", label: "Tu edad", kind: "one", hint: ONE, options: ["Menos de 18", "18–24", "25–29", "30 o más"] },
    { name: "empadronado", label: "¿Estás empadronado/a en Castilla y León?", kind: "one", hint: ONE, options: ["Sí", "No"] },
    { name: "garantia", label: "¿Estás inscrito/a en Garantía Juvenil?", kind: "one", hint: ONE, options: ["Sí, ya estoy inscrito/a", "No, necesito ayuda para inscribirme", "No lo sé"] },
    { name: "situacion", label: "¿Cuál es tu situación actual?", kind: "many", hint: SEVERAL, options: ["Desempleado/a", "Trabajando", "Estudiando"] },
    { name: "estudios", label: "Nivel de estudios", kind: "one", hint: ONE, options: ["Sin titulación", "ESO o equivalente", "Bachillerato o FP", "Estudios universitarios"] },
    { name: "equipo", label: "¿Con qué cuentas en casa?", kind: "many", hint: SEVERAL, options: ["Ordenador", "Móvil con internet", "Wi-Fi", "No tengo equipo"] },
    { name: "horario", label: "Horario preferido", kind: "many", hint: SEVERAL, options: ["Mañanas", "Tardes", "Fines de semana", "Me da igual"] },
    { name: "grupo", label: "¿Quieres apuntarte con otras personas?", kind: "many", hint: SEVERAL, options: ["Voy solo/a", "Voy con 1–3 personas", "Puedo reunir un grupo", "Represento a una entidad que puede reunir jóvenes"] },
    { name: "como_conocio", label: "¿Cómo nos has conocido?", kind: "many", hint: SEVERAL, options: COMO },
  ],
};

/** Same courses: people who want to teach them. Only name, e-mail and place are required. */
export const DOCENTES_CYL: ProgramFormConfig = {
  tipo: "cursos_cyl_docente", submit: "Quiero ser formador/a", done: "Hemos recibido tu candidatura. Te escribiremos para conocernos y contarte los siguientes pasos.",
  fields: [
    { name: "curso", label: "¿Dónde podrías dar clase?", kind: "many", required: true, hint: "Puedes elegir varios.", options: ["Palencia", "Valladolid", "Otra localidad de Castilla y León"] },
    { name: "perfil", label: "Tu especialidad", kind: "many", hint: SEVERAL, options: ["Informática o telecomunicaciones", "Formación o docencia", "Orientación laboral", "Ciberseguridad", "Inteligencia artificial", "Administración electrónica", "Competencias digitales", "Otra"] },
    { name: "nivel", label: "¿Qué curso podrías impartir?", kind: "many", hint: SEVERAL, options: ["Curso básico", "Curso avanzado"] },
    { name: "titulacion", label: "Tu formación", kind: "many", hint: SEVERAL, options: ["FP Superior", "Grado universitario", "Máster", "Certificado de profesionalidad docente", "Certificaciones digitales (DigComp, Google, Microsoft…)", "Otra"] },
    { name: "experiencia", label: "Experiencia como formador/a", kind: "one", hint: ONE, options: ["Sin experiencia aún", "Menos de 3 años", "3–10 años", "Más de 10 años"] },
    { name: "disponibilidad", label: "Disponibilidad", kind: "many", hint: SEVERAL, options: ["Mañanas", "Tardes", "Fines de semana"] },
    { name: "colaboracion", label: "¿Cómo te gustaría colaborar?", kind: "many", hint: SEVERAL, options: ["Dar clase", "Preparar materiales", "Coordinar un grupo", "Orientar a participantes"] },
    { name: "modalidad", label: "Forma de colaboración", kind: "many", hint: SEVERAL, options: ["Contrato", "Factura como autónomo/a", "Prefiero hablarlo"] },
    { name: "como_conocio", label: "¿Cómo nos has conocido?", kind: "many", hint: SEVERAL, options: COMO },
  ],
};
