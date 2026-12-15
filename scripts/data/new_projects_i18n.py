# Translations (en/ru/uk) of the 16 projects added on 15.12.2026 (statutes v4 + portfolio).
# Run: python3 scripts/data/new_projects_i18n.py  → adds/updates their translations in the public catalogue.
import json, pathlib

CAT = pathlib.Path(__file__).resolve().parents[2] / "netlify/database/seed/public-catalog.json"

L = {
 "en": dict(status={"development": "In development", "preparation": "In preparation"}, st="Status", area="Area", why="Why", what="What we are preparing", who="Who it is for", how="How to help",
   tail='Write to us through the <a href="/contacto?tipo=organizacion">partnership form</a> or join as a <a href="/contacto?tipo=voluntariado">volunteer</a>.',
   note="Inicia Foundation is developing this initiative step by step, according to the resources, partnerships and funding available at each moment.",
   areas={"empleo": "Employment and social economy", "rural": "Rural areas and environment", "inclusion": "Social inclusion and families", "coop": "Cooperation and international action", "digital": "Digital and AI", "lab": "INICIA Lab", "vol": "Volunteering and participation"}),
 "ru": dict(status={"development": "В разработке", "preparation": "В подготовке"}, st="Статус", area="Направление", why="Зачем", what="Что мы готовим", who="Для кого", how="Как помочь",
   tail='Напишите нам через <a href="/contacto?tipo=organizacion">форму сотрудничества</a> или присоединяйтесь как <a href="/contacto?tipo=voluntariado">волонтёр</a>.',
   note="Inicia Foundation развивает эту инициативу постепенно, в зависимости от ресурсов, партнёрств и финансирования, доступных в каждый момент.",
   areas={"empleo": "Занятость и социальная экономика", "rural": "Сельские территории и экология", "inclusion": "Социальная инклюзия и семьи", "coop": "Сотрудничество и международная деятельность", "digital": "Цифровые технологии и ИИ", "lab": "INICIA Lab", "vol": "Волонтёрство и участие"}),
 "uk": dict(status={"development": "У розробці", "preparation": "У підготовці"}, st="Статус", area="Напрям", why="Навіщо", what="Що ми готуємо", who="Для кого", how="Як допомогти",
   tail='Напишіть нам через <a href="/contacto?tipo=organizacion">форму співпраці</a> або долучайтеся як <a href="/contacto?tipo=voluntariado">волонтер</a>.',
   note="Inicia Foundation розвиває цю ініціативу поступово, залежно від ресурсів, партнерств і фінансування, доступних у кожен момент.",
   areas={"empleo": "Зайнятість і соціальна економіка", "rural": "Сільські території та довкілля", "inclusion": "Соціальна інклюзія та родини", "coop": "Співпраця та міжнародна діяльність", "digital": "Цифрові технології та ШІ", "lab": "INICIA Lab", "vol": "Волонтерство та участь"}),
}

# slug: (area, {lang: (title, category, short, why, [items], who, collab)})
P = {
"seil-empleo-nuevos-ingresos": ("empleo", {
 "en": ("SEIL — Employment and new income lab in Asturias", "Employment · Economic autonomy", "Support to find a job or create a new source of income: guidance, practical training and real projects, also for young people (SEIL Joven).",
  "Many people in Asturias have skills the labour market does not see: no provable experience, language, contacts or a first opportunity. Without their own income, help becomes permanent.",
  ["Personal pathways towards employment or self-employment.", "Practical training with real projects, so everyone can show what they can do.", "A specific line for young people (SEIL Joven).", "Links with companies, social economy organisations and public employment services."],
  "Unemployed people or people with insufficient income, young people, migrants and refugees in Asturias.", "We are looking for companies offering internships or real projects, volunteer mentors and partner organisations."),
 "ru": ("SEIL — Лаборатория занятости и новых источников дохода в Астурии", "Занятость · Экономическая самостоятельность", "Помощь в поиске работы или создании нового источника дохода: консультации, практическое обучение и реальные проекты, в том числе для молодёжи (SEIL Joven).",
  "У многих людей в Астурии есть способности, которых не видит рынок труда: нет подтверждённого опыта, языка, связей или первой возможности. Без собственного дохода помощь становится постоянной.",
  ["Индивидуальные маршруты к трудоустройству или самозанятости.", "Практическое обучение на реальных проектах, чтобы каждый мог показать, что умеет.", "Отдельное направление для молодёжи (SEIL Joven).", "Связь с компаниями, организациями социальной экономики и государственными службами занятости."],
  "Безработные и люди с недостаточным доходом, молодёжь, мигранты и беженцы в Астурии.", "Ищем компании, готовые предложить стажировки или реальные проекты, волонтёров-наставников и организации-партнёры."),
 "uk": ("SEIL — Лабораторія зайнятості та нових джерел доходу в Астурії", "Зайнятість · Економічна самостійність", "Допомога в пошуку роботи або створенні нового джерела доходу: консультації, практичне навчання та реальні проєкти, зокрема для молоді (SEIL Joven).",
  "Багато людей в Астурії мають здібності, яких не бачить ринок праці: немає підтвердженого досвіду, мови, зв’язків або першої можливості. Без власного доходу допомога стає постійною.",
  ["Індивідуальні маршрути до працевлаштування або самозайнятості.", "Практичне навчання на реальних проєктах, щоб кожен міг показати, що вміє.", "Окремий напрям для молоді (SEIL Joven).", "Зв’язок із компаніями, організаціями соціальної економіки та державними службами зайнятості."],
  "Безробітні та люди з недостатнім доходом, молодь, мігранти й біженці в Астурії.", "Шукаємо компанії, готові запропонувати стажування або реальні проєкти, волонтерів-наставників і організації-партнери.")}),
"eco-citizens-educacion-ambiental": ("rural", {
 "en": ("ECO-CITIZENS — Environmental education and active citizenship", "Environment · Education", "Practical environmental education so that residents, young people and families look after their surroundings: waste, responsible consumption, biodiversity and community action.",
  "Protecting the environment starts close to home: how we consume, what we throw away and how we care for the neighbourhood and nature. Environmental education turns concern into habits and collective action.",
  ["Environmental education workshops and activities for different ages.", "Community actions to care for the local environment.", "Materials on responsible consumption, reuse and waste reduction.", "Involvement of volunteers and local organisations."],
  "Residents, young people, families, schools and associations in Asturias.", "We are looking for schools, town councils and environmental organisations that want to join."),
 "ru": ("ECO-CITIZENS — Экологическое просвещение и активная гражданская позиция", "Экология · Образование", "Практическое экологическое просвещение, чтобы жители, молодёжь и семьи заботились о своей среде: отходы, ответственное потребление, биоразнообразие и общие дела.",
  "Защита окружающей среды начинается с близкого: как мы потребляем, что выбрасываем и как заботимся о районе и природе. Экологическое просвещение превращает беспокойство в привычки и совместные действия.",
  ["Мастер-классы и занятия по экологии для разных возрастов.", "Общественные акции по уходу за окружающей средой.", "Материалы об ответственном потреблении, повторном использовании и сокращении отходов.", "Участие волонтёров и местных организаций."],
  "Жители, молодёжь, семьи, учебные заведения и ассоциации Астурии.", "Ищем учебные заведения, муниципалитеты и экологические организации, которые хотят присоединиться."),
 "uk": ("ECO-CITIZENS — Екологічна освіта та активна громадянська позиція", "Довкілля · Освіта", "Практична екологічна освіта, щоб мешканці, молодь і родини дбали про своє довкілля: відходи, відповідальне споживання, біорізноманіття та спільні дії.",
  "Захист довкілля починається з близького: як ми споживаємо, що викидаємо і як дбаємо про район і природу. Екологічна освіта перетворює занепокоєння на звички та спільні дії.",
  ["Майстер-класи та заняття з екології для різного віку.", "Громадські акції з догляду за довкіллям.", "Матеріали про відповідальне споживання, повторне використання та зменшення відходів.", "Участь волонтерів і місцевих організацій."],
  "Мешканці, молодь, родини, навчальні заклади та асоціації Астурії.", "Шукаємо навчальні заклади, муніципалітети та екологічні організації, які хочуть долучитися.")}),
"rescate-alimentos": ("inclusion", {
 "en": ("Food recovery and distribution", "Basic needs · Against food waste", "We recover food that is fit to eat but would be wasted and get it to families who need it, together with shops and organisations.",
  "Every day food in perfect condition is thrown away while some families cannot make ends meet. Bringing the two together reduces waste and eases need.",
  ["Collection of surplus food from partner shops.", "Sorting and delivery to vulnerable families, with dignity and discretion.", "Coordination with other social organisations to reach more people.", "Records of what is recovered and delivered, for transparent accountability."],
  "Vulnerable families and people in Asturias.", "We are looking for food shops and companies, volunteers for collection and transport, and storage space."),
 "ru": ("Спасение и распределение продуктов", "Базовые потребности · Против пищевых отходов", "Мы спасаем пригодные к употреблению продукты, которые иначе выбросили бы, и передаём их нуждающимся семьям вместе с магазинами и организациями.",
  "Каждый день выбрасываются продукты в отличном состоянии, а некоторым семьям не хватает до конца месяца. Соединить эти две реальности — значит сократить отходы и облегчить нужду.",
  ["Сбор излишков продуктов в магазинах-партнёрах.", "Сортировка и передача семьям в трудной ситуации — с достоинством и деликатно.", "Координация с другими социальными организациями, чтобы помочь большему числу людей.", "Учёт спасённого и переданного для прозрачной отчётности."],
  "Семьи и люди в трудной ситуации в Астурии.", "Ищем продуктовые магазины и компании, волонтёров для сбора и перевозки, а также место для хранения."),
 "uk": ("Порятунок і розподіл продуктів", "Базові потреби · Проти харчових відходів", "Ми рятуємо придатні до вживання продукти, які інакше викинули б, і передаємо їх родинам, що потребують, разом із магазинами та організаціями.",
  "Щодня викидаються продукти в чудовому стані, а деяким родинам не вистачає до кінця місяця. Поєднати ці дві реальності — означає зменшити відходи й полегшити нужду.",
  ["Збір надлишків продуктів у магазинах-партнерах.", "Сортування та передача родинам у скрутному становищі — гідно й делікатно.", "Координація з іншими соціальними організаціями, щоб допомогти більшій кількості людей.", "Облік урятованого й переданого для прозорої звітності."],
  "Родини та люди у скрутному становищі в Астурії.", "Шукаємо продуктові магазини й компанії, волонтерів для збору та перевезення, а також місце для зберігання.")}),
"reciclaje-residuos-construccion": ("rural", {
 "en": ("On-site recycling of construction and demolition waste", "Circular economy · Environment", "Pilot project to recover construction and demolition waste on site and turn it into reusable material, with jobs for people who find it hard to get work.",
  "Construction and demolition waste is one of the largest waste streams in Europe. Recovering it at source saves transport, landfill and raw materials, and can create local jobs.",
  ["Design of a pilot for on-site waste recovery.", "Assessment of the environmental and economic savings.", "Training and jobs for people at risk of exclusion.", "Cooperation with public bodies and research centres."],
  "Construction sites and companies, public administrations and job seekers.", "We are looking for construction companies, research centres and public bodies interested in the pilot."),
 "ru": ("Переработка строительных отходов прямо на объекте", "Экономика замкнутого цикла · Экология", "Пилотный проект: перерабатывать строительные отходы и отходы сноса прямо на объекте в материал для повторного использования, создавая рабочие места для людей, которым трудно найти работу.",
  "Строительные отходы — один из крупнейших потоков отходов в Европе. Их переработка на месте экономит перевозки, полигоны и сырьё и может создавать местные рабочие места.",
  ["Разработка пилота по переработке отходов на объекте.", "Оценка экологической и экономической выгоды.", "Обучение и работа для людей в группе риска.", "Сотрудничество с государственными органами и исследовательскими центрами."],
  "Стройки и строительные компании, органы власти и люди, ищущие работу.", "Ищем строительные компании, исследовательские центры и государственные органы, заинтересованные в пилоте."),
 "uk": ("Переробка будівельних відходів безпосередньо на об’єкті", "Економіка замкненого циклу · Довкілля", "Пілотний проєкт: переробляти будівельні відходи та відходи знесення безпосередньо на об’єкті на матеріал для повторного використання, створюючи робочі місця для людей, яким важко знайти роботу.",
  "Будівельні відходи — один із найбільших потоків відходів у Європі. Їхня переробка на місці заощаджує перевезення, полігони та сировину і може створювати місцеві робочі місця.",
  ["Розробка пілоту з переробки відходів на об’єкті.", "Оцінка екологічної та економічної вигоди.", "Навчання та робота для людей у групі ризику.", "Співпраця з державними органами та дослідницькими центрами."],
  "Будівництва та будівельні компанії, органи влади та люди, які шукають роботу.", "Шукаємо будівельні компанії, дослідницькі центри та державні органи, зацікавлені в пілоті.")}),
"hub-social-humanitario-gijon": ("inclusion", {
 "en": ("Gijón Social and Humanitarian Hub", "Social infrastructure · Family support", "A physical space in Gijón bringing together guidance, training, material support, volunteering and community activities under one roof.",
  "When help is scattered, people lose time and opportunities going from one place to another. A shared space multiplies what volunteers, families and organisations can do together.",
  ["Areas for guidance and support, training, material help and community activities.", "A meeting point for volunteers and partner organisations.", "Opening in stages, depending on the space and resources available."],
  "Families, migrants and refugees, vulnerable residents and social organisations in Gijón.", "We are looking for premises on loan or on solidarity terms, equipment and organisations that want to share the space."),
 "ru": ("Социальный и гуманитарный хаб Хихона", "Социальная инфраструктура · Поддержка семей", "Пространство в Хихоне, где в одном месте собраны консультации, обучение, материальная помощь, волонтёрство и общественные мероприятия.",
  "Когда помощь разбросана, люди теряют время и возможности, переходя с места на место. Общее пространство умножает то, что волонтёры, семьи и организации могут сделать вместе.",
  ["Зоны для приёма и консультаций, обучения, материальной помощи и общественных мероприятий.", "Место встречи волонтёров и организаций-партнёров.", "Открытие поэтапно, в зависимости от помещения и доступных ресурсов."],
  "Семьи, мигранты и беженцы, жители в трудной ситуации и социальные организации Хихона.", "Ищем помещение в безвозмездное пользование или на льготных условиях, оборудование и организации, готовые разделить пространство."),
 "uk": ("Соціальний і гуманітарний хаб Хіхона", "Соціальна інфраструктура · Підтримка родин", "Простір у Хіхоні, де в одному місці зібрано консультації, навчання, матеріальну допомогу, волонтерство та громадські заходи.",
  "Коли допомога розпорошена, люди втрачають час і можливості, переходячи з місця на місце. Спільний простір примножує те, що волонтери, родини та організації можуть зробити разом.",
  ["Зони для прийому й консультацій, навчання, матеріальної допомоги та громадських заходів.", "Місце зустрічі волонтерів і організацій-партнерів.", "Відкриття поетапно, залежно від приміщення та доступних ресурсів."],
  "Родини, мігранти й біженці, мешканці у скрутному становищі та соціальні організації Хіхона.", "Шукаємо приміщення в безоплатне користування або на пільгових умовах, обладнання та організації, готові розділити простір.")}),
"red-logistica-humanitaria": ("coop", {
 "en": ("Humanitarian Logistics Network", "Humanitarian action · Shared resources", "Coordinating transport, storage and distribution of material aid so that available resources reach those who need them, in Spain and in emergencies.",
  "In emergencies there is sometimes too much material in one place and too little in another. What is needed most is not only to donate, but to move donations well.",
  ["A map of available resources: warehouses, vehicles, volunteers and in-kind donations.", "Coordination between organisations to collect, store and distribute.", "Logistics support for humanitarian action and emergency response."],
  "Social and humanitarian organisations, and people affected by conflicts, disasters or emergencies.", "We are looking for transport and logistics companies, storage spaces and humanitarian organisations."),
 "ru": ("Сеть гуманитарной логистики", "Гуманитарная деятельность · Общие ресурсы", "Координация перевозки, хранения и распределения материальной помощи, чтобы доступные ресурсы доходили до тех, кому они нужны, — в Испании и в чрезвычайных ситуациях.",
  "В кризисы где-то бывает избыток помощи, а где-то её не хватает. Важнее всего не только пожертвовать, но и правильно доставить пожертвованное.",
  ["Карта доступных ресурсов: склады, транспорт, волонтёры и пожертвования в натуральной форме.", "Координация между организациями для сбора, хранения и распределения.", "Логистическая поддержка гуманитарной деятельности и реагирования на чрезвычайные ситуации."],
  "Социальные и гуманитарные организации, а также люди, пострадавшие от конфликтов, катастроф или чрезвычайных ситуаций.", "Ищем транспортные и логистические компании, складские помещения и гуманитарные организации."),
 "uk": ("Мережа гуманітарної логістики", "Гуманітарна діяльність · Спільні ресурси", "Координація перевезення, зберігання та розподілу матеріальної допомоги, щоб доступні ресурси доходили до тих, кому вони потрібні, — в Іспанії та в надзвичайних ситуаціях.",
  "У кризах десь буває надлишок допомоги, а десь її бракує. Найважливіше — не лише пожертвувати, а й правильно доставити пожертване.",
  ["Мапа доступних ресурсів: склади, транспорт, волонтери та пожертви в натуральній формі.", "Координація між організаціями для збору, зберігання та розподілу.", "Логістична підтримка гуманітарної діяльності та реагування на надзвичайні ситуації."],
  "Соціальні та гуманітарні організації, а також люди, які постраждали від конфліктів, катастроф або надзвичайних ситуацій.", "Шукаємо транспортні та логістичні компанії, складські приміщення й гуманітарні організації.")}),
"oportunidad-digital-jovenes": ("digital", {
 "en": ("Digital Opportunity — Computers and skills for young people", "Digital inclusion · Youth", "Refurbished computers and digital training for young people who lack the technology that studying and working require today.",
  "Without a computer and digital skills it is very hard today to study, look for work or complete paperwork. The digital divide becomes an opportunity divide.",
  ["Collection and refurbishment of equipment donated by companies and individuals.", "Delivery to young people who need it, with support.", "Training in basic digital skills and digital skills for work."],
  "Vulnerable young people in Asturias and their families.", "We are looking for companies that donate equipment, technical volunteers and training centres."),
 "ru": ("Цифровая возможность — компьютеры и навыки для молодёжи", "Цифровая инклюзия · Молодёжь", "Восстановленные компьютеры и цифровое обучение для молодых людей, у которых нет техники, необходимой сегодня для учёбы и работы.",
  "Без компьютера и цифровых навыков сегодня очень трудно учиться, искать работу или оформлять документы. Цифровой разрыв превращается в разрыв возможностей.",
  ["Сбор и восстановление техники, переданной компаниями и частными лицами.", "Передача молодым людям, которым она нужна, с сопровождением.", "Обучение базовым цифровым навыкам и навыкам для работы."],
  "Молодёжь в трудной ситуации в Астурии и их семьи.", "Ищем компании, готовые передать технику, технических волонтёров и учебные центры."),
 "uk": ("Цифрова можливість — комп’ютери та навички для молоді", "Цифрова інклюзія · Молодь", "Відновлені комп’ютери та цифрове навчання для молодих людей, які не мають техніки, потрібної сьогодні для навчання й роботи.",
  "Без комп’ютера та цифрових навичок сьогодні дуже важко навчатися, шукати роботу чи оформлювати документи. Цифровий розрив перетворюється на розрив можливостей.",
  ["Збір і відновлення техніки, переданої компаніями та приватними особами.", "Передача молодим людям, яким вона потрібна, із супроводом.", "Навчання базових цифрових навичок і навичок для роботи."],
  "Молодь у скрутному становищі в Астурії та їхні родини.", "Шукаємо компанії, готові передати техніку, технічних волонтерів і навчальні центри.")}),
"alfabetizacion-inteligencia-artificial": ("lab", {
 "en": ("Artificial intelligence literacy", "Education · Artificial intelligence", "Accessible training to understand and use artificial intelligence in a useful, critical and safe way, leaving no one behind.",
  "Artificial intelligence is already changing work, information and services. Those who do not understand it risk being left out or deceived.",
  ["Practical workshops on what AI is, what it is for and what its limits are.", "Safe and responsible use: privacy, checking information and spotting scams.", "Useful applications for work, studies and daily life."],
  "Adults and young people, staff of social organisations and older people.", "We are looking for schools, libraries, social organisations and volunteers with AI knowledge."),
 "ru": ("Грамотность в области искусственного интеллекта", "Образование · Искусственный интеллект", "Доступное обучение, чтобы понимать и использовать искусственный интеллект полезно, критично и безопасно, не оставляя никого позади.",
  "Искусственный интеллект уже меняет работу, информацию и услуги. Тот, кто его не понимает, рискует остаться в стороне или стать жертвой обмана.",
  ["Практические занятия о том, что такое ИИ, для чего он нужен и каковы его ограничения.", "Безопасное и ответственное использование: конфиденциальность, проверка информации и распознавание мошенничества.", "Полезные применения для работы, учёбы и повседневной жизни."],
  "Взрослые и молодёжь, сотрудники социальных организаций и пожилые люди.", "Ищем учебные заведения, библиотеки, социальные организации и волонтёров, разбирающихся в ИИ."),
 "uk": ("Грамотність у сфері штучного інтелекту", "Освіта · Штучний інтелект", "Доступне навчання, щоб розуміти й використовувати штучний інтелект корисно, критично та безпечно, не залишаючи нікого позаду.",
  "Штучний інтелект уже змінює роботу, інформацію та послуги. Той, хто його не розуміє, ризикує залишитися осторонь або стати жертвою обману.",
  ["Практичні заняття про те, що таке ШІ, для чого він потрібен і які його межі.", "Безпечне й відповідальне використання: конфіденційність, перевірка інформації та розпізнавання шахрайства.", "Корисні застосування для роботи, навчання та повсякденного життя."],
  "Дорослі й молодь, працівники соціальних організацій і люди похилого віку.", "Шукаємо навчальні заклади, бібліотеки, соціальні організації та волонтерів, які знаються на ШІ.")}),
"etica-ia-calidad-informacion": ("lab", {
 "en": ("AI ethics, fairness and information quality", "Research · Against disinformation", "Applied research and awareness-raising on the fair and transparent use of artificial intelligence and on information quality in the face of disinformation.",
  "AI systems and disinformation influence decisions that affect millions of people. Independent knowledge is needed so that technology is fair, transparent and under human control.",
  ["Analysis of the biases and risks of AI systems in social fields.", "Promoting critical thinking and fact-checking.", "Outreach materials and recommendations for organisations and institutions."],
  "Citizens, social organisations, media, schools and public institutions.", "We are looking for universities, research centres and professionals in fact-checking and technology ethics."),
 "ru": ("Этика ИИ, справедливость и качество информации", "Исследования · Против дезинформации", "Прикладные исследования и просвещение о справедливом и прозрачном использовании искусственного интеллекта и о качестве информации в противовес дезинформации.",
  "Системы ИИ и дезинформация влияют на решения, касающиеся миллионов людей. Нужно независимое знание, чтобы технологии были справедливыми, прозрачными и оставались под контролем человека.",
  ["Анализ предвзятости и рисков систем ИИ в социальной сфере.", "Развитие критического мышления и проверки информации.", "Просветительские материалы и рекомендации для организаций и учреждений."],
  "Граждане, социальные организации, СМИ, учебные заведения и государственные учреждения.", "Ищем университеты, исследовательские центры и специалистов по проверке фактов и этике технологий."),
 "uk": ("Етика ШІ, справедливість і якість інформації", "Дослідження · Проти дезінформації", "Прикладні дослідження та просвіта щодо справедливого й прозорого використання штучного інтелекту та якості інформації на противагу дезінформації.",
  "Системи ШІ та дезінформація впливають на рішення, що стосуються мільйонів людей. Потрібне незалежне знання, щоб технології були справедливими, прозорими й залишалися під контролем людини.",
  ["Аналіз упередженості та ризиків систем ШІ в соціальній сфері.", "Розвиток критичного мислення та перевірки інформації.", "Просвітницькі матеріали та рекомендації для організацій і установ."],
  "Громадяни, соціальні організації, медіа, навчальні заклади та державні установи.", "Шукаємо університети, дослідницькі центри та фахівців із перевірки фактів і етики технологій.")}),
"tsmb-investigacion-social": ("lab", {
 "en": ("TSMB — Research on social perception, meaning and systemic balance", "Research · Social innovation", "An INICIA Lab research line to understand how people and societies perceive, decide and organise themselves, and to apply that knowledge to real social problems.",
  "Many social problems recur because their consequences are treated and not their causes. Understanding better how societies work makes it possible to design more effective and lasting solutions.",
  ["Development of our own theoretical framework, in dialogue with the scientific community.", "Applied studies linked to Inicia Foundation's projects.", "Publication and dissemination of results."],
  "The research community, social organisations and public institutions.", "We are looking for universities and research centres that want to work with us as academic partners."),
 "ru": ("TSMB — Исследование социального восприятия, смысла и системного равновесия", "Исследования · Социальные инновации", "Исследовательское направление INICIA Lab: понять, как люди и общества воспринимают, принимают решения и организуются, и применить это знание к реальным социальным проблемам.",
  "Многие социальные проблемы повторяются, потому что лечат последствия, а не причины. Лучшее понимание того, как устроены общества, позволяет создавать более эффективные и долговечные решения.",
  ["Разработка собственной теоретической основы в диалоге с научным сообществом.", "Прикладные исследования, связанные с проектами Inicia Foundation.", "Публикация и распространение результатов."],
  "Научное сообщество, социальные организации и государственные учреждения.", "Ищем университеты и исследовательские центры, готовые стать академическими партнёрами."),
 "uk": ("TSMB — Дослідження соціального сприйняття, сенсу та системної рівноваги", "Дослідження · Соціальні інновації", "Дослідницький напрям INICIA Lab: зрозуміти, як люди й суспільства сприймають, ухвалюють рішення та організовуються, і застосувати це знання до реальних соціальних проблем.",
  "Багато соціальних проблем повторюються, бо лікують наслідки, а не причини. Краще розуміння того, як влаштовані суспільства, дає змогу створювати ефективніші й довговічніші рішення.",
  ["Розробка власної теоретичної основи в діалозі з науковою спільнотою.", "Прикладні дослідження, пов’язані з проєктами Inicia Foundation.", "Публікація та поширення результатів."],
  "Наукова спільнота, соціальні організації та державні установи.", "Шукаємо університети та дослідницькі центри, готові стати академічними партнерами.")}),
"integracion-comunidad-ucraniana": ("inclusion", {
 "en": ("Integration of the Ukrainian community in Asturias", "Social integration · Ukraine", "Support for Ukrainian families displaced by the war to rebuild their lives in Asturias: paperwork, language, work, education and community.",
  "Since 2022 thousands of Ukrainian families have come to Spain fleeing the war. After emergency reception, the challenge is autonomy: work, language, studies and community life.",
  ["Guidance with paperwork and access to services.", "Support for learning Spanish and for access to work and training.", "Activities that connect families with the local community.", "Support in Ukrainian, Russian, Spanish and English."],
  "Ukrainian families and individuals in Asturias.", "We are looking for volunteers with languages, companies offering jobs and partner organisations."),
 "ru": ("Интеграция украинской общины в Астурии", "Социальная интеграция · Украина", "Сопровождение украинских семей, вынужденно покинувших дом из-за войны, чтобы они могли заново выстроить жизнь в Астурии: документы, язык, работа, образование и общение.",
  "С 2022 года тысячи украинских семей приехали в Испанию, спасаясь от войны. После экстренного приёма главная задача — самостоятельность: работа, язык, учёба и жизнь в обществе.",
  ["Помощь с документами и доступом к услугам.", "Поддержка в изучении испанского и в доступе к работе и обучению.", "Мероприятия, которые связывают семьи с местным сообществом.", "Помощь на украинском, русском, испанском и английском."],
  "Украинские семьи и люди в Астурии.", "Ищем волонтёров со знанием языков, компании, предлагающие работу, и организации-партнёры."),
 "uk": ("Інтеграція української громади в Астурії", "Соціальна інтеграція · Україна", "Супровід українських родин, які вимушено покинули дім через війну, щоб вони могли наново збудувати життя в Астурії: документи, мова, робота, освіта та спільнота.",
  "Від 2022 року тисячі українських родин приїхали до Іспанії, рятуючись від війни. Після екстреного прийому головне завдання — самостійність: робота, мова, навчання та життя в громаді.",
  ["Допомога з документами та доступом до послуг.", "Підтримка у вивченні іспанської та в доступі до роботи й навчання.", "Заходи, що пов’язують родини з місцевою громадою.", "Допомога українською, російською, іспанською та англійською."],
  "Українські родини та люди в Астурії.", "Шукаємо волонтерів зі знанням мов, компанії, що пропонують роботу, та організації-партнери.")}),
"cooperacion-desarrollo-sostenible": ("coop", {
 "en": ("Cooperation for sustainable development and global solidarity", "International cooperation · Humanitarian action", "Development cooperation and humanitarian projects with local partner organisations, and global citizenship education in Asturias.",
  "The great challenges — poverty, conflicts, climate change — know no borders. Cooperation between civil society organisations helps aid reach where it is most needed and helps citizens understand why.",
  ["Development and humanitarian projects together with local partner organisations.", "Education for sustainable development and global citizenship in Asturias.", "Participation in European and international cooperation programmes.", "Support for volunteers and aid workers."],
  "Communities in countries and territories receiving official development assistance, and citizens of Asturias.", "We are looking for local partner organisations, cooperation organisations and public administrations."),
 "ru": ("Сотрудничество для устойчивого развития и глобальной солидарности", "Международное сотрудничество · Гуманитарная деятельность", "Проекты сотрудничества в целях развития и гуманитарной помощи вместе с местными организациями-партнёрами, а также просвещение о глобальной гражданственности в Астурии.",
  "Большие вызовы — бедность, конфликты, изменение климата — не знают границ. Сотрудничество организаций гражданского общества помогает доставлять помощь туда, где она нужнее всего, и объяснять людям, почему это важно.",
  ["Проекты развития и гуманитарной помощи вместе с местными организациями-партнёрами.", "Просвещение об устойчивом развитии и глобальной гражданственности в Астурии.", "Участие в европейских и международных программах сотрудничества.", "Поддержка волонтёров и специалистов по сотрудничеству."],
  "Сообщества стран и территорий, получающих официальную помощь в целях развития, и жители Астурии.", "Ищем местные организации-партнёры, организации в сфере сотрудничества и органы власти."),
 "uk": ("Співпраця для сталого розвитку та глобальної солідарності", "Міжнародна співпраця · Гуманітарна діяльність", "Проєкти співпраці задля розвитку та гуманітарної допомоги разом із місцевими організаціями-партнерами, а також освіта з глобального громадянства в Астурії.",
  "Великі виклики — бідність, конфлікти, зміна клімату — не знають кордонів. Співпраця організацій громадянського суспільства допомагає доставляти допомогу туди, де вона найпотрібніша, і пояснювати людям, чому це важливо.",
  ["Проєкти розвитку та гуманітарної допомоги разом із місцевими організаціями-партнерами.", "Освіта зі сталого розвитку та глобального громадянства в Астурії.", "Участь у європейських і міжнародних програмах співпраці.", "Підтримка волонтерів і фахівців зі співпраці."],
  "Громади країн і територій, що отримують офіційну допомогу задля розвитку, та мешканці Астурії.", "Шукаємо місцеві організації-партнери, організації у сфері співпраці та органи влади.")}),
"la-ayuda-que-llega": ("coop", {
 "en": ("The aid that arrives — Does aid reach people?", "Transparency · Humanitarian action", "A study to measure to what extent aid intended for the Ukrainian people really reaches ordinary people, in Ukraine and abroad.",
  "Support for a people is measured by whether ordinary people receive real help. Knowing what arrives, to whom and how makes it possible to improve aid and increase donors' trust.",
  ["Gathering experiences of people and families who have needed help.", "Analysis of public data on support programmes.", "Recommendations to make aid more accessible, effective and transparent."],
  "Ukrainians in Ukraine and abroad, donors, organisations and institutions.", "We are looking for universities, humanitarian organisations and volunteers with experience in social research."),
 "ru": ("Помощь, которая доходит — доходит ли помощь до людей?", "Прозрачность · Гуманитарная деятельность", "Исследование, которое измеряет, в какой мере помощь, предназначенная украинскому народу, действительно доходит до обычных людей — в Украине и за рубежом.",
  "Поддержку народа измеряют тем, получают ли обычные люди реальную помощь. Знание того, что доходит, до кого и как, позволяет улучшать помощь и укреплять доверие тех, кто жертвует.",
  ["Сбор опыта людей и семей, которым была нужна помощь.", "Анализ открытых данных о программах поддержки.", "Рекомендации, чтобы помощь была доступнее, эффективнее и прозрачнее."],
  "Украинцы в Украине и за рубежом, доноры, организации и учреждения.", "Ищем университеты, гуманитарные организации и волонтёров с опытом социальных исследований."),
 "uk": ("Допомога, що доходить — чи доходить допомога до людей?", "Прозорість · Гуманітарна діяльність", "Дослідження, яке вимірює, наскільки допомога, призначена українському народові, справді доходить до звичайних людей — в Україні та за кордоном.",
  "Підтримку народу вимірюють тим, чи отримують звичайні люди реальну допомогу. Знання того, що доходить, до кого і як, дає змогу покращувати допомогу та зміцнювати довіру тих, хто жертвує.",
  ["Збір досвіду людей і родин, яким була потрібна допомога.", "Аналіз відкритих даних про програми підтримки.", "Рекомендації, щоб допомога була доступнішою, ефективнішою та прозорішою."],
  "Українці в Україні та за кордоном, донори, організації та установи.", "Шукаємо університети, гуманітарні організації та волонтерів із досвідом соціальних досліджень.")}),
"cultura-talento-valor-humano": ("lab", {
 "en": ("Culture of Talent and Human Value", "Personal development · Social innovation", "An initiative to recognise each person's talent and real contribution, beyond qualifications or job titles, and turn them into opportunities.",
  "Formal participation is no substitute for real contribution. Many people give more than is seen, and much talent is lost because nobody recognises it.",
  ["Tools so that everyone can show what they can do and what they have contributed.", "Recognition of volunteer work and invisible contribution.", "Connecting talent with projects, jobs and training."],
  "Volunteers, young people, job seekers and organisations.", "We are looking for companies, organisations and volunteers interested in recognising talent in a different way."),
 "ru": ("Культура таланта и человеческой ценности", "Личностное развитие · Социальные инновации", "Инициатива, которая признаёт талант и реальный вклад каждого человека — независимо от дипломов и должностей — и превращает их в возможности.",
  "Формальное участие не заменяет реального вклада. Многие люди дают больше, чем видно, и многие таланты теряются, потому что их никто не замечает.",
  ["Инструменты, чтобы каждый мог показать, что умеет и что сделал.", "Признание волонтёрского труда и незаметного вклада.", "Связь талантов с проектами, работой и обучением."],
  "Волонтёры, молодёжь, люди, ищущие работу, и организации.", "Ищем компании, организации и волонтёров, которые хотят по-новому признавать таланты."),
 "uk": ("Культура таланту та людської цінності", "Особистісний розвиток · Соціальні інновації", "Ініціатива, що визнає талант і реальний внесок кожної людини — незалежно від дипломів і посад — і перетворює їх на можливості.",
  "Формальна участь не замінює реального внеску. Багато людей дають більше, ніж видно, і багато талантів губляться, бо їх ніхто не помічає.",
  ["Інструменти, щоб кожен міг показати, що вміє і що зробив.", "Визнання волонтерської праці та непомітного внеску.", "Зв’язок талантів із проєктами, роботою та навчанням."],
  "Волонтери, молодь, люди, які шукають роботу, та організації.", "Шукаємо компанії, організації та волонтерів, які хочуть по-новому визнавати таланти.")}),
"proteccion-habitacional": ("inclusion", {
 "en": ("Decent housing and protection against housing exclusion", "Housing · Social rights", "A proposed protocol and support so that vulnerable people do not lose their home without a decent alternative.",
  "Losing one's home drags everything else down: work, schooling, health and relationships. Acting before eviction is more humane and costs society less.",
  ["A proposed housing protection protocol for administrations and organisations.", "Guidance for people at risk of losing their home and referral to public resources.", "Awareness-raising on energy poverty and housing exclusion."],
  "People and families at risk of housing exclusion, administrations and social organisations.", "We are looking for housing organisations, professionals and administrations that want to work with us."),
 "ru": ("Достойное жильё и защита от жилищного исключения", "Жильё · Социальные права", "Предложение протокола и сопровождения, чтобы люди в трудной ситуации не теряли жильё без достойной альтернативы.",
  "Потеря жилья тянет за собой всё остальное: работу, учёбу детей, здоровье и связи. Действовать до выселения — человечнее и обходится обществу дешевле.",
  ["Предложение протокола защиты жилья для органов власти и организаций.", "Консультации для людей, рискующих потерять жильё, и направление к государственным ресурсам.", "Просвещение об энергетической бедности и жилищном исключении."],
  "Люди и семьи под угрозой жилищного исключения, органы власти и социальные организации.", "Ищем жилищные организации, специалистов и органы власти, готовые к сотрудничеству."),
 "uk": ("Гідне житло та захист від житлового виключення", "Житло · Соціальні права", "Пропозиція протоколу та супроводу, щоб люди у скрутному становищі не втрачали житло без гідної альтернативи.",
  "Втрата житла тягне за собою все інше: роботу, навчання дітей, здоров’я та зв’язки. Діяти до виселення — людяніше й обходиться суспільству дешевше.",
  ["Пропозиція протоколу захисту житла для органів влади та організацій.", "Консультації для людей, які ризикують утратити житло, і скерування до державних ресурсів.", "Просвіта щодо енергетичної бідності та житлового виключення."],
  "Люди й родини під загрозою житлового виключення, органи влади та соціальні організації.", "Шукаємо житлові організації, фахівців і органи влади, готові до співпраці.")}),
"iniciativa-oportunidad-social": ("vol", {
 "en": ("Social Opportunity Initiative — Support for other initiatives", "Civil society · Capacity building", "A channel to support people and small organisations with a good idea for improving their community, with knowledge, tools and networks.",
  "Many good ideas never get off the ground for lack of support in the first steps. Sharing knowledge and resources strengthens all of civil society.",
  ["Listening to citizens' ideas and initiatives.", "Guidance to shape a project and look for support.", "Access to Inicia Foundation's volunteer network, partnerships and digital tools."],
  "Social entrepreneurs, groups and small non-profit organisations.", 'Present your idea at <a href="/ideas">Your idea counts</a> or write to us.'),
 "ru": ("Инициатива социальных возможностей — поддержка других инициатив", "Гражданское общество · Укрепление", "Канал поддержки знаниями, инструментами и связями для людей и небольших организаций, у которых есть хорошая идея, как улучшить своё сообщество.",
  "Многие хорошие идеи не воплощаются из-за отсутствия поддержки на первых шагах. Обмен знаниями и ресурсами укрепляет всё гражданское общество.",
  ["Мы выслушиваем идеи и инициативы граждан.", "Помогаем оформить проект и найти поддержку.", "Даём доступ к волонтёрской сети, партнёрствам и цифровым инструментам Inicia Foundation."],
  "Социальные предприниматели, инициативные группы и небольшие некоммерческие организации.", 'Предложите свою идею в разделе <a href="/ideas">«Ваша идея важна»</a> или напишите нам.'),
 "uk": ("Ініціатива соціальних можливостей — підтримка інших ініціатив", "Громадянське суспільство · Зміцнення", "Канал підтримки знаннями, інструментами та зв’язками для людей і невеликих організацій, які мають добру ідею, як покращити свою громаду.",
  "Багато добрих ідей не втілюються через брак підтримки на перших кроках. Обмін знаннями та ресурсами зміцнює все громадянське суспільство.",
  ["Ми вислуховуємо ідеї та ініціативи громадян.", "Допомагаємо оформити проєкт і знайти підтримку.", "Даємо доступ до волонтерської мережі, партнерств і цифрових інструментів Inicia Foundation."],
  "Соціальні підприємці, ініціативні групи та невеликі неприбуткові організації.", 'Запропонуйте свою ідею в розділі <a href="/ideas">«Ваша ідея важлива»</a> або напишіть нам.')}),
}


def body(lang, area, status, t):
    c = L[lang]
    title, cat, short, why, items, who, collab = t
    return (f"<h2>{title}</h2><p><strong>{c['st']}:</strong> {c['status'][status]}.</p><p><strong>{c['area']}:</strong> {c['areas'][area]}.</p>"
            f"<h3>{c['why']}</h3><p>{why}</p><h3>{c['what']}</h3><ul>{''.join(f'<li>{i}</li>' for i in items)}</ul>"
            f"<h3>{c['who']}</h3><p>{who}</p><h3>{c['how']}</h3><p>{collab} {c['tail']}</p><p><em>{c['note']}</em></p>")


def main():
    data = json.loads(CAT.read_text(encoding="utf8"))
    by_slug = {p["slug"]: p for p in data["projects"]}
    keep = [t for t in data["translations"] if not (t["projectId"] in {by_slug[s]["id"] for s in P} and t["locale"] in L)]
    added = 0
    for slug, (area, langs) in P.items():
        proj = by_slug[slug]
        for lang, t in langs.items():
            keep.append({"id": f"{proj['id']}_{lang}", "projectId": proj["id"], "locale": lang, "title": t[0], "category": t[1], "shortDescription": t[2], "bodyHtml": body(lang, area, proj["status"], t)})
            added += 1
    data["translations"] = keep
    CAT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
    print(f"translations written: {added}")


if __name__ == "__main__":
    main()
