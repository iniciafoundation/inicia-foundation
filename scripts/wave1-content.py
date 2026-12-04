# -*- coding: utf-8 -*-
"""Wave 1 (04.12.2026): richer texts for 8 projects + 2 new projects. Facts only from Drive sources
(«INICIA — Banco de textos para solicitudes» v1.0, memorias 2024/2025, project files). Run once:
python3 scripts/wave1-content.py  → updates netlify/database/seed/public-catalog.json"""
import json, pathlib

P = pathlib.Path("netlify/database/seed/public-catalog.json")
cat = json.loads(P.read_text(encoding="utf-8"))

def body(title, sections):
    out = [f"<h2>{title}</h2>"]
    for head, content in sections:
        out.append(f"<h3>{head}</h3>")
        if isinstance(content, list):
            out.append("<ul>" + "".join(f"<li>{x}</li>" for x in content) + "</ul>")
        else:
            out.append(f"<p>{content}</p>")
    return "".join(out)

H = {  # section headings per language
 "es": ["El reto", "Qué hacemos", "Para quién", "Lo logrado y las metas", "Cómo seguimos"],
 "en": ["The challenge", "What we do", "Who it is for", "Results and goals", "What comes next"],
 "ru": ["Вызов", "Что мы делаем", "Для кого", "Результаты и цели", "Что дальше"],
 "uk": ["Виклик", "Що ми робимо", "Для кого", "Результати й цілі", "Що далі"],
}

# slug -> {lang: (title, category, short, [challenge, what(list), who, results(list|str), next])}
C = {}

C["integracion-humanitaria-familias"] = {
 "es": ("Programa Humanitario y de Integración Social de Familias", "Acompañamiento social · Integración",
  "Desde 2021 acompañamos a familias que empiezan de nuevo en Asturias: 3.941 familias atendidas hasta 2025, 2.561 de ellas desplazadas por la guerra de Ucrania.",
  ["Llegar a un país nuevo, o atravesar una crisis en el propio, significa enfrentarse de golpe a trámites, idioma, vivienda, colegio y salud. Sin alguien que acompañe, muchas familias se pierden entre ventanillas y se quedan sin acceder a derechos que ya tienen.",
   ["Información y orientación individual: qué recursos existen y cómo acceder a ellos.", "Acompañamiento en trámites administrativos, vivienda, escolarización y salud.", "Traducción y apoyo lingüístico (ucraniano, ruso, inglés).", "Ayuda material y alimentaria cuando hace falta.", "Apoyo en la búsqueda de empleo y derivación a los servicios sociales comunitarios."],
   "Familias en situación de vulnerabilidad, en especial personas desplazadas por la guerra de Ucrania, y vecinas y vecinos de Asturias que atraviesan un momento difícil. La ayuda es gratuita y no exige ser socio.",
   ["3.941 familias atendidas entre 2021 y 2025: 2.561 ucranianas desplazadas y 1.380 de otros orígenes y vecinas de Asturias (estimación a partir de los registros internos).", "2022, el año de mayor demanda: 1.300 familias, 1.024 de ellas ucranianas.", "2025: 533 familias, 214 con ayuda alimentaria regular.", "Todo sostenido con voluntariado: 21 personas en 2024 y 27 en 2025."],
   "Queremos pasar de la respuesta de emergencia a itinerarios de autonomía: menos dependencia y más empleo, idioma y redes propias. Para lograrlo necesitamos más personas voluntarias (sobre todo para acompañamiento y traducción) y entidades que se sumen a la red."]),
 "en": ("Humanitarian and Social Integration Programme for Families", "Social support · Integration",
  "Since 2021 we have walked alongside families starting over in Asturias: 3,941 families supported up to 2025, 2,561 of them displaced by the war in Ukraine.",
  ["Arriving in a new country, or going through a crisis in your own, means facing paperwork, language, housing, school and health all at once. Without someone at their side, many families get lost between offices and miss out on rights they already have.",
   ["One-to-one information and guidance on available services and how to access them.", "Support with paperwork, housing, schooling and health.", "Translation and language support (Ukrainian, Russian, English).", "Material and food aid when needed.", "Job-search support and referral to community social services."],
   "Families in vulnerable situations, especially people displaced by the war in Ukraine, and local residents of Asturias going through a difficult time. Support is free and does not require membership.",
   ["3,941 families supported between 2021 and 2025: 2,561 displaced Ukrainian families and 1,380 families of other origins and local residents (estimate based on internal records).", "2022, the peak year: 1,300 families, 1,024 of them Ukrainian.", "2025: 533 families, 214 with regular food aid.", "Carried entirely by volunteers: 21 people in 2024 and 27 in 2025."],
   "We want to move from emergency response to pathways towards autonomy: less dependence, more work, language and own networks. For that we need more volunteers (especially for accompaniment and translation) and organisations to join the network."]),
 "ru": ("Гуманитарная программа и социальная интеграция семей", "Социальное сопровождение · Интеграция",
  "С 2021 года мы помогаем семьям, которые начинают жизнь заново в Астурии: 3 941 семья к 2025 году, из них 2 561 — вынужденные переселенцы из Украины.",
  ["Переезд в новую страну или кризис в своей означают, что на человека сразу сваливаются документы, язык, жильё, школа и медицина. Без сопровождения многие семьи теряются между учреждениями и не получают того, на что уже имеют право.",
   ["Индивидуальная информация и консультации: какие ресурсы есть и как ими воспользоваться.", "Сопровождение в оформлении документов, поиске жилья, устройстве в школу и в вопросах здоровья.", "Перевод и языковая поддержка (украинский, русский, английский).", "Материальная и продовольственная помощь, когда она нужна.", "Помощь в поиске работы и направление в муниципальные социальные службы."],
   "Семьи в уязвимом положении, прежде всего вынужденные переселенцы из-за войны в Украине, а также жители Астурии в трудной ситуации. Помощь бесплатна и не требует членства.",
   ["3 941 семья получила поддержку в 2021–2025 годах: 2 561 украинская семья и 1 380 семей другого происхождения и жителей Астурии (оценка по внутренним записям).", "2022 год — пик: 1 300 семей, из них 1 024 украинские.", "2025 год: 533 семьи, 214 получали регулярную продовольственную помощь.", "Вся работа держится на волонтёрах: 21 человек в 2024 году и 27 в 2025-м."],
   "Мы хотим перейти от экстренной помощи к путям самостоятельности: меньше зависимости, больше работы, языка и собственных связей. Для этого нужны новые волонтёры (особенно для сопровождения и перевода) и организации-партнёры."]),
 "uk": ("Гуманітарна програма та соціальна інтеграція родин", "Соціальний супровід · Інтеграція",
  "З 2021 року ми підтримуємо родини, які починають життя заново в Астурії: 3 941 родина до 2025 року, з них 2 561 — переселенці через війну в Україні.",
  ["Переїзд до нової країни або криза у своїй означають, що на людину одразу звалюються документи, мова, житло, школа й медицина. Без супроводу багато родин губляться між установами й не отримують того, на що вже мають право.",
   ["Індивідуальна інформація та консультації: які ресурси є і як ними скористатися.", "Супровід в оформленні документів, пошуку житла, влаштуванні до школи та в питаннях здоров'я.", "Переклад і мовна підтримка (українська, російська, англійська).", "Матеріальна та продовольча допомога, коли вона потрібна.", "Допомога в пошуку роботи та скерування до муніципальних соціальних служб."],
   "Родини у вразливому становищі, передусім переселенці через війну в Україні, а також мешканці Астурії у складній ситуації. Допомога безкоштовна і не вимагає членства.",
   ["3 941 родина отримала підтримку у 2021–2025 роках: 2 561 українська родина та 1 380 родин іншого походження й мешканців Астурії (оцінка за внутрішніми записами).", "2022 рік — пік: 1 300 родин, з них 1 024 українські.", "2025 рік: 533 родини, 214 отримували регулярну продовольчу допомогу.", "Уся робота тримається на волонтерах: 21 людина у 2024 році та 27 у 2025-му."],
   "Ми хочемо перейти від екстреної допомоги до шляхів самостійності: менше залежності, більше роботи, мови й власних зв'язків. Для цього потрібні нові волонтери (особливо для супроводу й перекладу) та організації-партнери."]),
}

C["apoyo-alimentario"] = {
 "es": ("Apoyo Alimentario Individualizado", "Necesidades básicas",
  "Alimentos y productos básicos para hogares que pasan por un momento difícil: en 2025, 214 familias recibieron ayuda alimentaria regular.",
  ["Cuando una familia no tiene cubierto lo más básico, no puede ocuparse de nada más: ni del idioma, ni de la formación, ni de buscar trabajo. Al mismo tiempo, cada día se desperdician alimentos que podrían llegar a una mesa.",
   ["Valoramos cada solicitud de forma individual y confidencial.", "Entregamos lotes de alimentos y productos básicos aportados por la Fundación Alimerka y pequeños comercios.", "Aprovechamos excedentes alimentarios que de otro modo se perderían.", "Unimos la ayuda a orientación: recursos públicos, trámites y empleo."],
   "Personas y hogares en situaciones vitales difíciles en Asturias. La ayuda no es automática ni periódica: depende de la valoración de cada caso y de los recursos disponibles.",
   ["214 familias con ayuda alimentaria regular en 2025.", "Colaboración continuada con la Fundación Alimerka y con pequeños comercios.", "Cada kilo recuperado es comida que no termina en la basura."],
   "Necesitamos manos para la recogida y el reparto, vehículos para llegar a más concejos y comercios que quieran donar sus excedentes. Si necesitas ayuda, escríbenos por el formulario o por WhatsApp."]),
 "en": ("Individual Food Support", "Basic needs",
  "Food and basic goods for households going through a hard time: in 2025, 214 families received regular food aid.",
  ["When a family's most basic needs are not covered, it cannot focus on anything else: language, training or finding work. At the same time, food that could reach a table is wasted every day.",
   ["We assess each request individually and confidentially.", "We deliver food parcels and basic goods provided by Fundación Alimerka and small local shops.", "We recover surplus food that would otherwise be lost.", "We combine aid with guidance on public services, paperwork and employment."],
   "People and households in difficult life situations in Asturias. Aid is neither automatic nor periodic: it depends on the assessment of each case and on available resources.",
   ["214 families with regular food aid in 2025.", "Ongoing cooperation with Fundación Alimerka and small local shops.", "Every kilo recovered is food that does not end up in the bin."],
   "We need hands for collection and delivery, vehicles to reach more municipalities and shops willing to donate their surplus. If you need help, write to us through the form or on WhatsApp."]),
 "ru": ("Индивидуальная продовольственная помощь", "Базовые потребности",
  "Продукты и товары первой необходимости для семей в трудной ситуации: в 2025 году 214 семей получали регулярную продовольственную помощь.",
  ["Когда у семьи не закрыты самые базовые потребности, ей не до языка, учёбы или поиска работы. При этом каждый день выбрасываются продукты, которые могли бы оказаться на чьём-то столе.",
   ["Рассматриваем каждый запрос индивидуально и конфиденциально.", "Выдаём продуктовые наборы и товары первой необходимости от Fundación Alimerka и небольших магазинов.", "Спасаем излишки продуктов, которые иначе пропали бы.", "Дополняем помощь консультациями: социальные ресурсы, документы, работа."],
   "Люди и семьи в трудной жизненной ситуации в Астурии. Помощь не автоматическая и не периодическая: она зависит от оценки каждого случая и имеющихся ресурсов.",
   ["214 семей с регулярной продовольственной помощью в 2025 году.", "Постоянное сотрудничество с Fundación Alimerka и небольшими магазинами.", "Каждый спасённый килограмм — это еда, которая не попала в мусор."],
   "Нам нужны руки для сбора и раздачи, транспорт, чтобы доезжать до большего числа муниципалитетов, и магазины, готовые передавать излишки. Если вам нужна помощь, напишите нам через форму или в WhatsApp."]),
 "uk": ("Індивідуальна продовольча допомога", "Базові потреби",
  "Продукти й товари першої необхідності для родин у складній ситуації: у 2025 році 214 родин отримували регулярну продовольчу допомогу.",
  ["Коли в родини не закриті найбазовіші потреби, їй не до мови, навчання чи пошуку роботи. Водночас щодня викидаються продукти, які могли б опинитися на чиємусь столі.",
   ["Розглядаємо кожен запит індивідуально й конфіденційно.", "Видаємо продуктові набори та товари першої необхідності від Fundación Alimerka і невеликих магазинів.", "Рятуємо надлишки продуктів, які інакше пропали б.", "Доповнюємо допомогу консультаціями: соціальні ресурси, документи, робота."],
   "Люди й родини у складній життєвій ситуації в Астурії. Допомога не автоматична й не періодична: вона залежить від оцінки кожного випадку та наявних ресурсів.",
   ["214 родин із регулярною продовольчою допомогою у 2025 році.", "Постійна співпраця з Fundación Alimerka та невеликими магазинами.", "Кожен врятований кілограм — це їжа, яка не потрапила у смітник."],
   "Нам потрібні руки для збору й видачі, транспорт, щоб доїжджати до більшої кількості муніципалітетів, і магазини, готові передавати надлишки. Якщо вам потрібна допомога, напишіть нам через форму або у WhatsApp."]),
}

C["laboratorio-innovacion-social"] = {
 "es": ("INICIA Lab — Laboratorio de Innovación Social para el empleo", "Inclusión sociolaboral · Innovación",
  "Un laboratorio para que personas con más barreras encuentren su camino hacia el empleo y la autonomía: competencias digitales, trámites, formación y nuevas fuentes de ingresos.",
  ["El paro de larga duración, la brecha digital y la falta de redes dejan fuera del mercado laboral a personas con mucho que aportar. Los itinerarios clásicos no siempre encajan con quien empieza de cero en un país nuevo o tras años sin empleo.",
   ["Rutas de autonomía digital y administrativa: manejar el ordenador, la sede electrónica y los trámites por uno mismo.", "Rutas de aprendizaje y preempleo: competencias para el trabajo, desarrollo personal y convivencia.", "Economía circular y nuevos oficios: reparación, reutilización y empleo verde.", "Emprendimiento y economía social: explorar el autoempleo y los servicios de proximidad con acompañamiento cercano.", "Cocreación con las propias personas participantes: probamos, medimos y mejoramos."],
   "Personas desempleadas de larga duración, personas migrantes y desplazadas, jóvenes que buscan su primera oportunidad (línea SEIL Joven) y cualquier persona que quiera reactivar su vida laboral en Asturias. Base en Gijón/Xixón, con piloto en Oviedo/Uviéu y formato online.",
   ["Diseñado SEIL Asturias, laboratorio de innovación social para el empleo, y su versión juvenil SEIL Joven.", "INICIA Lab propone rutas de autonomía para una primera promoción de 30 personas en Gijón y Oviedo.", "Contamos con 8 ordenadores donados por ArcelorMittal Asturias para las sesiones prácticas."],
   "Buscamos mentoras y mentores profesionales, empresas dispuestas a ofrecer prácticas o primeras oportunidades y entidades que quieran derivar participantes. Si quieres participar, apúntate y te avisamos cuando arranque la ruta que mejor encaja contigo."]),
 "en": ("INICIA Lab — Social Innovation Lab for employment", "Social and labour inclusion · Innovation",
  "A lab helping people who face the most barriers find their way to work and autonomy: digital skills, paperwork, training and new sources of income.",
  ["Long-term unemployment, the digital divide and a lack of networks keep people with a lot to offer out of the labour market. Standard pathways do not always fit someone starting from scratch in a new country or after years without work.",
   ["Digital and administrative autonomy pathways: using a computer, e-government and paperwork on your own.", "Learning and pre-employment pathways: work skills, personal development and teamwork.", "Circular economy and new trades: repair, reuse and green jobs.", "Entrepreneurship and social economy: exploring self-employment and local services with close support.", "Co-creation with participants: we test, measure and improve."],
   "Long-term unemployed people, migrants and displaced people, young people looking for their first opportunity (SEIL Joven line) and anyone wishing to restart their working life in Asturias. Based in Gijón/Xixón, with a pilot in Oviedo/Uviéu and an online format.",
   ["SEIL Asturias, a social innovation lab for employment, and its youth version SEIL Joven have been designed.", "INICIA Lab proposes autonomy pathways for a first group of 30 people in Gijón and Oviedo.", "8 computers donated by ArcelorMittal Asturias are available for hands-on sessions."],
   "We are looking for professional mentors, companies willing to offer internships or first jobs, and organisations that want to refer participants. If you want to take part, sign up and we will let you know when the right pathway starts."]),
 "ru": ("INICIA Lab — лаборатория социальных инноваций для занятости", "Социально-трудовая интеграция · Инновации",
  "Лаборатория, которая помогает людям с самыми высокими барьерами найти путь к работе и самостоятельности: цифровые навыки, документы, обучение и новые источники дохода.",
  ["Длительная безработица, цифровой разрыв и отсутствие связей оставляют за бортом рынка труда людей, которым есть что предложить. Обычные программы не всегда подходят тем, кто начинает с нуля в новой стране или после многих лет без работы.",
   ["Маршруты цифровой и административной самостоятельности: компьютер, электронные услуги, документы — самостоятельно.", "Маршруты обучения и подготовки к работе: рабочие навыки, личностное развитие, работа в команде.", "Экономика замкнутого цикла и новые профессии: ремонт, повторное использование, «зелёные» рабочие места.", "Предпринимательство и социальная экономика: самозанятость и местные услуги с близким сопровождением.", "Совместное создание с участниками: пробуем, измеряем, улучшаем."],
   "Длительно безработные, мигранты и вынужденные переселенцы, молодёжь в поисках первой возможности (направление SEIL Joven) и все, кто хочет вернуться к трудовой жизни в Астурии. База — Хихон, пилот в Овьедо и онлайн-формат.",
   ["Разработаны SEIL Asturias — лаборатория социальных инноваций для занятости — и её молодёжная версия SEIL Joven.", "INICIA Lab предлагает маршруты самостоятельности для первой группы из 30 человек в Хихоне и Овьедо.", "Для практических занятий есть 8 компьютеров, переданных ArcelorMittal Asturias."],
   "Мы ищем профессиональных наставников, компании, готовые предложить стажировку или первую работу, и организации, которые могут направлять участников. Если хотите участвовать — запишитесь, и мы сообщим, когда стартует подходящий маршрут."]),
 "uk": ("INICIA Lab — лабораторія соціальних інновацій для зайнятості", "Соціально-трудова інтеграція · Інновації",
  "Лабораторія, яка допомагає людям із найвищими бар'єрами знайти шлях до роботи й самостійності: цифрові навички, документи, навчання та нові джерела доходу.",
  ["Тривале безробіття, цифровий розрив і брак зв'язків залишають поза ринком праці людей, яким є що запропонувати. Звичайні програми не завжди підходять тим, хто починає з нуля в новій країні або після багатьох років без роботи.",
   ["Маршрути цифрової та адміністративної самостійності: комп'ютер, електронні послуги, документи — самостійно.", "Маршрути навчання й підготовки до роботи: робочі навички, особистісний розвиток, робота в команді.", "Циркулярна економіка та нові професії: ремонт, повторне використання, «зелені» робочі місця.", "Підприємництво й соціальна економіка: самозайнятість і місцеві послуги з близьким супроводом.", "Спільне створення з учасниками: пробуємо, вимірюємо, покращуємо."],
   "Тривало безробітні, мігранти й переселенці, молодь у пошуку першої можливості (напрям SEIL Joven) та всі, хто хоче повернутися до трудового життя в Астурії. База — Хіхон, пілот в Ов'єдо та онлайн-формат.",
   ["Розроблено SEIL Asturias — лабораторію соціальних інновацій для зайнятості — та її молодіжну версію SEIL Joven.", "INICIA Lab пропонує маршрути самостійності для першої групи з 30 людей у Хіхоні та Ов'єдо.", "Для практичних занять є 8 комп'ютерів, переданих ArcelorMittal Asturias."],
   "Ми шукаємо професійних менторів, компанії, готові запропонувати стажування чи першу роботу, та організації, які можуть скеровувати учасників. Якщо хочете долучитися — запишіться, і ми повідомимо, коли стартує відповідний маршрут."]),
}

C["coopastur-agrosocial"] = {
 "es": ("CoopAstur AgroSocial", "Desarrollo rural · Economía social",
  "Una cooperativa social agroecológica para devolver vida, empleo y futuro a los pueblos de Asturias, de la que Inicia Foundation es socia fundadora.",
  ["Muchos concejos rurales de Asturias pierden población cada año: cierran servicios, se abandonan tierras y la gente joven se marcha. Al mismo tiempo, hay personas que buscan un oficio, un lugar donde empezar y una vida más ligada a la tierra.",
   ["Producción agroecológica y transformación de productos locales.", "Formación práctica en oficios agrarios y rurales para personas en situación de vulnerabilidad.", "Empleo estable a través de la cooperativa de iniciativa social.", "Agroturismo y venta directa que conectan campo y ciudad.", "Acogida de nuevos pobladores en coordinación con los concejos."],
   "Municipios rurales de Asturias de menos de 5.000 habitantes, personas que quieren formarse y trabajar en el medio rural y nuevas familias pobladoras. Con un objetivo de participación de mujeres del 40 %.",
   ["Arquitectura dual: Inicia Foundation aporta el acompañamiento social y la cooperativa genera la actividad económica.", "Proceso de constitución de la cooperativa en su fase final.", "Alineado con la PAC, los programas LEADER y los Objetivos de Desarrollo Sostenible."],
   "Buscamos personas con tierra, conocimiento agrario o ganas de empezar en el campo, concejos y grupos de desarrollo rural que quieran colaborar y empresas que apuesten por el producto local. Escríbenos y cuéntanos qué puedes aportar."]),
 "en": ("CoopAstur AgroSocial", "Rural development · Social economy",
  "An agro-ecological social cooperative bringing life, jobs and a future back to the villages of Asturias, with Inicia Foundation as a founding member.",
  ["Many rural municipalities in Asturias lose population every year: services close, land is abandoned and young people leave. At the same time, there are people looking for a trade, a place to start and a life closer to the land.",
   ["Agro-ecological production and processing of local products.", "Hands-on training in farming and rural trades for people in vulnerable situations.", "Stable jobs through the social-initiative cooperative.", "Agrotourism and direct sales connecting countryside and city.", "Welcoming new settlers in coordination with local councils."],
   "Rural municipalities in Asturias with fewer than 5,000 inhabitants, people who want to train and work in the countryside and new settler families. With a target of 40% women's participation.",
   ["Dual structure: Inicia Foundation provides social support and the cooperative generates the economic activity.", "The cooperative's incorporation is in its final stage.", "Aligned with the CAP, LEADER programmes and the Sustainable Development Goals."],
   "We are looking for people with land, farming knowledge or the wish to start in the countryside, councils and rural development groups that want to collaborate, and companies that back local produce. Write to us and tell us what you can bring."]),
 "ru": ("CoopAstur AgroSocial", "Развитие села · Социальная экономика",
  "Социальный агроэкологический кооператив, который возвращает жизнь, работу и будущее деревням Астурии. Inicia Foundation — один из его учредителей.",
  ["Многие сельские муниципалитеты Астурии каждый год теряют население: закрываются службы, забрасываются земли, молодёжь уезжает. А тем временем есть люди, которые ищут профессию, место для старта и жизнь ближе к земле.",
   ["Агроэкологическое производство и переработка местной продукции.", "Практическое обучение сельским профессиям для людей в уязвимом положении.", "Стабильные рабочие места через социальный кооператив.", "Агротуризм и прямые продажи, связывающие деревню и город.", "Приём новых жителей вместе с муниципалитетами."],
   "Сельские муниципалитеты Астурии с населением до 5 000 человек, люди, которые хотят учиться и работать на селе, и новые семьи-переселенцы. Цель — 40 % участия женщин.",
   ["Двойная структура: Inicia Foundation отвечает за социальное сопровождение, кооператив — за экономическую деятельность.", "Регистрация кооператива на завершающем этапе.", "Соответствует Общей аграрной политике ЕС, программам LEADER и Целям устойчивого развития."],
   "Мы ищем людей с землёй, аграрными знаниями или желанием начать на селе, муниципалитеты и группы сельского развития для сотрудничества, а также компании, поддерживающие местный продукт. Напишите нам, чем вы можете помочь."]),
 "uk": ("CoopAstur AgroSocial", "Розвиток села · Соціальна економіка",
  "Соціальний агроекологічний кооператив, що повертає життя, роботу й майбутнє селам Астурії. Inicia Foundation — один із його засновників.",
  ["Багато сільських муніципалітетів Астурії щороку втрачають населення: закриваються служби, закидаються землі, молодь виїжджає. А тим часом є люди, які шукають професію, місце для старту й життя ближче до землі.",
   ["Агроекологічне виробництво та переробка місцевої продукції.", "Практичне навчання сільським професіям для людей у вразливому становищі.", "Стабільні робочі місця через соціальний кооператив.", "Агротуризм і прямі продажі, що поєднують село й місто.", "Прийом нових мешканців разом із муніципалітетами."],
   "Сільські муніципалітети Астурії з населенням до 5 000 осіб, люди, які хочуть навчатися й працювати на селі, та нові родини-переселенці. Мета — 40 % участі жінок.",
   ["Подвійна структура: Inicia Foundation відповідає за соціальний супровід, кооператив — за економічну діяльність.", "Реєстрація кооперативу на завершальному етапі.", "Відповідає Спільній аграрній політиці ЄС, програмам LEADER і Цілям сталого розвитку."],
   "Ми шукаємо людей із землею, аграрними знаннями чи бажанням почати на селі, муніципалітети й групи сільського розвитку для співпраці, а також компанії, що підтримують місцевий продукт. Напишіть нам, чим ви можете допомогти."]),
}

C["inicia-world"] = {
 "es": ("INICIA World — el mapa vivo de nuestros proyectos", "Comunidad · Tecnología abierta",
  "Una web interactiva en la que cada proyecto de Inicia Foundation es un «mundo» en el mapa que crece con quien participa. En cuatro idiomas y sin cookies.",
  ["Conocer una organización social suele ser leer páginas largas. Queremos que descubrir lo que hacemos y sumarse sea tan fácil e inspirador como explorar un mapa.",
   ["Un mapa de Asturias con los proyectos como mundos que se pueden explorar.", "Un formulario para elegir tu papel: voluntariado, desarrollo, diseño, mentoría o entidad socia.", "Cuatro idiomas: español, inglés, ucraniano y ruso.", "Sin cookies ni seguimiento.", "Hoja de ruta: más mundos, retos que desbloquean territorios y un mapa mundial de participantes."],
   "Cualquier persona que quiera conocer y apoyar nuestros proyectos, y especialmente desarrolladores, diseñadores y creadores que quieran construir con nosotros una plataforma abierta para organizaciones sociales.",
   ["Lanzado el 4 de diciembre de 2026 en iniciaworld.com.", "Siete mundos-proyecto en la primera versión.", "Registrado en Google Search Console para aparecer en el buscador."],
   "Buscamos personas voluntarias de programación (mapas web, 3D), diseño e ilustración, y entidades que quieran tener su propio mundo en el mapa. Entra en iniciaworld.com y elige tu papel."]),
 "en": ("INICIA World — the living map of our projects", "Community · Open technology",
  "An interactive website where every Inicia Foundation project is a «world» on the map that grows with the people who take part. In four languages and with no cookies.",
  ["Getting to know a social organisation usually means reading long pages. We want discovering what we do, and joining in, to be as easy and inspiring as exploring a map.",
   ["A map of Asturias with projects as worlds you can explore.", "A form to choose your role: volunteering, development, design, mentoring or partner organisation.", "Four languages: Spanish, English, Ukrainian and Russian.", "No cookies, no tracking.", "Roadmap: more worlds, challenges that unlock territories and a world map of participants."],
   "Anyone who wants to get to know and support our projects, and especially developers, designers and creators who want to build with us an open platform for social organisations.",
   ["Launched on 4 December 2026 at iniciaworld.com.", "Seven project worlds in the first version.", "Registered in Google Search Console to appear in search."],
   "We are looking for volunteer developers (web maps, 3D), designers and illustrators, and organisations that want their own world on the map. Go to iniciaworld.com and choose your role."]),
 "ru": ("INICIA World — живая карта наших проектов", "Сообщество · Открытые технологии",
  "Интерактивный сайт, где каждый проект Inicia Foundation — это «мир» на карте, который растёт вместе с участниками. На четырёх языках и без cookies.",
  ["Знакомство с общественной организацией обычно означает чтение длинных страниц. Мы хотим, чтобы узнать о нас и присоединиться было так же просто и интересно, как исследовать карту.",
   ["Карта Астурии, где проекты — это миры, которые можно исследовать.", "Форма, где можно выбрать свою роль: волонтёрство, разработка, дизайн, наставничество или партнёрская организация.", "Четыре языка: испанский, английский, украинский и русский.", "Без cookies и слежки.", "Дальше: новые миры, задания, открывающие территории, и мировая карта участников."],
   "Все, кто хочет узнать о наших проектах и поддержать их, и особенно разработчики, дизайнеры и авторы, которые хотят вместе с нами строить открытую платформу для общественных организаций.",
   ["Запущен 4 декабря 2026 года на iniciaworld.com.", "Семь миров-проектов в первой версии.", "Подключён к Google Search Console, чтобы появиться в поиске."],
   "Мы ищем волонтёров-программистов (веб-карты, 3D), дизайнеров и иллюстраторов, а также организации, которые хотят свой мир на карте. Заходите на iniciaworld.com и выбирайте роль."]),
 "uk": ("INICIA World — жива мапа наших проєктів", "Спільнота · Відкриті технології",
  "Інтерактивний сайт, де кожен проєкт Inicia Foundation — це «світ» на мапі, що зростає разом з учасниками. Чотирма мовами й без cookies.",
  ["Знайомство з громадською організацією зазвичай означає читання довгих сторінок. Ми хочемо, щоб дізнатися про нас і долучитися було так само просто й цікаво, як досліджувати мапу.",
   ["Мапа Астурії, де проєкти — це світи, які можна досліджувати.", "Форма, де можна обрати свою роль: волонтерство, розробка, дизайн, менторство чи партнерська організація.", "Чотири мови: іспанська, англійська, українська та російська.", "Без cookies і стеження.", "Далі: нові світи, завдання, що відкривають території, і світова мапа учасників."],
   "Усі, хто хоче дізнатися про наші проєкти й підтримати їх, і особливо розробники, дизайнери та автори, які хочуть разом з нами будувати відкриту платформу для громадських організацій.",
   ["Запущено 4 грудня 2026 року на iniciaworld.com.", "Сім світів-проєктів у першій версії.", "Підключено до Google Search Console, щоб з'явитися в пошуку."],
   "Ми шукаємо волонтерів-програмістів (вебмапи, 3D), дизайнерів та ілюстраторів, а також організації, які хочуть свій світ на мапі. Заходьте на iniciaworld.com і обирайте роль."]),
}

C["juventud-europea"] = {
 "es": ("Juventud europea: Erasmus+, Cuerpo Europeo de Solidaridad y European Youth Foundation", "Juventud · Cooperación europea",
  "Abrimos a la juventud de Asturias las puertas de Europa: intercambios, formación y proyectos solidarios con organizaciones de todo el continente.",
  ["Muchos jóvenes de Asturias, y en especial quienes tienen menos oportunidades o han llegado desplazados, nunca han participado en un intercambio europeo. No por falta de interés, sino porque nadie les ha abierto esa puerta.",
   ["Intercambios juveniles y actividades de participación (Erasmus+ Juventud).", "Formación de trabajadores juveniles y voluntariado en Europa.", "Proyectos solidarios de grupos de jóvenes (Cuerpo Europeo de Solidaridad).", "Encuentros internacionales con jóvenes de Ucrania y del resto de Europa (European Youth Foundation, Consejo de Europa).", "Red de socios europeos para proyectos conjuntos."],
   "Jóvenes de 13 a 30 años de Asturias, especialmente con menos oportunidades, y organizaciones juveniles de Europa que buscan un socio en España.",
   ["Inicia Foundation tiene identificador Erasmus+ y Cuerpo Europeo de Solidaridad (OID E10445982) y código PIC de la UE (861942292).", "Inscrita en el Registro de Entidades de Participación Juvenil del Principado de Asturias (Sección 4.ª, n.º 36).", "Participación en el curso de formación Erasmus+ «Digital Content & Pedagogical Practices» (Bansko, Bulgaria, 26/11–02/12/2026), con entidades de una decena de países.", "Registrada en la plataforma Support4Youth de la European Youth Foundation."],
   "Preparamos proyectos europeos para 2027. Si eres joven y quieres participar en un intercambio o curso, o si representas a una organización juvenil europea y buscas socio en Asturias, escríbenos."]),
 "en": ("European youth: Erasmus+, European Solidarity Corps and European Youth Foundation", "Youth · European cooperation",
  "We open Europe's doors to young people in Asturias: exchanges, training and solidarity projects with organisations across the continent.",
  ["Many young people in Asturias, especially those with fewer opportunities or who arrived displaced, have never taken part in a European exchange. Not for lack of interest, but because nobody opened that door for them.",
   ["Youth exchanges and participation activities (Erasmus+ Youth).", "Training for youth workers and volunteering in Europe.", "Solidarity projects run by groups of young people (European Solidarity Corps).", "International meetings with young people from Ukraine and the rest of Europe (European Youth Foundation, Council of Europe).", "A network of European partners for joint projects."],
   "Young people aged 13 to 30 in Asturias, especially those with fewer opportunities, and European youth organisations looking for a partner in Spain.",
   ["Inicia Foundation holds an Erasmus+ and European Solidarity Corps ID (OID E10445982) and an EU PIC code (861942292).", "Registered in the Youth Participation Register of the Principality of Asturias (Section 4, no. 36).", "Took part in the Erasmus+ training course «Digital Content & Pedagogical Practices» (Bansko, Bulgaria, 26/11–02/12/2026) with organisations from about ten countries.", "Registered on the European Youth Foundation's Support4Youth platform."],
   "We are preparing European projects for 2027. If you are young and want to join an exchange or course, or represent a European youth organisation looking for a partner in Asturias, write to us."]),
 "ru": ("Европейская молодёжь: Erasmus+, Европейский корпус солидарности и European Youth Foundation", "Молодёжь · Европейское сотрудничество",
  "Открываем молодёжи Астурии двери в Европу: обмены, обучение и проекты солидарности с организациями со всего континента.",
  ["Многие молодые люди в Астурии, особенно с меньшими возможностями или приехавшие как переселенцы, ни разу не участвовали в европейском обмене. Не из-за отсутствия интереса, а потому что никто не открыл им эту дверь.",
   ["Молодёжные обмены и проекты участия (Erasmus+ «Молодёжь»).", "Обучение молодёжных работников и волонтёрство в Европе.", "Проекты солидарности молодёжных групп (Европейский корпус солидарности).", "Международные встречи с молодёжью из Украины и других стран Европы (European Youth Foundation, Совет Европы).", "Сеть европейских партнёров для совместных проектов."],
   "Молодёжь 13–30 лет из Астурии, особенно с меньшими возможностями, и европейские молодёжные организации, которые ищут партнёра в Испании.",
   ["У Inicia Foundation есть идентификатор Erasmus+ и Европейского корпуса солидарности (OID E10445982) и код PIC ЕС (861942292).", "Внесена в Реестр организаций молодёжного участия Княжества Астурия (Раздел 4, № 36).", "Участвовала в обучающем курсе Erasmus+ «Digital Content & Pedagogical Practices» (Банско, Болгария, 26.11–02.12.2026) вместе с организациями примерно из десяти стран.", "Зарегистрирована на платформе Support4Youth Европейского молодёжного фонда."],
   "Мы готовим европейские проекты на 2027 год. Если вы молоды и хотите поехать на обмен или курс, или представляете европейскую молодёжную организацию в поиске партнёра в Астурии, напишите нам."]),
 "uk": ("Європейська молодь: Erasmus+, Європейський корпус солідарності та European Youth Foundation", "Молодь · Європейська співпраця",
  "Відчиняємо молоді Астурії двері до Європи: обміни, навчання та проєкти солідарності з організаціями з усього континенту.",
  ["Багато молодих людей в Астурії, особливо з меншими можливостями чи тих, хто приїхав як переселенці, жодного разу не брали участі в європейському обміні. Не через брак інтересу, а тому що ніхто не відчинив їм ці двері.",
   ["Молодіжні обміни та проєкти участі (Erasmus+ «Молодь»).", "Навчання молодіжних працівників і волонтерство в Європі.", "Проєкти солідарності молодіжних груп (Європейський корпус солідарності).", "Міжнародні зустрічі з молоддю з України та інших країн Європи (European Youth Foundation, Рада Європи).", "Мережа європейських партнерів для спільних проєктів."],
   "Молодь 13–30 років з Астурії, особливо з меншими можливостями, та європейські молодіжні організації, які шукають партнера в Іспанії.",
   ["Inicia Foundation має ідентифікатор Erasmus+ і Європейського корпусу солідарності (OID E10445982) та код PIC ЄС (861942292).", "Внесена до Реєстру організацій молодіжної участі Князівства Астурія (Розділ 4, № 36).", "Брала участь у навчальному курсі Erasmus+ «Digital Content & Pedagogical Practices» (Банско, Болгарія, 26.11–02.12.2026) разом з організаціями приблизно з десяти країн.", "Зареєстрована на платформі Support4Youth Європейського молодіжного фонду."],
   "Ми готуємо європейські проєкти на 2027 рік. Якщо ви молоді й хочете поїхати на обмін чи курс, або представляєте європейську молодіжну організацію в пошуку партнера в Астурії, напишіть нам."]),
}

NEW = {
 "inicia-world": {"id": "project_inicia_world", "status": "development"},
 "juventud-europea": {"id": "project_juventud_europea", "status": "development"},
}

by_slug = {p["slug"]: p for p in cat["projects"]}
for slug, langs in C.items():
    if slug not in by_slug:
        meta = NEW[slug]
        es = langs["es"]
        cat["projects"].append({"id": meta["id"], "slug": slug, "title": es[0], "category": es[1], "shortDescription": es[2],
                                "bodyHtml": "", "heroImageUrl": None, "status": meta["status"], "visibility": "published"})
        by_slug[slug] = cat["projects"][-1]
    p = by_slug[slug]
    for lang, (title, category, short, parts) in langs.items():
        html = body(title, list(zip(H[lang], parts)))
        if lang == "es":
            p.update(title=title, category=category, shortDescription=short, bodyHtml=html)
        tr = next((t for t in cat["translations"] if t["projectId"] == p["id"] and t["locale"] == lang), None)
        if tr is None:
            tr = {"id": f"{p['id']}_{lang}", "projectId": p["id"], "locale": lang}
            cat["translations"].append(tr)
        tr.update(title=title, category=category, shortDescription=short, bodyHtml=html)

P.write_text(json.dumps(cat, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("projects:", len(cat["projects"]), "translations:", len(cat["translations"]))
