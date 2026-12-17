export type Locale = 'en' | 'ne';

export const site = {
  name: 'Anupam Sapkota',
  title: 'Coffee Consultant & Educator',
  domain: 'www.anupamsapkota.com.np',
  url: 'https://www.anupamsapkota.com.np',
  tagline: 'Building Skills. Empowering People. Transforming Coffee Businesses.',
  description:
    'Anupam Sapkota is a Coffee Consultant & Educator based in Nepal, offering barista training, coffee education, cafe consulting, and workforce development for Nepal and the international coffee industry.',
  ogImage: '/images/og-cover.jpg',
  email: '', // add verified email
  phone: '+9779825263517', // verified phone number
  phoneDisplay: '+977 9825263517',
  whatsapp: '9779825263517', // WhatsApp number in international format without +
  location: 'Nepal',
  locationLabel: 'Nepal | International Coffee Education | Consulting',
  socials: {
    instagram: 'https://www.instagram.com/CoffeewithAnupam',
    facebook: 'https://www.facebook.com/coffeewithanupam',
    tiktok: 'https://www.tiktok.com/@coffeewithanupam',
    youtube: 'https://www.youtube.com/@CoffeewithAnupam',
    linkedin: ''
  },
  // Only show stats publicly when verified.
  stats: {
    yearsExperience: { value: '10+', label: 'Years in Coffee Industry', verified: false },
    yearsTraining: { value: '7+', label: 'Years of Training Experience', verified: false },
    studentsTrained: { value: '10,000+', label: 'Students Trained', verified: false },
    batches: { value: '600+', label: 'Training Batches', verified: false }
  },
  form: {
    // Create a free Web3Forms access key and set PUBLIC_WEB3FORMS_KEY in Vercel/GitHub env.
    web3formsKey: import.meta.env.PUBLIC_WEB3FORMS_KEY || ''
  }
};

export const nav = {
  en: [
    { href: '/', label: 'Home' },
    { href: '/about/', label: 'About' },
    { href: '/services/', label: 'Services' },
    { href: '/portfolio/', label: 'Portfolio' },
    { href: '/experience/', label: 'Experience' },
    { href: '/testimonials/', label: 'Testimonials' },
    { href: '/blog/', label: 'Blog' },
    { href: '/contact/', label: 'Contact' }
  ],
  ne: [
    { href: '/ne/', label: 'गृहपृष्ठ' },
    { href: '/ne/about/', label: 'परिचय' },
    { href: '/ne/services/', label: 'सेवाहरू' },
    { href: '/ne/portfolio/', label: 'पोर्टफोलियो' },
    { href: '/ne/experience/', label: 'अनुभव' },
    { href: '/ne/testimonials/', label: 'प्रशंसापत्र' },
    { href: '/ne/blog/', label: 'ब्लग' },
    { href: '/ne/contact/', label: 'सम्पर्क' }
  ]
} as const;

export const ui = {
  en: {
    eyebrow: 'Coffee Consultant & Educator',
    heroH1: 'Anupam Sapkota — Coffee Consultant & Educator in Nepal',
    heroTitle: 'Building Skills. Empowering People. Transforming Coffee Businesses.',
    heroSub: 'Developing Coffee Professionals. Supporting Coffee Businesses. Elevating Coffee Education.',
    ctaPrimary: 'Work With Me',
    ctaConsult: 'Book a Consultation',
    ctaProject: 'Discuss a Training Project',
    ctaPortfolio: 'Explore My Portfolio',
    ctaServices: 'Discover My Services',
    ctaStories: 'Read Student Stories',
    ctaContact: 'Contact Anupam',
    learnMore: 'Learn more',
    viewAll: 'View all',
    availableFor: 'Available for training & consulting',
    basedIn: 'Based in Nepal. Working internationally.',
    footerNote: "Let's build the future of coffee together.",
    contactIntro: 'For training, consulting, institutional collaboration, or project enquiries, get in touch.',
    formName: 'Full name',
    formEmail: 'Email address',
    formPhone: 'Phone / WhatsApp (optional)',
    formType: 'Enquiry type',
    formMessage: 'Your message',
    formSubmit: 'Send enquiry',
    formSending: 'Sending...',
    formSuccess: 'Thank you. Your enquiry has been sent successfully.',
    formError: 'Sorry, something went wrong. Please try again or use WhatsApp/email directly.',
    formPrivacy: 'Your information is used only to respond to your enquiry. It is not sold or shared for marketing.',
    directContact: 'Direct contact',
    whatsapp: 'WhatsApp',
    call: 'Call',
    email: 'Email',
    notPublished: 'Contact details will be published once verified.',
    rights: 'All rights reserved.',
    language: 'Language',
    menu: 'Menu',
    close: 'Close',
    filterAll: 'All',
    verifiedNote: 'Figures and credentials shown are verified before publication.',
    pendingTranslation: 'Nepali translation is being prepared.',
    seoHomeTitle: 'Anupam Sapkota | Coffee Consultant & Educator in Nepal',
    seoHomeDesc: 'Anupam Sapkota is a Coffee Consultant & Educator in Nepal. Explore barista training, coffee education, cafe consulting and workforce development.'
  },
  ne: {
    eyebrow: 'कफी कन्सल्टेन्ट तथा प्रशिक्षक',
    heroH1: 'अनुपम सापकोटा — नेपालका कफी कन्सल्टेन्ट तथा प्रशिक्षक',
    heroTitle: 'सीप निर्माण। मानिस सशक्तीकरण। कफी व्यवसाय रूपान्तरण।',
    heroSub: 'कफी पेशेवरहरू विकास। कफी व्यवसायहरू समर्थन। कफी शिक्षा उन्नयन।',
    ctaPrimary: 'सँगै काम गरौं',
    ctaConsult: 'परामर्श बुक गर्नुहोस्',
    ctaProject: 'तालिम परियोजनाबारे छलफल गर्नुहोस्',
    ctaPortfolio: 'पोर्टफोलियो हेर्नुहोस्',
    ctaServices: 'सेवाहरू हेर्नुहोस्',
    ctaStories: 'विद्यार्थी कथाहरू पढ्नुहोस्',
    ctaContact: 'अनुपमलाई सम्पर्क गर्नुहोस्',
    learnMore: 'थप जान्नुहोस्',
    viewAll: 'सबै हेर्नुहोस्',
    availableFor: 'तालिम तथा परामर्शका लागि उपलब्ध',
    basedIn: 'नेपालमा आधारित। अन्तर्राष्ट्रिय रूपमा कार्यरत।',
    footerNote: 'आउनुहोस्, कफीको भविष्य सँगै निर्माण गरौं।',
    contactIntro: 'तालिम, परामर्श, संस्थागत सहकार्य, वा परियोजना सम्बन्धी जानकारीका लागि सम्पर्क गर्नुहोस्।',
    formName: 'पूरा नाम',
    formEmail: 'इमेल ठेगाना',
    formPhone: 'फोन / WhatsApp (ऐच्छिक)',
    formType: 'सोधपुछको प्रकार',
    formMessage: 'तपाईंको सन्देश',
    formSubmit: 'सन्देश पठाउनुहोस्',
    formSending: 'पठाइँदैछ...',
    formSuccess: 'धन्यवाद। तपाईंको सन्देश सफलतापूर्वक पठाइयो।',
    formError: 'माफ गर्नुहोस्, केही समस्या भयो। कृपया फेरि प्रयास गर्नुहोस् वा सिधै WhatsApp/इमेल प्रयोग गर्नुहोस्।',
    formPrivacy: 'तपाईंको जानकारी केवल तपाईंको सोधपुछको जवाफ दिन प्रयोग गरिन्छ। यसलाई बिक्री वा मार्केटिङका लागि साझा गरिँदैन।',
    directContact: 'प्रत्यक्ष सम्पर्क',
    whatsapp: 'WhatsApp',
    call: 'फोन',
    email: 'इमेल',
    notPublished: 'सम्पर्क विवरण प्रमाणित भएपछि प्रकाशित गरिनेछ।',
    rights: 'सर्वाधिकार सुरक्षित।',
    language: 'भाषा',
    menu: 'मेनु',
    close: 'बन्द गर्नुहोस्',
    filterAll: 'सबै',
    verifiedNote: 'देखाइएका तथ्यांक र प्रमाणपत्रहरू प्रकाशन अघि प्रमाणित गरिन्छन्।',
    pendingTranslation: 'नेपाली अनुवाद तयारी हुँदैछ।',
    seoHomeTitle: 'अनुपम सापकोटा | नेपालका कफी कन्सल्टेन्ट तथा प्रशिक्षक',
    seoHomeDesc: 'अनुपम सापकोटा नेपालका कफी कन्सल्टेन्ट तथा प्रशिक्षक हुन्। बारिस्टा तालिम, कफी शिक्षा, क्याफे परामर्श र कार्यबल विकासबारे जान्नुहोस्।'
  }
} as const;

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === '/ne' || pathname.startsWith('/ne/') ? 'ne' : 'en';
}

export function switchLocalePath(pathname: string, locale: Locale): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withoutLocale = clean === '/ne' ? '/' : clean.replace(/^\/ne(\/|$)/, '/');
  if (locale === 'en') return withoutLocale || '/';
  return withoutLocale === '/' ? '/ne/' : `/ne${withoutLocale}`;
}

export function localizedPath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return normalized;
  return normalized === '/' ? '/ne/' : `/ne${normalized}`;
}
