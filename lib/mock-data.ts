import type { Author, Work, Place, Region, User, MapMarker, SiteStats } from "./types"

export const regions: Region[] = [
  { id: "aktogay", slug: "aktogay", name: { ru: "Актогайский район", kz: "Ақтоғай ауданы" }, type: "district" },
  { id: "bayanaul", slug: "bayanaul", name: { ru: "Баянаульский район", kz: "Баянауыл ауданы" }, type: "district" },
  { id: "zhelezinskiy", slug: "zhelezinskiy", name: { ru: "Железинский район", kz: "Железин ауданы" }, type: "district" },
  { id: "irtyshskiy", slug: "irtyshskiy", name: { ru: "Иртышский район", kz: "Ертіс ауданы" }, type: "district" },
  { id: "terenkol", slug: "terenkol", name: { ru: "Теренкольский район", kz: "Тереңкөл ауданы" }, type: "district" },
  { id: "akkuly", slug: "akkuly", name: { ru: "Аккулинский район", kz: "Аққулы ауданы" }, type: "district" },
  { id: "mayskiy", slug: "mayskiy", name: { ru: "Майский район", kz: "Май ауданы" }, type: "district" },
  { id: "pavlodarskiy", slug: "pavlodarskiy", name: { ru: "Павлодарский район", kz: "Павлодар ауданы" }, type: "district" },
  { id: "uspenskiy", slug: "uspenskiy", name: { ru: "Успенский район", kz: "Успен ауданы" }, type: "district" },
  { id: "shcherbaktinskiy", slug: "shcherbaktinskiy", name: { ru: "Щербактинский район", kz: "Шарбақты ауданы" }, type: "district" },
  { id: "pavlodar", slug: "pavlodar", name: { ru: "город Павлодар", kz: "Павлодар қаласы" }, type: "city" },
  { id: "ekibastuz", slug: "ekibastuz", name: { ru: "город Экибастуз", kz: "Екібастұз қаласы" }, type: "city" },
  { id: "aksu", slug: "aksu", name: { ru: "город Аксу", kz: "Ақсу қаласы" }, type: "city" },
]

export const authors: Author[] = [
  {
    id: "a1",
    name: { ru: "Султанмахмут Торайгыров", kz: "Сұлтанмахмұт Торайғыров" },
    photo: "/images/placeholder-author.jpg",
    biography: {
      ru: "Султанмахмут Торайгыров (1893–1920) — казахский поэт, прозаик, публицист, один из основоположников казахской литературы XX века. Родился в Баянаульском районе. Автор романа в стихах «Қамар сұлу», многочисленных стихотворений и публицистических статей.",
      kz: "Сұлтанмахмұт Торайғыров (1893–1920) — қазақ ақыны, прозаигі, публицисті, XX ғасырдағы қазақ әдебиетінің негізін қалаушылардың бірі. Баянауыл ауданында туған. «Қамар сұлу» өлең романының, көптеген өлеңдер мен публицистикалық мақалалардың авторы."
    },
    birthYear: 1893,
    deathYear: 1920,
    regionId: "bayanaul",
    coordinates: { lat: 50.7939, lng: 75.7004 },
    workIds: ["w1", "w2"],
    placeIds: ["p1"],
    status: "published",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-15",
  },
  {
    id: "a2",
    name: { ru: "Павел Васильев", kz: "Павел Васильев" },
    photo: "/images/placeholder-author.jpg",
    biography: {
      ru: "Павел Николаевич Васильев (1910–1937) — русский поэт, один из самых ярких представителей русской поэзии 1930-х годов. Родился в городе Зайсан, но значительная часть его творчества связана с Павлодарским Прииртышьем.",
      kz: "Павел Николаевич Васильев (1910–1937) — орыс ақыны, 1930-жылдардағы орыс поэзиясының ең жарқын өкілдерінің бірі. Зайсан қаласында туған, бірақ оның шығармашылығының елеулі бөлігі Ертістің Павлодар өңірімен байланысты."
    },
    birthYear: 1910,
    deathYear: 1937,
    regionId: "pavlodar",
    coordinates: { lat: 52.2873, lng: 76.9674 },
    workIds: ["w3"],
    placeIds: ["p2"],
    status: "published",
    createdAt: "2024-01-02",
    updatedAt: "2024-01-16",
  },
  {
    id: "a3",
    name: { ru: "Жусипбек Аймауытов", kz: "Жүсіпбек Аймауытов" },
    photo: "/images/placeholder-author.jpg",
    biography: {
      ru: "Жусипбек Аймауытов (1889–1931) — казахский писатель, драматург, педагог, психолог. Один из основоположников казахской прозы и драматургии. Автор романов «Ақбілек» и «Қартқожа».",
      kz: "Жүсіпбек Аймауытов (1889–1931) — қазақ жазушысы, драматургі, педагог, психолог. Қазақ прозасы мен драматургиясының негізін қалаушылардың бірі. «Ақбілек» және «Қартқожа» романдарының авторы."
    },
    birthYear: 1889,
    deathYear: 1931,
    regionId: "pavlodar",
    coordinates: { lat: 52.30, lng: 76.95 },
    workIds: ["w4"],
    placeIds: [],
    status: "published",
    createdAt: "2024-01-03",
    updatedAt: "2024-01-17",
  },
  {
    id: "a4",
    name: { ru: "Олжас Сулейменов", kz: "Олжас Сүлейменов" },
    photo: "/images/placeholder-author.jpg",
    biography: {
      ru: "Олжас Омарович Сулейменов (род. 1936) — казахский поэт, писатель-литературовед, общественно-политический деятель, дипломат. Автор знаменитой книги «Аз и Я». Имеет творческие связи с Павлодарским регионом.",
      kz: "Олжас Омарұлы Сүлейменов (1936 ж.т.) — қазақ ақыны, әдебиеттанушы жазушы, қоғамдық-саяси қайраткер, дипломат. «Аз и Я» атты әйгілі кітаптың авторы. Павлодар өңірімен шығармашылық байланысы бар."
    },
    birthYear: 1936,
    regionId: "pavlodar",
    coordinates: { lat: 52.29, lng: 76.98 },
    workIds: ["w5"],
    placeIds: [],
    status: "published",
    createdAt: "2024-01-04",
    updatedAt: "2024-01-18",
  },
  {
    id: "a5",
    name: { ru: "Мұзафар Әлімбаев", kz: "Мұзафар Әлімбаев" },
    photo: "/images/placeholder-author.jpg",
    biography: {
      ru: "Музафар Алимбаев (1923–2017) — казахский поэт, переводчик, литературный критик. Народный писатель Казахстана. Родился в Павлодарской области.",
      kz: "Мұзафар Әлімбаев (1923–2017) — қазақ ақыны, аудармашы, әдеби сыншы. Қазақстанның халық жазушысы. Павлодар облысында туған."
    },
    birthYear: 1923,
    deathYear: 2017,
    regionId: "pavlodarskiy",
    coordinates: { lat: 52.32, lng: 76.87 },
    workIds: [],
    placeIds: ["p3"],
    status: "published",
    createdAt: "2024-01-05",
    updatedAt: "2024-01-19",
  },
  {
    id: "a6",
    name: { ru: "Бекет Карашин", kz: "Бекет Қарашин" },
    photo: "/images/placeholder-author.jpg",
    biography: {
      ru: "Бекет Карашин — павлодарский краевед, исследователь истории и культуры Павлодарского Прииртышья. Автор множества книг и публикаций о регионе.",
      kz: "Бекет Қарашин — павлодарлық өлкетанушы, Ертістің Павлодар өңірінің тарихы мен мәдениетін зерттеуші. Өңір туралы көптеген кітаптар мен жарияланымдардың авторы."
    },
    regionId: "pavlodar",
    coordinates: { lat: 52.28, lng: 76.96 },
    workIds: [],
    placeIds: [],
    status: "published",
    createdAt: "2024-01-06",
    updatedAt: "2024-01-20",
  },
]

export const works: Work[] = [
  {
    id: "w1",
    title: { ru: "Қамар сұлу", kz: "Қамар сұлу" },
    authorId: "a1",
    description: {
      ru: "Роман в стихах «Қамар сұлу» — одно из главных произведений Султанмахмута Торайгырова, написанное в 1914 году.",
      kz: "«Қамар сұлу» өлең романы — Сұлтанмахмұт Торайғыровтың 1914 жылы жазылған басты шығармаларының бірі."
    },
    year: 1914,
    regionId: "bayanaul",
    coordinates: { lat: 50.79, lng: 75.70 },
    status: "published",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-15",
  },
  {
    id: "w2",
    title: { ru: "Кедейдің тағдыры", kz: "Кедейдің тағдыры" },
    authorId: "a1",
    description: {
      ru: "Поэма о судьбе бедняка, отражающая социальные проблемы казахского общества начала XX века.",
      kz: "Кедейдің тағдыры туралы поэма, XX ғасыр басындағы қазақ қоғамының әлеуметтік мәселелерін көрсетеді."
    },
    year: 1918,
    regionId: "bayanaul",
    status: "published",
    createdAt: "2024-01-02",
    updatedAt: "2024-01-16",
  },
  {
    id: "w3",
    title: { ru: "Песнь о гибели казачьего войска", kz: "Казак әскерінің құлауы туралы жыр" },
    authorId: "a2",
    description: {
      ru: "Одна из значительных поэм Павла Васильева, посвящённая истории Прииртышья и казачества.",
      kz: "Павел Васильевтің Ертістің жағалауы мен казактар тарихына арналған маңызды поэмаларының бірі."
    },
    year: 1932,
    regionId: "pavlodar",
    coordinates: { lat: 52.29, lng: 76.97 },
    status: "published",
    createdAt: "2024-01-03",
    updatedAt: "2024-01-17",
  },
  {
    id: "w4",
    title: { ru: "Ақбілек", kz: "Ақбілек" },
    authorId: "a3",
    description: {
      ru: "Роман «Ақбілек» — первый казахский роман, написанный Жусипбеком Аймауытовым в 1928 году.",
      kz: "«Ақбілек» романы — 1928 жылы Жүсіпбек Аймауытов жазған алғашқы қазақ романы."
    },
    year: 1928,
    regionId: "pavlodar",
    status: "published",
    createdAt: "2024-01-04",
    updatedAt: "2024-01-18",
  },
  {
    id: "w5",
    title: { ru: "Аз и Я", kz: "Аз и Я" },
    authorId: "a4",
    description: {
      ru: "Книга-исследование Олжаса Сулейменова «Аз и Я» (1975) — фундаментальный труд о тюркских элементах в «Слове о полку Игореве».",
      kz: "Олжас Сүлейменовтің «Аз и Я» (1975) зерттеу кітабы — «Игорь жасағы туралы сөздегі» түркі элементтері туралы іргелі еңбек."
    },
    year: 1975,
    regionId: "pavlodar",
    status: "published",
    createdAt: "2024-01-05",
    updatedAt: "2024-01-19",
  },
]

export const places: Place[] = [
  {
    id: "p1",
    name: { ru: "Музей С.М. Торайгырова", kz: "С.М. Торайғыров мұражайы" },
    image: "/images/placeholder-place.jpg",
    description: {
      ru: "Мемориальный музей Султанмахмута Торайгырова в Баянаульском районе. Здесь представлены личные вещи, рукописи и документы поэта.",
      kz: "Баянауыл ауданындағы Сұлтанмахмұт Торайғыровтың мемориалдық мұражайы. Мұнда ақынның жеке заттары, қолжазбалары мен құжаттары ұсынылған."
    },
    placeType: "museum",
    regionId: "bayanaul",
    coordinates: { lat: 50.7930, lng: 75.6985 },
    authorIds: ["a1"],
    workIds: ["w1"],
    status: "published",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-15",
  },
  {
    id: "p2",
    name: { ru: "Памятник Павлу Васильеву", kz: "Павел Васильевке ескерткіш" },
    image: "/images/placeholder-place.jpg",
    description: {
      ru: "Памятник русскому поэту Павлу Васильеву, установленный в центре города Павлодара.",
      kz: "Павлодар қаласының орталығында орнатылған орыс ақыны Павел Васильевке арналған ескерткіш."
    },
    placeType: "monument",
    regionId: "pavlodar",
    coordinates: { lat: 52.2850, lng: 76.9580 },
    authorIds: ["a2"],
    workIds: [],
    status: "published",
    createdAt: "2024-01-02",
    updatedAt: "2024-01-16",
  },
  {
    id: "p3",
    name: { ru: "Областная библиотека им. С.М. Торайгырова", kz: "С.М. Торайғыров атындағы облыстық кітапхана" },
    image: "/images/placeholder-place.jpg",
    description: {
      ru: "Павлодарская областная универсальная научная библиотека имени С.М. Торайгырова — крупнейшая библиотека региона, центр литературного наследия Прииртышья.",
      kz: "С.М. Торайғыров атындағы Павлодар облыстық әмбебап ғылыми кітапхана — өңірдің ең ірі кітапханасы, Ертістің әдеби мұрасының орталығы."
    },
    placeType: "other",
    regionId: "pavlodar",
    coordinates: { lat: 52.2900, lng: 76.9550 },
    authorIds: ["a1", "a5"],
    workIds: [],
    status: "published",
    createdAt: "2024-01-03",
    updatedAt: "2024-01-17",
  },
  {
    id: "p4",
    name: { ru: "Дом-музей Д. Багаева", kz: "Д. Бағаев үй-мұражайы" },
    image: "/images/placeholder-place.jpg",
    description: {
      ru: "Мемориальный дом-музей фотографа Дмитрия Багаева в Павлодаре. Здесь хранятся уникальные фотографии, связанные с литературной историей региона.",
      kz: "Павлодардағы фотограф Дмитрий Бағаевтің мемориалдық үй-мұражайы. Мұнда өңірдің әдеби тарихымен байланысты бірегей фотосуреттер сақталған."
    },
    placeType: "museum",
    regionId: "pavlodar",
    coordinates: { lat: 52.2830, lng: 76.9620 },
    authorIds: [],
    workIds: [],
    status: "published",
    createdAt: "2024-01-04",
    updatedAt: "2024-01-18",
  },
  {
    id: "p5",
    name: { ru: "Парк культуры «Ертіс» в Павлодаре", kz: "Павлодардағы «Ертіс» мәдениет саябағы" },
    image: "/images/placeholder-place.jpg",
    description: {
      ru: "Парк культуры и отдыха с литературными скульптурами и памятными знаками писателям и поэтам Прииртышья.",
      kz: "Ертістің жазушылары мен ақындарына арналған әдеби мүсіндер мен ескерткіш белгілері бар мәдениет және демалыс саябағы."
    },
    placeType: "park",
    regionId: "pavlodar",
    coordinates: { lat: 52.2950, lng: 76.9400 },
    authorIds: ["a2", "a4"],
    workIds: [],
    status: "published",
    createdAt: "2024-01-05",
    updatedAt: "2024-01-19",
  },
]

export const users: User[] = [
  { id: "u1", name: "Админ", email: "admin@library.kz", role: "admin", createdAt: "2024-01-01", lastLogin: "2024-03-20" },
  { id: "u2", name: "Редактор", email: "editor@library.kz", role: "editor", createdAt: "2024-02-01", lastLogin: "2024-03-19" },
]

export const siteStats: SiteStats = {
  totalAuthors: authors.length,
  totalWorks: works.length,
  totalPlaces: places.length,
  totalVisits: 12450,
  visitsByMonth: [
    { month: "Янв", visits: 1200 },
    { month: "Фев", visits: 1450 },
    { month: "Мар", visits: 1680 },
    { month: "Апр", visits: 1320 },
    { month: "Май", visits: 1100 },
    { month: "Июн", visits: 980 },
    { month: "Июл", visits: 1050 },
    { month: "Авг", visits: 1150 },
    { month: "Сен", visits: 1420 },
    { month: "Окт", visits: 1580 },
    { month: "Ноя", visits: 1720 },
    { month: "Дек", visits: 1300 },
  ],
}

export function getAllMapMarkers(): MapMarker[] {
  const markers: MapMarker[] = []

  for (const author of authors) {
    if (author.coordinates && author.status === "published") {
      markers.push({
        id: `author-${author.id}`,
        type: "author",
        name: author.name,
        coordinates: author.coordinates,
        regionId: author.regionId,
        entityId: author.id,
      })
    }
  }

  for (const work of works) {
    if (work.coordinates && work.status === "published") {
      markers.push({
        id: `work-${work.id}`,
        type: "work",
        name: work.title,
        coordinates: work.coordinates,
        regionId: work.regionId || "",
        entityId: work.id,
      })
    }
  }

  for (const place of places) {
    if (place.coordinates && place.status === "published") {
      markers.push({
        id: `place-${place.id}`,
        type: "place",
        name: place.name,
        coordinates: place.coordinates,
        regionId: place.regionId,
        entityId: place.id,
      })
    }
  }

  return markers
}

export function getAuthorById(id: string): Author | undefined {
  return authors.find((a) => a.id === id)
}

export function getWorkById(id: string): Work | undefined {
  return works.find((w) => w.id === id)
}

export function getPlaceById(id: string): Place | undefined {
  return places.find((p) => p.id === id)
}

export function getRegionById(id: string): Region | undefined {
  return regions.find((r) => r.id === id)
}

export function getRegionBySlug(slug: string): Region | undefined {
  return regions.find((r) => r.slug === slug)
}

export function getAuthorsByRegion(regionId: string): Author[] {
  return authors.filter((a) => a.regionId === regionId && a.status === "published")
}

export function getWorksByAuthor(authorId: string): Work[] {
  return works.filter((w) => w.authorId === authorId && w.status === "published")
}

export function getPlacesByRegion(regionId: string): Place[] {
  return places.filter((p) => p.regionId === regionId && p.status === "published")
}
