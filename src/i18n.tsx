import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Lang = 'en' | 'es' | 'fr' | 'ar';

type Dict = Record<string, string>;

type I18nContextValue = {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  t: (key: string) => string;
  setLang: (lang: Lang) => void;
};

const dicts: Record<Lang, Dict> = {
  en: {
    'brand.name': 'IFNI SUNSET',
    // Nav
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.rooms': 'Rooms',
    'nav.dining': 'Dining',
    'nav.activities': 'Activities',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.bookNow': 'Book Now',
    // Sections / CTAs
    'hero.title': 'Ifni Sunset Auberge',
    'hero.welcome': 'Welcome to Ifni Sunset',
    'cta.bookOnBooking': 'Book on Booking.com',
    'cta.discover': 'Discover',
    'aria.bookOnBooking': 'Book your stay on Booking.com',
    'contact.ariaLabel': 'Contact form',
    'contact.tagline': 'Have a question before booking? Send us a message or reserve directly for fastest response.',
    // Gallery
    'gallery.title': 'Gallery',
    'gallery.featured': 'Featured gallery image',
    'gallery.previous': 'Previous',
    'gallery.next': 'Next',
    'gallery.thumbnails': 'Gallery thumbnails',
    'gallery.goToImage': 'Go to image',
    // Rooms
    'rooms.title': 'Rooms & Suites',
    'rooms.subtitle': 'Comfortable private rooms and a social dorm. Clean linens, private bathrooms, terrace access and thoughtful amenities.',
    'rooms.feature.wifi': 'Wi‑Fi',
    'rooms.feature.privateBath': 'Private Bath',
    'rooms.feature.seaView': 'Sea View',
    'rooms.feature.sleeps2': 'Sleeps 2',
    'rooms.feature.sleeps3': 'Sleeps 3',
    // Footer
    'footer.contactLocation': 'Contact & Location',
    'footer.availability': 'Availability',
    'footer.bestRates': 'Best rates, flexible options, and personalized service.',
    'footer.reserveViaBooking': 'Reserve directly via Booking.com.',
    'footer.viewOnMaps': 'View on Google Maps',
    'footer.phone': 'Phone',
    'footer.email': 'Email',
    // Form
    'form.name': 'Your name',
    'form.email': 'Email',
    'form.message': 'Message',
    'form.message.placeholder': 'Dates, room preferences, questions…',
    'form.send': 'Send message',
    'form.openingEmail': 'Opening your email…',
    'form.openEmailAria': 'Open email app to send your message',
    'form.email.placeholder': 'you@example.com',
    // About
    'about.long': 'Perched close to the shoreline of Sidi Ifni, Ifni Sunset Auberge is a small, family-run guesthouse built around one simple idea: evenings that feel like a pause. Our rooms are designed for comfort — clean linens, private bathrooms and simple, thoughtful details — while common areas invite lingering: the terrace faces west for uninterrupted sunsets, the communal lounge welcomes conversation, and our restaurant serves seasonal local dishes.\n\nGuests come here for the sea, the light and the relaxed pace. Mornings may begin with a walk along the beach or a surf lesson; afternoons are for hammocks, reading and discovering the nearby markets; evenings are for warm dinners and the slow descent of the sun. Practical comforts — complimentary Wi‑Fi throughout the property, free parking, 24‑hour reception and airport transfers on request — keep the stay effortless. We welcome solo travelers, couples and groups who want an authentic coastal base to explore Sidi Ifni and the Guelmim‑Es Smara region.\n\nBook directly to secure the sunset terrace rooms or use our verified booking link. After you reserve, we’ll send arrival details including the property phone number and directions. We can advise on surf spots, guided walks and local experiences to tailor your stay.',
    'hero.blurb': 'Authentic coastal guesthouse in Sidi Ifni — terrace sunsets, calm, and care.',
    'amenities.wifi': 'Complimentary Wi‑Fi throughout the property',
    'amenities.parking': 'Free parking',
    'amenities.reception': '24‑hour reception',
    'amenities.transfers': 'Airport transfers on request',
    'amenities.dining': 'Sunset terrace dining and café',
    'amenities.experiences': 'Surf lessons, guided walks, local experiences',
    // Legal
    'legal.privacy.title': 'Privacy Policy',
    'legal.privacy.intro': 'We respect your privacy. This policy explains what data we collect and how we use it.',
    'legal.privacy.data': 'We collect only information you provide (name, email, message) to respond to your inquiries and manage reservations.',
    'legal.privacy.cookies': 'Basic site analytics and necessary cookies may be used to improve the experience.',
    'legal.privacy.contact': 'For privacy questions or requests, contact Ifnisunset@gmail.com.',
    'legal.terms.title': 'Terms of Service',
    'legal.terms.intro': 'By using this website and booking services, you agree to the terms below.',
    'legal.terms.booking': 'Reservations may be subject to confirmation, local regulations, and property policies. Please verify rates and availability.',
    'legal.terms.liability': 'We aim for accurate information but make no warranty; your use is at your own risk.',
    'legal.terms.contact': 'For any concerns about these terms, contact Ifnisunset@gmail.com.',
  },
  es: {
    'brand.name': 'IFNI SUNSET',
    'nav.home': 'Inicio',
    'nav.about': 'Acerca de',
    'nav.rooms': 'Habitaciones',
    'nav.dining': 'Restaurante',
    'nav.activities': 'Actividades',
    'nav.gallery': 'Galería',
    'nav.contact': 'Contacto',
    'nav.bookNow': 'Reservar',
    'hero.title': 'Ifni Sunset Auberge',
    'hero.welcome': 'Bienvenido a Ifni Sunset',
    'cta.bookOnBooking': 'Reservar en Booking.com',
    'cta.discover': 'Descubrir',
    'aria.bookOnBooking': 'Reserve su estancia en Booking.com',
    'contact.ariaLabel': 'Formulario de contacto',
    'contact.tagline': '¿Tienes alguna pregunta antes de reservar? Envíanos un mensaje o reserva directamente para una respuesta más rápida.',
    // Galería
    'gallery.title': 'Galería',
    'gallery.featured': 'Imagen destacada de la galería',
    'gallery.previous': 'Anterior',
    'gallery.next': 'Siguiente',
    'gallery.thumbnails': 'Miniaturas de la galería',
    'gallery.goToImage': 'Ir a la imagen',
    'rooms.title': 'Habitaciones y Suites',
    'rooms.subtitle': 'Habitaciones privadas confortables y un dormitorio compartido. Ropa de cama limpia, baños privados, acceso a la terraza y comodidades cuidadas.',
    'rooms.feature.wifi': 'Wi‑Fi',
    'rooms.feature.privateBath': 'Baño privado',
    'rooms.feature.seaView': 'Vistas al mar',
    'rooms.feature.sleeps2': 'Hasta 2',
    'rooms.feature.sleeps3': 'Hasta 3',
    'footer.contactLocation': 'Contacto y ubicación',
    'footer.availability': 'Disponibilidad',
    'footer.bestRates': 'Mejores tarifas, opciones flexibles y servicio personalizado.',
    'footer.reserveViaBooking': 'Reserve directamente vía Booking.com.',
    'footer.viewOnMaps': 'Ver en Google Maps',
    'footer.phone': 'Teléfono',
    'footer.email': 'Correo electrónico',
    'form.name': 'Tu nombre',
    'form.email': 'Correo electrónico',
    'form.message': 'Mensaje',
    'form.message.placeholder': 'Fechas, preferencias de habitación, preguntas…',
    'form.send': 'Enviar mensaje',
    'form.openingEmail': 'Abriendo tu correo…',
    'form.openEmailAria': 'Abrir la app de correo para enviar tu mensaje',
    'form.email.placeholder': 'tu@ejemplo.com',
    // About
    'about.long': 'Situada cerca de la costa de Sidi Ifni, Ifni Sunset Auberge es una pequeña casa de huéspedes familiar construida en torno a una idea sencilla: atardeceres que se sienten como una pausa. Nuestras habitaciones están diseñadas para la comodidad — ropa de cama limpia, baños privados y detalles sencillos y cuidados — mientras que las zonas comunes invitan a quedarse: la terraza mira al oeste para disfrutar de puestas de sol ininterrumpidas, el salón común invita a la conversación y nuestro restaurante sirve platos locales de temporada.\n\nLos huéspedes vienen por el mar, la luz y el ritmo relajado. Las mañanas pueden comenzar con un paseo por la playa o una lección de surf; las tardes son para hamacas, lectura y descubrir los mercados cercanos; las noches, para cenas cálidas y el lento descenso del sol. Comodidades prácticas — Wi‑Fi gratuito en toda la propiedad, aparcamiento gratuito, recepción 24 horas y traslados al aeropuerto bajo petición — hacen la estancia sencilla. Damos la bienvenida a viajeros solos, parejas y grupos que buscan una base costera auténtica para explorar Sidi Ifni y la región de Guelmim‑Es Smara.\n\nReserva directamente para asegurar las habitaciones con terraza al atardecer o utiliza nuestro enlace de reserva verificado. Después de reservar, enviaremos los detalles de llegada, incluido el número de teléfono de la propiedad y las indicaciones. Podemos asesorarte sobre spots de surf, paseos guiados y experiencias locales para adaptar tu estancia.',
    'hero.blurb': 'Casa de huéspedes costera auténtica en Sidi Ifni — atardeceres en la terraza, calma y cuidado.',
    'amenities.wifi': 'Wi‑Fi gratuito en toda la propiedad',
    'amenities.parking': 'Aparcamiento gratuito',
    'amenities.reception': 'Recepción 24 horas',
    'amenities.transfers': 'Traslados al aeropuerto bajo petición',
    'amenities.dining': 'Restaurante y café en la terraza al atardecer',
    'amenities.experiences': 'Clases de surf, paseos guiados, experiencias locales',
    // Legal
    'legal.privacy.title': 'Política de Privacidad',
    'legal.privacy.intro': 'Respetamos tu privacidad. Esta política explica qué datos recopilamos y cómo los usamos.',
    'legal.privacy.data': 'Recopilamos solo la información que proporcionas (nombre, correo, mensaje) para responder consultas y gestionar reservas.',
    'legal.privacy.cookies': 'Se puede usar analítica básica y cookies necesarias para mejorar la experiencia.',
    'legal.privacy.contact': 'Para preguntas o solicitudes de privacidad, escribe a Ifnisunset@gmail.com.',
    'legal.terms.title': 'Términos del Servicio',
    'legal.terms.intro': 'Al usar este sitio y los servicios de reserva, aceptas los siguientes términos.',
    'legal.terms.booking': 'Las reservas están sujetas a confirmación, regulaciones locales y políticas del establecimiento. Verifica tarifas y disponibilidad.',
    'legal.terms.liability': 'Buscamos información precisa, pero no ofrecemos garantía; el uso es bajo tu responsabilidad.',
    'legal.terms.contact': 'Para cualquier duda sobre estos términos, escribe a Ifnisunset@gmail.com.',
  },
  fr: {
    'brand.name': 'IFNI SUNSET',
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.rooms': 'Chambres',
    'nav.dining': 'Restauration',
    'nav.activities': 'Activités',
    'nav.gallery': 'Galerie',
    'nav.contact': 'Contact',
    'nav.bookNow': 'Réserver',
    'hero.title': 'Ifni Sunset Auberge',
    'hero.welcome': 'Bienvenue à Ifni Sunset',
    'cta.bookOnBooking': 'Réserver sur Booking.com',
    'cta.discover': 'Découvrir',
    'aria.bookOnBooking': 'Réservez votre séjour sur Booking.com',
    'contact.ariaLabel': 'Formulaire de contact',
    'contact.tagline': 'Une question avant de réserver ? Envoyez-nous un message ou réservez directement pour une réponse plus rapide.',
    // Galerie
    'gallery.title': 'Galerie',
    'gallery.featured': 'Image vedette de la galerie',
    'gallery.previous': 'Précédent',
    'gallery.next': 'Suivant',
    'gallery.thumbnails': 'Vignettes de la galerie',
    'gallery.goToImage': 'Aller à l’image',
    'rooms.title': 'Chambres & Suites',
    'rooms.subtitle': 'Chambres privées confortables et dortoir convivial. Linge propre, salles de bain privées, accès à la terrasse et équipements soignés.',
    'rooms.feature.wifi': 'Wi‑Fi',
    'rooms.feature.privateBath': 'Salle de bain privée',
    'rooms.feature.seaView': 'Vue mer',
    'rooms.feature.sleeps2': '2 couchages',
    'rooms.feature.sleeps3': '3 couchages',
    'footer.contactLocation': 'Contact & Localisation',
    'footer.availability': 'Disponibilité',
    'footer.bestRates': 'Meilleurs tarifs, options flexibles et service personnalisé.',
    'footer.reserveViaBooking': 'Réservez directement via Booking.com.',
    'footer.viewOnMaps': 'Voir sur Google Maps',
    'footer.phone': 'Téléphone',
    'footer.email': 'E‑mail',
    'form.name': 'Votre nom',
    'form.email': 'E‑mail',
    'form.message': 'Message',
    'form.message.placeholder': 'Dates, préférences de chambre, questions…',
    'form.send': 'Envoyer le message',
    'form.openingEmail': 'Ouverture de votre e‑mail…',
    'form.openEmailAria': 'Ouvrir l’app e‑mail pour envoyer votre message',
    'form.email.placeholder': 'vous@exemple.com',
    // About
    'about.long': "À quelques pas du littoral de Sidi Ifni, Ifni Sunset Auberge est une petite maison d’hôtes familiale pensée autour d’une idée simple : des soirées qui marquent une pause. Nos chambres privilégient le confort — draps propres, salles de bain privées et détails soignés — tandis que les espaces communs invitent à rester : la terrasse orientée ouest offre des couchers de soleil ininterrompus, le salon commun favorise les échanges et notre restaurant sert une cuisine locale de saison.\n\nOn vient ici pour la mer, la lumière et le rythme apaisé. Les matinées commencent par une balade sur la plage ou une leçon de surf ; les après‑midi se prêtent aux hamacs, à la lecture et à la découverte des marchés ; les soirées aux dîners chaleureux et à la descente lente du soleil. Les essentiels pratiques — Wi‑Fi gratuit sur toute la propriété, parking gratuit, réception 24h/24 et transferts aéroport sur demande — rendent le séjour fluide. Nous accueillons voyageurs solo, couples et groupes en quête d’un point de chute authentique pour explorer Sidi Ifni et la région de Guelmim‑Es Smara.\n\nRéservez directement pour sécuriser les chambres avec terrasse au coucher de soleil ou utilisez notre lien de réservation vérifié. Après réservation, nous envoyons les informations d’arrivée dont le numéro de téléphone de l’établissement et l’itinéraire. Nous conseillons spots de surf, balades guidées et expériences locales pour personnaliser votre séjour.",
    'hero.blurb': 'Maison d’hôtes côtière authentique à Sidi Ifni — couchers de soleil en terrasse, calme et attention.',
    'amenities.wifi': 'Wi‑Fi gratuit dans tout l’établissement',
    'amenities.parking': 'Parking gratuit',
    'amenities.reception': 'Réception 24h/24',
    'amenities.transfers': 'Transferts aéroport sur demande',
    'amenities.dining': 'Restauration et café sur la terrasse au coucher du soleil',
    'amenities.experiences': 'Cours de surf, balades guidées, expériences locales',
    // Mentions légales
    'legal.privacy.title': 'Politique de Confidentialité',
    'legal.privacy.intro': 'Nous respectons votre vie privée. Cette politique explique quelles données nous collectons et comment nous les utilisons.',
    'legal.privacy.data': 'Nous collectons uniquement les informations que vous fournissez (nom, email, message) pour répondre à vos demandes et gérer les réservations.',
    'legal.privacy.cookies': 'Des cookies nécessaires et une analyse basique peuvent être utilisés pour améliorer l’expérience.',
    'legal.privacy.contact': 'Pour toute question ou demande liée à la confidentialité, contactez Ifnisunset@gmail.com.',
    'legal.terms.title': 'Conditions d’Utilisation',
    'legal.terms.intro': 'En utilisant ce site et les services de réservation, vous acceptez les conditions ci‑dessous.',
    'legal.terms.booking': 'Les réservations peuvent être soumises à confirmation, aux réglementations locales et aux politiques de l’établissement. Vérifiez les tarifs et disponibilités.',
    'legal.terms.liability': 'Nous visons l’exactitude des informations sans garantie; l’utilisation se fait à vos propres risques.',
    'legal.terms.contact': 'Pour toute question concernant ces conditions, contactez Ifnisunset@gmail.com.',
  },
  ar: {
    'brand.name': 'إفني صنست',
    'nav.home': 'الرئيسية',
    'nav.about': 'حول',
    'nav.rooms': 'الغرف',
    'nav.dining': 'المطعم',
    'nav.activities': 'الأنشطة',
    'nav.gallery': 'المعرض',
    'nav.contact': 'تواصل',
    'nav.bookNow': 'احجز الآن',
    'hero.title': 'إفني صنست أوبيرج',
    'hero.welcome': 'مرحبًا بكم في إفني صنست',
    'cta.bookOnBooking': 'احجز عبر Booking.com',
    'cta.discover': 'استكشف',
    'aria.bookOnBooking': 'احجز إقامتك عبر Booking.com',
    // المعرض
    'gallery.title': 'المعرض',
    'gallery.featured': 'الصورة المميزة في المعرض',
    'gallery.previous': 'السابق',
    'gallery.next': 'التالي',
    'gallery.thumbnails': 'صور مصغرة للمعرض',
    'gallery.goToImage': 'اذهب إلى الصورة',
    'rooms.title': 'الغرف والأجنحة',
    'rooms.subtitle': 'غرف خاصة مريحة وسرير جماعي اجتماعي. أغطية نظيفة، حمامات خاصة، وصول إلى التراس ومرافق مدروسة.',
    'rooms.feature.wifi': 'واي فاي',
    'rooms.feature.privateBath': 'حمام خاص',
    'rooms.feature.seaView': 'إطلالة على البحر',
    'rooms.feature.sleeps2': 'تتسع لشخصين',
    'rooms.feature.sleeps3': 'تتسع لثلاثة',
    'footer.contactLocation': 'جهة الاتصال والموقع',
    'footer.availability': 'التوفر',
    'footer.bestRates': 'أفضل الأسعار وخيارات مرنة وخدمة شخصية.',
    'footer.reserveViaBooking': 'احجز مباشرة عبر Booking.com.',
    'footer.viewOnMaps': 'عرض على خرائط Google',
    'footer.phone': 'الهاتف',
    'footer.email': 'البريد الإلكتروني',
    'form.name': 'اسمك',
    'form.email': 'البريد الإلكتروني',
    'form.message': 'رسالتك',
    'form.message.placeholder': 'تواريخ، تفضيلات الغرفة، أسئلة…',
    'form.send': 'إرسال الرسالة',
    'form.openingEmail': 'يتم فتح بريدك…',
    'form.openEmailAria': 'افتح تطبيق البريد لإرسال رسالتك',
    'form.email.placeholder': 'you@example.com',
    // About
    'about.long': 'على مقربة من شاطئ سيدي إفني، تعد إفني صنست أوبيرج دار ضيافة صغيرة تُدار عائليًا بنيت حول فكرة بسيطة: أمسيات تشعر وكأنها وقفة. صُممت غرفنا للراحة — أغطية نظيفة، حمامات خاصة وتفاصيل بسيطة ومدروسة — بينما تدعو المساحات المشتركة إلى البقاء: الشرفة تواجه الغرب لإطلالات غروب متواصلة، والصالة المشتركة ترحب بالحديث، ومطعمنا يقدم أطباقًا محلية موسمية.\n\nيأتي الضيوف من أجل البحر والضوء والإيقاع الهادئ. قد تبدأ الصباحات بنزهة على الشاطئ أو درس في ركوب الأمواج؛ ما بعد الظهيرة للأراجيح والقراءة واكتشاف الأسواق القريبة؛ والمساء لعشاء دافئ ولانحدار الشمس البطيء. وسائل الراحة العملية — واي فاي مجاني في جميع أرجاء المكان، مواقف مجانية، استقبال على مدار الساعة وخدمة نقل من وإلى المطار عند الطلب — تجعل الإقامة سهلة. نرحب بالمسافرين منفردين والأزواج والمجموعات ممن يرغبون بقاعدة ساحلية أصيلة لاستكشاف سيدي إفني ومنطقة كلميم السمارة.\n\nاحجز مباشرة لتضمن غرف الشرفة المطلة على الغروب أو استخدم رابط الحجز الموثق لدينا. بعد الحجز نرسل تفاصيل الوصول بما فيها رقم هاتف المنشأة والاتجاهات. يمكننا تقديم المشورة بشأن أماكن ركوب الأمواج والجولات المصحوبة بمرشدين والتجارب المحلية لتخصيص إقامتك.',
    'hero.blurb': 'دار ضيافة ساحلية أصيلة في سيدي إفني — غروب شرفات، سكينة واهتمام.',
    'amenities.wifi': 'واي فاي مجاني في جميع أرجاء المكان',
    'amenities.parking': 'مواقف مجانية للسيارات',
    'amenities.reception': 'استقبال على مدار 24 ساعة',
    'amenities.transfers': 'خدمة نقل من/إلى المطار عند الطلب',
    'amenities.dining': 'مطعم ومقهى على شرفة الغروب',
    'amenities.experiences': 'دروس ركوب الأمواج، جولات مشيًا، تجارب محلية',
  }
};

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

function detectLang(): Lang {
  if (typeof navigator !== 'undefined') {
    const n = navigator.language.toLowerCase();
    if (n.startsWith('es')) return 'es';
    if (n.startsWith('fr')) return 'fr';
    if (n.startsWith('ar')) return 'ar';
  }
  return 'en';
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    const stored = window.localStorage.getItem('lang') as Lang | null;
    return stored ?? detectLang();
  });

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = dir;
    }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('lang', lang);
    }
  }, [lang, dir]);

  const t = useMemo(() => {
    const dict = dicts[lang] ?? dicts.en;
    return (key: string) => dict[key] || dicts.en[key] || key;
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);

  const value: I18nContextValue = { lang, dir, t, setLang };
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}