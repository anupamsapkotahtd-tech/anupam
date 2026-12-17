import type { Locale } from '@/config/site';

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateISO: string;
  read: string;
  image: string;
  alt: string;
  excerpt: string;
  body: string[];
  takeaways: string[];
}

const en: BlogPost[] = [
  {
    slug: 'building-a-strong-barista-foundation',
    title: 'Building a Strong Barista Foundation: Workflow, Consistency and Service',
    category: 'Barista Training',
    date: '12 Nov 2025',
    dateISO: '2025-11-12',
    read: '5 min read',
    image: '/images/highlights/coffee-education.jpeg',
    alt: 'Barista training session in Nepal led by Anupam Sapkota',
    excerpt: 'A strong barista foundation is built on repeatable workflow, consistent extraction and disciplined service — not speed alone.',
    body: [
      'A strong barista foundation is built on three things: a repeatable workflow, consistent espresso extraction, and service discipline. Speed is a by-product of these habits, not the starting point. In barista training in Nepal, learners often want to move quickly; the faster they stabilise their routine, the faster their speed becomes reliable under pressure.',
      'Start with the station. Keep tools in the same place, establish a clear order for dose, distribute, tamp and extract, and practise it until it feels routine. A stable workflow reduces mistakes during a rush and makes it easier for a trainer to spot what needs correction. Consistency comes from measuring and adjusting deliberately rather than guessing.',
      'Extraction discipline matters just as much. Understand how grind size, dose and yield interact, taste every shot, and record what changed. When a barista can explain why a shot tastes sweet, sour or bitter, they can correct it without waiting for someone else. This is the difference between following steps and owning the craft.',
      'Finally, service is part of the skill. Greeting, clarity, teamwork and calm behaviour during busy periods are what customers remember. Good barista training develops technical skill and professional habits together, so a barista can deliver quality coffee and a confident service experience at the same time.'
    ],
    takeaways: [
      'Build a repeatable station routine before chasing speed.',
      'Taste and record each shot so adjustments are based on evidence.',
      'Treat service, teamwork and calm under pressure as core skills.',
      'Consistent habits make performance reliable during a rush.'
    ]
  },
  {
    slug: 'understanding-milk-texture-before-latte-art',
    title: 'Understanding Milk Texture Before Latte Art',
    category: 'Latte Art',
    date: '28 Oct 2025',
    dateISO: '2025-10-28',
    read: '4 min read',
    image: '/images/portfolio/latte-art-session.jpeg',
    alt: 'Latte art pour during a coffee training session',
    excerpt: 'Good latte art starts long before the pour: with milk texture, temperature, flow control and understanding how microfoam behaves.',
    body: [
      'Good latte art starts long before the pour. It starts with milk texture — smooth, glossy microfoam with no large bubbles. If the milk is not right, no pouring technique can hide it. Learning latte art properly means learning to steam first, then learning to pour.',
      'Temperature gives milk its sweetness and flow. Overheated milk becomes thin and difficult to control; under-heated milk feels heavy and can taste flat. Aim for a consistent temperature range and stop steaming at the same point every time. Consistency here makes every later step more predictable.',
      'Flow control is the bridge between texture and pattern. Begin high and thin to mix milk with crema, then lower the pitcher and increase flow to bring the white pattern forward. A steady, unhurried pour produces cleaner shapes than a fast one. Practise the same motion until it becomes boring — that is usually when it starts to work.',
      'When texture, temperature and flow are stable, latte art becomes a natural result rather than a trick. This is why a structured latte art session spends most of its time on milk and only a short part on final patterns.'
    ],
    takeaways: [
      'Steam smooth microfoam before working on patterns.',
      'Keep temperature consistent for sweetness and flow.',
      'Control pour height and flow rate to shape the pattern.',
      'Repetition turns a technique into a reliable skill.'
    ]
  },
  {
    slug: 'what-coffee-businesses-should-look-for-in-new-staff',
    title: 'What Coffee Businesses Should Look for in New Staff',
    category: 'Cafe Consulting',
    date: '09 Sep 2025',
    dateISO: '2025-09-09',
    read: '6 min read',
    image: '/images/highlights/consulting.jpeg',
    alt: 'Cafe consulting and staff development discussion',
    excerpt: 'Hiring for long-term performance means looking beyond a CV: attitude, trainability and fit with the cafe workflow matter most.',
    body: [
      'For coffee businesses, hiring is a workforce development decision, not just a vacancy to fill. The most useful question is not "can this person make coffee today?" but "can this person learn our standards and grow with the team?" Attitude, reliability and trainability usually predict long-term performance better than a long list of past roles.',
      'Look at how a candidate handles feedback and routine. A cafe runs on repeatable habits — station setup, cleaning, service language, timing. Someone who respects routine and accepts correction will become consistent faster than someone with experience but fixed habits. During a trial, watch how they respond when something goes wrong.',
      'Another factor is fit with the existing workflow. A strong hire makes the team smoother, not louder. Introduce clear expectations early: what good looks like, how progress is checked, and who to ask for help. This is where cafe consulting and staff development overlap — systems make individual talent more useful.',
      'Finally, plan for development after hiring. Short, focused training on espresso, milk, service and workflow pays back quickly. Retention improves when people can see a path from new barista to confident team member. Hiring well and training deliberately are one continuous process.'
    ],
    takeaways: [
      'Prioritise attitude, reliability and trainability over a long CV.',
      'Use a practical trial to see how someone handles feedback.',
      'Set clear expectations that match the cafe workflow.',
      'Plan development after hiring to improve retention.'
    ]
  }
];

const ne: BlogPost[] = [
  {
    slug: 'building-a-strong-barista-foundation',
    title: 'बलियो बारिस्टा आधार निर्माण: कार्यप्रवाह, निरन्तरता र सेवा',
    category: 'बारिस्टा तालिम',
    date: '१२ नोभेम्बर २०२५',
    dateISO: '2025-11-12',
    read: '५ मिनेट पढाइ',
    image: '/images/highlights/coffee-education.jpeg',
    alt: 'नेपालमा अनुपम सापकोटाद्वारा सञ्चालित बारिस्टा तालिम सत्र',
    excerpt: 'बलियो बारिस्टा आधार दोहोरिने कार्यप्रवाह, निरन्तर एक्स्ट्र्याक्सन र अनुशासित सेवामा निर्माण हुन्छ — गति मात्रै होइन।',
    body: [
      'बलियो बारिस्टा आधार तीन कुरामा निर्माण हुन्छ: दोहोरिने कार्यप्रवाह, निरन्तर एस्प्रेसो एक्स्ट्र्याक्सन र सेवा अनुशासन। गति यी बानीको उपज हो, सुरुवात होइन। नेपालमा बारिस्टा तालिममा सिक्नेहरू चाँडो काम गर्न चाहन्छन्; तर दिनचर्या जति चाँडो स्थिर हुन्छ, व्यस्त समयमा गति त्यति नै भरपर्दो बन्छ।',
      'स्टेसनबाट सुरु गर्नुहोस्। औजारहरू सधैं एकै ठाउँ राख्नुहोस्, डोज, वितरण, ट्याम्प र एक्स्ट्र्याक्सनको स्पष्ट क्रम बनाउनुहोस्, र त्यो बानी नहुनुजेलसम्म अभ्यास गर्नुहोस्। स्थिर कार्यप्रवाहले व्यस्त समयमा गल्ती घटाउँछ र प्रशिक्षकलाई सुधार गर्ने ठाउँ देख्न सजिलो बनाउँछ।',
      'एक्स्ट्र्याक्सन अनुशासन पनि उत्तिकै महत्वपूर्ण छ। ग्राइन्ड साइज, डोज र यिल्ड कसरी जोडिन्छन् भनेर बुझ्नुहोस्, हरेक शट चाख्नुहोस् र के परिवर्तन गरेको हो लेख्नुहोस्। बारिस्टाले शट मीठो, अमिलो वा तीतो किन भयो भनेर व्याख्या गर्न सक्दा मात्रै त्यसलाई समात्न सक्छ।',
      'अन्त्यमा, सेवा पनि सीपकै हिस्सा हो। स्वागत, स्पष्टता, टोली कार्य र व्यस्त समयमा शान्त व्यवहार नै ग्राहकलाई याद हुन्छ। राम्रो बारिस्टा तालिमले प्राविधिक सीप र व्यावसायिक बानीलाई सँगै विकास गर्छ।'
    ],
    takeaways: [
      'गति खोज्नुअघि दोहोरिने स्टेसन दिनचर्या बनाउनुहोस्।',
      'प्रमाणमा आधारित समायोजनका लागि हरेक शट चाखी लेख्नुहोस्।',
      'सेवा, टोली कार्य र दबाबमा शान्ति मुख्य सीप हुन्।',
      'निरन्तर बानीले व्यस्त समयमा प्रदर्शन भरपर्दो बनाउँछ।'
    ]
  },
  {
    slug: 'understanding-milk-texture-before-latte-art',
    title: 'लाते आर्टअघि दूधको टेक्स्चर बुझ्ने तरिका',
    category: 'लाते आर्ट',
    date: '२८ अक्टोबर २०२५',
    dateISO: '2025-10-28',
    read: '४ मिनेट पढाइ',
    image: '/images/portfolio/latte-art-session.jpeg',
    alt: 'कफी तालिम सत्रमा लाते आर्ट पोअरिङ',
    excerpt: 'राम्रो लाते आर्ट पोअरिङअघि नै सुरु हुन्छ — दूधको टेक्स्चर, तापक्रम, प्रवाह र माइक्रोफोमको बुझाइबाट।',
    body: [
      'राम्रो लाते आर्ट पोअरिङभन्दा धेरैअघि सुरु हुन्छ। यो सुरु हुन्छ दूधको टेक्स्चरबाट — चिल्लो, चम्किलो माइक्रोफोम र ठूला बुलबुले नभएको। दूध ठीक नभए कुनै पनि पोअरिङ प्रविधिले त्यो लुकाउन सक्दैन। लाते आर्ट सिक्नु भनेको पहिले स्टिमिङ सिक्नु हो, त्यसपछि मात्रै पोअरिङ।',
      'तापक्रमले दूधको मिठास र प्रवाह दिन्छ। बढी तताएको दूध पातलो र नियन्त्रण गर्न गाह्रो हुन्छ; कम तताएको भारी र स्वादहीन लाग्न सक्छ। एउटै तापक्रम दायरा कायम गर्नुहोस् र हरेक पटक एउटै बिन्दुमा स्टिमिङ रोक्नुहोस्।',
      'प्रवाह नियन्त्रण टेक्स्चर र प्याटर्नबीचको पुल हो। सुरुमा अग्लो र पातलो धाराले दूधलाई क्रेमासँग मिलाउनुहोस्, त्यसपछि पिचर तल्लो गरी प्रवाह बढाउनुहोस्। स्थिर, अचुकार पोअरिङले छिटोभन्दा सफा आकार दिन्छ।',
      'टेक्स्चर, तापक्रम र प्रवाह स्थिर भएपछि लाते आर्ट चतुराइ होइन, प्राकृतिक परिणाम बन्छ। त्यसैले संरचित लाते आर्ट सत्रको बढी समय दूधमा र कम समय अन्तिम प्याटर्नमा खर्च हुन्छ।'
    ],
    takeaways: [
      'प्याटर्नमा काम गर्नुअघि चिल्लो माइक्रोफोम स्टिम गर्नुहोस्।',
      'मिठास र प्रवाहका लागि तापक्रम निरन्तर राख्नुहोस्।',
      'पोअरिङ उचाइ र प्रवाहले प्याटर्न आकार दिन्छ।',
      'दोहोर्‍याइले प्रविधिलाई भरपर्दो सीप बनाउँछ।'
    ]
  },
  {
    slug: 'what-coffee-businesses-should-look-for-in-new-staff',
    title: 'कफी व्यवसायले नयाँ कर्मचारीमा के हेर्नुपर्छ',
    category: 'क्याफे परामर्श',
    date: '०९ सेप्टेम्बर २०२५',
    dateISO: '2025-09-09',
    read: '६ मिनेट पढाइ',
    image: '/images/highlights/consulting.jpeg',
    alt: 'क्याफे परामर्श र कर्मचारी विकास छलफल',
    excerpt: 'दीर्घकालीन प्रदर्शनका लागि सीभीभन्दा बाहिर हेर्नुहोस्: दृष्टिकोण, सिक्ने क्षमता र क्याफे कार्यप्रवाहसँग मिल्ने स्वभाव मुख्य हुन्।',
    body: [
      'कफी व्यवसायका लागि भर्ती भनेको खाली पद भर्ने मात्रै होइन, कार्यबल विकासको निर्णय हो। सही प्रश्न "यो व्यक्तिले आज कफी बनाउन सक्छ?" भन्दा "उनले हाम्रो मापदण्ड सिकेर टोलीसँग बढ्न सक्छ?" हो। दृष्टिकोण, भरपर्दोपन र सिक्ने क्षमताले लामो अवधिको प्रदर्शन विगतको पदसूचीभन्दा राम्रो भविष्यवाणी गर्छ।',
      'उम्मेदवारले सुझाव र दिनचर्या कसरी सम्हाल्छन् हेर्नुहोस्। क्याफे दोहोरिने बानीमा चल्छ — स्टेसन सेटअप, सफाई, सेवा भाषा, समय। सुझाव स्वीकार गर्ने र दिनचर्यालाई सम्मान गर्ने व्यक्ति अभ्यासी तर फिक्स्ड बानी भएकाभन्दा चाँडो निरन्तर बन्छ।',
      'अर्को पक्ष वर्तमान टोलीको कार्यप्रवाहसँग मिलाइ हो। राम्रो नयाँ कर्मचारीले टोलीलाई चिल्लो बनाउँछ, होल्लो होइन। सुरुमै स्पष्ट अपेक्षा दिनुहोस् — राम्रो कस्तो देखिन्छ, प्रगति कसरी जाँचिन्छ, कसरी मद्दत माग्ने। यहीँ क्याफे परामर्श र कर्मचारी विकास जोडिन्छन्।',
      'अन्त्यमा, भर्तीपछिको विकास योजना बनाउनुहोस्। एस्प्रेसो, दूध, सेवा र कार्यप्रवाहमा छोटो, केन्द्रित तालिमले चाँडो प्रतिफल दिन्छ। मानिसलाई नयाँ बारिस्टाबाट आत्मविश्वासी टोली सदस्य बन्ने बाटो देख्दा retention सुधार हुन्छ।'
    ],
    takeaways: [
      'पदसूचीभन्दा दृष्टिकोण, भरपर्दोपन र सिक्ने क्षमतालाई प्राथमिकता दिनुहोस्।',
      'सुझाव कसरी लिन्छन् हेर्न व्यावहारिक परीक्षण गर्नुहोस्।',
      'क्याफे कार्यप्रवाहसँग मिल्दो स्पष्ट अपेक्षा तोक्नुहोस्।',
      'भर्ती र तालिम एउटै निरन्तर प्रक्रिया हो।'
    ]
  }
];

export const blogContent: Record<Locale, BlogPost[]> = { en, ne };

export function getBlogPosts(locale: Locale): BlogPost[] {
  return blogContent[locale];
}

export function getBlogPost(locale: Locale, slug: string): BlogPost | undefined {
  return blogContent[locale].find((post) => post.slug === slug);
}
