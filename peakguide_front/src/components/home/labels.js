export function getLabels(lang) {
	const dict = {
    pl: {
      kicker: 'Eksploruj • Zdobywaj • Odkrywaj',
      title: 'Znajdź swoją następną górską przygodę',
      subtitle:
        'Odkrywaj szczyty, szlaki i praktyczne informacje górskie w całej Europie i nie tylko.',

      explorePeaks: 'Odkrywaj szczyty',
      exploreTrails: 'Odkrywaj trasy',

      peaksLabel: 'Szczyty',
      trailsLabel: 'Trasy',
      countriesLabel: 'Kraje',

      quickPeaks: 'Szczyty',
      quickPeaksBody: 'Odkrywaj góry',
      quickTrails: 'Trasy',
      quickTrailsBody: 'Znajdź szlak',
      quickRanges: 'Pasma',
      quickRangesBody: 'Przeglądaj regiony',
      quickMap: 'Mapa',
      quickMapBody: 'Odkrywaj wizualnie',
      quickWeather: 'Pogoda',
      quickWeatherBody: 'Prognoza w górach',
      quickTrailheads: 'Punkty startowe',
      quickTrailheadsBody: 'Gdzie zacząć szlak',

      discoverEyebrow: 'Kierunki',
      countriesTitle: 'Odkrywaj według kraju',
      countriesSubtitle: 'Poznawaj góry, szczyty i trasy w różnych częściach świata.',
      countryPeaks: 'szczytów',
      countryRanges: 'pasm',
      exploreCountry: 'Odkrywaj',
      futureDestination: 'Przyszły kierunek',
      comingSoon: 'Wkrótce',

      featuredEyebrow: 'Wybrane miejsca',
      featuredTitle: 'Polecane szczyty',
      featuredSubtitle: 'Wybrane szczyty z różnych krajów i pasm górskich.',
      seeAll: 'Wszystkie szczyty',
      openDetails: 'Szczegóły',
      featuredEmpty: 'Brak dostępnych szczytów.',
      featuredErrorTitle: 'Nie udało się pobrać szczytów',
      featuredErrorBody: 'Spróbuj ponownie później.',

      collectionsEyebrow: 'Kolekcje',
      collectionsTitle: 'Popularne wyzwania i kolekcje',
      collectionsSubtitle: 'Odkrywaj góry poprzez wybrane listy, regiony i górskie wyzwania.',
      collectionPeaks: 'szczytów',
      collectionKgp: 'Korona Gór Polski',
      collectionKgpSubtitle: '28 szczytów · Polska',
      collectionThreePeaks: 'UK Three Peaks',
      collectionThreePeaksSubtitle: '3 kultowe szczyty · Wielka Brytania',
      collectionCarpathians: 'Karpaty Ukraińskie',
      collectionChina: 'Góry Chin',
      exploreCollection: 'Odkrywaj kolekcję',

      trailsEyebrow: 'Na szlaku',
      trailsTitle: 'Polecane trasy',
      trailsSubtitle: 'Praktyczne informacje pomagające zaplanować kolejną górską trasę.',
      seeAllTrails: 'Wszystkie trasy',
      viewTrail: 'Zobacz trasę',
      trailFallbackCountry: 'Góry',

      mapEyebrow: 'Odkrywaj wizualnie',
      mapTitle: 'Góry na jednej mapie',
      mapSubtitle: 'Odkrywaj szczyty na mapie, filtruj według kraju i pasma oraz przechodź do szczegółów.',
      mapComingSoon: 'Otwórz mapę szczytów',
      mapPeaksOnMap: 'Szczyty na mapie',

      whyEyebrow: 'PeakGuide',
      whyTitle: 'Wszystko, czego potrzebujesz przed wyjściem',
      whySubtitle: 'Jedno miejsce do odkrywania gór i planowania kolejnych wypraw.',
      whyCards: [
        {
          title: 'Szybko i czytelnie',
          body: 'Najważniejsze informacje o szczytach i trasach bez niepotrzebnego szukania.',
        },
        {
          title: 'Praktyczne planowanie',
          body: 'Trasy, punkty startowe, parking, dostęp i informacje przydatne przed wyjściem.',
        },
        {
          title: 'Rosnąca baza',
          body: 'Kolejne kraje, regiony, szczyty i trasy są stopniowo dodawane do PeakGuide.',
        },
      ],

      howEyebrow: 'Prosty proces',
      howTitle: 'Jak działa PeakGuide',
      howSubtitle: 'Od pomysłu na wycieczkę do gotowego planu w trzech krokach.',
      steps: [
        {
          n: '01',
          title: 'Odkrywaj',
          body: 'Przeglądaj kraje, pasma, szczyty i dostępne trasy.',
        },
        {
          n: '02',
          title: 'Sprawdź szczegóły',
          body: 'Poznaj wysokość, położenie, trasę i dostępne informacje praktyczne.',
        },
        {
          n: '03',
          title: 'Zaplanuj wyjście',
          body: 'Wykorzystaj informacje o trasie, starcie, dostępie i parkingu.',
        },
      ],

      faqEyebrow: 'Pomoc',
      faqTitle: 'Najczęstsze pytania',
      faqSubtitle: 'Kilka szybkich odpowiedzi o PeakGuide.',
      faq: [
        {
          q: 'Jakie kraje obejmuje PeakGuide?',
          a: 'Aktualnie dostępne kraje znajdziesz w sekcji „Odkrywaj kraje” i filtrach katalogu. Zakres informacji różni się między regionami.',
        },
        {
          q: 'Czy PeakGuide zawiera trasy?',
          a: 'Tak. Dostępne trasy mogą zawierać dystans, przewyższenie, czas przejścia, poziom trudności oraz informacje praktyczne.',
        },
        {
          q: 'Skąd pochodzą dane?',
          a: 'Przy dostępnych danych podajemy źródła i daty weryfikacji. Brak potwierdzenia oznacza, że informacja wymaga sprawdzenia przed wyjściem.',
        },
        {
          q: 'Czy będą dodawane nowe funkcje?',
          a: 'Tak. Planowany jest dalszy rozwój map, pogody, danych terenowych, punktów POI, kolekcji i funkcji użytkownika.',
        },
      ],
    },

    en: {
      kicker: 'EXPLORE • CLIMB • DISCOVER',
      title: 'Find your next mountain adventure',
      subtitle:
        'Discover peaks, hiking trails and practical mountain information across Europe and beyond.',

      explorePeaks: 'Explore Peaks',
      exploreTrails: 'Explore Trails',

      peaksLabel: 'Peaks',
      trailsLabel: 'Trails',
      countriesLabel: 'Countries',

      quickPeaks: 'Peaks',
      quickPeaksBody: 'Discover mountains',
      quickTrails: 'Trails',
      quickTrailsBody: 'Find a route',
      quickRanges: 'Ranges',
      quickRangesBody: 'Browse regions',
      quickMap: 'Map',
      quickMapBody: 'Explore visually',
      quickWeather: 'Weather',
      quickWeatherBody: 'Mountain forecast',
      quickTrailheads: 'Trailheads',
      quickTrailheadsBody: 'Where to start',

      discoverEyebrow: 'Destinations',
      countriesTitle: 'Explore by country',
      countriesSubtitle:
        'Discover mountains, peaks and trails across different parts of the world.',
      countryPeaks: 'peaks',
      countryRanges: 'ranges',
      exploreCountry: 'Explore',
      futureDestination: 'Future destination',
      comingSoon: 'Coming soon',

      featuredEyebrow: 'Selected places',
      featuredTitle: 'Featured peaks',
      featuredSubtitle: 'Discover selected peaks from different countries and mountain ranges.',
      seeAll: 'All peaks',
      openDetails: 'Details',
      featuredEmpty: 'No peaks are currently available.',
      featuredErrorTitle: 'Failed to fetch peaks',
      featuredErrorBody: 'Please try again later.',

      collectionsEyebrow: 'Collections',
      collectionsTitle: 'Popular challenges and collections',
      collectionsSubtitle:
        'Explore mountains through selected lists, regions and mountain challenges.',
      collectionPeaks: 'peaks',
      collectionKgp: 'Crown of Polish Mountains',
      collectionKgpSubtitle: '28 peaks · Poland',
      collectionThreePeaks: 'UK Three Peaks',
      collectionThreePeaksSubtitle: '3 iconic peaks · United Kingdom',
      collectionCarpathians: 'Ukrainian Carpathians',
      collectionChina: 'Mountains of China',
      exploreCollection: 'Explore collection',

      trailsEyebrow: 'On the trail',
      trailsTitle: 'Featured trails',
      trailsSubtitle: 'Practical route information for planning your next mountain adventure.',
      seeAllTrails: 'All trails',
      viewTrail: 'View trail',
      trailFallbackCountry: 'Mountains',

      mapEyebrow: 'Explore visually',
      mapTitle: 'Mountains on one map',
      mapSubtitle: 'Explore peaks on the map, filter by country and range, and open their details.',
      mapComingSoon: 'Open peak map',
      mapPeaksOnMap: 'Peaks on the map',

      whyEyebrow: 'PeakGuide',
      whyTitle: 'Everything you need before heading out',
      whySubtitle: 'One place for discovering mountains and planning your next adventure.',
      whyCards: [
        {
          title: 'Fast and clear',
          body: 'The most useful information about peaks and trails without unnecessary searching.',
        },
        {
          title: 'Practical planning',
          body: 'Trails, starting points, parking, access and useful information before your trip.',
        },
        {
          title: 'Growing database',
          body: 'More countries, regions, peaks and trails are gradually being added to PeakGuide.',
        },
      ],

      howEyebrow: 'Simple process',
      howTitle: 'How PeakGuide works',
      howSubtitle: 'From an idea to a mountain plan in three simple steps.',
      steps: [
        {
          n: '01',
          title: 'Explore',
          body: 'Browse countries, ranges, peaks and available trails.',
        },
        {
          n: '02',
          title: 'Check the details',
          body: 'See elevation, location, trail information and practical details.',
        },
        {
          n: '03',
          title: 'Plan your outing',
          body: 'Use route, starting point, access and parking information.',
        },
      ],

      faqEyebrow: 'Help',
      faqTitle: 'Frequently asked questions',
      faqSubtitle: 'A few quick answers about PeakGuide.',
      faq: [
        {
          q: 'Which countries does PeakGuide cover?',
          a: 'See the country cards and catalogue filters for currently available destinations. Coverage varies by region.',
        },
        {
          q: 'Does PeakGuide include hiking trails?',
          a: 'Yes. Available trails can include distance, elevation gain, estimated time, difficulty and practical information.',
        },
        {
          q: 'Where does the data come from?',
          a: 'Sources and verification dates are shown where available. Unconfirmed information needs checking before your hike.',
        },
        {
          q: 'Are more features planned?',
          a: 'Yes. Future development includes maps, weather, terrain data, POIs, collections and user features.',
        },
      ],
    },

    ua: {
      kicker: 'ДОСЛІДЖУЙ • ПІДКОРЮЙ • ВІДКРИВАЙ',
      title: 'Знайди свою наступну гірську пригоду',
      subtitle:
        'Відкривай вершини, туристичні маршрути та практичну інформацію про гори в Європі та за її межами.',

      explorePeaks: 'Досліджувати вершини',
      exploreTrails: 'Досліджувати маршрути',

      peaksLabel: 'Вершини',
      trailsLabel: 'Маршрути',
      countriesLabel: 'Країни',

      quickPeaks: 'Вершини',
      quickPeaksBody: 'Відкривай гори',
      quickTrails: 'Маршрути',
      quickTrailsBody: 'Знайди маршрут',
      quickRanges: 'Хребти',
      quickRangesBody: 'Переглядай регіони',
      quickMap: 'Карта',
      quickMapBody: 'Досліджуй візуально',
      quickWeather: 'Погода',
      quickWeatherBody: 'Прогноз у горах',
      quickTrailheads: 'Стартові точки',
      quickTrailheadsBody: 'Звідки почати',

      discoverEyebrow: 'Напрямки',
      countriesTitle: 'Досліджуйте за країною',
      countriesSubtitle: 'Відкривайте гори, вершини та маршрути в різних куточках світу.',
      countryPeaks: 'вершин',
      countryRanges: 'гірських масивів',
      exploreCountry: 'Досліджувати',
      futureDestination: 'Майбутній напрямок',
      comingSoon: 'Незабаром',

      featuredEyebrow: 'Вибрані місця',
      featuredTitle: 'Рекомендовані вершини',
      featuredSubtitle: 'Вибрані вершини з різних країн і гірських регіонів.',
      seeAll: 'Усі вершини',
      openDetails: 'Деталі',
      featuredEmpty: 'Немає доступних вершин.',
      featuredErrorTitle: 'Не вдалося завантажити вершини',
      featuredErrorBody: 'Спробуйте ще раз пізніше.',

      collectionsEyebrow: 'Колекції',
      collectionsTitle: 'Популярні виклики та колекції',
      collectionsSubtitle: 'Відкривайте гори через вибрані списки, регіони та гірські виклики.',
      collectionPeaks: 'вершин',
      collectionKgp: 'Корона польських гір',
      collectionKgpSubtitle: '28 вершин · Польща',
      collectionThreePeaks: 'UK Three Peaks',
      collectionThreePeaksSubtitle: '3 культові вершини · Велика Британія',
      collectionCarpathians: 'Українські Карпати',
      collectionChina: 'Гори Китаю',
      exploreCollection: 'Відкрити колекцію',

      trailsEyebrow: 'На маршруті',
      trailsTitle: 'Рекомендовані маршрути',
      trailsSubtitle: 'Практична інформація для планування наступного гірського маршруту.',
      seeAllTrails: 'Усі маршрути',
      viewTrail: 'Переглянути маршрут',
      trailFallbackCountry: 'Гори',

      mapEyebrow: 'Досліджуйте візуально',
      mapTitle: 'Гори на одній карті',
      mapSubtitle: 'Досліджуйте вершини на мапі, фільтруйте за країною та хребтом і переглядайте подробиці.',
      mapComingSoon: 'Відкрити мапу вершин',
      mapPeaksOnMap: 'Вершини на мапі',

      whyEyebrow: 'PeakGuide',
      whyTitle: 'Усе необхідне перед виходом у гори',
      whySubtitle: 'Одне місце для відкриття гір і планування наступних пригод.',
      whyCards: [
        {
          title: 'Швидко і зрозуміло',
          body: 'Найважливіша інформація про вершини та маршрути в одному місці.',
        },
        {
          title: 'Практичне планування',
          body: 'Маршрути, стартові точки, паркування, доступ та корисна інформація.',
        },
        {
          title: 'База, що зростає',
          body: 'Нові країни, регіони, вершини та маршрути поступово додаються до PeakGuide.',
        },
      ],

      howEyebrow: 'Простий процес',
      howTitle: 'Як працює PeakGuide',
      howSubtitle: 'Від ідеї до плану походу за три прості кроки.',
      steps: [
        {
          n: '01',
          title: 'Досліджуйте',
          body: 'Переглядайте країни, хребти, вершини та маршрути.',
        },
        {
          n: '02',
          title: 'Перевірте деталі',
          body: 'Переглядайте висоту, розташування, маршрут та практичну інформацію.',
        },
        {
          n: '03',
          title: 'Плануйте похід',
          body: 'Використовуйте інформацію про маршрут, старт, доступ і паркування.',
        },
      ],

      faqEyebrow: 'Допомога',
      faqTitle: 'Поширені запитання',
      faqSubtitle: 'Короткі відповіді про PeakGuide.',
      faq: [
        {
          q: 'Які країни охоплює PeakGuide?',
          a: 'Доступні країни показано в картках країн і фільтрах каталогу. Обсяг інформації залежить від регіону.',
        },
        {
          q: 'Чи містить PeakGuide туристичні маршрути?',
          a: 'Так. Маршрути можуть містити відстань, набір висоти, орієнтовний час, складність та практичну інформацію.',
        },
        {
          q: 'Звідки походять дані?',
          a: 'Джерела й дати перевірки показано за наявності. Непідтверджену інформацію слід перевірити перед походом.',
        },
        {
          q: 'Чи будуть нові функції?',
          a: 'Так. Планується розвиток карт, погоди, даних про рельєф, POI, колекцій та функцій користувача.',
        },
      ],
    },

    zh: {
      kicker: '探索 • 攀登 • 发现',
      title: '寻找你的下一次山地探险',
      subtitle: '探索欧洲及世界各地的山峰、徒步路线和实用山地信息。',

      explorePeaks: '探索山峰',
      exploreTrails: '探索路线',

      peaksLabel: '山峰',
      trailsLabel: '路线',
      countriesLabel: '国家',

      quickPeaks: '山峰',
      quickPeaksBody: '探索山地',
      quickTrails: '路线',
      quickTrailsBody: '寻找路线',
      quickRanges: '山脉',
      quickRangesBody: '浏览地区',
      quickMap: '地图',
      quickMapBody: '视觉探索',
      quickWeather: '天气',
      quickWeatherBody: '山区天气预报',
      quickTrailheads: '起点',
      quickTrailheadsBody: '从哪里出发',

      discoverEyebrow: '目的地',
      countriesTitle: '按国家探索',
      countriesSubtitle: '探索世界不同地区的山脉、山峰和徒步路线。',
      countryPeaks: '座山峰',
      countryRanges: '个山脉',
      exploreCountry: '探索',
      futureDestination: '未来目的地',
      comingSoon: '即将推出',

      featuredEyebrow: '精选地点',
      featuredTitle: '精选山峰',
      featuredSubtitle: '探索来自不同国家和山脉的精选山峰。',
      seeAll: '全部山峰',
      openDetails: '详情',
      featuredEmpty: '暂无山峰数据。',
      featuredErrorTitle: '获取山峰失败',
      featuredErrorBody: '请稍后重试。',

      collectionsEyebrow: '合集',
      collectionsTitle: '热门挑战与合集',
      collectionsSubtitle: '通过精选列表、地区和山地挑战探索更多山峰。',
      collectionPeaks: '座山峰',
      collectionKgp: '波兰山峰之冠',
      collectionKgpSubtitle: '28 座山峰 · 波兰',
      collectionThreePeaks: '英国三峰挑战',
      collectionThreePeaksSubtitle: '3 座经典山峰 · 英国',
      collectionCarpathians: '乌克兰喀尔巴阡山脉',
      collectionChina: '中国山岳',
      exploreCollection: '探索合集',

      trailsEyebrow: '徒步路线',
      trailsTitle: '精选路线',
      trailsSubtitle: '帮助你规划下一次山地徒步的实用路线信息。',
      seeAllTrails: '全部路线',
      viewTrail: '查看路线',
      trailFallbackCountry: '山地',

      mapEyebrow: '视觉探索',
      mapTitle: '一张地图探索群山',
      mapSubtitle: '在地图上探索山峰，按国家和山脉筛选，并查看详情。',
      mapComingSoon: '打开山峰地图',
      mapPeaksOnMap: '地图上的山峰',

      whyEyebrow: 'PeakGuide',
      whyTitle: '出发前所需的一切',
      whySubtitle: '一个用于探索山地和规划下一次旅程的平台。',
      whyCards: [
        {
          title: '快速清晰',
          body: '在一个地方查看有关山峰和路线的重要信息。',
        },
        {
          title: '实用规划',
          body: '路线、起点、停车、通行方式以及出发前需要的信息。',
        },
        {
          title: '不断扩展',
          body: 'PeakGuide 将逐步加入更多国家、地区、山峰和路线。',
        },
      ],

      howEyebrow: '简单流程',
      howTitle: 'PeakGuide 如何使用',
      howSubtitle: '通过三个简单步骤从想法到完成山地行程规划。',
      steps: [
        {
          n: '01',
          title: '探索',
          body: '浏览国家、山脉、山峰和可用路线。',
        },
        {
          n: '02',
          title: '查看详情',
          body: '查看海拔、位置、路线以及实用信息。',
        },
        {
          n: '03',
          title: '规划行程',
          body: '利用路线、起点、通行和停车信息规划行程。',
        },
      ],

      faqEyebrow: '帮助',
      faqTitle: '常见问题',
      faqSubtitle: '关于 PeakGuide 的快速解答。',
      faq: [
        {
          q: 'PeakGuide 目前覆盖哪些国家？',
          a: '当前可用国家见国家卡片及目录筛选。不同地区的信息完整度有所不同。',
        },
        {
          q: 'PeakGuide 是否包含徒步路线？',
          a: '是的。路线可以包含距离、累计爬升、预计时间、难度和实用信息。',
        },
        {
          q: '数据来自哪里？',
          a: '如有资料来源及核实日期，会在页面标明。未确认的信息请在出发前核实。',
        },
        {
          q: '未来还会增加新功能吗？',
          a: '会。未来计划继续开发地图、天气、地形数据、POI、合集以及用户功能。',
        },
      ],
    },
  };

	return dict[lang] || dict.pl;
}
