/** Ways to join each project and its real stage (0 Idea · 1 Diseño · 2 Piloto · 3 En marcha · 4 Crecimiento).
 * A project not listed here uses its catalog status and the default roles. */
export type RoleKey = "voluntariado" | "talento" | "participar" | "entidad" | "idea" | "donar";

export const PROJECT_ENGAGE: Record<string, { stage: number; roles: RoleKey[] }> = {
  "integracion-humanitaria-familias": { stage: 3, roles: ["participar", "voluntariado", "talento", "entidad", "donar", "idea"] },
  "apoyo-alimentario": { stage: 3, roles: ["participar", "voluntariado", "entidad", "donar", "idea"] },
  "orientacion-acompanamiento-administrativo": { stage: 3, roles: ["participar", "voluntariado", "talento", "donar"] },
  "acompanamiento-social-sociosanitario": { stage: 3, roles: ["participar", "voluntariado", "talento", "donar"] },
  "reutiliza-y-forma": { stage: 3, roles: ["participar", "voluntariado", "talento", "entidad", "idea", "donar"] },
  "voluntariado-participacion-ciudadana": { stage: 3, roles: ["voluntariado", "talento", "idea"] },
  "practicas-aprendizaje": { stage: 3, roles: ["participar", "talento", "entidad"] },
  "laboratorio-innovacion-social": { stage: 1, roles: ["participar", "talento", "voluntariado", "entidad", "idea", "donar"] },
  "coopastur-agrosocial": { stage: 1, roles: ["participar", "talento", "entidad", "voluntariado", "idea", "donar"] },
  "conecta-asturias": { stage: 1, roles: ["participar", "voluntariado", "entidad", "talento", "donar"] },
  "nucleo": { stage: 1, roles: ["participar", "voluntariado", "talento", "entidad", "donar"] },
  "rural-futures": { stage: 1, roles: ["entidad", "talento", "voluntariado", "idea"] },
  "inicia-civic-ai-commons": { stage: 1, roles: ["talento", "entidad", "voluntariado", "idea", "donar"] },
  "inicia-world": { stage: 2, roles: ["talento", "voluntariado", "entidad", "idea", "donar"] },
  "juventud-europea": { stage: 2, roles: ["participar", "entidad", "voluntariado", "talento", "idea"] },
  "before-harm-europe": { stage: 1, roles: ["talento", "entidad", "voluntariado", "idea", "donar"] },
  "inicia-en-ruta": { stage: 1, roles: ["entidad", "talento", "voluntariado", "donar"] },
};
