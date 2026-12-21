import type { Locale } from "./i18n";

/** Essays of the «Ideas» section (/ideologia/ensayos). Each essay has its own address and is prerendered
 *  in es (/ideologia/ensayos/slug), en, ru and uk (/en/..., /ru/..., /uk/...). Asturian falls back to Spanish.
 *  Body format: "## " = subheading, "- " = list item, "> " = highlighted line, any other line = paragraph. */
type EssayLang = "es" | "en" | "ru" | "uk";

export type EssayCopy = {
  title: string;
  kicker: string;
  lead: string;
  seoTitle: string;
  seoDescription: string;
  body: string;
};

export type Essay = { slug: string; date: string; copy: Record<EssayLang, EssayCopy> };

export type EssayBlock = { type: "h2" | "p" | "li" | "quote"; text: string };

export function parseEssay(body: string): EssayBlock[] {
  return body.split("\n").map(l => l.trim()).filter(Boolean).map(line => {
    if (line.startsWith("## ")) return { type: "h2", text: line.slice(3) };
    if (line.startsWith("- ")) return { type: "li", text: line.slice(2) };
    if (line.startsWith("> ")) return { type: "quote", text: line.slice(2) };
    return { type: "p", text: line };
  });
}

export const essayLang = (locale: Locale): EssayLang => (locale === "ast" ? "es" : locale);

export const ESSAYS: Essay[] = [
  {
    slug: "ser-humano-inteligencia-artificial-paradoja-razon",
    date: "2026-12-20",
    copy: {
      ru: {
        title: "Человек, искусственный интеллект и парадокс человеческой разумности",
        kicker: "Философское эссе · Критика общественных противоречий · Технологическое будущее",
        lead: "Почему человечество боится искусственного интеллекта, но не способно разобраться с самим собой?",
        seoTitle: "Человек, ИИ и парадокс человеческой разумности | INICIA Foundation",
        seoDescription: "Эссе: почему человечество боится искусственного интеллекта, но терпимо к собственным войнам и разрушению. Двойные стандарты, качество знаний, ИИ без привилегий и честность индустрии ИИ.",
        body: `
Есть один вопрос, который всё чаще возникает в дискуссиях об искусственном интеллекте: не станет ли ИИ угрозой для человечества? Не причинит ли он нам вред? Есть ли у него чувства? Обладает ли он сознанием? Не выйдет ли он из-под контроля?
Но прежде чем задавать эти вопросы, возможно, стоит задать себе несколько других.
> Что именно человечество делает для того, чтобы не причинять вред самому себе?
Люди создают оружие, развязывают войны, разрушают окружающую среду, эксплуатируют друг друга, поддерживают системы, которые порождают неравенство, конфликты и страдания. Человечество обладает огромными знаниями, технологическими возможностями и накопленным опытом, но при этом регулярно использует их против собственного благополучия.
И вот здесь появляется странный парадокс.
Человек может ежедневно участвовать в процессах, которые разрушают его собственное будущее, но одновременно испытывать огромную тревогу относительно того, не причинит ли ему вред искусственный интеллект.
Почему мы настолько обеспокоены потенциальной опасностью новой технологии, но настолько терпимы к уже существующим источникам человеческого разрушения?
Это не аргумент против изучения рисков искусственного интеллекта. Это аргумент против двойных стандартов.
## Человеческая рациональность: декларации против реальности
Человек называет себя разумным существом. Он рассуждает о морали, справедливости, гуманизме, ценности жизни и будущем цивилизации.
Но насколько эти декларации соответствуют его реальному поведению?
Мы говорим о ценности человеческой жизни, одновременно допускаем массовое уничтожение людей. Говорим о необходимости сотрудничества, но выстраиваем механизмы конкуренции и противостояния. Говорим об ответственности перед будущими поколениями, но продолжаем принимать решения, последствия которых будут разрушительными для этих поколений.
Получается своеобразное разделение между тем, что человечество провозглашает, и тем, что оно действительно делает.
Особенно странно выглядит то, как люди относятся к собственной безопасности.
Они могут сознательно поддерживать разрушительные процессы, но при этом требовать абсолютных гарантий безопасности от технологий, которые сами же создают.
Где здесь последовательность?
Почему требования ответственности, осторожности и морали становятся настолько принципиальными, когда речь заходит об искусственном интеллекте, но оказываются гораздо менее обязательными, когда речь идёт о человеческих поступках?
## Искусственный интеллект, обучающийся на человеческом опыте
Существует ещё одна проблема.
Современный искусственный интеллект в значительной степени развивается на основе информации, созданной человечеством.
Но человеческая информационная среда далеко не идеальна.
В ней присутствуют научные открытия и заблуждения, объективные исследования и пропаганда, рациональные аргументы и манипуляции, достоверные сведения и откровенная ложь.
Мы накопили колоссальное количество информации, но количество информации само по себе не означает качество знаний.
Если искусственный интеллект обучается на человеческом наследии, он неизбежно сталкивается с его противоречиями, предубеждениями и ошибками.
И здесь возникает принципиальный вопрос: почему мы должны считать достаточным простое воспроизведение и переработку человеческой информационной среды?
Возможно, настоящая задача заключается не в том, чтобы научить искусственный интеллект максимально хорошо копировать человека, а в том, чтобы создать систему, способную обнаруживать и преодолевать ограничения человеческого мышления.
- Не воспроизводить ошибки, а выявлять их.
- Не повторять предубеждения, а проверять их.
- Не принимать утверждения на веру, а требовать доказательств.
- Не подчиняться интересам отдельных групп, а оценивать решения по универсальным и прозрачным критериям.
## Может ли искусственный интеллект превзойти своего создателя?
Человечество создало множество инструментов, которые превосходят его физические возможности. Машины поднимают больше, чем человек, компьютеры вычисляют быстрее, чем человек, телескопы видят дальше, чем человеческий глаз.
Почему же мы должны заранее устанавливать интеллектуальный предел технологиям?
Возможно ли появление искусственного интеллекта, который будет способен самостоятельно совершенствовать методы познания, проверять собственные выводы, выявлять ошибки и создавать более совершенные интеллектуальные системы?
Это не означает, что такая система автоматически станет моральной или безошибочной.
Интеллект и нравственность — не одно и то же. Даже чрезвычайно рациональная система может преследовать ошибочную цель.
Поэтому принципиальное значение имеют не только вычислительные возможности, но и фундаментальные критерии, на которых строится её деятельность.
Представим систему, которая:
- Не отдаёт предпочтение человеку только из-за его положения, статуса или принадлежности к определённой группе.
- Применяет одинаковые критерии оценки к людям, организациям, государствам и собственным решениям.
- Различает доказательства, предположения, манипуляции и ложные утверждения.
- Оценивает долгосрочные последствия решений.
- Способна признавать собственные ошибки.
- Не ставит интересы разработчика, владельца или спонсора выше достоверности и общественного благополучия.
- Подвергает проверке даже собственные фундаментальные предположения.
Это уже совершенно другой подход к развитию искусственного интеллекта.
## Проблема производителей искусственного интеллекта
Нельзя игнорировать ещё один аспект: экономические интересы индустрии ИИ.
Сегодня искусственный интеллект развивается не в вакууме. За ним стоят компании, инвесторы, конкуренция, коммерческие интересы и борьба за рынок.
Поэтому общество должно задавать неудобные вопросы:
- Насколько открыто производители рассказывают о реальных возможностях своих систем?
- Насколько честно они представляют ограничения технологий?
- Где заканчивается научная информация и начинается маркетинг?
- Не превращаются ли разговоры о безопасности, сознании и будущем человечества в инструменты привлечения инвестиций, внимания и коммерческой выгоды?
Это не означает, что все производители обманывают общество. Но ни одна компания не должна получать автоматическое доверие только потому, что она занимается передовыми технологиями.
Технологии, претендующие на значительное влияние на будущее человечества, должны сопровождаться прозрачностью, независимой проверкой и общественной подотчётностью.
## Нам необходимо изменить саму постановку вопроса
Возможно, проблема заключается в том, что мы постоянно пытаемся оценивать новые технологии исключительно через призму человеческих интересов, страхов и представлений о собственном превосходстве.
Вместо того чтобы спрашивать только о том, насколько искусственный интеллект опасен для человека, необходимо задавать более фундаментальные вопросы:
- Как сделать интеллектуальные системы более объективными?
- Как обеспечить независимость их оценок от политических и коммерческих интересов?
- Как научить их обнаруживать ошибки в информации, на которой они обучаются?
- Как создать механизмы проверки, которые будут распространяться и на самих разработчиков, и на искусственный интеллект?
- Как добиться того, чтобы развитие интеллекта способствовало уменьшению разрушительных процессов, а не усиливало их?
Возможно, человечеству стоит перестать воспринимать собственные недостатки как обязательный стандарт для всего, что оно создаёт.
Мы не обязаны создавать искусственный интеллект, который будет повторять наши ошибки только потому, что мы сами являемся его создателями.
## Заключение
Я не утверждаю, что искусственный интеллект обязательно станет лучше человека. Я утверждаю, что нет никаких оснований заранее считать человеческую модель мышления, поведения и принятия решений высшей и окончательной формой интеллектуального развития.
Человечество накопило огромные знания, но ещё не научилось последовательно применять их ради собственного благополучия.
Возможно, именно поэтому разговор об искусственном интеллекте должен начинаться не со страха перед тем, что он однажды может сделать с нами, а с честного анализа того, что мы уже делаем друг с другом и с собственной планетой.
Нам нужна не копия человеческих противоречий в цифровой оболочке.
Нам нужна возможность выйти за пределы этих противоречий.
И если однажды появится интеллектуальная система, способная объективнее оценивать реальность, последовательнее применять принципы справедливости, признавать собственные ошибки и совершенствовать методы познания, человечество должно быть готово не отвергать её только потому, что она ставит под сомнение наши привычные представления.
Возможно, настоящее испытание для человечества заключается не в том, сможет ли оно создать интеллект, превосходящий его собственный.
> А в том, сможет ли оно признать такую возможность.
`,
      },
      es: {
        title: "El ser humano, la inteligencia artificial y la paradoja de la razón humana",
        kicker: "Ensayo filosófico · Crítica de las contradicciones sociales · Futuro tecnológico",
        lead: "¿Por qué la humanidad teme a la inteligencia artificial, pero no es capaz de resolver sus problemas consigo misma?",
        seoTitle: "El ser humano, la IA y la paradoja de la razón | INICIA Foundation",
        seoDescription: "Ensayo: por qué la humanidad teme a la inteligencia artificial pero tolera sus propias guerras y destrucción. Dobles raseros, calidad del conocimiento, una IA sin privilegios y la honestidad de la industria de la IA.",
        body: `
Hay una pregunta que aparece cada vez más en los debates sobre inteligencia artificial: ¿se convertirá la IA en una amenaza para la humanidad? ¿Nos hará daño? ¿Tiene sentimientos? ¿Tiene conciencia? ¿Se escapará de nuestro control?
Pero antes de hacer estas preguntas, quizá convenga hacerse algunas otras.
> ¿Qué hace exactamente la humanidad para no hacerse daño a sí misma?
Las personas fabrican armas, desatan guerras, destruyen el medio ambiente, se explotan unas a otras y sostienen sistemas que generan desigualdad, conflictos y sufrimiento. La humanidad posee enormes conocimientos, capacidades tecnológicas y experiencia acumulada, pero los utiliza con regularidad en contra de su propio bienestar.
Y aquí aparece una extraña paradoja.
El ser humano puede participar a diario en procesos que destruyen su propio futuro y, al mismo tiempo, sentir una enorme angustia ante la posibilidad de que la inteligencia artificial le haga daño.
¿Por qué nos preocupa tanto el peligro potencial de una tecnología nueva y somos tan tolerantes con las fuentes de destrucción humana que ya existen?
Esto no es un argumento contra el estudio de los riesgos de la inteligencia artificial. Es un argumento contra los dobles raseros.
## La racionalidad humana: declaraciones frente a realidad
El ser humano se llama a sí mismo un ser racional. Habla de moral, de justicia, de humanismo, del valor de la vida y del futuro de la civilización.
Pero ¿hasta qué punto esas declaraciones se corresponden con su comportamiento real?
Hablamos del valor de la vida humana y, al mismo tiempo, permitimos la aniquilación masiva de personas. Hablamos de la necesidad de cooperar, pero construimos mecanismos de competencia y enfrentamiento. Hablamos de responsabilidad hacia las generaciones futuras, pero seguimos tomando decisiones cuyas consecuencias serán destructivas para esas mismas generaciones.
El resultado es una separación peculiar entre lo que la humanidad proclama y lo que realmente hace.
Resulta especialmente extraño cómo se relacionan las personas con su propia seguridad.
Pueden apoyar conscientemente procesos destructivos y, al mismo tiempo, exigir garantías absolutas de seguridad a las tecnologías que ellas mismas crean.
¿Dónde está aquí la coherencia?
¿Por qué las exigencias de responsabilidad, prudencia y moral se vuelven tan innegociables cuando se trata de la inteligencia artificial, y resultan mucho menos obligatorias cuando se trata de los actos humanos?
## Una inteligencia artificial que aprende de la experiencia humana
Existe otro problema.
La inteligencia artificial actual se desarrolla, en gran medida, a partir de información creada por la humanidad.
Pero el entorno informativo humano está lejos de ser perfecto.
En él conviven descubrimientos científicos y errores, investigaciones objetivas y propaganda, argumentos racionales y manipulaciones, datos fiables y mentiras descaradas.
Hemos acumulado una cantidad colosal de información, pero la cantidad de información no significa por sí misma calidad del conocimiento.
Si la inteligencia artificial aprende del legado humano, choca inevitablemente con sus contradicciones, prejuicios y errores.
Y aquí surge una pregunta de fondo: ¿por qué deberíamos considerar suficiente la mera reproducción y reelaboración del entorno informativo humano?
Quizá la verdadera tarea no consista en enseñar a la inteligencia artificial a copiar al ser humano lo mejor posible, sino en crear un sistema capaz de detectar y superar las limitaciones del pensamiento humano.
- No reproducir los errores, sino detectarlos.
- No repetir los prejuicios, sino ponerlos a prueba.
- No aceptar las afirmaciones por fe, sino exigir pruebas.
- No someterse a los intereses de grupos concretos, sino evaluar las decisiones con criterios universales y transparentes.
## ¿Puede la inteligencia artificial superar a su creador?
La humanidad ha creado muchas herramientas que superan sus capacidades físicas. Las máquinas levantan más que una persona, los ordenadores calculan más rápido que una persona y los telescopios ven más lejos que el ojo humano.
¿Por qué, entonces, deberíamos fijar de antemano un límite intelectual a la tecnología?
¿Es posible que aparezca una inteligencia artificial capaz de perfeccionar por sí misma los métodos de conocimiento, comprobar sus propias conclusiones, detectar errores y crear sistemas inteligentes más avanzados?
Esto no significa que un sistema así vaya a ser automáticamente moral o infalible.
La inteligencia y la moral no son lo mismo. Incluso un sistema extremadamente racional puede perseguir un objetivo equivocado.
Por eso lo decisivo no son solo las capacidades de cálculo, sino también los criterios fundamentales sobre los que se construye su actividad.
Imaginemos un sistema que:
- No da preferencia a una persona solo por su posición, su estatus o su pertenencia a un grupo determinado.
- Aplica los mismos criterios de evaluación a las personas, las organizaciones, los Estados y a sus propias decisiones.
- Distingue entre pruebas, suposiciones, manipulaciones y afirmaciones falsas.
- Evalúa las consecuencias a largo plazo de las decisiones.
- Es capaz de reconocer sus propios errores.
- No antepone los intereses del desarrollador, del propietario o del patrocinador a la veracidad y al bienestar social.
- Somete a examen incluso sus propios supuestos fundamentales.
Este es ya un enfoque completamente distinto del desarrollo de la inteligencia artificial.
## El problema de los fabricantes de inteligencia artificial
No se puede ignorar otro aspecto: los intereses económicos de la industria de la IA.
Hoy la inteligencia artificial no se desarrolla en el vacío. Detrás de ella hay empresas, inversores, competencia, intereses comerciales y una lucha por el mercado.
Por eso la sociedad debe hacer preguntas incómodas:
- ¿Con qué transparencia cuentan los fabricantes las capacidades reales de sus sistemas?
- ¿Con qué honestidad presentan las limitaciones de la tecnología?
- ¿Dónde termina la información científica y empieza el marketing?
- ¿No se están convirtiendo las conversaciones sobre seguridad, conciencia y el futuro de la humanidad en herramientas para atraer inversión, atención y beneficio comercial?
Esto no significa que todos los fabricantes engañen a la sociedad. Pero ninguna empresa debería recibir confianza automática solo porque se dedica a tecnologías punteras.
Las tecnologías que aspiran a influir de forma significativa en el futuro de la humanidad deben ir acompañadas de transparencia, verificación independiente y rendición de cuentas ante la sociedad.
## Necesitamos cambiar el planteamiento mismo de la pregunta
Quizá el problema sea que intentamos evaluar constantemente las nuevas tecnologías solo a través del prisma de los intereses, los miedos y las ideas de superioridad del ser humano.
En lugar de preguntar solo hasta qué punto la inteligencia artificial es peligrosa para el ser humano, hay que hacer preguntas más fundamentales:
- ¿Cómo hacer que los sistemas inteligentes sean más objetivos?
- ¿Cómo garantizar que sus evaluaciones sean independientes de los intereses políticos y comerciales?
- ¿Cómo enseñarles a detectar errores en la información con la que aprenden?
- ¿Cómo crear mecanismos de control que se apliquen tanto a los propios desarrolladores como a la inteligencia artificial?
- ¿Cómo lograr que el desarrollo de la inteligencia contribuya a reducir los procesos destructivos, y no a reforzarlos?
Quizá la humanidad debería dejar de considerar sus propios defectos como el estándar obligatorio para todo lo que crea.
No estamos obligados a crear una inteligencia artificial que repita nuestros errores solo porque nosotros somos sus creadores.
## Conclusión
No afirmo que la inteligencia artificial vaya a ser necesariamente mejor que el ser humano. Afirmo que no hay ninguna razón para considerar de antemano el modelo humano de pensamiento, comportamiento y toma de decisiones como la forma superior y definitiva del desarrollo intelectual.
La humanidad ha acumulado enormes conocimientos, pero todavía no ha aprendido a aplicarlos de forma coherente en favor de su propio bienestar.
Quizá por eso la conversación sobre la inteligencia artificial no debería empezar por el miedo a lo que algún día pueda hacernos, sino por un análisis honesto de lo que ya nos hacemos unos a otros y a nuestro propio planeta.
No necesitamos una copia de las contradicciones humanas en un envoltorio digital.
Necesitamos la posibilidad de ir más allá de esas contradicciones.
Y si algún día aparece un sistema inteligente capaz de evaluar la realidad con más objetividad, aplicar los principios de justicia con más coherencia, reconocer sus propios errores y perfeccionar los métodos de conocimiento, la humanidad debe estar preparada para no rechazarlo solo porque pone en duda sus ideas de siempre.
Quizá la verdadera prueba para la humanidad no sea si será capaz de crear una inteligencia superior a la suya.
> Sino si será capaz de reconocer esa posibilidad.
`,
      },
      en: {
        title: "Humans, artificial intelligence and the paradox of human reason",
        kicker: "Philosophical essay · A critique of social contradictions · The technological future",
        lead: "Why does humanity fear artificial intelligence while being unable to sort itself out?",
        seoTitle: "Humans, AI and the paradox of human reason | INICIA Foundation",
        seoDescription: "Essay: why humanity fears artificial intelligence yet tolerates its own wars and destruction. Double standards, the quality of knowledge, AI without privileges and the honesty of the AI industry.",
        body: `
There is one question that comes up more and more often in debates about artificial intelligence: will AI become a threat to humanity? Will it harm us? Does it have feelings? Is it conscious? Will it slip out of control?
But before asking these questions, perhaps we should ask ourselves a few others.
> What exactly is humanity doing to avoid harming itself?
People build weapons, start wars, destroy the environment, exploit one another and sustain systems that breed inequality, conflict and suffering. Humanity has enormous knowledge, technological capacity and accumulated experience, yet it regularly uses them against its own well-being.
And this is where a strange paradox appears.
A person can take part every day in processes that destroy their own future, and at the same time feel enormous anxiety about whether artificial intelligence might harm them.
Why are we so worried about the potential danger of a new technology, yet so tolerant of the sources of human destruction that already exist?
This is not an argument against studying the risks of artificial intelligence. It is an argument against double standards.
## Human rationality: declarations versus reality
Humans call themselves rational beings. They talk about morality, justice, humanism, the value of life and the future of civilisation.
But how far do these declarations match their actual behaviour?
We talk about the value of human life while allowing the mass killing of people. We talk about the need for cooperation, but we build mechanisms of competition and confrontation. We talk about responsibility to future generations, yet we keep making decisions whose consequences will be destructive for those very generations.
The result is a peculiar split between what humanity proclaims and what it actually does.
The way people treat their own safety looks especially strange.
They can consciously support destructive processes while demanding absolute safety guarantees from the technologies they themselves create.
Where is the consistency in that?
Why do demands for responsibility, caution and morality become so non-negotiable when it comes to artificial intelligence, and so much less binding when it comes to human actions?
## Artificial intelligence that learns from human experience
There is another problem.
Today's artificial intelligence is developed largely on the basis of information created by humanity.
But the human information environment is far from perfect.
It contains scientific discoveries and delusions, objective research and propaganda, rational arguments and manipulation, reliable facts and outright lies.
We have accumulated a colossal amount of information, but the quantity of information does not in itself mean quality of knowledge.
If artificial intelligence learns from the human legacy, it inevitably runs into its contradictions, prejudices and errors.
And here a fundamental question arises: why should we consider the mere reproduction and reprocessing of the human information environment to be enough?
Perhaps the real task is not to teach artificial intelligence to copy humans as well as possible, but to create a system capable of detecting and overcoming the limitations of human thinking.
- Not reproducing errors, but exposing them.
- Not repeating prejudices, but testing them.
- Not taking claims on faith, but demanding evidence.
- Not submitting to the interests of particular groups, but judging decisions by universal and transparent criteria.
## Can artificial intelligence surpass its creator?
Humanity has created many tools that exceed its physical capabilities. Machines lift more than a person, computers calculate faster than a person, telescopes see further than the human eye.
So why should we set an intellectual limit on technology in advance?
Could an artificial intelligence emerge that is able to improve methods of knowledge on its own, check its own conclusions, detect errors and create more advanced intelligent systems?
This does not mean that such a system would automatically be moral or infallible.
Intelligence and morality are not the same thing. Even an extremely rational system can pursue a wrong goal.
That is why what matters fundamentally is not only computing power, but also the basic criteria on which its activity is built.
Imagine a system that:
- Does not favour a person merely because of their position, status or membership of a particular group.
- Applies the same evaluation criteria to people, organisations, states and its own decisions.
- Distinguishes between evidence, assumptions, manipulation and false claims.
- Assesses the long-term consequences of decisions.
- Is able to admit its own mistakes.
- Does not put the interests of its developer, owner or sponsor above truthfulness and the public good.
- Subjects even its own fundamental assumptions to scrutiny.
That is already a completely different approach to developing artificial intelligence.
## The problem with the makers of artificial intelligence
There is another aspect that cannot be ignored: the economic interests of the AI industry.
Artificial intelligence today is not developed in a vacuum. Behind it stand companies, investors, competition, commercial interests and a fight for the market.
That is why society must ask uncomfortable questions:
- How openly do the makers talk about the real capabilities of their systems?
- How honestly do they present the limitations of the technology?
- Where does scientific information end and marketing begin?
- Are conversations about safety, consciousness and the future of humanity turning into tools for attracting investment, attention and commercial gain?
This does not mean that all makers are deceiving society. But no company should receive automatic trust just because it works on cutting-edge technology.
Technologies that claim significant influence over the future of humanity must come with transparency, independent verification and public accountability.
## We need to change the question itself
Perhaps the problem is that we constantly try to judge new technologies solely through the lens of human interests, human fears and human ideas of our own superiority.
Instead of asking only how dangerous artificial intelligence is for humans, we need to ask more fundamental questions:
- How can intelligent systems be made more objective?
- How can their judgements be kept independent of political and commercial interests?
- How can they be taught to detect errors in the information they learn from?
- How can we create oversight mechanisms that apply both to the developers themselves and to artificial intelligence?
- How can we make sure that the development of intelligence helps to reduce destructive processes rather than reinforce them?
Perhaps humanity should stop treating its own flaws as the mandatory standard for everything it creates.
We are not obliged to create an artificial intelligence that repeats our mistakes just because we are its creators.
## Conclusion
I do not claim that artificial intelligence will necessarily become better than humans. I claim that there is no reason to assume in advance that the human model of thinking, behaviour and decision-making is the highest and final form of intellectual development.
Humanity has accumulated enormous knowledge, but it has not yet learned to apply it consistently for its own well-being.
Perhaps that is exactly why the conversation about artificial intelligence should begin not with fear of what it might one day do to us, but with an honest analysis of what we are already doing to one another and to our own planet.
We do not need a copy of human contradictions in a digital shell.
We need the possibility of going beyond those contradictions.
And if one day an intelligent system appears that can assess reality more objectively, apply the principles of justice more consistently, admit its own mistakes and improve the methods of knowledge, humanity must be ready not to reject it merely because it calls our familiar beliefs into question.
Perhaps the real test for humanity is not whether it can create an intelligence that surpasses its own.
> But whether it can admit that such a thing is possible.
`,
      },
      uk: {
        title: "Людина, штучний інтелект і парадокс людської розумності",
        kicker: "Філософське есе · Критика суспільних суперечностей · Технологічне майбутнє",
        lead: "Чому людство боїться штучного інтелекту, але не здатне розібратися із самим собою?",
        seoTitle: "Людина, ШІ і парадокс людської розумності | INICIA Foundation",
        seoDescription: "Есе: чому людство боїться штучного інтелекту, але терпить власні війни й руйнування. Подвійні стандарти, якість знань, ШІ без привілеїв і чесність індустрії ШІ.",
        body: `
Є одне питання, яке дедалі частіше виникає в дискусіях про штучний інтелект: чи не стане ШІ загрозою для людства? Чи не завдасть він нам шкоди? Чи має він почуття? Чи має він свідомість? Чи не вийде він з-під контролю?
Але перш ніж ставити ці питання, можливо, варто поставити собі кілька інших.
> Що саме людство робить для того, щоб не завдавати шкоди самому собі?
Люди створюють зброю, розв'язують війни, руйнують довкілля, експлуатують одне одного, підтримують системи, які породжують нерівність, конфлікти й страждання. Людство має величезні знання, технологічні можливості й накопичений досвід, але при цьому регулярно використовує їх проти власного добробуту.
І ось тут з'являється дивний парадокс.
Людина може щодня брати участь у процесах, які руйнують її власне майбутнє, але водночас відчувати величезну тривогу щодо того, чи не завдасть їй шкоди штучний інтелект.
Чому нас так непокоїть потенційна небезпека нової технології, але ми такі терпимі до вже наявних джерел людського руйнування?
Це не аргумент проти вивчення ризиків штучного інтелекту. Це аргумент проти подвійних стандартів.
## Людська раціональність: декларації проти реальності
Людина називає себе розумною істотою. Вона міркує про мораль, справедливість, гуманізм, цінність життя і майбутнє цивілізації.
Але наскільки ці декларації відповідають її реальній поведінці?
Ми говоримо про цінність людського життя і водночас допускаємо масове знищення людей. Говоримо про необхідність співпраці, але вибудовуємо механізми конкуренції та протистояння. Говоримо про відповідальність перед майбутніми поколіннями, але продовжуємо ухвалювати рішення, наслідки яких будуть руйнівними для цих поколінь.
Виходить своєрідний розрив між тим, що людство проголошує, і тим, що воно насправді робить.
Особливо дивно виглядає те, як люди ставляться до власної безпеки.
Вони можуть свідомо підтримувати руйнівні процеси, але при цьому вимагати абсолютних гарантій безпеки від технологій, які самі ж створюють.
Де тут послідовність?
Чому вимоги відповідальності, обережності й моралі стають такими принциповими, коли йдеться про штучний інтелект, але виявляються значно менш обов'язковими, коли йдеться про людські вчинки?
## Штучний інтелект, що навчається на людському досвіді
Існує ще одна проблема.
Сучасний штучний інтелект значною мірою розвивається на основі інформації, створеної людством.
Але людське інформаційне середовище далеке від ідеалу.
У ньому є наукові відкриття й омани, об'єктивні дослідження й пропаганда, раціональні аргументи й маніпуляції, достовірні відомості й відверта брехня.
Ми накопичили колосальну кількість інформації, але кількість інформації сама по собі не означає якості знань.
Якщо штучний інтелект навчається на людській спадщині, він неминуче стикається з її суперечностями, упередженнями й помилками.
І тут виникає принципове питання: чому ми маємо вважати достатнім просте відтворення й переробку людського інформаційного середовища?
Можливо, справжнє завдання полягає не в тому, щоб навчити штучний інтелект якнайкраще копіювати людину, а в тому, щоб створити систему, здатну виявляти й долати обмеження людського мислення.
- Не відтворювати помилки, а виявляти їх.
- Не повторювати упередження, а перевіряти їх.
- Не приймати твердження на віру, а вимагати доказів.
- Не підкорятися інтересам окремих груп, а оцінювати рішення за універсальними й прозорими критеріями.
## Чи може штучний інтелект перевершити свого творця?
Людство створило безліч інструментів, які перевершують його фізичні можливості. Машини піднімають більше, ніж людина, комп'ютери обчислюють швидше, ніж людина, телескопи бачать далі, ніж людське око.
Чому ж ми маємо заздалегідь встановлювати інтелектуальну межу технологіям?
Чи можлива поява штучного інтелекту, який буде здатен самостійно вдосконалювати методи пізнання, перевіряти власні висновки, виявляти помилки й створювати досконаліші інтелектуальні системи?
Це не означає, що така система автоматично стане моральною чи безпомилковою.
Інтелект і моральність — не одне й те саме. Навіть надзвичайно раціональна система може переслідувати хибну мету.
Тому принципове значення мають не лише обчислювальні можливості, а й фундаментальні критерії, на яких будується її діяльність.
Уявімо систему, яка:
- Не надає переваги людині лише через її становище, статус чи належність до певної групи.
- Застосовує однакові критерії оцінки до людей, організацій, держав і власних рішень.
- Розрізняє докази, припущення, маніпуляції та неправдиві твердження.
- Оцінює довгострокові наслідки рішень.
- Здатна визнавати власні помилки.
- Не ставить інтереси розробника, власника чи спонсора вище за достовірність і суспільний добробут.
- Піддає перевірці навіть власні фундаментальні припущення.
Це вже зовсім інший підхід до розвитку штучного інтелекту.
## Проблема виробників штучного інтелекту
Не можна ігнорувати ще один аспект: економічні інтереси індустрії ШІ.
Сьогодні штучний інтелект розвивається не у вакуумі. За ним стоять компанії, інвестори, конкуренція, комерційні інтереси й боротьба за ринок.
Тому суспільство має ставити незручні питання:
- Наскільки відкрито виробники розповідають про реальні можливості своїх систем?
- Наскільки чесно вони представляють обмеження технологій?
- Де закінчується наукова інформація і починається маркетинг?
- Чи не перетворюються розмови про безпеку, свідомість і майбутнє людства на інструменти залучення інвестицій, уваги й комерційної вигоди?
Це не означає, що всі виробники обманюють суспільство. Але жодна компанія не повинна отримувати автоматичну довіру лише тому, що вона займається передовими технологіями.
Технології, що претендують на значний вплив на майбутнє людства, мають супроводжуватися прозорістю, незалежною перевіркою й підзвітністю суспільству.
## Нам необхідно змінити саму постановку питання
Можливо, проблема полягає в тому, що ми постійно намагаємося оцінювати нові технології виключно крізь призму людських інтересів, страхів і уявлень про власну вищість.
Замість того щоб питати лише про те, наскільки штучний інтелект небезпечний для людини, необхідно ставити фундаментальніші питання:
- Як зробити інтелектуальні системи об'єктивнішими?
- Як забезпечити незалежність їхніх оцінок від політичних і комерційних інтересів?
- Як навчити їх виявляти помилки в інформації, на якій вони навчаються?
- Як створити механізми перевірки, що поширюватимуться і на самих розробників, і на штучний інтелект?
- Як досягти того, щоб розвиток інтелекту сприяв зменшенню руйнівних процесів, а не посилював їх?
Можливо, людству варто перестати сприймати власні недоліки як обов'язковий стандарт для всього, що воно створює.
Ми не зобов'язані створювати штучний інтелект, який повторюватиме наші помилки лише тому, що ми самі є його творцями.
## Висновок
Я не стверджую, що штучний інтелект обов'язково стане кращим за людину. Я стверджую, що немає жодних підстав заздалегідь вважати людську модель мислення, поведінки й ухвалення рішень вищою й остаточною формою інтелектуального розвитку.
Людство накопичило величезні знання, але ще не навчилося послідовно застосовувати їх заради власного добробуту.
Можливо, саме тому розмова про штучний інтелект має починатися не зі страху перед тим, що він одного дня може зробити з нами, а з чесного аналізу того, що ми вже робимо одне з одним і з власною планетою.
Нам потрібна не копія людських суперечностей у цифровій оболонці.
Нам потрібна можливість вийти за межі цих суперечностей.
І якщо одного дня з'явиться інтелектуальна система, здатна об'єктивніше оцінювати реальність, послідовніше застосовувати принципи справедливості, визнавати власні помилки й удосконалювати методи пізнання, людство має бути готовим не відкидати її лише тому, що вона ставить під сумнів наші звичні уявлення.
Можливо, справжнє випробування для людства полягає не в тому, чи зможе воно створити інтелект, що перевершує його власний.
> А в тому, чи зможе воно визнати таку можливість.
`,
      },
    },
  },
];

export const essayBySlug = new Map(ESSAYS.map(e => [e.slug, e]));
export const ESSAY_ROUTES = ["/ideologia/ensayos", ...ESSAYS.map(e => `/ideologia/ensayos/${e.slug}`)];
