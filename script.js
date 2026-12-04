'use strict';

/* =========================================================
   Данные для интерактивной схемы площади Регистан
   ========================================================= */
const SQUARE_DATA = {
  ulugbek: {
    years: '1417–1420 гг.',
    patron: 'Основатель: Мирзо Улугбек',
    title: 'Медресе Улугбека (Западная сторона)',
    desc: 'Старейшее здание площади и один из лучших университетов Востока XV века. Здесь преподавали математику, астрономию, философию и теологию, а сам Улугбек читал лекции.',
    tab: 'ulugbek'
  },
  sherdor: {
    years: '1619–1636 гг.',
    patron: 'Заказчик: Ялангтуш Бахадур',
    title: 'Медресе Шердор («Имеющее львов»)',
    desc: 'Построено спустя два столетия строго напротив медресе Улугбека по принципу зеркальной симметрии «кош». Знаменито уникальной мозаикой с тиграми, ланями и восходящим солнцем.',
    tab: 'sherdor'
  },
  tilyakori: {
    years: '1646–1660 гг.',
    patron: 'Заказчик: Ялангтуш Бахадур',
    title: 'Медресе Тилля-Кари («Отделанное золотом»)',
    desc: 'Замкнуло композицию площади с северной стороны. Совмещало функции учебного заведения и главной пятничной мечети Самарканда с уникальным позолоченным куполом.',
    tab: 'tilyakori'
  }
};

/* =========================================================
   Данные полных биографий (для модального окна)
   ========================================================= */
const BIOGRAPHIES = {
  ulugbek: {
    name: 'Мирзо Улугбек',
    years: '1394–1449 гг.',
    role: 'Правитель-учёный · Великий астроном и математик',
    image: 'images/portrait-ulugbek.jpg',
    alt: 'Исторический портрет Мирзо Улугбека',
    paragraphs: [
      'Мухаммад Тарагай, вошедший в историю под почётным титулом Улугбек («Великий бек»), родился 22 марта 1394 года и был любимым внуком Амира Тимура. С юных лет он проявлял удивительную тягу к знаниям, читал книги на арабском и персидском языках, увлекался поэзией и точными науками.',
      'В 1409 году в возрасте 15 лет Улугбек стал правителем Мавераннахра со столицей в Самарканде. За почти 40 лет его правления Самарканд превратился в крупнейший мировой центр науки и культуры Восточного Возрождения. Улугбек лично приглашал в город талантливых математиков, астрономов и архитекторов.',
      'Главным научным достижением Улугбека стала Самаркандская обсерватория и знаменитый труд «Зиджи джадиди Гурагани» — каталог из более чем 1000 звёзд. Учёный вычислил продолжительность звёздного года с невероятной для XV века точностью — ошибка составила менее одной минуты! В 1449 году великий просветитель трагически погиб в результате дворцового заговора.'
    ],
    registan: 'Именно Мирзо Улугбек в 1417–1420 годах заложил основу площади Регистан, построив на её западной стороне величественное медресе, в котором сам читал лекции по математике и астрономии.'
  },
  yalangtush: {
    name: 'Ялангтуш Бахадур',
    years: '1576–1656 гг.',
    role: 'Выдающийся полководец · Хаким (правитель) Самарканда',
    image: 'images/sherdor-madrasa.jpg',
    alt: 'Медресе Шердор, возведённое Ялангтушем Бахадуром',
    paragraphs: [
      'Ялангтуш Бахадур (Ялангтуш-бий) происходил из узбекского рода алчин и был одним из самых могущественных государственных деятелей Средней Азии первой половины XVII века. Получив образование в Бухаре, он вскоре прославился как храбрый военачальник и мудрый дипломат.',
      'В 1612 году Ялангтуш стал хакимом (правителем) Самарканда. Он успешно защищал границы страны от набегов кочевников, поддерживал порядок на торговых путях Великого шёлкового пути и сумел возродить экономическое процветание Самарканда после трудных войн XVI века.',
      'Будучи человеком огромного богатства и щедрым меценатом, Ялангтуш Бахадур направил свои средства не только на укрепление города, но и на грандиозное строительство. Он стремился вернуть Самарканду былую славу времён Амира Тимура и Мирзо Улугбека.'
    ],
    registan: 'Спустя двести лет после Улугбека именно Ялангтуш Бахадур подарил Регистану два недостающих шедевра: медресе Шердор (1619–1636) напротив медресе Улугбека и медресе Тилля-Кари (1646–1660) с северной стороны, создав единый ансамбль площади.'
  },
  temur: {
    name: 'Амир Тимур (Тамерлан)',
    years: '1336–1405 гг.',
    role: 'Великий полководец · Основатель державы Тимуридов',
    image: 'images/statue-temur.jpg',
    alt: 'Памятник Амиру Тимуру в Самарканде',
    paragraphs: [
      'Амир Тимур родился в 1336 году в селении Ходжа-Ильгар близ Шахрисабза. Благодаря выдающемуся уму и полководческому таланту он объединил разрозненные земли Мавераннахра и в 1370 году основал могущественную империю со столицей в Самарканде.',
      'По приказу Амира Тимура в Самарканд со всех уголков Востока прибывали лучшие мастера, архитекторы, резчики по камню и художники. Город украсился садами, дворцами, мечетями и монументальными порталами, покрытыми бирюзовой майоликой. Современники с восхищением называли столицу Тимура «Зеркалом мира».',
      'Именно при Амире Тимуре началось Тимуридское Возрождение — бурный расцвет градостроительства, ремёсел и науки. Его девиз «Сила в справедливости» стал символом государственности, а любовь к Самарканду унаследовал его внук Мирзо Улугбек.'
    ],
    registan: 'При Амире Тимуре к месту будущего Регистана сходились шесть главных торговых улиц Самарканда. Тимур превратил город в сердце Великого шёлкового пути, подготовив почву для строительства ансамбля своим внуком Улугбеком.'
  },
  qushji: {
    name: 'Али Кушчи (Алауддин аль-Кушчи)',
    years: '1403–1474 гг.',
    role: 'Выдающийся астроном и математик · Сподвижник Улугбека',
    image: 'images/ali-qushchi.jpg',
    alt: 'Исторический портрет учёного Али Кушчи',
    paragraphs: [
      'Али Кушчи родился в Самарканде около 1403 года. Его отец служил при дворе Мирзо Улугбека главным сокольничим (по-тюркски «кушчи» — сокольничий), отсюда и пошло прозвище будущего великого учёного. После ранней смерти отца сам Улугбек взял талантливого мальчика под своё покровительство и называл его «дражайшим сыном».',
      'Али учился у величайших умов Самарканда — Кази-заде ар-Руми, Джемшида аль-Каши и самого Улугбека. Он участвовал в создании знаменитой обсерватории, а позднее стал её руководителем и помогал завершить звёздный каталог «Зиджи Гурагани».',
      'После трагической гибели Улугбека Али Кушчи сумел вывезти бесценные рукописи и астрономические таблицы из Самарканда, спасая наследие своего учителя. В Стамбуле он стал главой медресе при Айя-Софии и распространил достижения самаркандской математики и астрономии среди учёных Ближнего Востока и Европы.'
    ],
    registan: 'Али Кушчи был одним из ведущих профессоров (мударрисов) медресе Улугбека на площади Регистан, где читал студентам лекции по астрономии и математике.'
  }
};

/* =========================================================
   Словарь архитектурных терминов
   ========================================================= */
const GLOSSARY_TERMS = {
  madrasa: {
    title: 'Медресе',
    desc: 'Высшее мусульманское учебное заведение средневекового Востока. Здесь студенты жили и изучали математику, астрономию, логику, право, языки и философию.'
  },
  peshtak: {
    title: 'Пештак',
    desc: 'Монументальный входной портал со стрельчатой аркой и П-образным обрамлением, возвышающийся над основным зданием и украшенный мозаикой.'
  },
  hujra: {
    title: 'Худжра',
    desc: 'Небольшая жилая и учебная комната (келья) во внутреннем дворе медресе, где студенты жили по двое и готовились к лекциям.'
  },
  kundal: {
    title: 'Кундаль',
    desc: 'Роскошная рельефная полихромная роспись с обильным применением сусального (листового) золота — фирменная техника интерьера мечети Тилля-Кари.'
  },
  kosh: {
    title: 'Кош (парная симметрия)',
    desc: 'Классический приём среднеазиатского градостроительства, при котором два главных здания возводятся строго лицом друг к другу на одной оси.'
  },
  ayvan: {
    title: 'Айван',
    desc: 'Открытая с одной стороны сводчатая ниша или зал, обращённый во внутренний двор медресе; летом служил прохладной аудиторией для занятий.'
  },
  majolica: {
    title: 'Майолика',
    desc: 'Керамические плитки из обожжённой глины, покрытые цветной глазурью. Бирюзовые и лазурные оттенки защищают стены и сияют на солнце.'
  }
};

/* =========================================================
   Данные для раздела «Секреты архитектуры в деталях»
   ========================================================= */
const SECRETS_DATA = {
  ulugbek: {
    eyebrow: 'Медресе Улугбека · 1417–1420 гг.',
    title: 'Символ науки на главном портале',
    summary: 'Старейшее здание площади спроектировано так, чтобы даже фасад напоминал о любви Улугбека к звёздам и точным расчётам.',
    image: 'images/ulugbek-madrasa.jpg',
    alt: 'Фасад медресе Улугбека с минаретами и звёздным порталом',
    points: [
      {
        x: 50,
        y: 34,
        title: 'Звёздное небо на тимпане',
        desc: 'Десятиконечные звёзды и сложные геометрические созвездия гирих на арке портала символизируют астрономию и гармонию Вселенной.'
      },
      {
        x: 18,
        y: 26,
        title: '33-метровые минареты',
        desc: 'Угловые башни подчёркивают величие главного фасада. В XX веке наклонившиеся от землетрясений минареты удалось выпрямить инженерным способом.'
      },
      {
        x: 50,
        y: 72,
        title: 'Парадный вход в университет',
        desc: 'За высоким пештаком скрывается квадратный двор с четырьмя айванами и 50 двухъярусными худжрами, где учились до ста студентов.'
      }
    ]
  },
  sherdor: {
    eyebrow: 'Медресе Шердор · 1619–1636 гг.',
    title: 'Солярная загадка тимпана Шердора',
    summary: 'Зодчий Абдул Джаббар создал самый смелый и узнаваемый орнамент Самарканда, ставший символом всего Узбекистана.',
    image: 'images/sherdor-mosaic.jpg',
    alt: 'Крупный план мозаики на портале медресе Шердор',
    points: [
      {
        x: 34,
        y: 44,
        title: 'Золотые хищники (тигры/львы)',
        desc: 'Изображение полосатых хищников в движении нарушило строгий запрет на изображение живых существ и подарило зданию имя «Имеющее львов».'
      },
      {
        x: 68,
        y: 44,
        title: 'Восходящее солнце с ликом',
        desc: 'Из-за спины хищника поднимается лучистое солнце — древний солярный символ жизни, власти, справедливости и расцвета города.'
      },
      {
        x: 52,
        y: 66,
        title: 'Белые лани и синий узор',
        desc: 'Гармония тончайшей наборной мозаики и светлого силуэта лани создаёт ощущение живой динамики прямо на каменной арке.'
      }
    ]
  },
  tilyakori: {
    eyebrow: 'Медресе Тилля-Кари · 1646–1660 гг.',
    title: 'Оптическая иллюзия золотого купола',
    summary: 'Внутри главной соборной мечети Самарканда мастера применили гениальный зрительный приём, поражающий путешественников уже почти 400 лет.',
    image: 'images/tilyakori-dome.jpg',
    alt: 'Интерьер позолоченного купола мечети в медресе Тилля-Кари',
    points: [
      {
        x: 50,
        y: 45,
        title: 'Эффект бесконечной глубины',
        desc: 'Центральный потолок зала почти плоский, но сужающиеся к центру золотые круги создают точную иллюзию высочайшего сферического купола.'
      },
      {
        x: 28,
        y: 62,
        title: 'Рельефная роспись «кундаль»',
        desc: 'Узор наносили слоями глиняного рельефа и покрывали настоящим листовым золотом, из-за чего стены мягко сияют при любом свете.'
      },
      {
        x: 74,
        y: 66,
        title: 'Небесная лазурь и золото',
        desc: 'Контраст глубокого кобальта и тёплого золота объединяет зал мечети со всей палитрой площади Регистан.'
      }
    ]
  }
};

/* =========================================================
   Слайды для режима презентации (защита проекта)
   ========================================================= */
const PRESENTATION_SLIDES = [
  {
    badge: 'Слайд 1 · Введение',
    kicker: 'Контрольная работа',
    title: 'Площадь Регистан — сердце древнего Самарканда',
    lead: 'Уникальный архитектурный ансамбль XV–XVII веков в Узбекистане и объект Всемирного наследия ЮНЕСКО.',
    bullets: [
      'В переводе с персидского «Регистан» означает «место, покрытое песком».',
      'Три величественных медресе формируют торжественную П-образную площадь.',
      'С 2001 года ансамбль включён в Список Всемирного наследия ЮНЕСКО.'
    ],
    note: '💡 Совет для выступления: начните с перевода слова «Регистан» и покажите, что площадь объединяет сразу две эпохи — XV и XVII века.',
    image: 'images/registan-day.jpg',
    alt: 'Панорама площади Регистан днём'
  },
  {
    badge: 'Слайд 2 · Композиция',
    kicker: 'Градостроительство',
    title: 'Архитектурный принцип «Кош»',
    lead: 'Здания на Регистане выстроены не случайно — они подчиняются строгой зеркальной симметрии.',
    bullets: [
      '«Кош» — расположение двух парадных фасадов (пештаков) строго лицом друг к другу.',
      'Запад (слева): Медресе Улугбека · Восток (справа): Медресе Шердор.',
      'Север (в центре): Медресе Тилля-Кари соединило две стороны в единый ансамбль.'
    ],
    note: '💡 Совет: подчеркните, что между первым и вторым зданием прошло целых 200 лет, но зодчие бережно сохранили симметрию.',
    image: 'images/registan-night.jpg',
    alt: 'Площадь Регистан в вечерней подсветке'
  },
  {
    badge: 'Слайд 3 · 1417–1420 гг.',
    kicker: 'Западная сторона',
    title: 'Медресе Улугбека — университет Востока',
    lead: 'Старейшее здание площади, построенное великим учёным-астрономом Мирзо Улугбеком.',
    bullets: [
      'Главный портал украшен звёздчатым орнаментом, а по углам стоят 33-метровые минареты.',
      'В 50 двухъярусных худжрах жили студенты, изучавшие математику, астрономию и логику.',
      'Лекции здесь читали сам Улугбек, Кази-заде ар-Руми и Али Кушчи.'
    ],
    note: '💡 Совет: назовите Регистан XV века «крупнейшим научным центром Восточного Возрождения».',
    image: 'images/ulugbek-madrasa.jpg',
    alt: 'Медресе Улугбека'
  },
  {
    badge: 'Слайд 4 · 1619–1636 гг.',
    kicker: 'Восточная сторона',
    title: 'Медресе Шердор («Имеющее львов»)',
    lead: 'Возведено хакимом Самарканда Ялангтушем Бахадуром (зодчий Абдул Джаббар) напротив медресе Улугбека.',
    bullets: [
      'Повторяет масштаб и пропорции медресе Улугбека по принципу «кош».',
      'Знаменитая мозаика на тимпане: золотистые хищники (тигры/львы), белые лани и солнце с лицом.',
      'Этот сюжет изображён на современной купюре Узбекистана (200 сумов).'
    ],
    note: '💡 Совет: расскажите про смелость мастеров, изобразивших живых существ и солнце вопреки канонам.',
    image: 'images/sherdor-mosaic.jpg',
    alt: 'Мозаика медресе Шердор'
  },
  {
    badge: 'Слайд 5 · 1646–1660 гг.',
    kicker: 'Северная сторона',
    title: 'Медресе Тилля-Кари («Отделанное золотом»)',
    lead: 'Построено Ялангтушем Бахадуром как учебное заведение и главная пятничная мечеть города.',
    bullets: [
      'Более широкий и лёгкий двухъярусный фасад визуально уравновесил всю площадь.',
      'Внутри мечети потолок выполнен в технике рельефной золотой росписи «кундаль».',
      'Плоский потолок создаёт удивительную оптическую иллюзию глубокого купола.'
    ],
    note: '💡 Совет: обратите внимание класса на оптическую иллюзию купола — это самый запоминающийся факт о Тилля-Кари!',
    image: 'images/tilyakori-dome.jpg',
    alt: 'Золотой купол мечети Тилля-Кари'
  },
  {
    badge: 'Слайд 6 · Личности',
    kicker: 'Творцы истории',
    title: 'Великие правители и учёные Самарканда',
    lead: 'За красотой бирюзовых куполов стоят люди, превратившие Самарканд в столицу науки и искусства.',
    bullets: [
      'Амир Тимур (1336–1405) — сделал Самарканд столицей империи и «Зеркалом мира».',
      'Мирзо Улугбек (1394–1449) — правитель-астроном, автор каталога 1000+ звёзд «Зиджи Гурагани».',
      'Али Кушчи (1403–1474) — профессор медресе на Регистане, спасший труды Улугбека.',
      'Ялангтуш Бахадур (1576–1656) — меценат, подаривший Регистану Шердор и Тилля-Кари.'
    ],
    note: '💡 Совет: коротко свяжите каждого героя с его вкладом — от идеи города у Тимура до завершения ансамбля при Ялангтуше.',
    image: 'images/statue-ulugbek.jpg',
    alt: 'Памятник Мирзо Улугбеку'
  },
  {
    badge: 'Слайд 7 · Итог',
    kicker: 'Вывод контрольной работы',
    title: 'Наследие сквозь века',
    lead: 'Площадь Регистан сохранилась благодаря труду реставраторов XX века и сегодня является символом Узбекистана.',
    bullets: [
      'Инженеры выпрямили наклонившиеся минареты и восстановили утраченную майолику.',
      'Регистан объединяет науку, архитектуру, инженерное мастерство и культуру Великого шёлкового пути.',
      'На главной площади Самарканда история XV и XVII веков оживает для всего мира.'
    ],
    note: '💡 Завершение: поблагодарите слушателей и предложите пройти мини-викторину на сайте!',
    image: 'images/tilyakori-madrasa.jpg',
    alt: 'Медресе Тилля-Кари на площади Регистан'
  }
];

/* =========================================================
   Вопросы для мини-викторины (10 вопросов)
   ========================================================= */
const QUIZ_QUESTIONS = [
  {
    question: 'Что означает название «Регистан» в переводе с персидского?',
    options: [
      'Место, покрытое песком',
      'Голубой дворец султана',
      'Площадь тысячи звёзд',
      'Золотые ворота Востока'
    ],
    correct: 0,
    explanation: 'От персидских слов «рег» (песок) и «стан» (место) — «место, покрытое песком».'
  },
  {
    question: 'Какое из трёх медресе на площади Регистан было построено самым первым (в 1417–1420 гг.)?',
    options: [
      'Медресе Шердор',
      'Медресе Тилля-Кари',
      'Медресе Улугбека',
      'Все три построили одновременно'
    ],
    correct: 2,
    explanation: 'Первым на западной стороне площади в 1417–1420 гг. возвели медресе Мирзо Улугбека.'
  },
  {
    question: 'Как в среднеазиатской архитектуре называется принцип зеркальной парной симметрии зданий друг напротив друга?',
    options: [
      'Кундаль',
      'Кош',
      'Пештак',
      'Худжра'
    ],
    correct: 1,
    explanation: 'Принцип «кош» означает расположение двух главных фасадов строго напротив друг друга (Улугбек и Шердор).'
  },
  {
    question: 'Кто из правителей Самарканда заказал строительство медресе Шердор и Тилля-Кари в XVII веке?',
    options: [
      'Амир Тимур',
      'Али Кушчи',
      'Ялангтуш Бахадур',
      'Кази-заде ар-Руми'
    ],
    correct: 2,
    explanation: 'Хаким Самарканда Ялангтуш Бахадур возвёл медресе Шердор (1619–1636) и Тилля-Кари (1646–1660).'
  },
  {
    question: 'Чем знаменита мозаика на главном портале медресе Шердор?',
    options: [
      'Изображением карты Великого шёлкового пути',
      'Изображением золотистых хищников (львов/тигров), ланей и солнца с лицом',
      'Портретом Амира Тимура верхом на коне',
      'Чёрно-белым мраморным лабиринтом'
    ],
    correct: 1,
    explanation: 'Вопреки запрету на изображение живых существ, на тимпане Шердора изображены тигры/львы, белые лани и восходящее солнце.'
  },
  {
    question: 'Какую особую технику применили при отделке купола мечети в медресе Тилля-Кари?',
    options: [
      'Роспись «кундаль» с обилием листового золота',
      'Витражи из венецианского стекла',
      'Резьбу по кедровому дереву без красок',
      'Бронзовое литьё'
    ],
    correct: 0,
    explanation: 'Название «Тилля-Кари» переводится как «Отделанное золотом» — интерьер выполнен в технике рельефной золотой росписи «кундаль».'
  },
  {
    question: 'Кто из учеников Улугбека преподавал в медресе на Регистане и спас звёздные таблицы «Зиджи Гурагани»?',
    options: [
      'Абдул Джаббар',
      'Ибн Сина',
      'Али Кушчи',
      'Аль-Хорезми'
    ],
    correct: 2,
    explanation: 'Любимый ученик Улугбека, выдающийся астроном Али Кушчи преподавал в медресе Улугбека и сохранил его научное наследие.'
  },
  {
    question: 'Что в архитектуре медресе называется «пештаком»?',
    options: [
      'Небольшая жилая комната студента',
      'Монументальный входной портал со стрельчатой аркой',
      'Позолоченный потолок мечети',
      'Каменная лестница внутри минарета'
    ],
    correct: 1,
    explanation: 'Пештак — высокий парадный портал с глубокой стрельчатой аркой, украшенный мозаикой и майоликой.'
  },
  {
    question: 'Какую двойную роль выполняло медресе Тилля-Кари для жителей Самарканда?',
    options: [
      'Обсерватория и ханский дворец',
      'Караван-сарай и монетный двор',
      'Учебное заведение и главная соборная (пятничная) мечеть',
      'Библиотека и оружейный арсенал'
    ],
    correct: 2,
    explanation: 'К XVII веку старые мечети города обветшали, поэтому Тилля-Кари стало одновременно медресе и главной пятничной мечетью Самарканда.'
  },
  {
    question: 'В каком году ансамбль площади Регистан в составе комплекса «Самарканд — перекрёсток культур» был включён в список ЮНЕСКО?',
    options: [
      '1991 году',
      '2001 году',
      '2010 году',
      '1975 году'
    ],
    correct: 1,
    explanation: 'В 2001 году Самарканд и площадь Регистан были включены в Список Всемирного наследия ЮНЕСКО.'
  }
];

/* =========================================================
   Инициализация после загрузки DOM
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndNavigation();
  initLightingSwitch();
  initPanoramaJump();
  initGlossary();
  initSquareDiagram();
  initMadrasahTabs();
  initSecretsExplorer();
  initBioModal();
  initGalleryAndLightbox();
  initQuiz();
  initPresentationMode();
  initScrollReveal();
});

/* 1. Шапка, мобильное меню, прогресс чтения, кнопка наверх и печать */
function initHeaderAndNavigation() {
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const printBtn = document.getElementById('printBtn');
  const progressBar = document.getElementById('scrollProgress');
  const floatingTop = document.getElementById('floatingTop');
  const navLinks = Array.from(document.querySelectorAll('.main-nav a'));

  const updateScrollUI = () => {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 36);

    if (floatingTop) {
      floatingTop.classList.toggle('visible', scrollY > 520);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }

    const scrollPos = scrollY + 140;
    let currentId = '';
    navLinks.forEach((link) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target && target.offsetTop <= scrollPos) {
        currentId = link.getAttribute('href');
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === currentId);
    });
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (floatingTop) {
    floatingTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}

/* 2. Переключатель "Днём / Ночная подсветка" на главном экране */
function initLightingSwitch() {
  const btnDay = document.getElementById('btnDayMode');
  const btnNight = document.getElementById('btnNightMode');
  const dayImg = document.getElementById('heroDayImg');
  const nightImg = document.getElementById('heroNightImg');
  const stars = document.getElementById('heroStars');

  if (!btnDay || !btnNight || !dayImg || !nightImg) return;

  const setMode = (mode) => {
    const isNight = mode === 'night';
    btnDay.classList.toggle('active', !isNight);
    btnNight.classList.toggle('active', isNight);
    dayImg.classList.toggle('active', !isNight);
    nightImg.classList.toggle('active', isNight);
    if (stars) stars.classList.toggle('active', isNight);
  };

  btnDay.addEventListener('click', () => setMode('day'));
  btnNight.addEventListener('click', () => setMode('night'));
}

/* 2б. Быстрый переход с панорамы Hero к выбранному медресе */
function initPanoramaJump() {
  document.querySelectorAll('[data-jump-tab]').forEach((chip) => {
    chip.addEventListener('click', () => {
      activateMadrasahTab(chip.dataset.jumpTab);
    });
  });
}

/* 2в. Интерактивный словарь терминов */
function initGlossary() {
  const pills = document.querySelectorAll('.glossary-strip .term-pill');
  const titleEl = document.getElementById('glossaryTitle');
  const descEl = document.getElementById('glossaryDesc');

  if (!pills.length || !titleEl || !descEl) return;

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const term = GLOSSARY_TERMS[pill.dataset.term];
      if (!term) return;

      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      titleEl.textContent = term.title;
      descEl.textContent = term.desc;
    });
  });
}

/* 3. Интерактивная схема площади Регистан */
function initSquareDiagram() {
  const buttons = document.querySelectorAll('.diagram-building');
  const previewYears = document.getElementById('previewYears');
  const previewPatron = document.getElementById('previewPatron');
  const previewTitle = document.getElementById('previewTitle');
  const previewDesc = document.getElementById('previewDesc');
  const previewAction = document.getElementById('previewAction');

  let currentTabKey = 'tilyakori';

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.target;
      const data = SQUARE_DATA[key];
      if (!data) return;

      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      previewYears.textContent = data.years;
      previewPatron.textContent = data.patron;
      previewTitle.textContent = data.title;
      previewDesc.textContent = data.desc;
      currentTabKey = data.tab;
    });
  });

  if (previewAction) {
    previewAction.addEventListener('click', () => {
      activateMadrasahTab(currentTabKey);
    });
  }
}

/* 4. Переключение вкладок трёх медресе */
function activateMadrasahTab(tabKey) {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    const isTarget = btn.dataset.tab === tabKey;
    btn.classList.toggle('active', isTarget);
    btn.setAttribute('aria-selected', String(isTarget));
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle('active', panel.id === `panel-${tabKey}`);
  });
}

function initMadrasahTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => activateMadrasahTab(btn.dataset.tab));
  });
}

/* 4б. Интерактивный разбор деталей «Секреты архитектуры» */
function initSecretsExplorer() {
  const tabs = document.querySelectorAll('.secret-tab');
  const imgEl = document.getElementById('secretImg');
  const pinsWrap = document.getElementById('hotspotPins');
  const eyebrowEl = document.getElementById('secretEyebrow');
  const titleEl = document.getElementById('secretTitle');
  const summaryEl = document.getElementById('secretSummary');
  const pointsWrap = document.getElementById('secretPoints');

  if (!tabs.length || !imgEl || !pinsWrap || !pointsWrap) return;

  let activeSecret = 'ulugbek';
  let activePointIndex = 0;

  const setPointActive = (pointIdx) => {
    activePointIndex = pointIdx;
    pinsWrap.querySelectorAll('.hotspot-pin').forEach((pin, idx) => {
      pin.classList.toggle('active', idx === pointIdx);
    });
    pointsWrap.querySelectorAll('.secret-point-btn').forEach((card, idx) => {
      card.classList.toggle('active', idx === pointIdx);
    });
  };

  const renderSecret = (secretKey) => {
    const data = SECRETS_DATA[secretKey];
    if (!data) return;

    activeSecret = secretKey;
    activePointIndex = 0;

    tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.secret === secretKey));
    imgEl.src = data.image;
    imgEl.alt = data.alt;
    eyebrowEl.textContent = data.eyebrow;
    titleEl.textContent = data.title;
    summaryEl.textContent = data.summary;

    pinsWrap.innerHTML = '';
    pointsWrap.innerHTML = '';

    data.points.forEach((point, idx) => {
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = `hotspot-pin${idx === activePointIndex ? ' active' : ''}`;
      pin.style.left = `${point.x}%`;
      pin.style.top = `${point.y}%`;
      pin.textContent = String(idx + 1);
      pin.setAttribute('aria-label', point.title);
      pin.addEventListener('click', () => setPointActive(idx));
      pinsWrap.appendChild(pin);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `secret-point-btn${idx === activePointIndex ? ' active' : ''}`;
      card.innerHTML = `
        <div class="secret-point-head">
          <span class="secret-point-num">${idx + 1}</span>
          <span>${point.title}</span>
        </div>
        <p class="secret-point-desc">${point.desc}</p>
      `;
      card.addEventListener('click', () => setPointActive(idx));
      pointsWrap.appendChild(card);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => renderSecret(tab.dataset.secret));
  });

  renderSecret(activeSecret);
}

/* 5. Модальное окно полных биографий */
function initBioModal() {
  const modal = document.getElementById('bioModal');
  const closeBtn = document.getElementById('bioModalClose');
  const imgEl = document.getElementById('bioModalImg');
  const yearsEl = document.getElementById('bioModalYears');
  const roleEl = document.getElementById('bioModalRole');
  const titleEl = document.getElementById('bioModalTitle');
  const bodyEl = document.getElementById('bioModalBody');
  const registanEl = document.getElementById('bioModalRegistan');

  if (!modal) return;

  const openBio = (bioKey) => {
    const bio = BIOGRAPHIES[bioKey];
    if (!bio) return;

    imgEl.src = bio.image;
    imgEl.alt = bio.alt;
    yearsEl.textContent = bio.years;
    roleEl.textContent = bio.role;
    titleEl.textContent = bio.name;
    bodyEl.innerHTML = bio.paragraphs.map((p) => `<p>${p}</p>`).join('');
    registanEl.textContent = bio.registan;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeBio = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.bio-card, .btn-bio').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openBio(el.dataset.bio);
    });
  });

  closeBtn.addEventListener('click', closeBio);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeBio();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeBio();
  });
}

/* 6. Фильтр фотогалереи и полноэкранный Lightbox */
function initGalleryAndLightbox() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryGrid = document.getElementById('galleryGrid');
  const items = Array.from(document.querySelectorAll('.gallery-item'));

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbDesc = document.getElementById('lightboxDesc');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');

  let visibleItems = [...items];
  let currentIndex = 0;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      if (galleryGrid) {
        galleryGrid.dataset.filtered = filter === 'all' ? 'false' : 'true';
      }

      items.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
      });
      visibleItems = items.filter((item) => !item.classList.contains('is-hidden'));
    });
  });

  const renderLightbox = (index) => {
    const item = visibleItems[index];
    if (!item) return;
    const img = item.querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbTitle.textContent = item.dataset.title || '';
    lbDesc.textContent = item.dataset.caption || '';
  };

  const openLightbox = (item) => {
    visibleItems = items.filter((el) => !el.classList.contains('is-hidden'));
    currentIndex = visibleItems.indexOf(item);
    if (currentIndex === -1) currentIndex = 0;
    renderLightbox(currentIndex);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  const stepLightbox = (delta) => {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + delta + visibleItems.length) % visibleItems.length;
    renderLightbox(currentIndex);
  };

  items.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => stepLightbox(-1));
  lbNext.addEventListener('click', () => stepLightbox(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

/* 7. Интерактивная мини-викторина с рекордом и разбором ответов */
function initQuiz() {
  const progressText = document.getElementById('quizProgressText');
  const scoreBadge = document.getElementById('quizScoreBadge');
  const bestBadge = document.getElementById('quizBestBadge');
  const barFill = document.getElementById('quizBarFill');
  const questionEl = document.getElementById('quizQuestion');
  const optionsEl = document.getElementById('quizOptions');
  const feedbackEl = document.getElementById('quizFeedback');
  const nextBtn = document.getElementById('quizNextBtn');
  const quizBody = document.getElementById('quizBody');
  const quizResult = document.getElementById('quizResult');
  const resultMedal = document.getElementById('resultMedal');
  const resultTitle = document.getElementById('resultTitle');
  const resultText = document.getElementById('resultText');
  const reviewEl = document.getElementById('quizReview');
  const restartBtn = document.getElementById('quizRestartBtn');

  if (!questionEl) return;

  const STORAGE_KEY = 'registan_quiz_best';
  const total = QUIZ_QUESTIONS.length;
  let index = 0;
  let score = 0;
  let answered = false;
  let history = [];

  const getBestScore = () => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      return Number.isFinite(saved) && saved >= 0 ? Math.min(saved, total) : 0;
    } catch {
      return 0;
    }
  };

  const updateBestBadge = (val) => {
    if (bestBadge) bestBadge.textContent = `Рекорд: ${val}/${total}`;
  };

  const saveBestScore = (val) => {
    const prev = getBestScore();
    const nextBest = Math.max(prev, val);
    try {
      localStorage.setItem(STORAGE_KEY, String(nextBest));
    } catch {
      // localStorage может быть недоступен в приватном режиме
    }
    updateBestBadge(nextBest);
  };

  updateBestBadge(getBestScore());

  const renderQuestion = () => {
    answered = false;
    const q = QUIZ_QUESTIONS[index];

    progressText.textContent = `Вопрос ${index + 1} из ${total}`;
    scoreBadge.textContent = `Баллы: ${score}`;
    barFill.style.width = `${(index / total) * 100}%`;
    questionEl.textContent = q.question;
    feedbackEl.hidden = true;
    nextBtn.hidden = true;

    optionsEl.innerHTML = '';
    q.options.forEach((optText, optIndex) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.type = 'button';
      btn.textContent = optText;
      btn.addEventListener('click', () => handleAnswer(optIndex, btn));
      optionsEl.appendChild(btn);
    });
  };

  const handleAnswer = (chosenIndex, chosenBtn) => {
    if (answered) return;
    answered = true;

    const q = QUIZ_QUESTIONS[index];
    const allBtns = optionsEl.querySelectorAll('.quiz-option');
    allBtns.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.correct) btn.classList.add('correct');
    });

    const isCorrect = chosenIndex === q.correct;
    if (isCorrect) {
      score += 1;
      scoreBadge.textContent = `Баллы: ${score}`;
      feedbackEl.innerHTML = `<strong>✅ Верно!</strong> ${q.explanation}`;
    } else {
      chosenBtn.classList.add('wrong');
      feedbackEl.innerHTML = `<strong>❌ Почти!</strong> ${q.explanation}`;
    }

    history.push({
      question: q.question,
      isCorrect,
      chosenText: q.options[chosenIndex],
      correctText: q.options[q.correct]
    });

    feedbackEl.hidden = false;
    nextBtn.textContent = index === total - 1 ? 'Показать результат →' : 'Следующий вопрос →';
    nextBtn.hidden = false;
    barFill.style.width = `${((index + 1) / total) * 100}%`;
  };

  const showResult = () => {
    quizBody.hidden = true;
    quizResult.hidden = false;
    saveBestScore(score);

    if (score >= 9) {
      resultMedal.textContent = '🏆';
      resultTitle.textContent = `Блестяще! ${score} из ${total} — оценка «5+»`;
      resultText.textContent = 'Ты отлично знаешь историю, архитектуру, термины и биографии великих создателей площади Регистан!';
    } else if (score >= 6) {
      resultMedal.textContent = '🌟';
      resultTitle.textContent = `Хороший результат! ${score} из ${total} — оценка «4»`;
      resultText.textContent = 'Очень достойно! Посмотри разбор ответов ниже и попробуй побить свой рекорд.';
    } else {
      resultMedal.textContent = '📘';
      resultTitle.textContent = `Результат: ${score} из ${total}`;
      resultText.textContent = 'Загляни в разделы «Три медресе», «Секреты» и «Биографии», а затем попробуй пройти тест ещё раз!';
    }

    if (reviewEl) {
      reviewEl.innerHTML = history
        .map((item, idx) => `
          <div class="review-item ${item.isCorrect ? 'ok' : 'bad'}">
            <strong>${idx + 1}. ${item.question}</strong>
            <span>${item.isCorrect ? `✅ Ваш ответ: ${item.chosenText}` : `❌ Ваш ответ: ${item.chosenText} · Верно: ${item.correctText}`}</span>
          </div>
        `)
        .join('');
    }
  };

  nextBtn.addEventListener('click', () => {
    if (index < total - 1) {
      index += 1;
      renderQuestion();
    } else {
      showResult();
    }
  });

  restartBtn.addEventListener('click', () => {
    index = 0;
    score = 0;
    history = [];
    quizResult.hidden = true;
    quizBody.hidden = false;
    renderQuestion();
  });

  renderQuestion();
}

/* 8. Режим презентации для защиты контрольной работы */
function initPresentationMode() {
  const modal = document.getElementById('presentationModal');
  const openBtns = [document.getElementById('presentBtn'), document.getElementById('heroPresentBtn')].filter(Boolean);
  const closeBtn = document.getElementById('presentationClose');
  const prevBtn = document.getElementById('slidePrev');
  const nextBtn = document.getElementById('slideNext');
  const counterEl = document.getElementById('slideCounter');
  const dotsWrap = document.getElementById('slideDots');

  const imgEl = document.getElementById('slideImg');
  const badgeEl = document.getElementById('slideBadge');
  const kickerEl = document.getElementById('slideKicker');
  const titleEl = document.getElementById('slideTitle');
  const leadEl = document.getElementById('slideLead');
  const bulletsEl = document.getElementById('slideBullets');
  const noteEl = document.getElementById('slideNote');

  if (!modal || !openBtns.length) return;

  let currentSlide = 0;

  const renderSlide = (idx) => {
    currentSlide = (idx + PRESENTATION_SLIDES.length) % PRESENTATION_SLIDES.length;
    const slide = PRESENTATION_SLIDES[currentSlide];

    imgEl.src = slide.image;
    imgEl.alt = slide.alt;
    badgeEl.textContent = slide.badge;
    kickerEl.textContent = slide.kicker;
    titleEl.textContent = slide.title;
    leadEl.textContent = slide.lead;
    bulletsEl.innerHTML = slide.bullets.map((b) => `<li>${b}</li>`).join('');
    noteEl.textContent = slide.note;
    counterEl.textContent = `Слайд ${currentSlide + 1} / ${PRESENTATION_SLIDES.length}`;

    dotsWrap.querySelectorAll('.slide-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  };

  if (dotsWrap) {
    dotsWrap.innerHTML = '';
    PRESENTATION_SLIDES.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slide-dot';
      dot.setAttribute('aria-label', `Слайд ${i + 1}`);
      dot.addEventListener('click', () => renderSlide(i));
      dotsWrap.appendChild(dot);
    });
  }

  const openPresentation = () => {
    renderSlide(0);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closePresentation = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  openBtns.forEach((btn) => btn.addEventListener('click', openPresentation));
  closeBtn.addEventListener('click', closePresentation);
  prevBtn.addEventListener('click', () => renderSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => renderSlide(currentSlide + 1));

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closePresentation();
    if (e.key === 'ArrowLeft') renderSlide(currentSlide - 1);
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      renderSlide(currentSlide + 1);
    }
  });
}

/* 8. Плавное появление блоков при прокрутке */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}
