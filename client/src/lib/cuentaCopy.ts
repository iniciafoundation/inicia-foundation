import type { Locale } from "@/lib/i18n";

/** Texts of the Cuenta Inicia page (/cuenta). Asturian uses the Spanish texts. */
export type CuentaCopy = {
  eyebrow: string; title: string; accent: string; intro: string; benefits: string[];
  emailLabel: string; emailHelp: string; send: string; sent: string; sentHelp: string; again: string;
  verifying: string; expired: string; errors: Record<string, string>;
  welcomeTitle: string; welcomeIntro: string; member: string;
  required: string; optional: string; name: string; adult: string; under18: string; terms: string; termsLink: string;
  roles: string; roleNames: Record<string, string>; areas: string; areaNames: Record<string, string>;
  phone: string; city: string; country: string; birthYear: string; languages: string; skills: string; interests: string; availability: string;
  experience: string; motivation: string; links: string; bio: string;
  cv: string; cvHelp: string; cvSending: string; cvOk: string; cvBtn: string;
  networks: string; networksHelp: string; selectAll: string; handle: string;
  consents: string; cNewsletter: string; cPhoto: string; cPartners: string; cMap: string;
  save: string; saved: string; create: string;
  profile: string; dataTitle: string; dataText: string; export: string; del: string; delConfirm: string; deleted: string; logout: string;
  followTitle: string;
  age: string; age18: string; age1417: string; minorNote: string; orGoogle: string; ssoBack: string; ssoNeedsProfile: string;
};

const roleNamesEs = { voluntariado: "Voluntariado", socio: "Hacerme socio/a", donante: "Donar", organizacion: "Represento a una entidad o empresa", participante: "Participar en actividades o recibir apoyo", profesional: "Colaborar como profesional", prensa: "Prensa y difusión" };
const areaNamesEs = { inclusion: "Inclusión y familias", juventud: "Juventud y educación", empleo: "Empleo y economía social", rural: "Rural y medio ambiente", digital: "Digital e IA", derechos: "Derechos y justicia", cooperacion: "Cooperación internacional", lab: "Investigación (INICIA Lab)", comunicacion: "Comunicación y redes", traduccion: "Traducción e idiomas", transporte: "Transporte y logística", eventos: "Eventos", otro: "Otro" };

const es: CuentaCopy = {
  eyebrow: "Cuenta Inicia", title: "Tu espacio", accent: "en Inicia Foundation.",
  intro: "Una sola cuenta para colaborar con Inicia: tu perfil de voluntariado, tu CV, cómo quieres participar y el control de tus datos. Entras con tu correo y tu contraseña, con Google o con un enlace que te enviamos al correo.",
  benefits: ["Tu perfil y tu CV llegan directamente al equipo que coordina cada área.", "Eliges cómo y en qué quieres colaborar, y lo cambias cuando quieras.", "Descargas o borras tus datos en un clic."],
  emailLabel: "Tu correo electrónico", emailHelp: "Te enviaremos un enlace de un solo uso para entrar sin contraseña.", send: "Enviarme el enlace",
  sent: "Revisa tu correo.", sentHelp: "Si no lo ves en unos minutos, mira en spam o promociones. El enlace caduca en 30 minutos.", again: "Usar otro correo",
  verifying: "Abriendo tu cuenta…", expired: "Este enlace ya se ha usado o ha caducado. Pide uno nuevo.",
  errors: { email: "Revisa la dirección de correo.", rate: "Demasiados intentos. Espera unos minutos.", adult: "Indica tu edad.", terms: "Para crear la cuenta hay que aceptar las condiciones y la política de privacidad.", name: "Escribe tu nombre.", size: "El archivo pesa más de 5 MB.", type: "Sube un PDF o un documento de Word.", upload: "No se ha podido subir el archivo.", server: "Algo ha fallado. Inténtalo de nuevo en un momento.", auth: "Tu sesión ha terminado. Vuelve a entrar." },
  welcomeTitle: "Completa tu cuenta", welcomeIntro: "Solo son obligatorios tu nombre y la confirmación de edad. Todo lo demás es opcional y nos ayuda a proponerte lo que mejor encaja contigo.", member: "Miembro fundador/a nº",
  required: "obligatorio", optional: "opcional", name: "Nombre con el que quieres aparecer", adult: "Confirmo que tengo 18 años o más.", under18: "Si tienes menos de 18 años, escríbenos desde el formulario de contacto: estamos preparando un espacio para jóvenes con permiso de su familia.",
  terms: "He leído y acepto la política de privacidad y que Inicia Foundation trate mis datos para gestionar mi cuenta y mi colaboración.", termsLink: "Política de privacidad",
  roles: "¿Cómo quieres participar?", roleNames: roleNamesEs, areas: "Áreas que te interesan", areaNames: areaNamesEs,
  phone: "Teléfono o WhatsApp", city: "Ciudad", country: "País", birthYear: "Año de nacimiento", languages: "Idiomas que hablas", skills: "Qué sabes hacer (habilidades, estudios, oficio)",
  interests: "Qué te gustaría hacer o aprender", availability: "Disponibilidad (días, horas, presencial u online)", experience: "Experiencia previa (voluntariado, trabajo, proyectos)", motivation: "Por qué quieres colaborar", links: "Enlaces (LinkedIn, portfolio, web)", bio: "Sobre ti",
  cv: "Tu CV", cvHelp: "PDF o Word, hasta 5 MB. Se guarda en el archivo interno y confidencial de la entidad, solo para gestionar tu colaboración.", cvSending: "Enviando tu CV…", cvOk: "CV recibido:", cvBtn: "Subir CV",
  networks: "Únete a la comunidad Inicia", networksHelp: "Marca dónde quieres seguirnos. Al guardar te mostramos los enlaces.", selectAll: "Seleccionar todo", handle: "Tu usuario en redes (si quieres que te sigamos o te mencionemos)",
  consents: "Permisos opcionales (puedes cambiarlos cuando quieras)", cNewsletter: "Quiero recibir noticias y convocatorias de Inicia por correo.", cPhoto: "Permito publicar fotos en las que aparezco en actividades de Inicia.", cPartners: "Permito compartir mi perfil con entidades aliadas para proponerme oportunidades.", cMap: "Quiero aparecer como punto (ciudad) en el mapa de la comunidad de INICIA World.",
  save: "Guardar cambios", saved: "Cambios guardados.", create: "Crear mi cuenta",
  profile: "Mi perfil", dataTitle: "Tus datos", dataText: "Puedes descargar todo lo que guardamos sobre ti o borrar tu cuenta. El borrado es definitivo a los 30 días; si vuelves a entrar antes, se cancela.", export: "Descargar mis datos", del: "Borrar mi cuenta", delConfirm: "¿Seguro que quieres borrar tu cuenta? Se eliminará definitivamente en 30 días.", deleted: "Tu cuenta se borrará en 30 días. Si cambias de idea, vuelve a entrar antes.", logout: "Cerrar sesión",
  followTitle: "Síguenos en todas nuestras redes",
  age: "Tu edad", age18: "Tengo 18 años o más", age1417: "Tengo entre 14 y 17 años", minorNote: "Si tienes entre 14 y 17 años puedes crear tu cuenta (la ley lo permite desde los 14). Tu perfil será privado y no publicaremos fotos tuyas ni compartiremos tus datos con otras entidades. Te recomendamos contárselo a tu familia. Si tienes menos de 14 años, pide a tu familia que nos escriba desde el formulario de contacto.", orGoogle: "o entra con Google", ssoBack: "Continuar en", ssoNeedsProfile: "Completa tu cuenta para continuar.",
};

const en: CuentaCopy = {
  ...es,
  eyebrow: "Inicia account", title: "Your space", accent: "at Inicia Foundation.",
  intro: "One account to work with Inicia: your volunteer profile, your CV, how you want to take part and control over your data. Sign in with your e-mail and password, with Google or with a link we e-mail you.",
  benefits: ["Your profile and CV go straight to the team coordinating each area.", "You choose how and where you want to help, and change it whenever you like.", "Download or delete your data in one click."],
  emailLabel: "Your e-mail", emailHelp: "We will send you a one-time link to sign in without a password.", send: "Send me the link",
  sent: "Check your e-mail.", sentHelp: "If you do not see it within a few minutes, check spam or promotions. The link expires in 30 minutes.", again: "Use another e-mail",
  verifying: "Opening your account…", expired: "This link has already been used or has expired. Ask for a new one.",
  errors: { email: "Check the e-mail address.", rate: "Too many attempts. Wait a few minutes.", adult: "Tell us your age.", terms: "To create the account you need to accept the terms and the privacy policy.", name: "Write your name.", size: "The file is larger than 5 MB.", type: "Upload a PDF or a Word document.", upload: "The file could not be uploaded.", server: "Something went wrong. Try again in a moment.", auth: "Your session has ended. Sign in again." },
  welcomeTitle: "Complete your account", welcomeIntro: "Only your name and the age confirmation are required. Everything else is optional and helps us suggest what suits you best.", member: "Founding member no.",
  required: "required", optional: "optional", name: "Name you want to appear with", adult: "I confirm that I am 18 or over.", under18: "If you are under 18, write to us through the contact form: we are preparing a space for young people with their family's permission.",
  terms: "I have read and accept the privacy policy and that Inicia Foundation processes my data to manage my account and my collaboration.", termsLink: "Privacy policy",
  roles: "How do you want to take part?", roleNames: { voluntariado: "Volunteering", socio: "Become a member", donante: "Donate", organizacion: "I represent an organisation or company", participante: "Take part in activities or receive support", profesional: "Help as a professional", prensa: "Press and outreach" },
  areas: "Areas you are interested in", areaNames: { inclusion: "Inclusion and families", juventud: "Youth and education", empleo: "Employment and social economy", rural: "Rural and environment", digital: "Digital and AI", derechos: "Rights and justice", cooperacion: "International cooperation", lab: "Research (INICIA Lab)", comunicacion: "Communication and social media", traduccion: "Translation and languages", transporte: "Transport and logistics", eventos: "Events", otro: "Other" },
  phone: "Phone or WhatsApp", city: "City", country: "Country", birthYear: "Year of birth", languages: "Languages you speak", skills: "What you can do (skills, studies, trade)", interests: "What you would like to do or learn", availability: "Availability (days, hours, on site or online)", experience: "Previous experience (volunteering, work, projects)", motivation: "Why you want to help", links: "Links (LinkedIn, portfolio, website)", bio: "About you",
  cv: "Your CV", cvHelp: "PDF or Word, up to 5 MB. It is kept in the organisation's confidential internal archive, only to manage your collaboration.", cvSending: "Sending your CV…", cvOk: "CV received:", cvBtn: "Upload CV",
  networks: "Join the Inicia community", networksHelp: "Tick where you want to follow us. When you save, we show you the links.", selectAll: "Select all", handle: "Your social media username (if you want us to follow or mention you)",
  consents: "Optional permissions (you can change them at any time)", cNewsletter: "I want to receive Inicia news and calls by e-mail.", cPhoto: "I allow photos of me at Inicia activities to be published.", cPartners: "I allow my profile to be shared with partner organisations to offer me opportunities.", cMap: "I want to appear as a point (city) on the INICIA World community map.",
  save: "Save changes", saved: "Changes saved.", create: "Create my account",
  profile: "My profile", dataTitle: "Your data", dataText: "You can download everything we keep about you or delete your account. Deletion becomes final after 30 days; signing in again before then cancels it.", export: "Download my data", del: "Delete my account", delConfirm: "Are you sure you want to delete your account? It will be erased for good in 30 days.", deleted: "Your account will be deleted in 30 days. If you change your mind, sign in again before then.", logout: "Sign out",
  followTitle: "Follow us on all our networks",
  age: "Your age", age18: "I am 18 or over", age1417: "I am between 14 and 17", minorNote: "If you are 14 to 17 you can create your account (Spanish law allows it from 14). Your profile will be private, we will not publish photos of you or share your data with other organisations. We recommend telling your family. If you are under 14, ask your family to write to us through the contact form.", orGoogle: "or sign in with Google", ssoBack: "Continue to", ssoNeedsProfile: "Complete your account to continue.",
};

const ru: CuentaCopy = {
  ...es,
  eyebrow: "Аккаунт Inicia", title: "Ваше пространство", accent: "в Inicia Foundation.",
  intro: "Один аккаунт для участия в Inicia: профиль волонтёра, резюме, выбор формы участия и контроль над своими данными. Вход по почте и паролю, через Google или по ссылке, которую мы присылаем на почту.",
  benefits: ["Ваш профиль и резюме сразу попадают к команде, которая координирует направление.", "Вы сами выбираете, как и где помогать, и меняете это когда угодно.", "Скачать или удалить свои данные — в один клик."],
  emailLabel: "Ваша электронная почта", emailHelp: "Мы пришлём одноразовую ссылку для входа без пароля.", send: "Прислать ссылку",
  sent: "Проверьте почту.", sentHelp: "Если письма нет через несколько минут, загляните в «Спам» или «Промоакции». Ссылка действует 30 минут.", again: "Указать другую почту",
  verifying: "Открываем ваш аккаунт…", expired: "Эта ссылка уже использована или устарела. Запросите новую.",
  errors: { email: "Проверьте адрес почты.", rate: "Слишком много попыток. Подождите несколько минут.", adult: "Укажите ваш возраст.", terms: "Чтобы создать аккаунт, нужно принять условия и политику конфиденциальности.", name: "Укажите имя.", size: "Файл больше 5 МБ.", type: "Загрузите PDF или документ Word.", upload: "Не удалось загрузить файл.", server: "Что-то пошло не так. Попробуйте ещё раз чуть позже.", auth: "Сеанс завершён. Войдите снова." },
  welcomeTitle: "Заполните аккаунт", welcomeIntro: "Обязательны только имя и подтверждение возраста. Всё остальное по желанию и помогает предложить вам то, что подходит лучше всего.", member: "Участник-основатель №",
  required: "обязательно", optional: "по желанию", name: "Имя, под которым вы хотите отображаться", adult: "Подтверждаю, что мне 18 лет или больше.", under18: "Если вам меньше 18, напишите нам через форму контакта: мы готовим пространство для молодёжи с разрешения семьи.",
  terms: "Я прочитал(а) и принимаю политику конфиденциальности и согласен(на), чтобы Inicia Foundation обрабатывала мои данные для ведения аккаунта и сотрудничества.", termsLink: "Политика конфиденциальности",
  roles: "Как вы хотите участвовать?", roleNames: { voluntariado: "Волонтёрство", socio: "Стать членом ассоциации", donante: "Пожертвовать", organizacion: "Я представляю организацию или компанию", participante: "Участвовать в мероприятиях или получить поддержку", profesional: "Помогать как специалист", prensa: "Пресса и распространение" },
  areas: "Интересующие направления", areaNames: { inclusion: "Инклюзия и семьи", juventud: "Молодёжь и образование", empleo: "Занятость и социальная экономика", rural: "Село и экология", digital: "Цифра и ИИ", derechos: "Права и справедливость", cooperacion: "Международное сотрудничество", lab: "Исследования (INICIA Lab)", comunicacion: "Коммуникации и соцсети", traduccion: "Переводы и языки", transporte: "Транспорт и логистика", eventos: "Мероприятия", otro: "Другое" },
  phone: "Телефон или WhatsApp", city: "Город", country: "Страна", birthYear: "Год рождения", languages: "Языки, которыми вы владеете", skills: "Что вы умеете (навыки, образование, профессия)", interests: "Чем хотели бы заниматься или чему научиться", availability: "Когда вы можете помогать (дни, часы, очно или онлайн)", experience: "Опыт (волонтёрство, работа, проекты)", motivation: "Почему вы хотите помогать", links: "Ссылки (LinkedIn, портфолио, сайт)", bio: "О себе",
  cv: "Ваше резюме", cvHelp: "PDF или Word, до 5 МБ. Хранится во внутреннем конфиденциальном архиве организации, только для организации вашего участия.", cvSending: "Отправляем резюме…", cvOk: "Резюме получено:", cvBtn: "Загрузить резюме",
  networks: "Присоединяйтесь к сообществу Inicia", networksHelp: "Отметьте, где хотите нас читать. После сохранения покажем ссылки.", selectAll: "Выбрать всё", handle: "Ваш ник в соцсетях (если хотите, чтобы мы подписались или упомянули вас)",
  consents: "Необязательные разрешения (можно изменить в любой момент)", cNewsletter: "Хочу получать новости и приглашения Inicia по почте.", cPhoto: "Разрешаю публиковать фото, на которых я есть, с мероприятий Inicia.", cPartners: "Разрешаю передавать мой профиль партнёрским организациям, чтобы мне предлагали возможности.", cMap: "Хочу быть отмеченным (по городу) на карте сообщества INICIA World.",
  save: "Сохранить", saved: "Изменения сохранены.", create: "Создать аккаунт",
  profile: "Мой профиль", dataTitle: "Ваши данные", export: "Скачать мои данные", del: "Удалить аккаунт", delConfirm: "Точно удалить аккаунт? Он будет окончательно удалён через 30 дней.", deleted: "Аккаунт будет удалён через 30 дней. Если передумаете, просто войдите раньше.", logout: "Выйти",
  followTitle: "Подписывайтесь на все наши соцсети",
  age: "Ваш возраст", age18: "Мне 18 лет или больше", age1417: "Мне от 14 до 17 лет", minorNote: "Если вам от 14 до 17 лет, вы можете создать аккаунт (закон Испании разрешает с 14 лет). Профиль будет закрытым, мы не будем публиковать ваши фото и передавать данные другим организациям. Советуем рассказать об этом семье. Если вам меньше 14, попросите родителей написать нам через форму контакта.", orGoogle: "или войдите через Google", ssoBack: "Продолжить в", ssoNeedsProfile: "Заполните аккаунт, чтобы продолжить.",
};
ru.dataText = "Вы можете скачать всё, что мы о вас храним, или удалить аккаунт. Удаление становится окончательным через 30 дней; если войти раньше, оно отменяется.";

const uk: CuentaCopy = {
  ...es,
  eyebrow: "Акаунт Inicia", title: "Ваш простір", accent: "в Inicia Foundation.",
  intro: "Один акаунт для участі в Inicia: профіль волонтера, резюме, вибір форми участі та контроль над своїми даними. Вхід за поштою та паролем, через Google або за посиланням, яке ми надсилаємо на пошту.",
  benefits: ["Ваш профіль і резюме одразу потрапляють до команди, яка координує напрям.", "Ви самі обираєте, як і де допомагати, і змінюєте це будь-коли.", "Завантажити або видалити свої дані — в один клік."],
  emailLabel: "Ваша електронна пошта", emailHelp: "Ми надішлемо одноразове посилання для входу без пароля.", send: "Надіслати посилання",
  sent: "Перевірте пошту.", sentHelp: "Якщо листа немає за кілька хвилин, перегляньте «Спам» або «Промоакції». Посилання діє 30 хвилин.", again: "Вказати іншу пошту",
  verifying: "Відкриваємо ваш акаунт…", expired: "Це посилання вже використане або застаріло. Запросіть нове.",
  errors: { email: "Перевірте адресу пошти.", rate: "Забагато спроб. Зачекайте кілька хвилин.", adult: "Вкажіть ваш вік.", terms: "Щоб створити акаунт, потрібно прийняти умови та політику конфіденційності.", name: "Вкажіть ім’я.", size: "Файл більший за 5 МБ.", type: "Завантажте PDF або документ Word.", upload: "Не вдалося завантажити файл.", server: "Щось пішло не так. Спробуйте ще раз трохи згодом.", auth: "Сеанс завершено. Увійдіть знову." },
  welcomeTitle: "Заповніть акаунт", welcomeIntro: "Обов’язкові лише ім’я та підтвердження віку. Усе інше за бажанням і допомагає запропонувати вам те, що підходить найкраще.", member: "Учасник-засновник №",
  required: "обов’язково", optional: "за бажанням", name: "Ім’я, під яким ви хочете відображатися", adult: "Підтверджую, що мені 18 років або більше.", under18: "Якщо вам менше 18, напишіть нам через форму контакту: ми готуємо простір для молоді з дозволу родини.",
  terms: "Я прочитав(ла) і приймаю політику конфіденційності та погоджуюся, щоб Inicia Foundation обробляла мої дані для ведення акаунта й співпраці.", termsLink: "Політика конфіденційності",
  roles: "Як ви хочете долучитися?", roleNames: { voluntariado: "Волонтерство", socio: "Стати членом асоціації", donante: "Зробити внесок", organizacion: "Я представляю організацію або компанію", participante: "Брати участь у заходах або отримати підтримку", profesional: "Допомагати як фахівець", prensa: "Преса й поширення" },
  areas: "Напрями, що вас цікавлять", areaNames: { inclusion: "Інклюзія та родини", juventud: "Молодь і освіта", empleo: "Зайнятість і соціальна економіка", rural: "Село та довкілля", digital: "Цифра та ШІ", derechos: "Права та справедливість", cooperacion: "Міжнародна співпраця", lab: "Дослідження (INICIA Lab)", comunicacion: "Комунікації та соцмережі", traduccion: "Переклади та мови", transporte: "Транспорт і логістика", eventos: "Заходи", otro: "Інше" },
  phone: "Телефон або WhatsApp", city: "Місто", country: "Країна", birthYear: "Рік народження", languages: "Мови, якими ви володієте", skills: "Що ви вмієте (навички, освіта, професія)", interests: "Чим хотіли б займатися або чого навчитися", availability: "Коли ви можете допомагати (дні, години, очно чи онлайн)", experience: "Досвід (волонтерство, робота, проєкти)", motivation: "Чому ви хочете допомагати", links: "Посилання (LinkedIn, портфоліо, сайт)", bio: "Про себе",
  cv: "Ваше резюме", cvHelp: "PDF або Word, до 5 МБ. Зберігається у внутрішньому конфіденційному архіві організації, лише для організації вашої участі.", cvSending: "Надсилаємо резюме…", cvOk: "Резюме отримано:", cvBtn: "Завантажити резюме",
  networks: "Долучайтеся до спільноти Inicia", networksHelp: "Позначте, де хочете нас читати. Після збереження покажемо посилання.", selectAll: "Вибрати все", handle: "Ваш нік у соцмережах (якщо хочете, щоб ми підписалися або згадали вас)",
  consents: "Необов’язкові дозволи (можна змінити будь-коли)", cNewsletter: "Хочу отримувати новини та запрошення Inicia поштою.", cPhoto: "Дозволяю публікувати фото, на яких я є, із заходів Inicia.", cPartners: "Дозволяю передавати мій профіль партнерським організаціям, щоб мені пропонували можливості.", cMap: "Хочу бути позначеним (за містом) на карті спільноти INICIA World.",
  save: "Зберегти", saved: "Зміни збережено.", create: "Створити акаунт",
  profile: "Мій профіль", dataTitle: "Ваші дані", dataText: "Ви можете завантажити все, що ми про вас зберігаємо, або видалити акаунт. Видалення стає остаточним через 30 днів; якщо увійти раніше, воно скасовується.", export: "Завантажити мої дані", del: "Видалити акаунт", delConfirm: "Точно видалити акаунт? Його буде остаточно видалено через 30 днів.", deleted: "Акаунт буде видалено через 30 днів. Якщо передумаєте, просто увійдіть раніше.", logout: "Вийти",
  followTitle: "Підписуйтеся на всі наші соцмережі",
  age: "Ваш вік", age18: "Мені 18 років або більше", age1417: "Мені від 14 до 17 років", minorNote: "Якщо вам від 14 до 17 років, ви можете створити акаунт (закон Іспанії дозволяє з 14 років). Профіль буде закритим, ми не публікуватимемо ваші фото й не передаватимемо дані іншим організаціям. Радимо розповісти про це родині. Якщо вам менше 14, попросіть батьків написати нам через форму контакту.", orGoogle: "або увійдіть через Google", ssoBack: "Продовжити в", ssoNeedsProfile: "Заповніть акаунт, щоб продовжити.",
};

export const CUENTA_COPY: Record<Locale, CuentaCopy> = { es, en, ru, uk, ast: es };
export const ROLE_KEYS = ["voluntariado", "socio", "donante", "organizacion", "participante", "profesional", "prensa"] as const;
export const AREA_KEYS = ["inclusion", "juventud", "empleo", "rural", "digital", "derechos", "cooperacion", "lab", "comunicacion", "traduccion", "transporte", "eventos", "otro"] as const;
export const NETWORK_KEYS = ["telegram", "whatsapp", "instagram", "facebook", "linkedin", "youtube", "tiktok", "x", "threads", "bluesky"] as const;
