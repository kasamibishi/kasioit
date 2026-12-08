/*
 * Loaded synchronously in <head>: resolves language and service track before first paint.
 * Every entry is [en, sq, mk], so a missing translation is visible at a glance.
 * {price}, {service} and {recurring} are filled in by app.js.
 */
window.Kasio = (() => {
  "use strict";

  const LANGS = ["en", "sq", "mk"];
  const STORAGE_KEY = "kasio.lang";
  const TRACK_BY_HASH = { "#pc-service": "pc", "#qr-menus": "qr" };

  const STRINGS = {
    "meta.title": [
      "Kasio IT | PC service and QR menus in Skopje",
      "Kasio IT | Servis kompjuterësh dhe meny QR në Shkup",
      "Kasio IT | Сервис за компјутери и QR менија во Скопје",
    ],
    "meta.description": [
      "PC and laptop service, and QR menus for businesses in Skopje. Message us on WhatsApp.",
      "Servis për PC dhe laptopë, dhe meny QR për biznese në Shkup. Na shkruani në WhatsApp.",
      "Сервис за компјутери и лаптопи и QR менија за бизниси во Скопје. Пишете ни на WhatsApp.",
    ],

    "a11y.skip": ["Skip to content", "Kalo te përmbajtja", "Прескокни до содржината"],
    "a11y.language": ["Language", "Gjuha", "Јазик"],
    "a11y.tabs": ["Services", "Shërbimet", "Услуги"],

    "nav.tab.pc": ["PC & Laptop Service", "Servis PC dhe laptopi", "Сервис за компјутери и лаптопи"],
    "nav.tab.qr": ["QR Menus & Web Apps", "Meny QR dhe aplikacione web", "QR менија и веб апликации"],

    "common.whatsapp": ["Message on WhatsApp", "Shkruani në WhatsApp", "Пишете на WhatsApp"],
    "common.ask": ["Ask", "Pyetni", "Прашајте"],
    "common.currency": ["MKD", "MKD", "ден."],
    "common.steps": ["How it works", "Si funksionon", "Како функционира"],

    "pc.hero.title": [
      "PC and laptop service in Skopje. Pay after you test it.",
      "Servis për PC dhe laptopë në Shkup. Paguani pasi ta provoni.",
      "Сервис за компјутери и лаптопи во Скопје. Плаќате откако ќе испробате.",
    ],
    "pc.hero.lead": [
      "Cleaning, fresh thermal paste, Windows and Office setup. You get the price before we start.",
      "Pastrim, pastë termike e re, instalim i Windows dhe Office. Çmimin e dini para se të fillojmë.",
      "Чистење, нова термална паста, инсталација на Windows и Office. Цената ја дознавате пред да почнеме.",
    ],

    "pc.terms.upfront.label": ["Upfront", "Paradhënie", "Однапред"],
    "pc.terms.upfront.value": ["{price}", "{price}", "{price}"],
    "pc.terms.payment.label": ["Payment", "Pagesa", "Плаќање"],
    "pc.terms.payment.value": [
      "Only after you test the result",
      "Vetëm pasi ta provoni rezultatin",
      "Само откако ќе го испробате резултатот",
    ],
    "pc.terms.turnaround.label": ["Turnaround", "Afati", "Рок"],
    "pc.terms.turnaround.value": ["Standard 24 hours", "Zakonisht 24 orë", "Стандардно 24 часа"],
    "pc.terms.diagnosis.label": ["Diagnosis", "Diagnoza", "Дијагноза"],
    "pc.terms.diagnosis.value": ["Honest, before any work", "E sinqertë, para çdo pune", "Искрена, пред секоја работа"],
    "pc.terms.area.label": ["Location", "Vendi", "Локација"],
    "pc.terms.area.value": ["Skopje", "Shkup", "Скопје"],
    "pc.terms.data.label": ["Your files", "Të dhënat tuaja", "Вашите датотеки"],
    "pc.terms.data.value": [
      "Tell us what to keep before any reinstall",
      "Na tregoni çka të ruajmë para riinstalimit",
      "Кажете ни што да зачуваме пред преинсталација",
    ],

    "pc.price.title": ["Prices", "Çmimet", "Цени"],
    "pc.price.laptop.name": [
      "Laptop deep clean and repaste",
      "Pastrim i thellë i laptopit dhe pastë termike",
      "Длабинско чистење на лаптоп и нова паста",
    ],
    "pc.price.desktop.name": [
      "PC deep clean and repaste",
      "Pastrim i thellë i PC-së dhe pastë termike",
      "Длабинско чистење на компјутер и нова паста",
    ],
    "pc.price.clean.desc": [
      "Deep dust removal and fresh thermal paste.",
      "Heqje e plotë e pluhurit dhe pastë termike e re.",
      "Темелно отстранување прашина и нова термална паста.",
    ],
    "pc.price.clean.addon": [
      "With a Windows install: +{price}",
      "Me instalim të Windows: +{price}",
      "Со инсталација на Windows: +{price}",
    ],
    "pc.price.os.name": [
      "Clean OS setup and tuning",
      "Instalim i pastër i sistemit dhe optimizim",
      "Чиста инсталација и оптимизација",
    ],
    "pc.price.os.desc": [
      "Clean Windows 11 install, drivers and speed tuning. Windows 10 for older hardware.",
      "Instalim i pastër i Windows 11, drajverë dhe përshpejtim. Windows 10 për pajisje më të vjetra.",
      "Чиста инсталација на Windows 11, драјвери и забрзување. Windows 10 за постар хардвер.",
    ],
    "pc.price.office.name": ["Office setup", "Instalimi i Office", "Инсталација на Office"],
    "pc.price.office.desc": [
      "Office installed and ready to use.",
      "Office i instaluar dhe gati për punë.",
      "Инсталиран Office, подготвен за работа.",
    ],
    "pc.price.bundle.name": ["Windows + Office bundle", "Paketa Windows + Office", "Пакет Windows + Office"],
    "pc.price.bundle.desc": ["Both set up together.", "Të dyja instalohen bashkë.", "Двете инсталирани заедно."],
    "pc.price.licence": [
      "Windows and Office licences are not included.",
      "Licencat për Windows dhe Office nuk përfshihen.",
      "Лиценците за Windows и Office не се вклучени.",
    ],

    "pc.steps.1.title": ["Message the model and issue", "Dërgoni modelin dhe problemin", "Пратете модел и проблем"],
    "pc.steps.1.body": [
      "Reach out on WhatsApp or Instagram DM.",
      "Na shkruani në WhatsApp ose në Instagram DM.",
      "Пишете ни на WhatsApp или Instagram DM.",
    ],
    "pc.steps.2.title": ["Get a clear quote", "Merrni një ofertë të qartë", "Добијте јасна понуда"],
    "pc.steps.2.body": [
      "An estimate in MKD and EUR before we start.",
      "Vlerësim në denarë dhe euro para se të fillojmë.",
      "Проценка во денари и евра пред да почнеме.",
    ],
    "pc.steps.3.title": ["Drop off in Skopje", "Dorëzojeni në Shkup", "Донесете го во Скопје"],
    "pc.steps.3.body": [
      "We send the exact location after booking.",
      "Lokacionin e saktë e dërgojmë pas rezervimit.",
      "Точната локација ја праќаме по закажувањето.",
    ],
    "pc.steps.4.title": [
      "Test and pay on pickup",
      "Provojeni dhe paguani kur ta merrni",
      "Тестирајте и платете при преземање",
    ],
    "pc.steps.4.body": ["Standard turnaround is 24 hours.", "Afati i zakonshëm është 24 orë.", "Стандардниот рок е 24 часа."],

    "qr.hero.title": [
      "A QR menu your guests open in seconds.",
      "Meny QR që mysafirët e hapin për pak sekonda.",
      "QR мени што гостите го отвораат за неколку секунди.",
    ],
    "qr.hero.lead": [
      "Mobile menus and web catalogs for cafés and local businesses in Skopje. Send us your menu and see a free live demo.",
      "Meny për celular dhe katalogë web për kafene dhe biznese lokale në Shkup. Na dërgoni menynë dhe shihni një demo falas.",
      "Мобилни менија и веб каталози за кафулиња и локални бизниси во Скопје. Пратете ни го менито и погледнете бесплатно демо.",
    ],

    "qr.terms.launch.label": ["Launch", "Publikimi", "Пуштање"],
    "qr.terms.launch.value": ["48 hours", "48 orë", "48 часа"],
    "qr.terms.demo.label": ["Demo", "Demo", "Демо"],
    "qr.terms.demo.value": ["Free live demo", "Demo funksionale falas", "Бесплатно демо во живо"],
    "qr.terms.loading.label": ["Speed", "Shpejtësia", "Брзина"],
    "qr.terms.loading.value": ["Instant mobile loading", "Hapet menjëherë në celular", "Се вчитува веднаш на мобилен"],
    "qr.terms.app.label": ["App", "Aplikacion", "Апликација"],
    "qr.terms.app.value": ["No app needed", "Nuk nevojitet", "Не е потребна"],
    "qr.terms.audience.label": ["Made for", "Për", "Наменето за"],
    "qr.terms.audience.value": [
      "Skopje cafés and businesses",
      "Kafene dhe biznese në Shkup",
      "Кафулиња и бизниси во Скопје",
    ],

    "qr.price.title": ["Plans", "Planet", "Планови"],
    "qr.price.annual.name": ["Annual all-in", "Plani vjetor me gjithçka", "Годишен пакет со сè вклучено"],
    "qr.price.annual.badge": ["Best value", "Më i leverdishëm", "Најисплатливо"],
    "qr.price.annual.desc": [
      "Year 1: custom mobile menu, QR codes and 12 months of hosting.",
      "Viti i parë: meny e personalizuar për celular, kode QR dhe 12 muaj hosting.",
      "Прва година: мобилно мени по мерка, QR кодови и 12 месеци хостинг.",
    ],
    "qr.price.annual.note": ["Renews at {price} per year.", "Rinovimi: {price} në vit.", "Обновување: {price} годишно."],
    "qr.price.monthly.name": ["Monthly flexible plan", "Plani fleksibil mujor", "Флексибилен месечен план"],
    "qr.price.monthly.desc": [
      "One-time setup, then hosting and updates every month.",
      "Pagesë fillestare, pastaj hosting dhe përditësime çdo muaj.",
      "Еднократно поставување, потоа хостинг и измени секој месец.",
    ],
    "qr.price.monthly.setup": ["one-time setup", "pagesë fillestare", "еднократно поставување"],
    "qr.price.monthly.note": ["Then {price} per month.", "Pastaj {price} në muaj.", "Потоа {price} месечно."],
    "qr.price.custom.name": [
      "Custom web catalogs and sites",
      "Katalogë dhe faqe web me porosi",
      "Веб каталози и страници по нарачка",
    ],
    "qr.price.custom.desc": [
      "Fast mobile-first catalogs and web apps for local brands.",
      "Katalogë dhe aplikacione web të shpejta për celular, për brende lokale.",
      "Брзи каталози и веб апликации за мобилен, за локални брендови.",
    ],
    "qr.price.custom.price": ["Custom quote", "Ofertë me porosi", "Понуда по барање"],

    "qr.steps.1.title": ["Send your menu and logo", "Dërgoni menynë dhe logon", "Пратете мени и лого"],
    "qr.steps.1.body": [
      "Photos, a PDF or a price list on WhatsApp.",
      "Fotografi, PDF ose listë çmimesh në WhatsApp.",
      "Фотографии, PDF или ценовник на WhatsApp.",
    ],
    "qr.steps.2.title": ["Test it live on your phone", "Provojeni në telefonin tuaj", "Тестирајте на вашиот телефон"],
    "qr.steps.2.body": [
      "Review the real mobile menu before launch.",
      "Shikoni menynë reale në celular para publikimit.",
      "Прегледајте го вистинското мени пред пуштање.",
    ],
    "qr.steps.3.title": ["Get print-ready QR codes", "Merrni kodet QR gati për shtyp", "Добијте QR кодови за печатење"],
    "qr.steps.3.body": [
      "Custom QR files for tables and stands.",
      "Skedarë QR të personalizuar për tavolina dhe stenda.",
      "QR фајлови по мерка за маси и сталци.",
    ],
    "qr.steps.4.title": ["Update whenever you need", "Ndryshime kur t’ju duhen", "Измени кога ќе ви затребаат"],
    "qr.steps.4.body": [
      "Message us to change items or prices.",
      "Na shkruani për të ndryshuar artikuj ose çmime.",
      "Пишете ни за промена на производи или цени.",
    ],

    "qr.projects.title": ["Live work", "Projekte online", "Проекти во живо"],
    "qr.projects.tosca.desc": [
      "Custom trilingual perfume catalog with WhatsApp checkout.",
      "Katalog parfumesh në tri gjuhë, me porosi përmes WhatsApp.",
      "Тријазичен каталог за парфеми со нарачка преку WhatsApp.",
    ],
    "qr.projects.tosca.alt": [
      "Screenshot of the Tosca Parfume catalog",
      "Pamje nga katalogu Tosca Parfume",
      "Приказ од каталогот на Tosca Parfume",
    ],
    "qr.projects.tosca.link": ["Visit toscaparfume.com", "Vizitoni toscaparfume.com", "Посетете toscaparfume.com"],
    "qr.projects.burger.desc": [
      "Demo project, built for phones: a fast QR menu that opens on scan, with no PDF and no app.",
      "Projekt demo për telefon: meny QR e shpejtë që hapet me skanim, pa PDF dhe pa aplikacion.",
      "Демо проект за телефон: брзо QR мени што се отвора со скенирање, без PDF и без апликација.",
    ],
    "qr.projects.burger.alt": [
      "Screenshot of the Burger Zone demo menu",
      "Pamje nga menyja demo Burger Zone",
      "Приказ од демо менито Burger Zone",
    ],
    "qr.projects.burger.link": ["Open the demo menu", "Hapni menynë demo", "Отворете го демо менито"],

    "contact.title": ["Message Kasio IT", "Shkruani Kasio IT", "Пишете на Kasio IT"],
    "contact.body": [
      "Use WhatsApp, Viber or Instagram, whichever you already have.",
      "Përdorni WhatsApp, Viber ose Instagram, cilindo që keni.",
      "Користете WhatsApp, Viber или Instagram, што веќе имате.",
    ],
    "footer.location": ["Kasio IT, Skopje", "Kasio IT, Shkup", "Kasio IT, Скопје"],

    "wa.general.pc": [
      "Hi Kasio IT, I need help with my PC or laptop.\nModel: \nIssue: ",
      "Përshëndetje Kasio IT, kam nevojë për ndihmë me PC-në ose laptopin.\nModeli: \nProblemi: ",
      "Здраво Kasio IT, ми треба помош со компјутер или лаптоп.\nМодел: \nПроблем: ",
    ],
    "wa.general.qr": [
      "Hi Kasio IT, I'm interested in a QR menu or website.\nBusiness name: ",
      "Përshëndetje Kasio IT, më intereson një meny QR ose faqe web.\nEmri i biznesit: ",
      "Здраво Kasio IT, ме интересира QR мени или веб страница.\nИме на бизнисот: ",
    ],
    "wa.pc": [
      "Hi Kasio IT, I'm interested in: {service} ({price}).\nDevice model: ",
      "Përshëndetje Kasio IT, më intereson: {service} ({price}).\nModeli i pajisjes: ",
      "Здраво Kasio IT, ме интересира: {service} ({price}).\nМодел на уредот: ",
    ],
    "wa.qr": [
      "Hi Kasio IT, I'm interested in: {service} ({price}).\nBusiness name: ",
      "Përshëndetje Kasio IT, më intereson: {service} ({price}).\nEmri i biznesit: ",
      "Здраво Kasio IT, ме интересира: {service} ({price}).\nИме на бизнисот: ",
    ],
    "wa.monthly": [
      "Hi Kasio IT, I'm interested in: {service} ({price} setup, then {recurring} per month).\nBusiness name: ",
      "Përshëndetje Kasio IT, më intereson: {service} ({price} fillimisht, pastaj {recurring} në muaj).\nEmri i biznesit: ",
      "Здраво Kasio IT, ме интересира: {service} ({price} поставување, потоа {recurring} месечно).\nИме на бизнисот: ",
    ],
    "wa.quote": [
      "Hi Kasio IT, I'd like a quote for: {service}.\nBusiness name: ",
      "Përshëndetje Kasio IT, dua një ofertë për: {service}.\nEmri i biznesit: ",
      "Здраво Kasio IT, сакам понуда за: {service}.\nИме на бизнисот: ",
    ],
  };

  // Storage throws in some private modes and in-app browsers.
  const readStored = () => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  };

  const storeLang = (lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* The choice then lasts for this page view only. */
    }
  };

  const t = (lang, key) =>
    Object.prototype.hasOwnProperty.call(STRINGS, key) ? STRINGS[key][LANGS.indexOf(lang)] : undefined;

  const trackFromHash = () => TRACK_BY_HASH[window.location.hash] || null;

  // Precedence: ?lang= , then the stored choice, then English.
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  const lang = [fromUrl, readStored()].find((value) => LANGS.includes(value)) || "en";
  if (LANGS.includes(fromUrl)) storeLang(fromUrl);

  const root = document.documentElement;
  root.lang = lang;
  root.dataset.track = trackFromHash() || "pc";
  root.classList.add("js");

  return Object.freeze({ LANGS, t, storeLang, trackFromHash });
})();
