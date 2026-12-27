import type { Locale } from "./i18n";

/** Humanity Forward: public manifesto (/humanity-forward), prerendered in es, en, ru and uk. Asturian falls back to Spanish. */
type ManifestoLang = "es" | "en" | "ru" | "uk";

export type ManifestoCopy = {
  kicker: string;
  title: string;
  subtitle: string;
  scenes: string[];
  noAnswer: string;
  /** [highlighted beginning, rest of the sentence] */
  feelings: [string, string][];
  proof: string;
  ai: string[];
  call: string;
  body: string[];
  rule: string;
  ruleNote: string;
  direction: string;
  closing: string;
  invite: string;
  inviteEnd: string;
  write: string;
  seoTitle: string;
  seoDescription: string;
};

export const MANIFESTO: Record<ManifestoLang, ManifestoCopy> = {
  es: {
    kicker: "Manifiesto",
    title: "Humanity Forward",
    subtitle: "Adelante, humanidad",
    scenes: [
      "En algún lugar, ahora mismo, un médico le dice a una familia: «Todavía no sabemos curarlo».",
      "En algún lugar, un científico empieza de cero un experimento que en otro laboratorio ya se hizo.",
      "Y en algún lugar, un niño pregunta: «¿Y por qué la gente no puede simplemente hacerlo junta?».",
    ],
    noAnswer: "No tenemos una buena respuesta para él.",
    feelings: [
      ["Nos duele", "cuando una persona se va por una enfermedad que quizá habríamos podido comprender antes."],
      ["Nos indigna", "que las mejores mentes y fuerzas enormes se gasten en una carrera: quién es el primero, quién tiene más, quién es más rico."],
      ["Y aun así creemos en las personas.", "Porque hemos visto de qué son capaces cuando olvidan de quién es la victoria."],
    ],
    proof: "Juntas, las personas libraron al mundo de la viruela. Juntas construyeron una estación en órbita.",
    ai: [
      "Hoy tenemos en las manos la inteligencia artificial. Puede ayudarnos a comprender las enfermedades, acelerar los descubrimientos y cuidar lo que queremos. O puede convertirse en una forma más de ganar dinero y adelantar al vecino.",
      "No decide la máquina. Decidimos nosotros.",
    ],
    call: "Llamamos a quienes crean la inteligencia artificial a unir una parte de sus fuerzas por lo que importa a cada persona: la salud, el conocimiento, la vida.",
    body: [
      "No pedimos a las empresas que desaparezcan ni que renuncien a lo suyo. Competid allí donde eso hace el mundo mejor. Pero allí donde se trata de la vida de las personas, trabajad juntos. Con honestidad, de forma abierta y segura.",
      "No prometemos milagros. No conocemos todas las respuestas. Pero sabemos una cosa: por separado avanzamos más despacio de lo que podríamos.",
    ],
    rule: "Trata a los demás como quieres que te traten a ti.",
    ruleNote: "Esta regla es más antigua que cualquier tecnología. Que esté también en la más nueva.",
    direction: "No necesitamos ser iguales. Necesitamos ir en la misma dirección.",
    closing: "Adelante. Juntos.",
    invite: "Si eres científico, médica, ingeniero, estudiante, o simplemente una persona a la que no le da igual, cuéntaselo a los demás y escríbenos.",
    inviteEnd: "¿Quieres mejorar algo? Únete.",
    write: "Escríbenos",
    seoTitle: "Humanity Forward: manifiesto por una IA para la vida",
    seoDescription: "Manifiesto de Inicia Foundation: llamamos a quienes crean la inteligencia artificial a unir fuerzas por la salud, el conocimiento y la vida de las personas.",
  },
  en: {
    kicker: "Manifesto",
    title: "Humanity Forward",
    subtitle: "Together, for what matters to everyone",
    scenes: [
      "Somewhere, right now, a doctor is telling a family: “We don’t know how to cure this yet.”",
      "Somewhere, a scientist is starting from scratch an experiment another laboratory has already done.",
      "And somewhere, a child is asking: “Why can’t people just do it together?”",
    ],
    noAnswer: "We have no good answer for that child.",
    feelings: [
      ["It hurts", "when someone is lost to an illness we might have understood sooner."],
      ["It angers us", "that the best minds and enormous strength are spent on a race: who is first, who has more, who is richer."],
      ["And still we believe in people.", "Because we have seen what they can do when they forget whose victory it is."],
    ],
    proof: "Together, people rid the world of smallpox. Together, they built a station in orbit.",
    ai: [
      "Today we hold artificial intelligence in our hands. It can help us understand disease, speed up discovery and protect what we love. Or it can become one more way to make money and get ahead of the neighbour.",
      "The machine does not decide. We do.",
    ],
    call: "We call on those who create artificial intelligence to join part of their strength for what matters to every person: health, knowledge, life.",
    body: [
      "We are not asking companies to disappear or to give up what they do. Compete where it makes the world better. But where people’s lives are at stake, work together. Honestly, openly and safely.",
      "We promise no miracles. We do not have all the answers. But we know this: apart, we move more slowly than we could.",
    ],
    rule: "Treat others as you want to be treated.",
    ruleNote: "This rule is older than any technology. Let it live in the newest one too.",
    direction: "We do not need to be the same. We need to go in the same direction.",
    closing: "Forward. Together.",
    invite: "If you are a scientist, a doctor, an engineer, a student, or simply someone who cares, tell others about this and write to us.",
    inviteEnd: "Want to make something better? Join us.",
    write: "Write to us",
    seoTitle: "Humanity Forward: a manifesto for AI that serves life",
    seoDescription: "A manifesto by Inicia Foundation: we call on those who create artificial intelligence to join forces for people’s health, knowledge and life.",
  },
  ru: {
    kicker: "Манифест",
    title: "Humanity Forward",
    subtitle: "Вперёд, человечество",
    scenes: [
      "Где-то сейчас врач говорит семье: «Мы пока не умеем это лечить».",
      "Где-то учёный начинает с нуля опыт, который в другой лаборатории уже провели.",
      "И где-то ребёнок спрашивает: «А почему люди не могут просто сделать это вместе?»",
    ],
    noAnswer: "У нас нет для него хорошего ответа.",
    feelings: [
      ["Нам больно,", "когда человек уходит от болезни, которую мы, возможно, могли бы понять раньше."],
      ["Нам обидно,", "что лучшие умы и огромные силы уходят на гонку: кто первый, кто больше, кто богаче."],
      ["И всё же мы верим в людей.", "Потому что видели, на что они способны, когда забывают, чья это победа."],
    ],
    proof: "Люди вместе избавили мир от оспы. Вместе построили станцию на орбите.",
    ai: [
      "Сегодня у нас в руках искусственный интеллект. Он может помочь понять болезни, ускорить открытия, сберечь то, что нам дорого. А может стать ещё одним способом заработать и обогнать соседа.",
      "Решает не машина. Решаем мы.",
    ],
    call: "Мы зовём тех, кто создаёт искусственный интеллект, объединить часть своих сил ради того, что важно каждому: здоровья, знаний, жизни.",
    body: [
      "Мы не просим компании исчезнуть или отказаться от своего дела. Соревнуйтесь там, где это делает мир лучше. Но там, где речь о жизни людей, работайте вместе. Честно, открыто и безопасно.",
      "Мы не обещаем чудес. Мы не знаем всех ответов. Но мы знаем: порознь мы идём медленнее, чем могли бы.",
    ],
    rule: "Относись к людям так, как хочешь, чтобы относились к тебе.",
    ruleNote: "Это правило старше любой технологии. Пусть оно будет и в самой новой.",
    direction: "Нам не нужно быть одинаковыми. Нам нужно идти в одну сторону.",
    closing: "Вперёд. Вместе.",
    invite: "Если вы учёный, врач, инженер, студент, если вы просто человек, которому не всё равно, расскажите об этом другим и напишите нам.",
    inviteEnd: "Хотите сделать что-то лучше — вы с нами.",
    write: "Написать нам",
    seoTitle: "Humanity Forward: манифест об ИИ ради жизни людей",
    seoDescription: "Манифест Inicia Foundation: мы зовём тех, кто создаёт искусственный интеллект, объединить силы ради здоровья, знаний и жизни людей.",
  },
  uk: {
    kicker: "Маніфест",
    title: "Humanity Forward",
    subtitle: "Вперед, людство",
    scenes: [
      "Десь зараз лікар каже родині: «Ми поки не вміємо це лікувати».",
      "Десь учений починає з нуля дослід, який в іншій лабораторії вже провели.",
      "І десь дитина питає: «А чому люди не можуть просто зробити це разом?»",
    ],
    noAnswer: "Ми не маємо для неї доброї відповіді.",
    feelings: [
      ["Нам боляче,", "коли людина йде від хвороби, яку ми, можливо, могли б зрозуміти раніше."],
      ["Нам прикро,", "що найкращі уми й величезні сили йдуть на перегони: хто перший, у кого більше, хто багатший."],
      ["І все ж ми віримо в людей.", "Бо бачили, на що вони здатні, коли забувають, чия це перемога."],
    ],
    proof: "Люди разом позбавили світ віспи. Разом збудували станцію на орбіті.",
    ai: [
      "Сьогодні в наших руках штучний інтелект. Він може допомогти зрозуміти хвороби, прискорити відкриття, зберегти те, що нам дороге. А може стати ще одним способом заробити й випередити сусіда.",
      "Вирішує не машина. Вирішуємо ми.",
    ],
    call: "Ми кличемо тих, хто створює штучний інтелект, об’єднати частину своїх сил заради того, що важливо кожному: здоров’я, знань, життя.",
    body: [
      "Ми не просимо компанії зникнути чи відмовитися від своєї справи. Змагайтеся там, де це робить світ кращим. Але там, де йдеться про життя людей, працюйте разом. Чесно, відкрито й безпечно.",
      "Ми не обіцяємо див. Ми не знаємо всіх відповідей. Але ми знаємо: нарізно ми йдемо повільніше, ніж могли б.",
    ],
    rule: "Стався до людей так, як хочеш, щоб ставилися до тебе.",
    ruleNote: "Це правило старше за будь-яку технологію. Нехай воно буде і в найновішій.",
    direction: "Нам не потрібно бути однаковими. Нам потрібно йти в один бік.",
    closing: "Вперед. Разом.",
    invite: "Якщо ви науковець, лікар, інженер, студент, якщо ви просто людина, якій не байдуже, розкажіть про це іншим і напишіть нам.",
    inviteEnd: "Хочете зробити щось краще — ви з нами.",
    write: "Написати нам",
    seoTitle: "Humanity Forward: маніфест про ШІ заради життя людей",
    seoDescription: "Маніфест Inicia Foundation: ми кличемо тих, хто створює штучний інтелект, об’єднати сили заради здоров’я, знань і життя людей.",
  },
};

export const MANIFESTO_ROUTE = "/humanity-forward";
export const manifestoCopy = (locale: Locale): ManifestoCopy => MANIFESTO[locale === "ast" ? "es" : locale];
