import { contentLocale, type Locale } from "@/lib/i18n";

/**
 * Programme forms (laboratory, social economy, ideas) in English, Russian and Ukrainian.
 * The forms keep their Spanish wording as the stored value, so every request reaches the Google Sheet
 * in the same language whatever the visitor reads; only what is shown on screen is translated.
 * Key: the Spanish text exactly as written in programForms.ts / ProgramForm.tsx. A missing key shows the Spanish text.
 */
type Row = { en: string; ru: string; uk: string };

export const FORM_TEXT: Record<string, Row> = {
  // Shared options
  "Tecnología y digital": { en: "Technology and digital", ru: "Технологии и цифровые навыки", uk: "Технології та цифрові навички" },
  "Ciberseguridad": { en: "Cybersecurity", ru: "Кибербезопасность", uk: "Кібербезпека" },
  "Idiomas": { en: "Languages", ru: "Языки", uk: "Мови" },
  "Emprendimiento": { en: "Entrepreneurship", ru: "Предпринимательство", uk: "Підприємництво" },
  "Oficios": { en: "Trades and crafts", ru: "Рабочие профессии и ремёсла", uk: "Робітничі професії та ремесла" },
  "Atención a personas": { en: "Care and support for people", ru: "Уход и помощь людям", uk: "Догляд і допомога людям" },
  "Administración": { en: "Administration", ru: "Администрирование и делопроизводство", uk: "Адміністрування та діловодство" },
  "Otra": { en: "Other", ru: "Другое", uk: "Інше" },
  "Otro": { en: "Other", ru: "Другое", uk: "Інше" },
  "¿Tienes alguna propuesta para que el proyecto crezca y llegue a más personas?": { en: "Do you have any suggestions to help the project grow and reach more people?", ru: "Есть ли у вас предложения, как помочь проекту расти и охватить больше людей?", uk: "Чи маєте пропозиції, як допомогти проєкту зростати й охопити більше людей?" },
  "Estudiaremos tu solicitud y te escribiremos cuando encaje con alguna actividad o necesidad del programa. Si tienes ideas para que el proyecto crezca, envíanoslas cuando quieras.": { en: "We will review your application and write to you when it fits an activity or need of the programme. If you have ideas to help the project grow, send them to us at any time.", ru: "Мы рассмотрим вашу заявку и напишем вам, когда она подойдёт к какому-либо мероприятию или потребности программы. Если у вас есть идеи, как развить проект, присылайте их в любое время.", uk: "Ми розглянемо вашу заявку й напишемо вам, коли вона підійде до якогось заходу чи потреби програми. Якщо маєте ідеї, як розвинути проєкт, надсилайте їх будь-коли." },

  // Laboratory: learn
  "Quiero participar": { en: "I want to take part", ru: "Хочу участвовать", uk: "Хочу взяти участь" },
  "¿Cuál es tu situación actual?": { en: "What is your current situation?", ru: "Какова ваша текущая ситуация?", uk: "Яка ваша поточна ситуація?" },
  "Trabajando": { en: "Working", ru: "Работаю", uk: "Працюю" },
  "Buscando empleo": { en: "Looking for work", ru: "Ищу работу", uk: "Шукаю роботу" },
  "Estudiando": { en: "Studying", ru: "Учусь", uk: "Навчаюся" },
  "Quiero cambiar de profesión": { en: "I want to change careers", ru: "Хочу сменить профессию", uk: "Хочу змінити професію" },
  "¿A qué te dedicas o te has dedicado?": { en: "What do you do, or what have you done for work?", ru: "Чем вы занимаетесь или занимались?", uk: "Чим ви займаєтеся або займалися?" },
  "¿Qué sabes hacer bien? Habilidades, experiencia, conocimientos": { en: "What are you good at? Skills, experience, knowledge", ru: "Что у вас хорошо получается? Навыки, опыт, знания", uk: "Що у вас добре виходить? Навички, досвід, знання" },
  "¿En qué te gustaría formarte o crecer?": { en: "What would you like to learn or grow in?", ru: "В чём вы хотели бы учиться или развиваться?", uk: "У чому ви хотіли б навчатися чи розвиватися?" },
  "¿Qué esperas del programa?": { en: "What do you expect from the programme?", ru: "Чего вы ждёте от программы?", uk: "Чого ви очікуєте від програми?" },
  "Formación": { en: "Training", ru: "Обучение", uk: "Навчання" },
  "Mentoría": { en: "Mentoring", ru: "Наставничество", uk: "Наставництво" },
  "Prácticas": { en: "Internship", ru: "Практика", uk: "Практика" },
  "Encontrar empleo": { en: "Finding a job", ru: "Найти работу", uk: "Знайти роботу" },
  "Emprender": { en: "Starting a business", ru: "Открыть своё дело", uk: "Започаткувати власну справу" },
  "Conocer gente del sector": { en: "Meeting people in the field", ru: "Познакомиться с людьми из сферы", uk: "Познайомитися з людьми зі сфери" },
  "Formato preferido": { en: "Preferred format", ru: "Предпочтительный формат", uk: "Бажаний формат" },
  "Presencial en Gijón": { en: "In person in Gijón", ru: "Очно в Хихоне", uk: "Очно в Хіхоні" },
  "Online": { en: "Online", ru: "Онлайн", uk: "Онлайн" },
  "Me da igual": { en: "No preference", ru: "Без разницы", uk: "Без різниці" },
  "¿Cómo nos has conocido?": { en: "How did you hear about us?", ru: "Как вы о нас узнали?", uk: "Як ви про нас дізналися?" },
  "Redes sociales": { en: "Social media", ru: "Соцсети", uk: "Соцмережі" },
  "Web": { en: "Website", ru: "Сайт", uk: "Сайт" },
  "Recomendación": { en: "Recommendation", ru: "Рекомендация", uk: "Рекомендація" },
  "Servicio de empleo": { en: "Employment service", ru: "Служба занятости", uk: "Служба зайнятості" },

  // Laboratory: teach
  "Quiero compartir lo que sé": { en: "I want to share what I know", ru: "Хочу поделиться знаниями", uk: "Хочу поділитися знаннями" },
  "Profesión o cargo actual": { en: "Current profession or position", ru: "Профессия или текущая должность", uk: "Професія або поточна посада" },
  "Área de experiencia": { en: "Area of expertise", ru: "Сфера опыта", uk: "Сфера досвіду" },
  "Años de experiencia en esa área": { en: "Years of experience in that area", ru: "Лет опыта в этой сфере", uk: "Років досвіду в цій сфері" },
  "Menos de 3": { en: "Less than 3", ru: "Меньше 3", uk: "Менше 3" },
  "3–10": { en: "3–10", ru: "3–10", uk: "3–10" },
  "Más de 10": { en: "More than 10", ru: "Больше 10", uk: "Понад 10" },
  "Describe brevemente lo que podrías enseñar": { en: "Briefly describe what you could teach", ru: "Кратко опишите, чему вы могли бы научить", uk: "Коротко опишіть, чого ви могли б навчити" },
  "¿Cómo te gustaría colaborar?": { en: "How would you like to collaborate?", ru: "Как вы хотели бы помогать?", uk: "Як ви хотіли б допомагати?" },
  "Mentoría individual": { en: "One-to-one mentoring", ru: "Индивидуальное наставничество", uk: "Індивідуальне наставництво" },
  "Taller o charla": { en: "Workshop or talk", ru: "Мастер-класс или лекция", uk: "Майстер-клас або лекція" },
  "Curso": { en: "Course", ru: "Курс", uk: "Курс" },
  "Revisar CV y preparar entrevistas": { en: "Reviewing CVs and preparing for interviews", ru: "Проверка резюме и подготовка к собеседованиям", uk: "Перевірка резюме та підготовка до співбесід" },
  "Abrir contactos profesionales": { en: "Opening up professional contacts", ru: "Знакомство с профессиональными контактами", uk: "Знайомство з професійними контактами" },
  "Tiempo disponible": { en: "Time available", ru: "Сколько у вас времени", uk: "Скільки у вас часу" },
  "Unas horas al mes": { en: "A few hours a month", ru: "Несколько часов в месяц", uk: "Кілька годин на місяць" },
  "Unas horas a la semana": { en: "A few hours a week", ru: "Несколько часов в неделю", uk: "Кілька годин на тиждень" },
  "Para proyectos puntuales": { en: "For one-off projects", ru: "Для разовых проектов", uk: "Для разових проєктів" },
  "Formato": { en: "Format", ru: "Формат", uk: "Формат" },
  "Ambos": { en: "Both", ru: "Оба варианта", uk: "Обидва варіанти" },
  "Perfil de LinkedIn o web": { en: "LinkedIn profile or website", ru: "Профиль в LinkedIn или сайт", uk: "Профіль у LinkedIn або сайт" },

  // Laboratory: companies and organisations
  "Quiero colaborar con el laboratorio": { en: "I want to collaborate with the lab", ru: "Хочу сотрудничать с лабораторией", uk: "Хочу співпрацювати з лабораторією" },
  "Colaboro como": { en: "I am collaborating as", ru: "Я сотрудничаю как", uk: "Я співпрацюю як" },
  "Empresa": { en: "Company", ru: "Компания", uk: "Компанія" },
  "Entidad social o pública": { en: "Social or public organisation", ru: "Социальная или государственная организация", uk: "Соціальна або державна організація" },
  "Centro educativo": { en: "School or educational centre", ru: "Учебное заведение", uk: "Навчальний заклад" },
  "Profesional independiente": { en: "Independent professional", ru: "Независимый специалист", uk: "Незалежний фахівець" },
  "Nombre de la empresa o entidad": { en: "Name of the company or organisation", ru: "Название компании или организации", uk: "Назва компанії чи організації" },
  "Tu cargo": { en: "Your position", ru: "Ваша должность", uk: "Ваша посада" },
  "¿Cómo te gustaría colaborar con el programa?": { en: "How would you like to collaborate with the programme?", ru: "Как вы хотели бы сотрудничать с программой?", uk: "Як ви хотіли б співпрацювати з програмою?" },
  "Ofrecer prácticas": { en: "Offer internships", ru: "Предложить практику", uk: "Запропонувати практику" },
  "Proponer retos reales": { en: "Propose real challenges", ru: "Предложить реальные задачи", uk: "Запропонувати реальні завдання" },
  "Contratar participantes": { en: "Hire participants", ru: "Нанять участников", uk: "Найняти учасників" },
  "Ceder espacios": { en: "Lend spaces", ru: "Предоставить помещения", uk: "Надати приміщення" },
  "Difundir el programa": { en: "Spread the word about the programme", ru: "Рассказать о программе", uk: "Розповісти про програму" },
  "Sector de actividad": { en: "Sector", ru: "Сфера деятельности", uk: "Сфера діяльності" },
  "Cuéntanos tu idea o propuesta": { en: "Tell us your idea or proposal", ru: "Расскажите о вашей идее или предложении", uk: "Розкажіть про вашу ідею чи пропозицію" },

  // Social economy
  "Quiero sumarme": { en: "I want to join", ru: "Хочу присоединиться", uk: "Хочу долучитися" },
  "¿Qué iniciativa te interesa?": { en: "Which initiative interests you?", ru: "Какая инициатива вас интересует?", uk: "Яка ініціатива вас цікавить?" },
  "Cooperativa": { en: "Cooperative", ru: "Кооператив", uk: "Кооператив" },
  "Empresa de inserción": { en: "Work integration social enterprise", ru: "Предприятие социальной интеграции", uk: "Підприємство соціальної інтеграції" },
  "Tiendas de segunda mano": { en: "Second-hand shops", ru: "Магазины подержанных вещей", uk: "Магазини вживаних речей" },
  "Todas": { en: "All of them", ru: "Все", uk: "Усі" },
  "¿Cómo te gustaría participar?": { en: "How would you like to take part?", ru: "Как вы хотели бы участвовать?", uk: "Як ви хотіли б брати участь?" },
  "Trabajar en el proyecto": { en: "Work in the project", ru: "Работать в проекте", uk: "Працювати в проєкті" },
  "Ser socio/a cooperativista": { en: "Become a member of the cooperative", ru: "Стать членом кооператива", uk: "Стати членом кооперативу" },
  "Voluntariado en la tienda": { en: "Volunteer in the shop", ru: "Волонтёрство в магазине", uk: "Волонтерство в магазині" },
  "Donar objetos para la tienda": { en: "Donate items for the shop", ru: "Пожертвовать вещи для магазина", uk: "Пожертвувати речі для магазину" },
  "Colaborar como empresa o entidad": { en: "Collaborate as a company or organisation", ru: "Сотрудничать как компания или организация", uk: "Співпрацювати як компанія чи організація" },
  "Aportar experiencia o asesoramiento": { en: "Contribute experience or advice", ru: "Поделиться опытом или консультациями", uk: "Поділитися досвідом чи консультаціями" },
  "¿Qué experiencia o habilidades aportarías?": { en: "What experience or skills would you bring?", ru: "Какой опыт или навыки вы могли бы привнести?", uk: "Який досвід чи навички ви могли б привнести?" },

  // Ideas
  "Enviar mi idea": { en: "Send my idea", ru: "Отправить идею", uk: "Надіслати ідею" },
  "Leeremos tu idea con atención. Si encaja con lo que estamos haciendo o con algo que podemos empezar, te escribiremos. Gracias por pensar con nosotros.": { en: "We will read your idea carefully. If it fits what we are doing or something we can start, we will write to you. Thank you for thinking with us.", ru: "Мы внимательно прочитаем вашу идею. Если она подойдёт к тому, что мы делаем, или к тому, что мы можем начать, мы вам напишем. Спасибо, что думаете вместе с нами.", uk: "Ми уважно прочитаємо вашу ідею. Якщо вона підійде до того, що ми робимо, або до того, що можемо розпочати, ми вам напишемо. Дякуємо, що думаєте разом із нами." },
  "¿Qué harías tú para que Inicia llegue más lejos?": { en: "What would you do to help Inicia go further?", ru: "Что бы вы сделали, чтобы Inicia достигла большего?", uk: "Що б ви зробили, щоб Inicia досягла більшого?" },
  "Una idea, una mejora, una crítica constructiva, algo que echas en falta…": { en: "An idea, an improvement, constructive criticism, something you feel is missing…", ru: "Идея, улучшение, конструктивная критика, чего-то не хватает…", uk: "Ідея, покращення, конструктивна критика, чогось бракує…" },
  "¿De qué tipo es tu idea?": { en: "What kind of idea is it?", ru: "Какого рода ваша идея?", uk: "Якого роду ваша ідея?" },
  "Nuevo proyecto": { en: "New project", ru: "Новый проект", uk: "Новий проєкт" },
  "Mejorar un proyecto": { en: "Improve a project", ru: "Улучшить проект", uk: "Покращити проєкт" },
  "Colaboración": { en: "Collaboration", ru: "Сотрудничество", uk: "Співпраця" },
  "¿Te gustaría ayudar a hacerla realidad?": { en: "Would you like to help make it happen?", ru: "Хотели бы вы помочь воплотить её?", uk: "Чи хотіли б ви допомогти втілити її?" },
  "Sí": { en: "Yes", ru: "Да", uk: "Так" },
  "Quizá": { en: "Maybe", ru: "Возможно", uk: "Можливо" },
  "No, solo la comparto": { en: "No, I am just sharing it", ru: "Нет, просто делюсь", uk: "Ні, просто ділюся" },

  // Programme names shown on the form badge (sent in Spanish)
  "Laboratorio de Innovación Social": { en: "Social Innovation Lab", ru: "Лаборатория социальных инноваций", uk: "Лабораторія соціальних інновацій" },
  "Economía social": { en: "Social economy", ru: "Социальная экономика", uk: "Соціальна економіка" },

  // Contact fields and form messages (ProgramForm.tsx)
  "Nombre y apellidos": { en: "Full name", ru: "Имя и фамилия", uk: "Ім'я та прізвище" },
  "Email": { en: "Email", ru: "Email", uk: "Email" },
  "Teléfono (opcional)": { en: "Phone (optional)", ru: "Телефон (необязательно)", uk: "Телефон (необов'язково)" },
  "Municipio": { en: "Town or city", ru: "Населённый пункт", uk: "Населений пункт" },
  "Elige una opción.": { en: "Choose an option.", ru: "Выберите вариант.", uk: "Оберіть варіант." },
  "Este campo es obligatorio.": { en: "This field is required.", ru: "Это поле обязательно.", uk: "Це поле обов'язкове." },
  "Revisa el email.": { en: "Check the email address.", ru: "Проверьте email.", uk: "Перевірте email." },
  "Escribe tu nombre.": { en: "Write your name.", ru: "Напишите своё имя.", uk: "Напишіть своє ім'я." },
  "Necesitamos tu consentimiento para guardar tus datos.": { en: "We need your consent to store your data.", ru: "Нам нужно ваше согласие на хранение данных.", uk: "Нам потрібна ваша згода на зберігання даних." },
  "Este programa es para personas mayores de 18 años.": { en: "This programme is for people aged 18 or over.", ru: "Эта программа для людей старше 18 лет.", uk: "Ця програма для людей віком від 18 років." },
  "¡Gracias por sumarte!": { en: "Thank you for joining!", ru: "Спасибо, что вы с нами!", uk: "Дякуємо, що ви з нами!" },
  "Referencia": { en: "Reference", ru: "Номер заявки", uk: "Номер заявки" },
  "Proyecto": { en: "Project", ru: "Проект", uk: "Проєкт" },
  "He leído y acepto la": { en: "I have read and accept the", ru: "Я прочитал(а) и принимаю", uk: "Я прочитав(ла) і приймаю" },
  "política de privacidad": { en: "privacy policy", ru: "политику конфиденциальности", uk: "політику конфіденційності" },
  "Inicia Foundation tratará mis datos para gestionar esta solicitud.": { en: "Inicia Foundation will process my data to handle this request.", ru: "Inicia Foundation будет обрабатывать мои данные для рассмотрения этой заявки.", uk: "Inicia Foundation оброблятиме мої дані для розгляду цієї заявки." },
  "Declaro ser mayor de 18 años.": { en: "I confirm that I am 18 or over.", ru: "Подтверждаю, что мне исполнилось 18 лет.", uk: "Підтверджую, що мені виповнилося 18 років." },
  "Quiero recibir por email novedades del proyecto (opcional).": { en: "I would like to receive project news by email (optional).", ru: "Хочу получать новости проекта по email (необязательно).", uk: "Хочу отримувати новини проєкту на email (необов'язково)." },
  "Responsable: Inicia Foundation (NIF G05426242). Finalidad: gestionar tu participación y contactar contigo. Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a": { en: "Data controller: Inicia Foundation (tax ID G05426242). Purpose: to manage your participation and contact you. You can exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to", ru: "Ответственный за обработку данных: Inicia Foundation (NIF G05426242). Цель: организация вашего участия и связь с вами. Вы можете воспользоваться правами на доступ, исправление, удаление, возражение, ограничение обработки и переносимость данных, написав на", uk: "Відповідальний за обробку даних: Inicia Foundation (NIF G05426242). Мета: організація вашої участі та зв'язок із вами. Ви можете скористатися правами на доступ, виправлення, видалення, заперечення, обмеження обробки та перенесення даних, написавши на" },
  "Revisa los campos marcados.": { en: "Check the highlighted fields.", ru: "Проверьте отмеченные поля.", uk: "Перевірте позначені поля." },
  "No hemos podido enviar el formulario. Puedes enviarlo por correo con un clic:": { en: "We could not send the form. You can send it by email with one click:", ru: "Не удалось отправить форму. Вы можете отправить её по почте одним нажатием:", uk: "Не вдалося надіслати форму. Ви можете надіслати її поштою одним натисканням:" },
  "enviar por email": { en: "send by email", ru: "отправить по email", uk: "надіслати на email" },
  "o escribirnos por": { en: "or write to us on", ru: "или написать нам в", uk: "або написати нам у" },
};

/** Text for the visitor's language: the Spanish text itself in Spanish/Asturian or when there is no translation. */
export function formText(locale: Locale, es: string): string {
  const lang = contentLocale(locale);
  if (lang === "es") return es;
  return FORM_TEXT[es]?.[lang] ?? es;
}
