import { useMemo, useState } from "react";
import { Check, ChevronDown, FileSignature, Loader2, ShieldCheck } from "lucide-react";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SignaturePad } from "@/components/SignaturePad";
import { type Locale, useLocale } from "@/lib/i18n";
import { CONVENIO_CLAUSES, CONVENIO_COMMON, CONVENIO_INFO, CONVENIO_KEYS, INICIA_PARTY, type ConvenioKey } from "@/lib/convenios";
import { makeReference, sendRequest } from "@/lib/requests";
import { CONTACT } from "@/lib/siteConfig";

type Copy = {
  eyebrow: string; title: string; intro: string; steps: [string, string, string];
  chooseTitle: string; chooseHint: string; read: string; common: string; binding: string; parties: string;
  formTitle: string; entity: string; entityType: string; types: string[]; cif: string; address: string; rep: string; role: string; email: string; phone: string; web: string; notes: string;
  sign: string; signHint: string; clear: string; accept: string; send: string; sending: string;
  doneTitle: string; doneText: (ref: string) => string; errChoose: string; errFields: string; errSign: string; errAccept: string; errSend: string;
  publicNote: string; legalNote: string;
};

const ES_TYPES = ["Asociación", "Fundación", "Cooperativa / economía social", "Empresa", "Administración pública", "Universidad / centro educativo", "Otra"];

const copy: Record<Locale, Copy> = {
  es: { eyebrow: "Convenios y colaboración", title: "Colaboremos. Firma online en cinco minutos.", intro: "Si tu asociación, fundación, empresa, cooperativa o centro educativo quiere trabajar con Inicia Foundation, elige las formas de colaboración que os interesan, lee el texto y fírmalo aquí mismo. Te enviaremos el PDF firmado y, tras nuestra contrafirma, la copia final.", steps: ["Elige las formas de colaboración", "Revisa el texto y rellena los datos", "Firma: recibes el PDF al momento"],
    chooseTitle: "1. Formas de colaboración", chooseHint: "Puedes elegir varias. Pulsa «Leer el texto» para ver las cláusulas.", read: "Leer el texto", common: "Cláusulas comunes a todos los convenios", binding: "El texto vinculante es el español.", parties: "Partes",
    formTitle: "2. Datos de la entidad y firma", entity: "Nombre de la entidad", entityType: "Tipo de entidad", types: ES_TYPES, cif: "CIF / NIF", address: "Domicilio", rep: "Persona que firma (nombre y apellidos)", role: "Cargo", email: "Correo electrónico", phone: "Teléfono", web: "Web (opcional)", notes: "Qué os gustaría hacer juntos (opcional)",
    sign: "Firma de la persona representante", signHint: "Firma con el dedo, un lápiz o el ratón.", clear: "Borrar", accept: "Declaro que tengo capacidad para representar a la entidad y acepto el texto de las formas de colaboración elegidas y las cláusulas comunes.", send: "Firmar y enviar", sending: "Enviando…",
    doneTitle: "¡Gracias! Convenio firmado por vuestra parte.", doneText: ref => `Referencia ${ref}. Te hemos enviado el PDF por correo. Inicia Foundation lo contrafirmará y os remitirá la copia final.`,
    errChoose: "Elige al menos una forma de colaboración.", errFields: "Completa los datos obligatorios.", errSign: "Falta la firma.", errAccept: "Marca la casilla de aceptación.", errSend: "No se pudo enviar. Inténtalo de nuevo o escríbenos al correo de abajo.",
    publicNote: "¿Sois una administración pública o preferís firmar con certificado digital? Escríbenos y os enviamos el documento en PDF para firmarlo con vuestro sistema:", legalNote: "Firma electrónica simple con validez conforme al Reglamento (UE) 910/2014 (eIDAS). Guardamos fecha, hora y dispositivo de la firma." },
  en: { eyebrow: "Partnership agreements", title: "Let's work together. Sign online in five minutes.", intro: "If your association, foundation, company, cooperative or school wants to work with Inicia Foundation, choose the forms of cooperation you are interested in, read the text and sign it right here. We will email you the signed PDF and, after our countersignature, the final copy.", steps: ["Choose the forms of cooperation", "Check the text and fill in the details", "Sign: you get the PDF straight away"],
    chooseTitle: "1. Forms of cooperation", chooseHint: "You can choose several. Press «Read the text» to see the clauses.", read: "Read the text", common: "Clauses common to all agreements", binding: "The Spanish text is the binding version.", parties: "Parties",
    formTitle: "2. Organisation details and signature", entity: "Organisation name", entityType: "Type of organisation", types: ["Association", "Foundation", "Cooperative / social economy", "Company", "Public administration", "University / school", "Other"], cif: "Tax ID", address: "Registered address", rep: "Person signing (full name)", role: "Position", email: "Email", phone: "Phone", web: "Website (optional)", notes: "What you would like to do together (optional)",
    sign: "Signature of the representative", signHint: "Sign with your finger, a pen or the mouse.", clear: "Clear", accept: "I declare that I am authorised to represent the organisation and I accept the text of the chosen forms of cooperation and the common clauses.", send: "Sign and send", sending: "Sending…",
    doneTitle: "Thank you! Agreement signed on your side.", doneText: ref => `Reference ${ref}. We have emailed you the PDF. Inicia Foundation will countersign it and send you the final copy.`,
    errChoose: "Choose at least one form of cooperation.", errFields: "Fill in the required details.", errSign: "The signature is missing.", errAccept: "Tick the acceptance box.", errSend: "Could not send. Try again or write to the address below.",
    publicNote: "Are you a public administration, or would you rather sign with a digital certificate? Write to us and we will send the PDF for you to sign with your own system:", legalNote: "Simple electronic signature, valid under Regulation (EU) 910/2014 (eIDAS). We store the date, time and device of the signature." },
  ru: { eyebrow: "Соглашения о сотрудничестве", title: "Давайте сотрудничать. Подпишите онлайн за пять минут.", intro: "Если ваша ассоциация, фонд, компания, кооператив или учебное заведение хочет работать с Inicia Foundation, выберите формы сотрудничества, прочитайте текст и подпишите прямо здесь. Мы пришлём подписанный PDF, а после нашей подписи — итоговый экземпляр.", steps: ["Выберите формы сотрудничества", "Проверьте текст и заполните данные", "Подпишите — PDF придёт сразу"],
    chooseTitle: "1. Формы сотрудничества", chooseHint: "Можно выбрать несколько. Нажмите «Читать текст», чтобы увидеть условия.", read: "Читать текст", common: "Общие условия всех соглашений", binding: "Юридически обязывающий текст — на испанском.", parties: "Стороны",
    formTitle: "2. Данные организации и подпись", entity: "Название организации", entityType: "Тип организации", types: ["Ассоциация", "Фонд", "Кооператив / социальная экономика", "Компания", "Государственный орган", "Университет / учебное заведение", "Другое"], cif: "Налоговый номер (CIF/NIF)", address: "Юридический адрес", rep: "Кто подписывает (имя и фамилия)", role: "Должность", email: "Электронная почта", phone: "Телефон", web: "Сайт (необязательно)", notes: "Что вы хотели бы делать вместе (необязательно)",
    sign: "Подпись представителя", signHint: "Распишитесь пальцем, стилусом или мышью.", clear: "Стереть", accept: "Подтверждаю, что уполномочен(а) представлять организацию, и принимаю текст выбранных форм сотрудничества и общие условия.", send: "Подписать и отправить", sending: "Отправка…",
    doneTitle: "Спасибо! Соглашение подписано с вашей стороны.", doneText: ref => `Номер ${ref}. Мы отправили PDF на почту. Inicia Foundation подпишет его со своей стороны и пришлёт итоговый экземпляр.`,
    errChoose: "Выберите хотя бы одну форму сотрудничества.", errFields: "Заполните обязательные поля.", errSign: "Нет подписи.", errAccept: "Поставьте отметку согласия.", errSend: "Не удалось отправить. Попробуйте ещё раз или напишите на адрес ниже.",
    publicNote: "Вы государственный орган или хотите подписать квалифицированной электронной подписью? Напишите нам, и мы пришлём PDF для подписи в вашей системе:", legalNote: "Простая электронная подпись, действительная по Регламенту (ЕС) 910/2014 (eIDAS). Мы сохраняем дату, время и устройство подписи." },
  uk: { eyebrow: "Угоди про співпрацю", title: "Співпрацюймо. Підпишіть онлайн за п'ять хвилин.", intro: "Якщо ваша асоціація, фонд, компанія, кооператив чи навчальний заклад хоче працювати з Inicia Foundation, оберіть форми співпраці, прочитайте текст і підпишіть просто тут. Ми надішлемо підписаний PDF, а після нашого підпису — остаточний примірник.", steps: ["Оберіть форми співпраці", "Перевірте текст і заповніть дані", "Підпишіть — PDF прийде одразу"],
    chooseTitle: "1. Форми співпраці", chooseHint: "Можна обрати кілька. Натисніть «Читати текст», щоб побачити умови.", read: "Читати текст", common: "Спільні умови всіх угод", binding: "Юридично обов'язковий текст — іспанською.", parties: "Сторони",
    formTitle: "2. Дані організації та підпис", entity: "Назва організації", entityType: "Тип організації", types: ["Асоціація", "Фонд", "Кооператив / соціальна економіка", "Компанія", "Державний орган", "Університет / навчальний заклад", "Інше"], cif: "Податковий номер (CIF/NIF)", address: "Юридична адреса", rep: "Хто підписує (ім'я та прізвище)", role: "Посада", email: "Електронна пошта", phone: "Телефон", web: "Сайт (необов'язково)", notes: "Що ви хотіли б робити разом (необов'язково)",
    sign: "Підпис представника", signHint: "Розпишіться пальцем, стилусом або мишею.", clear: "Стерти", accept: "Підтверджую, що уповноважений(-а) представляти організацію, і приймаю текст обраних форм співпраці та спільні умови.", send: "Підписати й надіслати", sending: "Надсилання…",
    doneTitle: "Дякуємо! Угоду підписано з вашого боку.", doneText: ref => `Номер ${ref}. Ми надіслали PDF на пошту. Inicia Foundation підпише його зі свого боку й надішле остаточний примірник.`,
    errChoose: "Оберіть хоча б одну форму співпраці.", errFields: "Заповніть обов'язкові поля.", errSign: "Немає підпису.", errAccept: "Поставте позначку згоди.", errSend: "Не вдалося надіслати. Спробуйте ще раз або напишіть на адресу нижче.",
    publicNote: "Ви державний орган або бажаєте підписати кваліфікованим електронним підписом? Напишіть нам, і ми надішлемо PDF для підпису у вашій системі:", legalNote: "Простий електронний підпис, дійсний за Регламентом (ЄС) 910/2014 (eIDAS). Ми зберігаємо дату, час і пристрій підпису." },
  ast: { eyebrow: "Convenios y collaboración", title: "Collaboremos. Robla en llinia en cinco minutos.", intro: "Si la to asociación, fundación, empresa, cooperativa o centru educativu quier trabayar con Inicia Foundation, escueyi les formes de collaboración, llei el testu y róblalu equí. Unviámoste'l PDF robláu y, tres la nuestra contrafirma, la copia final.", steps: ["Escueyi les formes de collaboración", "Revisa'l testu y enllena los datos", "Robla: recibes el PDF al momentu"],
    chooseTitle: "1. Formes de collaboración", chooseHint: "Pues escoyer delles. Calca «Lleer el testu» pa ver les cláusules.", read: "Lleer el testu", common: "Cláusules comunes a tolos convenios", binding: "El testu vinculante ye l'español.", parties: "Partes",
    formTitle: "2. Datos de la entidá y firma", entity: "Nome de la entidá", entityType: "Triba d'entidá", types: ES_TYPES, cif: "CIF / NIF", address: "Domiciliu", rep: "Persona que robla (nome y apellíos)", role: "Cargu", email: "Corréu electrónicu", phone: "Teléfonu", web: "Web (opcional)", notes: "Qué vos prestaría facer xuntos (opcional)",
    sign: "Firma de la persona representante", signHint: "Robla col deu, un llapiceru o'l mur.", clear: "Borrar", accept: "Declaro que tengo capacidá pa representar a la entidá y aceuto'l testu de les formes escoyíes y les cláusules comunes.", send: "Roblar y unviar", sending: "Unviando…",
    doneTitle: "¡Gracies! Conveniu robláu pela vuestra parte.", doneText: ref => `Referencia ${ref}. Unviámosvos el PDF per corréu. Inicia Foundation contrafirmarálu y unviaravos la copia final.`,
    errChoose: "Escueyi polo menos una forma de collaboración.", errFields: "Completa los datos obligatorios.", errSign: "Falta la firma.", errAccept: "Marca la caxella d'aceutación.", errSend: "Nun se pudo unviar. Tenta otra vegada o escríbinos al corréu d'abaxo.",
    publicNote: "¿Sodes una alministración pública o preferís roblar con certificáu dixital? Escríbinos y unviámosvos el PDF:", legalNote: "Firma electrónica simple válida según el Reglamentu (UE) 910/2014 (eIDAS)." },
};

const input = "min-h-12 w-full rounded-xl border border-[#D6B25E]/25 bg-[#060A12] px-4 text-[#EEE7D7] outline-none placeholder:text-slate-500 focus:border-[#D6B25E]";

export default function Agreements() {
  const [locale, setLocale] = useLocale();
  const t = copy[locale];
  const [chosen, setChosen] = useState<ConvenioKey[]>(() => {
    if (typeof window === "undefined") return [];
    const k = new URLSearchParams(window.location.search).get("forma");
    return k && (CONVENIO_KEYS as string[]).includes(k) ? [k as ConvenioKey] : [];
  });
  const [open, setOpen] = useState<ConvenioKey | "common" | null>(null);
  const [v, setV] = useState<Record<string, string>>({ tipo_entidad: copy.es.types[0] });
  const [firma, setFirma] = useState("");
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const ref = useMemo(() => makeReference(), []);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV(prev => ({ ...prev, [k]: e.target.value }));
  const toggle = (k: ConvenioKey) => setChosen(prev => prev.includes(k) ? prev.filter(x => x !== k) : [...prev, k]);
  const mail = CONTACT.requestsEmail;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!chosen.length) return setError(t.errChoose);
    if (!["entidad", "cif", "direccion", "nombre", "cargo", "email"].every(k => (v[k] || "").trim()) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email || "")) return setError(t.errFields);
    if (!firma) return setError(t.errSign);
    if (!ok) return setError(t.errAccept);
    setError(""); setState("sending");
    try {
      await sendRequest({
        referencia: ref, tipo: "organizacion", idioma: locale, pagina: "/convenios",
        entidad: v.entidad, tipo_entidad: v.tipo_entidad, web: v.web, cargo: v.cargo, nombre: v.nombre, email: v.email, telefono: v.telefono,
        colaboracion: chosen.map(k => CONVENIO_INFO[k].es.title).join("; "), mensaje: v.mensaje, consentimiento: true,
        convenio: "si", convenio_formas: chosen.join(","), convenio_cif: v.cif, convenio_direccion: v.direccion,
        convenio_firma: firma, convenio_acepto: "si", convenio_firmado_en: new Date().toISOString(),
        convenio_dispositivo: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 200) : "",
      });
      setState("done");
    } catch { setState("idle"); setError(t.errSend); }
  }

  return <main className="min-h-screen bg-[#060A12] text-[#EEE7D7]">
    <OriginalSiteNavigation locale={locale} onLocaleChange={setLocale} />
    <section className="bg-[#08101E] px-5 pb-16 pt-14"><div className="mx-auto max-w-5xl">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#D6B25E]">{t.eyebrow}</p>
      <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">{t.title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{t.intro}</p>
      <ol className="mt-8 grid gap-3 sm:grid-cols-3">{t.steps.map((s, i) => <li key={s} className="flex items-center gap-3 rounded-2xl bg-[#0C1320] p-4 ring-1 ring-[#D6B25E]/20"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#D6B25E] font-bold text-[#120D05]">{i + 1}</span><span className="text-sm">{s}</span></li>)}</ol>
    </div></section>

    {state === "done" ? <section className="mx-auto max-w-3xl px-5 py-20 text-center"><Check className="mx-auto h-14 w-14 text-[#D6B25E]" /><h2 className="mt-4 font-serif text-4xl">{t.doneTitle}</h2><p className="mt-4 text-lg leading-8 text-slate-300">{t.doneText(ref)}</p></section> :
    <form onSubmit={submit} className="mx-auto max-w-5xl space-y-10 px-5 py-14">
      <section>
        <h2 className="font-serif text-3xl">{t.chooseTitle}</h2><p className="mt-2 text-slate-400">{t.chooseHint}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {CONVENIO_KEYS.map(k => { const info = CONVENIO_INFO[k][locale]; const on = chosen.includes(k); return <div key={k} className={`rounded-2xl p-5 ring-1 transition ${on ? "bg-[#D6B25E]/10 ring-[#D6B25E]" : "bg-[#0C1320] ring-[#D6B25E]/20"}`}>
            <label className="flex cursor-pointer items-start gap-3"><input type="checkbox" checked={on} onChange={() => toggle(k)} className="mt-1 h-5 w-5 accent-[#D6B25E]" /><span><span className="block font-serif text-xl">{info.title}</span><span className="mt-1 block text-sm leading-6 text-slate-300">{info.summary}</span></span></label>
            <button type="button" onClick={() => setOpen(open === k ? null : k)} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#F0D893]">{t.read}<ChevronDown className={`h-4 w-4 transition ${open === k ? "rotate-180" : ""}`} /></button>
            {open === k && <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300" lang="es">{CONVENIO_CLAUSES[k].map(c => <li key={c}>{c}</li>)}</ol>}
          </div>; })}
        </div>
        <div className="mt-4 rounded-2xl bg-[#0C1320] p-5 ring-1 ring-[#D6B25E]/20">
          <button type="button" onClick={() => setOpen(open === "common" ? null : "common")} className="inline-flex items-center gap-1 font-bold text-[#F0D893]"><ShieldCheck className="h-4 w-4" />{t.common}<ChevronDown className={`h-4 w-4 transition ${open === "common" ? "rotate-180" : ""}`} /></button>
          {open === "common" && <div lang="es"><p className="mt-3 text-sm leading-6 text-slate-300">{t.parties}: {INICIA_PARTY}; y la entidad colaboradora identificada en este formulario.</p><ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{CONVENIO_COMMON.map(c => <li key={c}>{c}</li>)}</ol></div>}
          <p className="mt-2 text-xs text-slate-400">{t.binding}</p>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-3xl">{t.formTitle}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input className={input} placeholder={`${t.entity} *`} aria-label={t.entity} value={v.entidad || ""} onChange={set("entidad")} />
          <select className={input} aria-label={t.entityType} value={v.tipo_entidad} onChange={set("tipo_entidad")}>{t.types.map((x, i) => <option key={x} value={copy.es.types[i]}>{x}</option>)}</select>
          <input className={input} placeholder={`${t.cif} *`} aria-label={t.cif} value={v.cif || ""} onChange={set("cif")} />
          <input className={input} placeholder={`${t.address} *`} aria-label={t.address} value={v.direccion || ""} onChange={set("direccion")} />
          <input className={input} placeholder={`${t.rep} *`} aria-label={t.rep} autoComplete="name" value={v.nombre || ""} onChange={set("nombre")} />
          <input className={input} placeholder={`${t.role} *`} aria-label={t.role} value={v.cargo || ""} onChange={set("cargo")} />
          <input className={input} type="email" placeholder={`${t.email} *`} aria-label={t.email} autoComplete="email" value={v.email || ""} onChange={set("email")} />
          <input className={input} type="tel" placeholder={t.phone} aria-label={t.phone} autoComplete="tel" value={v.telefono || ""} onChange={set("telefono")} />
          <input className={`${input} md:col-span-2`} placeholder={t.web} aria-label={t.web} value={v.web || ""} onChange={set("web")} />
          <textarea className={`${input} min-h-24 py-3 md:col-span-2`} placeholder={t.notes} aria-label={t.notes} value={v.mensaje || ""} onChange={set("mensaje")} />
        </div>
        <div className="mt-6 rounded-2xl bg-white/95 p-4 text-[#0B1E3A]"><SignaturePad label={t.sign} hint={t.signHint} clearLabel={t.clear} onChange={setFirma} /></div>
        <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-slate-200"><input type="checkbox" data-jump="submit" checked={ok} onChange={e => setOk(e.target.checked)} className="mt-1 h-5 w-5 accent-[#D6B25E]" />{t.accept}</label>
        {error && <p role="alert" className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
        <button type="submit" disabled={state === "sending"} className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#D6B25E] px-7 font-bold text-[#120D05] disabled:opacity-60">{state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileSignature className="h-4 w-4" />}{state === "sending" ? t.sending : t.send}</button>
        <p className="mt-6 text-sm leading-6 text-slate-400">{t.publicNote} <a className="font-semibold text-[#F0D893] underline" href={`mailto:${mail}?subject=Convenio%20de%20colaboraci%C3%B3n`}>{mail}</a></p>
        <p className="mt-2 text-xs leading-5 text-slate-400">{t.legalNote}</p>
      </section>
    </form>}
    <SiteFooter />
  </main>;
}
