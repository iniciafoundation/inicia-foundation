import { FIN_GROUPS, FINES_ORIENTATION, FINES_PRIORITY, FINES_VISION } from "@/lib/fines";
import { contentLocale, type Locale } from "@/lib/i18n";

/**
 * Translations of the purposes (article 6 of the statutes) for /en, /ru, /uk. Informative only:
 * the Spanish text in fines.ts is the legally binding one (the page says so). Same order as fines.ts.
 */
type FinesText = {
  ui: { alt: string; eyebrow: string; title: string; accent: string; orientation: string; group: string; ordinal: (n: number) => string; note: string; projects: string; ideology: string; binding?: string };
  vision: string;
  orientationList: string[];
  priority: string;
  groups: { title: string; fines: string[]; links: string[] }[];
};

const es: FinesText = {
  ui: { alt: "Fines de Inicia Foundation", eyebrow: "Nuestros fines", title: "26 fines,", accent: "un mismo propósito.", orientation: "Cómo orientamos nuestra actuación", group: "Grupo", ordinal: n => `${n}.º`, note: "Fines previstos en la actualización de los estatutos de la asociación (2026), en proceso de aprobación e inscripción en el Registro de Asociaciones del Principado de Asturias. Inicia Foundation desarrolla estos fines de forma progresiva, a través de los proyectos y actividades que se publican en este sitio.", projects: "Ver proyectos", ideology: "Ideología y principios" },
  vision: FINES_VISION,
  orientationList: FINES_ORIENTATION,
  priority: FINES_PRIORITY,
  groups: FIN_GROUPS.map(g => ({ title: g.title, fines: g.fines.map(([, text]) => text), links: g.links.map(l => l.label) })),
};

const en: FinesText = {
  ui: { alt: "Purposes of Inicia Foundation", eyebrow: "Our purposes", title: "26 purposes,", accent: "one shared aim.", orientation: "How we guide our work", group: "Group", ordinal: n => `${n}.`, note: "Purposes set out in the updated statutes of the association (2026), currently in the process of approval and entry in the Register of Associations of the Principality of Asturias. Inicia Foundation pursues these purposes progressively, through the projects and activities published on this site.", projects: "See projects", ideology: "Ideology and principles", binding: "Translation for information only. The legally binding text of the statutes is the Spanish version." },
  vision: "The Association aspires to a society in permanent and non-self-destructive development, living in harmony between people, peoples and nature, in which progress improves life without compromising that of future generations.",
  orientationList: [
    "Preventing harm before it has to be repaired, addressing the causes of problems and not only their consequences.",
    "Restoring and regenerating what has deteriorated, in people, communities and the natural environment.",
    "Developing the capacities and potential of every person.",
    "Promoting cooperation, dialogue and a culture of peace instead of confrontation and violence.",
    "Placing science, technology and artificial intelligence at the service of people and of life.",
    "Learning and improving continuously, assessing the short- and long-term effects of decisions.",
  ],
  priority: "Priority and cross-cutting purpose: the efficient, responsible and sustainable use of material, natural, economic, technological, human and knowledge resources, making the most of those that already exist to generate the greatest possible social and environmental benefit with the least harm.",
  groups: [
    {
      title: "Human rights, equality and protection",
      fines: [
        "The defence, promotion and dissemination of human rights, of the fundamental rights recognised in the Spanish Constitution and in the Charter of Fundamental Rights of the European Union, of the social rights recognised in the European Social Charter, of international humanitarian law and of the culture of peace; as well as the fight against impunity and the promotion of truth, justice, reparation and accountability for serious human rights violations and for war crimes, crimes against humanity and the crime of aggression, including support for victims in accessing national, European and international mechanisms of justice and reparation.",
        "The prevention and eradication of gender-based violence and of any form of violence against women, including digital and technology-facilitated violence, the protection and comprehensive care of victims and survivors and of their daughters and sons, and the promotion of effective equality between women and men.",
        "The protection and promotion of the rights of children, adolescents and young people, and the prevention of violence against children and adolescents.",
        "The fight against racism, xenophobia, discrimination and hate crimes, and the promotion of tolerance, diversity and intercultural coexistence.",
        "The promotion of the values of the European Union, active European citizenship, democratic participation, the rule of law, an open civic space and the protection of human rights defenders, as well as transparency, good governance, integrity in the public and private spheres and the prevention of and fight against corruption.",
        "Care and support for victims of crime, of trafficking, of exploitation and of violent acts.",
        "Information, training and education for consumers and users, especially those in vulnerable situations, and the promotion of their financial inclusion.",
      ],
      links: ["Rights and justice", "BEFORE HARM", "Rights Point", "Transparency and anti-corruption"],
    },
    {
      title: "Inclusion, social action and social services",
      fines: [
        "The social inclusion and integral human development of people, families and groups in vulnerable situations or at risk of exclusion for physical, economic, social or cultural reasons.",
        "Social action, the provision of social services and care for people with disabilities, older people, dependent people, homeless people and single-parent families.",
        "The reception, integration, participation and autonomy of migrants, refugees, displaced persons and applicants for international protection.",
        "Access to decent and adequate housing, and the fight against poverty, energy poverty and housing exclusion.",
        "Food security, food and material aid, and the fight against food waste.",
        "Humanitarian action and aid to people affected by armed conflicts, disasters and emergencies.",
      ],
      links: ["Inclusion and families", "Humanitarian and integration programme", "Food aid", "Decent housing", "Against food waste", "Humanitarian action"],
    },
    {
      title: "Employment, education and social economy",
      fines: [
        "Education, vocational and employment training, job guidance, job placement and social and labour integration, with particular attention to the people who face the greatest difficulties in accessing employment.",
        "The promotion of entrepreneurship, self-employment, the social and solidarity economy, cooperatives and work integration social enterprises.",
        "Non-formal education, education for development and global citizenship, environmental education and media, digital and artificial intelligence literacy, and the fight against disinformation and information manipulation by fostering critical thinking, information verification and independent investigative journalism.",
      ],
      links: ["Jobs and social economy", "Youth and education", "Employment lab", "Social economy and work integration enterprise", "Against disinformation"],
    },
    {
      title: "Sustainable development, territory and environment",
      fines: [
        "Sustainable rural development, agroecology, food sovereignty, sustainable and responsible tourism, generational renewal and the fight against depopulation.",
        "The protection of the environment and biodiversity, the fight against climate change, a just energy transition, sustainable and shared mobility, the sustainable management of resources and the circular economy.",
        "Community development, territorial cohesion and cooperation between territories, including town twinning.",
      ],
      links: ["Rural and environment", "Shared solidarity mobility", "Environmental education", "Circular economy", "Agroecology"],
    },
    {
      title: "Health, culture, sport and knowledge",
      fines: [
        "The promotion of health, including mental health, emotional well-being, the prevention of addictions, active ageing and intergenerational relations.",
        "The promotion and dissemination of culture, tangible and intangible cultural heritage and languages, and access for all people to culture and sport.",
        "Scientific research, social and technological development and innovation, cybersecurity and the ethical, safe and responsible use of technology and artificial intelligence, and raising awareness of global risks to humanity.",
        "Digital inclusion and the development of the information society.",
      ],
      links: ["INICIA Lab: research", "Digital and AI", "Heritage and community", "Social and health support"],
    },
    {
      title: "Participation and cooperation",
      fines: [
        "The promotion of volunteering, associations, citizen participation and youth participation.",
        "Cooperation for sustainable development and global solidarity, in accordance with the principles and objectives of Spanish Law 1/2023 of 20 February on Cooperation for Sustainable Development and Global Solidarity, or any law that replaces it, through development and humanitarian action projects and programmes in the countries and territories that receive Official Development Assistance according to the OECD Development Assistance Committee, education for sustainable development and global citizenship and public awareness-raising, as well as European and international cooperation between civil society organisations.",
        "The institutional strengthening of non-profit organisations and of organised civil society.",
      ],
      links: ["Volunteering", "International cooperation", "European youth", "Digital support for NGOs", "Agreements and collaboration"],
    },
  ],
};

const ru: FinesText = {
  ui: { alt: "Уставные цели Inicia Foundation", eyebrow: "Наши уставные цели", title: "26 целей —", accent: "одно предназначение.", orientation: "Чем мы руководствуемся в работе", group: "Группа", ordinal: n => `${n}.`, note: "Цели предусмотрены обновлённым уставом ассоциации (2026), который находится в процессе утверждения и регистрации в Реестре ассоциаций Княжества Астурия. Inicia Foundation реализует эти цели постепенно, через проекты и мероприятия, опубликованные на этом сайте.", projects: "Смотреть проекты", ideology: "Идеология и принципы", binding: "Перевод носит справочный характер. Юридическую силу имеет текст устава на испанском языке." },
  vision: "Ассоциация стремится к обществу, которое постоянно развивается и не разрушает само себя, живёт в гармонии между людьми, народами и природой и в котором прогресс улучшает жизнь, не ставя под угрозу жизнь будущих поколений.",
  orientationList: [
    "Предотвращать вред, а не исправлять его последствия, — устранять причины проблем, а не только их следствия.",
    "Восстанавливать и возрождать то, что пострадало, — в людях, сообществах и природе.",
    "Развивать способности и потенциал каждого человека.",
    "Поддерживать сотрудничество, диалог и культуру мира вместо противостояния и насилия.",
    "Ставить науку, технологии и искусственный интеллект на службу людям и жизни.",
    "Постоянно учиться и совершенствоваться, оценивая краткосрочные и долгосрочные последствия решений.",
  ],
  priority: "Приоритетная и сквозная цель: эффективное, ответственное и устойчивое использование материальных, природных, экономических, технологических, человеческих ресурсов и знаний — максимально задействуя уже существующие, чтобы принести наибольшую социальную и экологическую пользу с наименьшим вредом.",
  groups: [
    {
      title: "Права человека, равенство и защита",
      fines: [
        "Защита, поощрение и распространение прав человека, основных прав, признанных Конституцией Испании и Хартией Европейского союза об основных правах, социальных прав, признанных Европейской социальной хартией, международного гуманитарного права и культуры мира; а также борьба с безнаказанностью и содействие установлению истины, правосудию, возмещению ущерба и привлечению к ответственности за грубые нарушения прав человека, военные преступления, преступления против человечности и преступление агрессии, включая поддержку пострадавших в доступе к национальным, европейским и международным механизмам правосудия и возмещения ущерба.",
        "Предотвращение и искоренение гендерного насилия и любых форм насилия в отношении женщин, включая цифровое насилие и насилие с использованием технологий, защита и всесторонняя помощь пострадавшим и пережившим насилие, а также их дочерям и сыновьям, и содействие реальному равенству женщин и мужчин.",
        "Защита и поощрение прав детей, подростков и молодёжи, предотвращение насилия в отношении детей и подростков.",
        "Борьба с расизмом, ксенофобией, дискриминацией и преступлениями на почве ненависти, развитие терпимости, многообразия и межкультурного сосуществования.",
        "Продвижение ценностей Европейского союза, активной европейской гражданственности, демократического участия, верховенства права, открытого гражданского пространства и защиты правозащитников, а также прозрачности, надлежащего управления, добросовестности в государственной и частной сферах, предупреждения коррупции и борьбы с ней.",
        "Помощь и поддержка жертвам преступлений, торговли людьми, эксплуатации и насильственных действий.",
        "Информирование, обучение и просвещение потребителей и пользователей услуг, особенно находящихся в уязвимом положении, и содействие их финансовой доступности.",
      ],
      links: ["Права и справедливость", "BEFORE HARM", "Пункт защиты прав", "Прозрачность и антикоррупция"],
    },
    {
      title: "Инклюзия, социальная работа и социальные услуги",
      fines: [
        "Социальная инклюзия и всестороннее развитие людей, семей и групп, находящихся в уязвимом положении или под угрозой социальной изоляции по физическим, экономическим, социальным или культурным причинам.",
        "Социальная работа, предоставление социальных услуг и помощь людям с инвалидностью, пожилым людям, людям, нуждающимся в постоянном уходе, бездомным и неполным семьям.",
        "Приём, интеграция, участие и самостоятельность мигрантов, беженцев, вынужденных переселенцев и лиц, ищущих международной защиты.",
        "Доступ к достойному и надлежащему жилью, борьба с бедностью, энергетической бедностью и жилищной изоляцией.",
        "Продовольственная безопасность, продуктовая и материальная помощь, борьба с пищевыми отходами.",
        "Гуманитарная помощь людям, пострадавшим от вооружённых конфликтов, катастроф и чрезвычайных ситуаций.",
      ],
      links: ["Инклюзия и семьи", "Гуманитарная и интеграционная программа", "Продуктовая помощь", "Достойное жильё", "Против пищевых отходов", "Гуманитарная помощь"],
    },
    {
      title: "Занятость, образование и социальная экономика",
      fines: [
        "Образование, профессиональное обучение и подготовка к трудоустройству, профориентация, содействие в трудоустройстве и социально-трудовая интеграция с особым вниманием к людям, которым труднее всего найти работу.",
        "Содействие предпринимательству, самозанятости, социальной и солидарной экономике, кооперативному движению и предприятиям социальной интеграции.",
        "Неформальное образование, просвещение в области развития и глобальной гражданственности, экологическое просвещение, медийная и цифровая грамотность и грамотность в сфере искусственного интеллекта, а также борьба с дезинформацией и информационными манипуляциями через развитие критического мышления, проверку информации и независимую журналистику расследований.",
      ],
      links: ["Работа и социальная экономика", "Молодёжь и образование", "Лаборатория занятости", "Социальная экономика и предприятие интеграции", "Против дезинформации"],
    },
    {
      title: "Устойчивое развитие, территория и окружающая среда",
      fines: [
        "Устойчивое развитие сельских территорий, агроэкология, продовольственный суверенитет, устойчивый и ответственный туризм, смена поколений и борьба с обезлюдением.",
        "Охрана окружающей среды и биоразнообразия, борьба с изменением климата, справедливый энергетический переход, устойчивая и совместная мобильность, рациональное использование ресурсов и экономика замкнутого цикла.",
        "Развитие местных сообществ, территориальная сплочённость и сотрудничество между территориями, включая побратимство городов.",
      ],
      links: ["Село и экология", "Совместные поездки солидарности", "Экологическое просвещение", "Экономика замкнутого цикла", "Агроэкология"],
    },
    {
      title: "Здоровье, культура, спорт и знания",
      fines: [
        "Укрепление здоровья, в том числе психического, эмоционального благополучия, профилактика зависимостей, активное долголетие и связь между поколениями.",
        "Развитие и распространение культуры, материального и нематериального культурного наследия и языков, доступ всех людей к культуре и спорту.",
        "Научные исследования, разработки, социальные и технологические инновации, кибербезопасность, этичное, безопасное и ответственное использование технологий и искусственного интеллекта, а также повышение осведомлённости о глобальных рисках для человечества.",
        "Цифровая инклюзия и развитие информационного общества.",
      ],
      links: ["INICIA Lab: исследования", "Цифра и ИИ", "Наследие и сообщество", "Медико-социальное сопровождение"],
    },
    {
      title: "Участие и сотрудничество",
      fines: [
        "Развитие волонтёрства, объединений граждан, гражданского и молодёжного участия.",
        "Сотрудничество в целях устойчивого развития и глобальной солидарности в соответствии с принципами и целями Закона Испании 1/2023 от 20 февраля о сотрудничестве в целях устойчивого развития и глобальной солидарности или заменяющего его акта — через проекты и программы развития и гуманитарной помощи в странах и территориях — получателях официальной помощи в целях развития согласно Комитету содействия развитию ОЭСР, просвещение в области устойчивого развития и глобальной гражданственности и информирование общества, а также европейское и международное сотрудничество организаций гражданского общества.",
        "Институциональное укрепление некоммерческих организаций и организованного гражданского общества.",
      ],
      links: ["Волонтёрство", "Международное сотрудничество", "Европейская молодёжь", "Цифровая поддержка НКО", "Соглашения и сотрудничество"],
    },
  ],
};

const uk: FinesText = {
  ui: { alt: "Статутні цілі Inicia Foundation", eyebrow: "Наші статутні цілі", title: "26 цілей —", accent: "одне призначення.", orientation: "Чим ми керуємося в роботі", group: "Група", ordinal: n => `${n}.`, note: "Цілі передбачені оновленим статутом асоціації (2026), який перебуває в процесі затвердження та реєстрації в Реєстрі асоціацій Князівства Астурія. Inicia Foundation реалізує ці цілі поступово, через проєкти та заходи, опубліковані на цьому сайті.", projects: "Переглянути проєкти", ideology: "Ідеологія та принципи", binding: "Переклад має довідковий характер. Юридичну силу має текст статуту іспанською мовою." },
  vision: "Асоціація прагне суспільства, яке постійно розвивається і не руйнує само себе, живе в гармонії між людьми, народами та природою і в якому прогрес покращує життя, не ставлячи під загрозу життя майбутніх поколінь.",
  orientationList: [
    "Запобігати шкоді, а не виправляти її наслідки, — усувати причини проблем, а не лише їхні наслідки.",
    "Відновлювати та відроджувати те, що постраждало, — у людях, громадах і природі.",
    "Розвивати здібності та потенціал кожної людини.",
    "Підтримувати співпрацю, діалог і культуру миру замість протистояння та насильства.",
    "Ставити науку, технології та штучний інтелект на службу людям і життю.",
    "Постійно вчитися та вдосконалюватися, оцінюючи короткострокові й довгострокові наслідки рішень.",
  ],
  priority: "Пріоритетна та наскрізна ціль: ефективне, відповідальне та стале використання матеріальних, природних, економічних, технологічних, людських ресурсів і знань — максимально залучаючи вже наявні, щоб принести найбільшу соціальну та екологічну користь із найменшою шкодою.",
  groups: [
    {
      title: "Права людини, рівність і захист",
      fines: [
        "Захист, утвердження та поширення прав людини, основоположних прав, визнаних Конституцією Іспанії та Хартією основоположних прав Європейського Союзу, соціальних прав, визнаних Європейською соціальною хартією, міжнародного гуманітарного права та культури миру; а також боротьба з безкарністю та сприяння встановленню істини, правосуддю, відшкодуванню шкоди й притягненню до відповідальності за грубі порушення прав людини, воєнні злочини, злочини проти людяності та злочин агресії, зокрема підтримка постраждалих у доступі до національних, європейських і міжнародних механізмів правосуддя та відшкодування шкоди.",
        "Запобігання та протидія ґендерно зумовленому насильству й будь-яким формам насильства щодо жінок, зокрема цифровому насильству та насильству з використанням технологій, захист і комплексна допомога постраждалим і тим, хто пережив насильство, а також їхнім донькам і синам, і сприяння реальній рівності жінок і чоловіків.",
        "Захист і утвердження прав дітей, підлітків і молоді, запобігання насильству щодо дітей і підлітків.",
        "Боротьба з расизмом, ксенофобією, дискримінацією та злочинами на ґрунті ненависті, розвиток толерантності, різноманіття та міжкультурного співіснування.",
        "Утвердження цінностей Європейського Союзу, активної європейської громадянськості, демократичної участі, верховенства права, відкритого громадянського простору та захисту правозахисників, а також прозорості, належного врядування, доброчесності в державній і приватній сферах, запобігання корупції та боротьби з нею.",
        "Допомога та підтримка жертвам злочинів, торгівлі людьми, експлуатації та насильницьких дій.",
        "Інформування, навчання та просвіта споживачів і користувачів послуг, особливо тих, хто перебуває у вразливому становищі, та сприяння їхній фінансовій інклюзії.",
      ],
      links: ["Права та справедливість", "BEFORE HARM", "Пункт захисту прав", "Прозорість і антикорупція"],
    },
    {
      title: "Інклюзія, соціальна робота та соціальні послуги",
      fines: [
        "Соціальна інклюзія та всебічний розвиток людей, родин і груп, які перебувають у вразливому становищі або під загрозою соціального виключення з фізичних, економічних, соціальних чи культурних причин.",
        "Соціальна робота, надання соціальних послуг і допомога людям з інвалідністю, людям похилого віку, людям, які потребують постійного догляду, безхатнім і неповним родинам.",
        "Прийом, інтеграція, участь і самостійність мігрантів, біженців, вимушено переміщених осіб і осіб, які шукають міжнародного захисту.",
        "Доступ до гідного та належного житла, боротьба з бідністю, енергетичною бідністю та житловим виключенням.",
        "Продовольча безпека, продуктова й матеріальна допомога, боротьба з харчовими відходами.",
        "Гуманітарна допомога людям, які постраждали від збройних конфліктів, катастроф і надзвичайних ситуацій.",
      ],
      links: ["Інклюзія та родини", "Гуманітарна та інтеграційна програма", "Продуктова допомога", "Гідне житло", "Проти харчових відходів", "Гуманітарна допомога"],
    },
    {
      title: "Зайнятість, освіта та соціальна економіка",
      fines: [
        "Освіта, професійне навчання та підготовка до працевлаштування, профорієнтація, сприяння працевлаштуванню та соціально-трудова інтеграція з особливою увагою до людей, яким найважче знайти роботу.",
        "Сприяння підприємництву, самозайнятості, соціальній і солідарній економіці, кооперативному руху та підприємствам соціальної інтеграції.",
        "Неформальна освіта, освіта в галузі розвитку та глобальної громадянськості, екологічна освіта, медійна та цифрова грамотність і грамотність у сфері штучного інтелекту, а також боротьба з дезінформацією та інформаційними маніпуляціями через розвиток критичного мислення, перевірку інформації та незалежну журналістику розслідувань.",
      ],
      links: ["Робота та соціальна економіка", "Молодь та освіта", "Лабораторія зайнятості", "Соціальна економіка та підприємство інтеграції", "Проти дезінформації"],
    },
    {
      title: "Сталий розвиток, територія та довкілля",
      fines: [
        "Сталий розвиток сільських територій, агроекологія, продовольчий суверенітет, сталий і відповідальний туризм, зміна поколінь і боротьба зі знелюдненням.",
        "Охорона довкілля та біорізноманіття, боротьба зі зміною клімату, справедливий енергетичний перехід, стала та спільна мобільність, раціональне використання ресурсів і циркулярна економіка.",
        "Розвиток громад, територіальна згуртованість і співпраця між територіями, зокрема поріднення міст.",
      ],
      links: ["Село та довкілля", "Спільні поїздки солідарності", "Екологічна освіта", "Циркулярна економіка", "Агроекологія"],
    },
    {
      title: "Здоров'я, культура, спорт і знання",
      fines: [
        "Зміцнення здоров'я, зокрема психічного, емоційного добробуту, профілактика залежностей, активне довголіття та зв'язок між поколіннями.",
        "Розвиток і поширення культури, матеріальної та нематеріальної культурної спадщини та мов, доступ усіх людей до культури та спорту.",
        "Наукові дослідження, розробки, соціальні та технологічні інновації, кібербезпека, етичне, безпечне та відповідальне використання технологій і штучного інтелекту, а також підвищення обізнаності про глобальні ризики для людства.",
        "Цифрова інклюзія та розвиток інформаційного суспільства.",
      ],
      links: ["INICIA Lab: дослідження", "Цифра та ШІ", "Спадщина та громада", "Медико-соціальний супровід"],
    },
    {
      title: "Участь і співпраця",
      fines: [
        "Розвиток волонтерства, об'єднань громадян, громадянської та молодіжної участі.",
        "Співпраця заради сталого розвитку та глобальної солідарності відповідно до принципів і цілей Закону Іспанії 1/2023 від 20 лютого про співпрацю заради сталого розвитку та глобальної солідарності або акта, що його замінить, — через проєкти та програми розвитку й гуманітарної допомоги в країнах і територіях — отримувачах офіційної допомоги на розвиток згідно з Комітетом сприяння розвитку ОЕСР, освіту в галузі сталого розвитку та глобальної громадянськості й інформування суспільства, а також європейську та міжнародну співпрацю організацій громадянського суспільства.",
        "Інституційне зміцнення неприбуткових організацій та організованого громадянського суспільства.",
      ],
      links: ["Волонтерство", "Міжнародна співпраця", "Європейська молодь", "Цифрова підтримка НУО", "Угоди та співпраця"],
    },
  ],
};

const TEXT = { es, en, ru, uk };
export function finesText(locale: Locale): FinesText { return TEXT[contentLocale(locale)]; }
