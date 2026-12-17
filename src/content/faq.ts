import type { Locale } from '@/config/site';
import { site } from '@/config/site';

export type FaqTopic = 'general' | 'about' | 'portfolio' | 'experience' | 'testimonials' | 'blog';
export interface Faq { q: string; a: string }

const en: Record<FaqTopic, Faq[]> = {
  general: [
    { q: 'Who is Anupam Sapkota?', a: 'Anupam Sapkota is a Coffee Consultant & Educator based in Nepal. He works in barista training, coffee education, cafe consulting and workforce development across Nepal and internationally.' },
    { q: 'What coffee training services does Anupam Sapkota offer?', a: 'Training covers barista and espresso skills, latte art, brewing, roasting, sensory skills, cafe management, recruitment and workforce development, and institutional training programs.' },
    { q: 'Does Anupam Sapkota consult for coffee businesses?', a: 'Yes. Consulting support covers cafe setup and operations, workflow improvement, staff development and general business support.' },
    { q: 'Where is Anupam Sapkota based?', a: 'He is based in Nepal and works with clients and learners in Nepal and internationally.' },
    { q: 'How can I contact Anupam Sapkota?', a: `Use the contact page or call/WhatsApp ${site.phoneDisplay}.` }
  ],
  about: [
    { q: 'What is Anupam Sapkota’s professional background?', a: 'His professional journey includes work as a barista, cafe manager, trainer and coffee consultant, combining hands-on coffee work with education and business support.' },
    { q: 'What is his approach to coffee education?', a: 'Training is practical, disciplined and connected to real cafe workflows. The focus is on repeatable skills, professional habits and confidence that carry into real working environments.' },
    { q: 'Does he work with institutions and colleges?', a: 'Yes. Institutional and college-based training programs are part of his work, alongside individual and group training for coffee professionals.' },
    { q: 'Is Anupam Sapkota available for international projects?', a: 'He is based in Nepal and works with learners and clients in Nepal and internationally, subject to project requirements and availability.' }
  ],
  portfolio: [
    { q: 'What kind of work is shown in this portfolio?', a: 'The portfolio shows barista training sessions, latte art demonstrations, workshops, competitions, events, institutional projects, student achievements and consulting engagements.' },
    { q: 'Can I see examples of coffee training sessions?', a: 'Yes. Training sessions and workshops are documented across the portfolio, with detail pages explaining the focus of each engagement.' },
    { q: 'Are the projects open for discussion or collaboration?', a: 'Yes. Use the contact page to discuss training, institutional programs or consulting work similar to the projects shown here.' },
    { q: 'Are student achievements presented as verified placements?', a: 'Student stories are presented carefully. Any specific placement or affiliation is only described as confirmed once it has been verified.' }
  ],
  experience: [
    { q: 'What roles has Anupam Sapkota worked in?', a: 'His experience spans barista work, cafe management, professional training and coffee consulting.' },
    { q: 'What kind of organisations has he worked with?', a: 'Engagements include coffee businesses, academic and hospitality learning settings, and skill-development programs. Details are described cautiously until verified.' },
    { q: 'Does he have international coffee industry experience?', a: 'He works with learners and clients in Nepal and internationally. Specific organisational claims are published only when verified.' },
    { q: 'How does this experience shape his training?', a: 'Operational experience in cafes and teams informs the workflow, standards and practical habits taught in every training program.' }
  ],
  testimonials: [
    { q: 'Whose stories are featured here?', a: 'The page features learners associated with coffee training programs. Quotes are published with permission, and pending quotes are labelled clearly.' },
    { q: 'Are testimonial quotes verified?', a: 'Quotes are treated as pending until the contributor confirms them. Placeholder text is never presented as an approved testimonial.' },
    { q: 'Can I share my own experience?', a: 'Yes. Get in touch through the contact page if you would like to share a learning experience for consideration.' },
    { q: 'Why are some entries marked as pending?', a: 'Because permission or confirmation has not yet been received. They remain clearly labelled until approved.' }
  ],
  blog: [
    { q: 'What does this coffee education blog cover?', a: 'Practical writing on barista training, espresso, milk texture and latte art, cafe operations, hiring and workforce development.' },
    { q: 'Who writes the articles?', a: 'Articles are written from Anupam Sapkota’s practical coffee training and consulting work in Nepal and international settings.' },
    { q: 'Are the articles practical or theoretical?', a: 'They are practical. Each article focuses on habits, workflows and decisions that can be applied in a real cafe or training program.' },
    { q: 'Can I request a topic or training support?', a: 'Yes. Use the contact page to suggest a topic or to discuss training and consulting support.' }
  ]
};

const ne: Record<FaqTopic, Faq[]> = {
  general: [
    { q: 'अनुपम सापकोटा को हुन्?', a: 'अनुपम सापकोटा नेपालमा आधारित कफी कन्सल्टेन्ट तथा प्रशिक्षक हुन्। उनी बारिस्टा तालिम, कफी शिक्षा, क्याफे परामर्श र कार्यबल विकासमा काम गर्छन्।' },
    { q: 'अनुपम सापकोटाले कुन कफी तालिम सेवाहरू प्रदान गर्छन्?', a: 'बारिस्टा तथा एस्प्रेसो, लाते आर्ट, ब्रुइङ, रोस्टिङ, सेन्सरी सीप, क्याफे व्यवस्थापन, भर्ती र कार्यबल विकास, तथा संस्थागत तालिम कार्यक्रम।' },
    { q: 'के अनुपम सापकोटाले कफी व्यवसायलाई परामर्श दिन्छन्?', a: 'हो। परामर्शमा क्याफे सेटअप र सञ्चालन, कार्यप्रवाह सुधार, स्टाफ विकास र व्यवसाय सहयोग समावेश छ।' },
    { q: 'अनुपम सापकोटा कहाँ आधारित छन्?', a: 'उनी नेपालमा आधारित छन् र नेपाल तथा अन्तर्राष्ट्रिय रूपमा काम गर्छन्।' },
    { q: 'अनुपम सापकोटालाई कसरी सम्पर्क गर्ने?', a: `सम्पर्क पृष्ठ प्रयोग गर्नुहोस् वा ${site.phoneDisplay} मा फोन/WhatsApp गर्नुहोस्।` }
  ],
  about: [
    { q: 'अनुपम सापकोटाको व्यावसायिक पृष्ठभूमि के हो?', a: 'उनको व्यावसायिक यात्रामा बारिस्टा, क्याफे म्यानेजर, प्रशिक्षक र कफी कन्सल्टेन्टको रूपमा काम समावेश छ, जसले हातेमालो कफी कार्य, शिक्षा र व्यवसाय सहयोगलाई जोड्छ।' },
    { q: 'उनको कफी शिक्षाको दृष्टिकोण के हो?', a: 'तालिम व्यावहारिक, अनुशासित र वास्तविक क्याफे कार्यप्रवाहसँग जोडिएको हुन्छ। दोहोरिने सीप, व्यावसायिक बानी र आत्मविश्वासमा जोड दिइन्छ।' },
    { q: 'के उनी संस्था र कलेजहरूसँग काम गर्छन्?', a: 'हो। संस्थागत र कलेज-आधारित तालिम कार्यक्रम उनको कामको हिस्सा हो, व्यक्ति र समूह तालिमसँगै।' },
    { q: 'के अनुपम सापकोटा अन्तर्राष्ट्रिय परियोजनाका लागि उपलब्ध छन्?', a: 'उनी नेपालमा आधारित छन् र परियोजना आवश्यकता तथा उपलब्धताअनुसार नेपाल र बाहिर काम गर्छन्।' }
  ],
  portfolio: [
    { q: 'यो पोर्टफोलियोले के देखाउँछ?', a: 'यसमा बारिस्टा तालिम सत्र, लाते आर्ट प्रदर्शन, कार्यशाला, प्रतियोगिता, कार्यक्रम, संस्थागत परियोजना, विद्यार्थी उपलब्धि र परामर्श संलग्नता देखाइएको छ।' },
    { q: 'के म कफी तालिम सत्रका उदाहरण हेर्न सक्छु?', a: 'हो। तालिम सत्र र कार्यशालाहरू पोर्टफोलियोमा दर्ज छन्, जसको विवरणसमेत छुट्टै पृष्ठमा उपलब्ध छ।' },
    { q: 'के परियोजनाबारे छलफल गर्न सकिन्छ?', a: 'हो। यहाँ देखाइएका जस्ता तालिम, संस्थागत कार्यक्रम वा परामर्शबारे सम्पर्क पृष्ठमार्फत छलफल गर्न सकिन्छ।' },
    { q: 'के विद्यार्थी उपलब्धिहरू प्रमाणित रूपमा प्रस्तुत गरिएका छन्?', a: 'विद्यार्थी कथाहरू सावधानीपूर्वक प्रस्तुत गरिएका छन्। कुनै विशेष प्लेसमेन्ट वा सम्बन्ध प्रमाणित भएपछि मात्रै पुष्टि रूपमा लेखिन्छ।' }
  ],
  experience: [
    { q: 'अनुपम सापकोटाले कुन भूमिकाहरूमा काम गरेका छन्?', a: 'उनको अनुभव बारिस्टा कार्य, क्याफे व्यवस्थापन, व्यावसायिक तालिम र कफी परामर्शसम्म फैलिएको छ।' },
    { q: 'उनी कस्ता संस्थासँग काम गरेका छन्?', a: 'कफी व्यवसाय, शैक्षिक तथा आतिथ्य सिकाइ वातावरण र सीप विकास कार्यक्रमहरूमा संलग्नता रहेको छ। विवरण प्रमाणित नभएसम्म सावधानीपूर्वक लेखिन्छ।' },
    { q: 'के उनको अन्तर्राष्ट्रिय कफी अनुभव छ?', a: 'उनी नेपाल र अन्तर्राष्ट्रिय रूपमा सिक्नेहरू तथा ग्राहकहरूसँग काम गर्छन्। विशिष्ट संस्थागत दাবी प्रमाणित भएपछि मात्रै प्रकाशित गरिन्छ।' },
    { q: 'यस अनुभवले तालिमलाई कसरी प्रभाव पार्छ?', a: 'क्याफे र टोलीको सञ्चालन अनुभवले हरेक तालिममा सिकाइने कार्यप्रवाह, मापदण्ड र व्यावहारिक बानीलाई आकार दिन्छ।' }
  ],
  testimonials: [
    { q: 'यहाँ कसका कथा देखाइएका छन्?', a: 'कफी तालिम कार्यक्रमसँग जोडिएका सिक्नेहरूका कथा यहाँ छन्। उद्धरण अनुमति सहित मात्रै प्रकाशित गरिन्छ र बाँकी स्पष्ट रूपमा चिन्हित गरिन्छ।' },
    { q: 'के प्रशंसापत्र उद्धरणहरू प्रमाणित छन्?', a: 'योगदानकर्ताले पुष्टि नगरेसम्म उद्धरणहरू बाँकी मानिन्छन्। प्लेसहोल्डर पाठलाई कहिल्यै अनुमोदित प्रशंसापत्र रूपमा प्रस्तुत गरिँदैन।' },
    { q: 'के म आफ्नो अनुभव साझा गर्न सक्छु?', a: 'हो। विचारार्थ अनुभव साझा गर्न सम्पर्क पृष्ठमार्फत सम्पर्क गर्नुहोस्।' },
    { q: 'केही प्रविष्टिहरू किन बाँकी छन्?', a: 'किनभने अनुमति वा पुष्टि अझै प्राप्त भएको छैन। अनुमोदन नभएसम्म ती स्पष्ट रूपमा चिन्हित रहन्छन्।' }
  ],
  blog: [
    { q: 'यो कफी शिक्षा ब्लगले के समेट्छ?', a: 'बारिस्टा तालिम, एस्प्रेसो, दूध टेक्स्चर र लाते आर्ट, क्याफे सञ्चालन, भर्ती र कार्यबल विकासबारे व्यावहारिक लेखहरू।' },
    { q: 'लेखहरू को लेख्छन्?', a: 'लेखहरू अनुपम सापकोटाको नेपाल तथा अन्तर्राष्ट्रिय कफी तालिम र परामर्शको व्यावहारिक अनुभवबाट लेखिएका हुन्।' },
    { q: 'के लेखहरू व्यावहारिक छन् कि सैद्धान्तिक?', a: 'व्यावहारिक छन्। प्रत्येक लेख वास्तविक क्याफे वा तालिम कार्यक्रममा लागू गर्न सकिने बानी, कार्यप्रवाह र निर्णयमा केन्द्रित हुन्छ।' },
    { q: 'के म विषय वा तालिम सहयोग माग्न सक्छु?', a: 'हो। विषय सुझाउन वा तालिम तथा परामर्शबारे छलफल गर्न सम्पर्क पृष्ठ प्रयोग गर्नुहोस्।' }
  ]
};

export function getFaqs(locale: Locale, topic: FaqTopic): Faq[] {
  return (locale === 'ne' ? ne : en)[topic] ?? en.general;
}
