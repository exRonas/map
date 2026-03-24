import type { Language } from "@/lib/types"

export const translations: Record<Language, Record<string, string>> = {
  ru: {
    // Site
    "site.title": "Литературная карта",
    "site.fullTitle": "Литературная карта Павлодарского Прииртышья",
    "site.subtitle": "Областная библиотека им. С.М. Торайгырова",
    "site.description": "Интерактивная карта литературного наследия Павлодарского Прииртышья — авторы, произведения и памятные места региона",

    // Navigation
    "nav.home": "Главная",
    "nav.about": "О проекте",
    "nav.authors": "Персоналии",
    "nav.localHistorians": "Краеведы области",
    "nav.youngCreativity": "Творчество молодых",
    "nav.writersUnion": "Союз писателей Казахстана",
    "nav.literaryAssociations": "Литературные объединения",
    "nav.places": "Памятные места",
    "nav.sitemap": "Карта сайта",
    "nav.aboutRegion": "О Павлодарской области",
    "nav.geoIndex": "Географический указатель",
    "nav.map": "Карта",
    "nav.works": "Произведения",
    "nav.catalog": "Каталог",
    "nav.menu": "Меню",

    // Accessibility
    "accessibility": "Доступность",

    // Hero
    "hero.title": "Литературная карта Павлодарского Прииртышья",
    "hero.description": "Откройте литературное наследие Павлодарского региона — познакомьтесь с авторами, их произведениями и памятными местами на интерактивной карте.",
    "hero.exploreMap": "Открыть карту",
    "hero.browseCatalog": "Каталог авторов",

    // Search
    "search.placeholder": "Поиск по имени автора, произведению или месту...",
    "search.button": "Найти",
    "search.results": "Результаты поиска",
    "search.noResults": "Ничего не найдено",
    "search.showOnMap": "Показать на карте",

    // Filters
    "filter.all": "Все",
    "filter.authors": "Авторы",
    "filter.works": "Произведения",
    "filter.places": "Места",
    "filter.byRegion": "По району",
    "filter.byType": "По типу",
    "filter.allRegions": "Все районы",
    "filter.allTypes": "Все типы",
    "filter.apply": "Применить",
    "filter.reset": "Сбросить",

    // Map
    "map.title": "Интерактивная карта",
    "map.legend": "Легенда",
    "map.legend.author": "Автор",
    "map.legend.work": "Произведение",
    "map.legend.place": "Памятное место",
    "map.zoomIn": "Приблизить",
    "map.zoomOut": "Отдалить",
    "map.loading": "Загрузка карты...",

    // Authors
    "authors.title": "Персоналии",
    "authors.subtitle": "Литературные деятели Павлодарского Прииртышья",
    "authors.biography": "Биография",
    "authors.works": "Произведения",
    "authors.relatedPlaces": "Связанные места",
    "authors.region": "Район",
    "authors.years": "Годы жизни",
    "authors.showOnMap": "Показать на карте",
    "authors.allAuthors": "Все авторы",

    // Works
    "works.title": "Произведения",
    "works.subtitle": "Литературные произведения авторов региона",
    "works.author": "Автор",
    "works.year": "Год",
    "works.description": "Описание",

    // Places
    "places.title": "Памятные места",
    "places.subtitle": "Литературные памятные места Павлодарского Прииртышья",
    "places.type": "Тип",
    "places.relatedAuthors": "Связанные авторы",
    "places.relatedWorks": "Связанные произведения",
    "places.monument": "Памятник",
    "places.landmark": "Памятник/монумент",
    "places.memorial": "Мемориал",
    "places.literary": "Литературное место",
    "places.nature": "Природный объект",
    "places.museum": "Музей",
    "places.house": "Дом",
    "places.street": "Улица",
    "places.park": "Парк",
    "places.other": "Другое",

    // About
    "about.title": "О проекте",
    "about.description": "«Литературная карта Павлодарского Прииртышья» — проект Павлодарской областной библиотеки имени С.М. Торайгырова, посвящённый литературному наследию региона.",
    "about.goal": "Цель проекта — собрать, систематизировать и представить информацию о литературных деятелях, их произведениях и памятных местах, связанных с литературой Павлодарского Прииртышья.",

    // Regions
    "regions.title": "Районы области",
    "regions.cities": "Города областного значения",

    // Recent / Featured
    "recent.title": "Избранные авторы",
    "recent.viewAll": "Смотреть все",

    // Stats
    "stats.authors": "Авторов",
    "stats.works": "Произведений",
    "stats.places": "Памятных мест",
    "stats.regions": "Районов",

    // Footer
    "footer.copyright": "Все права защищены",
    "footer.library": "Областная библиотека им. С.М. Торайгырова",
    "footer.address": "г. Павлодар, Павлодарская область, Казахстан",

    // Admin
    "admin.dashboard": "Панель управления",
    "admin.authors": "Авторы",
    "admin.works": "Произведения",
    "admin.places": "Места",
    "admin.statistics": "Статистика",
    "admin.users": "Пользователи",
    "admin.add": "Добавить",
    "admin.edit": "Редактировать",
    "admin.delete": "Удалить",
    "admin.save": "Сохранить",
    "admin.cancel": "Отмена",
    "admin.publish": "Опубликовать",
    "admin.unpublish": "Снять с публикации",
    "admin.status": "Статус",
    "admin.published": "Опубликовано",
    "admin.draft": "Черновик",
    "admin.archived": "В архиве",
    "admin.name": "Имя",
    "admin.title": "Название",
    "admin.actions": "Действия",
    "admin.backToSite": "Вернуться на сайт",
    "admin.totalAuthors": "Всего авторов",
    "admin.totalWorks": "Всего произведений",
    "admin.totalPlaces": "Всего мест",
    "admin.totalVisits": "Посещений",
    "admin.recentActivity": "Последняя активность",
    "admin.role": "Роль",
    "admin.administrator": "Администратор",
    "admin.editor": "Редактор",
    "admin.coordinates": "Координаты",
    "admin.latitude": "Широта",
    "admin.longitude": "Долгота",
    "admin.region": "Район",
    "admin.photo": "Фото",
    "admin.image": "Изображение",
    "admin.uploadImage": "Загрузить изображение",
    "admin.biography": "Биография",
    "admin.description": "Описание",
  },
  kz: {
    // Site
    "site.title": "Әдеби карта",
    "site.fullTitle": "Ертістің Павлодар өңірінің әдеби картасы",
    "site.subtitle": "С.М. Торайғыров атындағы облыстық кітапхана",
    "site.description": "Ертістің Павлодар өңірінің әдеби мұрасының интерактивті картасы — авторлар, шығармалар және өңірдің есте қаларлық орындары",

    // Navigation
    "nav.home": "Негізгі",
    "nav.about": "Жоба туралы",
    "nav.authors": "Есімдер тізімі",
    "nav.localHistorians": "Облыстың өлкетанушылары",
    "nav.youngCreativity": "Жастар шығармашылығы",
    "nav.writersUnion": "Қазақстан Жазушылар одағы",
    "nav.literaryAssociations": "Әдеби бірлестіктер",
    "nav.places": "Ескерткіш жерлер",
    "nav.sitemap": "Сайт картасы",
    "nav.aboutRegion": "Павлодар облысы туралы",
    "nav.geoIndex": "Географиялық көрсеткіш",
    "nav.map": "Карта",
    "nav.works": "Шығармалар",
    "nav.catalog": "Каталог",
    "nav.menu": "Мәзір",

    // Accessibility
    "accessibility": "Қолжетімділік",

    // Hero
    "hero.title": "Ертістің Павлодар өңірінің әдеби картасы",
    "hero.description": "Павлодар өңірінің әдеби мұрасын ашыңыз — авторлармен, олардың шығармаларымен және есте қаларлық орындармен интерактивті картада танысыңыз.",
    "hero.exploreMap": "Картаны ашу",
    "hero.browseCatalog": "Авторлар каталогы",

    // Search
    "search.placeholder": "Автор аты, шығарма немесе орын бойынша іздеу...",
    "search.button": "Табу",
    "search.results": "Іздеу нәтижелері",
    "search.noResults": "Ештеңе табылмады",
    "search.showOnMap": "Картада көрсету",

    // Filters
    "filter.all": "Барлығы",
    "filter.authors": "Авторлар",
    "filter.works": "Шығармалар",
    "filter.places": "Орындар",
    "filter.byRegion": "Аудан бойынша",
    "filter.byType": "Түрі бойынша",
    "filter.allRegions": "Барлық аудандар",
    "filter.allTypes": "Барлық түрлер",
    "filter.apply": "Қолдану",
    "filter.reset": "Қалпына келтіру",

    // Map
    "map.title": "Интерактивті карта",
    "map.legend": "Шартты белгілер",
    "map.legend.author": "Автор",
    "map.legend.work": "Шығарма",
    "map.legend.place": "Ескерткіш орын",
    "map.zoomIn": "Үлкейту",
    "map.zoomOut": "Кішірейту",
    "map.loading": "Карта жүктелуде...",

    // Authors
    "authors.title": "Есімдер тізімі",
    "authors.subtitle": "Ертістің Павлодар өңірінің әдеби қайраткерлері",
    "authors.biography": "Өмірбаян",
    "authors.works": "Шығармалар",
    "authors.relatedPlaces": "Байланысты орындар",
    "authors.region": "Аудан",
    "authors.years": "Өмір жылдары",
    "authors.showOnMap": "Картада көрсету",
    "authors.allAuthors": "Барлық авторлар",

    // Works
    "works.title": "Шығармалар",
    "works.subtitle": "Өңір авторларының әдеби шығармалары",
    "works.author": "Автор",
    "works.year": "Жыл",
    "works.description": "Сипаттама",

    // Places
    "places.title": "Ескерткіш жерлер",
    "places.subtitle": "Ертістің Павлодар өңірінің әдеби есте қаларлық орындары",
    "places.type": "Түрі",
    "places.relatedAuthors": "Байланысты авторлар",
    "places.relatedWorks": "Байланысты шығармалар",
    "places.monument": "Ескерткіш",
    "places.landmark": "Ескерткіш/монумент",
    "places.memorial": "Мемориал",
    "places.literary": "Әдеби орын",
    "places.nature": "Табиғи нысан",
    "places.museum": "Мұражай",
    "places.house": "Үй",
    "places.street": "Көше",
    "places.park": "Саябақ",
    "places.other": "Басқа",

    // About
    "about.title": "Жоба туралы",
    "about.description": "«Ертістің Павлодар өңірінің әдеби картасы» — С.М. Торайғыров атындағы Павлодар облыстық кітапханасының өңірдің әдеби мұрасына арналған жобасы.",
    "about.goal": "Жобаның мақсаты — Ертістің Павлодар өңірінің әдебиетіне байланысты әдеби қайраткерлер, олардың шығармалары және есте қаларлық орындар туралы ақпаратты жинау, жүйелеу және ұсыну.",

    // Regions
    "regions.title": "Облыс аудандары",
    "regions.cities": "Облыстық маңызы бар қалалар",

    // Recent / Featured
    "recent.title": "Таңдаулы авторлар",
    "recent.viewAll": "Барлығын көру",

    // Stats
    "stats.authors": "Авторлар",
    "stats.works": "Шығармалар",
    "stats.places": "Есте қаларлық орындар",
    "stats.regions": "Аудандар",

    // Footer
    "footer.copyright": "Барлық құқықтар қорғалған",
    "footer.library": "С.М. Торайғыров атындағы облыстық кітапхана",
    "footer.address": "Павлодар қ., Павлодар облысы, Қазақстан",

    // Admin
    "admin.dashboard": "Басқару панелі",
    "admin.authors": "Авторлар",
    "admin.works": "Шығармалар",
    "admin.places": "Орындар",
    "admin.statistics": "Статистика",
    "admin.users": "Пайдаланушылар",
    "admin.add": "Қосу",
    "admin.edit": "Өңдеу",
    "admin.delete": "Жою",
    "admin.save": "Сақтау",
    "admin.cancel": "Бас тарту",
    "admin.publish": "Жариялау",
    "admin.unpublish": "Жарияламау",
    "admin.status": "Күйі",
    "admin.published": "Жарияланған",
    "admin.draft": "Жоба",
    "admin.archived": "Мұрағатта",
    "admin.name": "Аты",
    "admin.title": "Атауы",
    "admin.actions": "Әрекеттер",
    "admin.backToSite": "Сайтқа оралу",
    "admin.totalAuthors": "Барлық авторлар",
    "admin.totalWorks": "Барлық шығармалар",
    "admin.totalPlaces": "Барлық орындар",
    "admin.totalVisits": "Кірушілер",
    "admin.recentActivity": "Соңғы белсенділік",
    "admin.role": "Рөл",
    "admin.administrator": "Әкімші",
    "admin.editor": "Редактор",
    "admin.coordinates": "Координаталар",
    "admin.latitude": "Ендік",
    "admin.longitude": "Бойлық",
    "admin.region": "Аудан",
    "admin.photo": "Фото",
    "admin.image": "Сурет",
    "admin.uploadImage": "Суретті жүктеу",
    "admin.biography": "Өмірбаян",
    "admin.description": "Сипаттама",
  },
}
