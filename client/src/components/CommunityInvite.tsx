import { Users } from "lucide-react";
import { useSettings } from "@/lib/content";
import { type Locale, useT } from "@/lib/i18n";
import { track } from "@/lib/analytics";

/* WhatsApp space shown after a form is sent. Each form leads to its OWN space, and the spaces never overlap:
 *   volunteer application  → whatsapp_candidatos_voluntariado (preliminary group for new applicants,
 *                             NOT the group of confirmed volunteers; they are invited there later by hand)
 *   member (socio)          → whatsapp_socios
 *   programme forms         → whatsapp_<tipo>  (e.g. whatsapp_cursos_cyl for participants,
 *                             whatsapp_cursos_cyl_docente for trainers)
 * The general community «IF» (announcements) is whatsapp_comunidad_invitacion and is not shown on forms.
 * Links live in the "Ajustes" tab of the Google Sheet. Empty link = nothing is shown. Never a public icon. */

export type InviteKind = "candidate" | "member" | "participant" | "trainer" | "programme";

type Copy = Record<InviteKind, { title: string; text: string; cta: string }> & { privacy: string };

const copy: Record<Locale, Copy> = {
  es: {
    candidate: { title: "Grupo de bienvenida para nuevas candidaturas", text: "Aquí compartimos los primeros pasos con quienes acaban de presentar su candidatura. Es un espacio previo, separado de los grupos de voluntariado: si encaja, te invitaremos después a ellos.", cta: "Entrar en el grupo de bienvenida" },
    member: { title: "Espacio de socios y socias", text: "Avisos y novedades para las personas socias de Inicia Foundation.", cta: "Entrar en el espacio de socios" },
    participant: { title: "Grupo de participantes", text: "Avisos sobre grupos, fechas y novedades de esta formación.", cta: "Entrar en el grupo de participantes" },
    trainer: { title: "Grupo de docentes", text: "Espacio para las personas formadoras de este proyecto: avisos y coordinación.", cta: "Entrar en el grupo de docentes" },
    programme: { title: "Grupo del programa", text: "Avisos y novedades de este programa.", cta: "Entrar en el grupo" },
    privacy: "En los espacios de avisos de Inicia tu número solo lo ven los administradores. Para ocultarlo también al reaccionar, activa «Privacidad del número de teléfono» en la información del grupo.",
  },
  en: {
    candidate: { title: "Welcome group for new applicants", text: "Here we share the first steps with people who have just applied. It is a preliminary space, separate from the volunteer groups: if it is a good fit, we will invite you to them later.", cta: "Join the welcome group" },
    member: { title: "Members' space", text: "Announcements and news for Inicia Foundation members.", cta: "Join the members' space" },
    participant: { title: "Participants' group", text: "Announcements about groups, dates and news for this course.", cta: "Join the participants' group" },
    trainer: { title: "Trainers' group", text: "A space for the trainers of this project: announcements and coordination.", cta: "Join the trainers' group" },
    programme: { title: "Programme group", text: "Announcements and news about this programme.", cta: "Join the group" },
    privacy: "In Inicia's announcement spaces only the admins can see your number. To keep it hidden when you react too, turn on «Phone number privacy» in the group info.",
  },
  ru: {
    candidate: { title: "Приветственная группа для новых кандидатов", text: "Здесь мы рассказываем о первых шагах тем, кто только что подал заявку. Это предварительная группа, отдельная от групп волонтёров: если всё сложится, мы пригласим вас туда позже.", cta: "Вступить в приветственную группу" },
    member: { title: "Пространство членов ассоциации", text: "Объявления и новости для членов Inicia Foundation.", cta: "Вступить в пространство членов" },
    participant: { title: "Группа участников", text: "Объявления о группах, датах и новостях этого обучения.", cta: "Вступить в группу участников" },
    trainer: { title: "Группа преподавателей", text: "Пространство для преподавателей проекта: объявления и координация.", cta: "Вступить в группу преподавателей" },
    programme: { title: "Группа программы", text: "Объявления и новости этой программы.", cta: "Вступить в группу" },
    privacy: "В пространствах объявлений Inicia ваш номер видят только администраторы. Чтобы он не показывался и при реакциях, включите «Конфиденциальность номера телефона» в сведениях о группе.",
  },
  uk: {
    candidate: { title: "Вітальна група для нових кандидатів", text: "Тут ми розповідаємо про перші кроки тим, хто щойно подав заявку. Це попередня група, окрема від груп волонтерів: якщо все складеться, ми запросимо вас туди пізніше.", cta: "Приєднатися до вітальної групи" },
    member: { title: "Простір членів асоціації", text: "Оголошення та новини для членів Inicia Foundation.", cta: "Приєднатися до простору членів" },
    participant: { title: "Група учасників", text: "Оголошення про групи, дати та новини цього навчання.", cta: "Приєднатися до групи учасників" },
    trainer: { title: "Група викладачів", text: "Простір для викладачів проєкту: оголошення та координація.", cta: "Приєднатися до групи викладачів" },
    programme: { title: "Група програми", text: "Оголошення та новини цієї програми.", cta: "Приєднатися до групи" },
    privacy: "У просторах оголошень Inicia ваш номер бачать лише адміністратори. Щоб він не показувався й під час реакцій, увімкніть «Конфіденційність номера телефону» в інформації про групу.",
  },
  ast: {
    candidate: { title: "Grupu d'acoyida pa nueves candidatures", text: "Equí compartimos los primeros pasos con quien acaba de presentar la so candidatura. Ye un espaciu previu, separtáu de los grupos de voluntariáu: si encaxa, convidarémoste depués a ellos.", cta: "Entrar nel grupu d'acoyida" },
    member: { title: "Espaciu de socios y socies", text: "Avisos y novedaes pa les persones socies d'Inicia Foundation.", cta: "Entrar nel espaciu de socios" },
    participant: { title: "Grupu de participantes", text: "Avisos sobre grupos, feches y novedaes d'esta formación.", cta: "Entrar nel grupu de participantes" },
    trainer: { title: "Grupu de docentes", text: "Espaciu pa les persones formadores d'esti proyeutu: avisos y coordinación.", cta: "Entrar nel grupu de docentes" },
    programme: { title: "Grupu del programa", text: "Avisos y novedaes d'esti programa.", cta: "Entrar nel grupu" },
    privacy: "Nos espacios d'avisos d'Inicia el to númberu namái lu ven los alministradores. Pa escondelu tamién al reaccionar, activa «Privacidá del númberu de teléfonu» na información del grupu.",
  },
};

export function CommunityInvite({ settingKey, kind, source }: { settingKey: string; kind: InviteKind; source: string }) {
  const t = useT(copy);
  const { whatsappLink } = useSettings();
  const href = whatsappLink(settingKey);
  if (!href) return null;
  const c = t[kind];
  return <section aria-label={c.title} className="mx-auto mt-8 max-w-md rounded-2xl border border-[#25D366]/40 bg-[#060A12] p-5 text-left">
    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#D6B25E]"><Users className="h-4 w-4" />WhatsApp</p>
    <h2 className="mt-2 font-serif text-2xl text-[#EEE7D7]">{c.title}</h2>
    <p className="mt-2 text-sm leading-6 text-slate-300">{c.text}</p>
    <a href={href} target="_blank" rel="noreferrer" onClick={() => track("whatsapp_join_click", { space: settingKey, source })} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 py-2 text-sm font-bold text-[#06210F] transition hover:brightness-110"><Users className="h-4 w-4" />{c.cta}</a>
    <p className="mt-3 text-xs leading-5 text-slate-400">{t.privacy}</p>
  </section>;
}
