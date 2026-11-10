import copy from './attractions-copy.json';

export const attractionLocales = ['es', 'en', 'fr', 'zh-Hant'] as const;
export type AttractionLocale = typeof attractionLocales[number];
export type Attraction = {
  slug: string; title: string; description: string; tagline: string; intro: string;
  tips: string[]; highlights: {title: string; text: string}[];
  facts: {label: string; value: string}[]; hours: string; admission: string; transport: string;
  history: {title: string; text: string}[]; route: string[]; notices: string[];
  photos: string[]; stay: string; faqs: {question: string; answer: string}[];
  sources: {label: string; url: string}[]; address: string; mapQuery: string;
};
export const attractions = copy as Record<AttractionLocale, Attraction[]>;
export const checkedDate = '2026-11-10';
export function isAttractionLocale(value: string): value is AttractionLocale {
  return attractionLocales.some(locale => locale === value);
}
export const attractionLabels = {
  es: {home: 'Volver al puerto', nearby: 'Patrimonio y museos cerca del puerto', intro: 'Elige una visita con identidad propia: la entrada renacentista de Dalt Vila, el arte contemporáneo o la historia funeraria de la antigua Eivissa.', open: 'Explorar la visita', tips: 'Antes de salir', highlights: 'Qué ver', about: 'Una visita con historia', facts: 'Información básica', hours: 'Horarios', admission: 'Entradas y acceso', transport: 'Cómo llegar desde el puerto', history: 'Descubre su valor cultural', route: 'Recorrido recomendado', notices: 'Consejos para la visita', photos: 'Fotografía', stay: 'Dónde alojarse para esta visita', faq: 'Preguntas frecuentes', map: 'Ubicación y mapa', mapLink: 'Abrir ubicación en Google Maps', sources: 'Fuentes y revisión editorial', editorial: 'Información revisada por la redacción de Ibiza Harbour', related: 'Combina tu visita', contents: 'En esta guía'},
  en: {home: 'Back to the harbour', nearby: 'Heritage and museums near the harbour', intro: 'Choose a visit with its own story: the Renaissance entrance to Dalt Vila, contemporary art or the burial traditions of ancient Eivissa.', open: 'Explore the visit', tips: 'Before you go', highlights: 'What to see', about: 'A visit with history', facts: 'Basic information', hours: 'Opening hours', admission: 'Admission and access', transport: 'Getting here from the harbour', history: 'Discover its cultural value', route: 'Suggested visitor route', notices: 'Visitor advice', photos: 'Photography', stay: 'Where to stay for this visit', faq: 'Frequently asked questions', map: 'Location and map', mapLink: 'Open location in Google Maps', sources: 'Sources and editorial review', editorial: 'Information reviewed by the Ibiza Harbour editorial team', related: 'Combine your visit', contents: 'In this guide'},
  fr: {home: 'Retour au port', nearby: 'Patrimoine et musées près du port', intro: 'Choisissez une visite à part entière : la porte Renaissance de Dalt Vila, l’art contemporain ou les traditions funéraires de l’ancienne Eivissa.', open: 'Préparer la visite', tips: 'Avant de partir', highlights: 'À découvrir', about: 'Une visite chargée d’histoire', facts: 'Informations pratiques', hours: 'Horaires', admission: 'Billets et accès', transport: 'Venir depuis le port', history: 'Découvrir sa valeur culturelle', route: 'Parcours conseillé', notices: 'Conseils de visite', photos: 'Photographie', stay: 'Où séjourner pour cette visite', faq: 'Questions fréquentes', map: 'Adresse et carte', mapLink: 'Ouvrir dans Google Maps', sources: 'Sources et révision éditoriale', editorial: 'Informations vérifiées par la rédaction d’Ibiza Harbour', related: 'Compléter votre visite', contents: 'Dans ce guide'},
  'zh-Hant': {home: '返回伊比薩港', nearby: '港口周邊的文化景點與博物館', intro: '從文藝復興城門、當代藝術到古代墓葬文化，選擇一處值得專程停留的景點，安排更有內容的港口行程。', open: '規劃參觀', tips: '出發前先看', highlights: '參觀亮點', about: '認識這處景點', facts: '基本資料', hours: '開放安排', admission: '門票與入場', transport: '從港口怎麼走', history: '文化與歷史', route: '建議參觀順序', notices: '參觀提醒', photos: '拍照建議', stay: '住宿區域選擇', faq: '常見問題', map: '地址與地圖', mapLink: '在 Google Maps 開啟位置', sources: '資料來源與編輯覆核', editorial: '資料由 Ibiza Harbour 編輯團隊覆核', related: '搭配周邊行程', contents: '本頁導覽'}
};
