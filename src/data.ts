import { Course, Feature, FAQItem, QuranVerse } from './types';

export const features: Feature[] = [
  {
    id: 'f1',
    title: 'Live Classes',
    titleSomali: 'Fasallo Toos Ah',
    description: 'Direct video and audio classes via Zoom or Skype for interactive learning.',
    descriptionSomali: 'Fasallo toos ah oo muuqaal iyo maqal ah adigoo isticmaalaya Zoom ama Skype.',
    iconName: 'video'
  },
  {
    id: 'f2',
    title: 'Safety',
    titleSomali: 'Badbaado',
    description: 'Ensuring digital safety for children and protection of all private student data.',
    descriptionSomali: 'Sugidda badbaadada dhijitaalka ah ee carruurta iyo dhowrista xogta ardayga.',
    iconName: 'shield'
  },
  {
    id: 'f3',
    title: 'Affordable',
    titleSomali: 'Qiimo Macquul Ah',
    description: 'High quality education at affordable prices suitable for every family globally.',
    descriptionSomali: 'Waxbarasho tayo sare leh oo ku baxaysa qiimo jaban oo ku habboon qoys kasta.',
    iconName: 'payments'
  },
  {
    id: 'f4',
    title: 'Progress Tracking',
    titleSomali: 'Dabagal Academic',
    description: "Regular detailed reports sent to parents about their child's academic journey.",
    descriptionSomali: 'Warbixino joogto ah oo loo diro waalidiinta si ay ula socdaan horumarka ilmaha.',
    iconName: 'analytics'
  }
];

export const courses: Course[] = [
  {
    id: 'c1',
    title: 'Arabic Alphabet & Al-Qaida Al-Nourania',
    titleSomali: 'Barashada Higaada, Qacida Nourania iyo kuwa kaleba',
    category: 'Beginner',
    categorySomali: 'Bilow',
    description: 'Learn the foundation of Arabic reading and proper pronunciation through Al-Qaida Al-Nourania.',
    descriptionSomali: 'Barashada higaada qacida nourania iyo kuwa kaleba muddo 3 month.',
    progressPercent: 25,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfgYFAfgzWUgLgEhqAoMdZ9m9Z9_uGJb9XyMtj_nAtQM_iJqkOsTW4afiYLgs6ku938sllQsMAlCnNL5bXA7mkmJw9qif9TaI2aoELdze_2tEGdeibAh4aT1vJCujqp39AWMrFk6z50_bV2gleHSFwIG0ah0ndGV3-Cx8iNg70p9T1JdtbO9FnEQwvPQZB3GS9vmN9efWxa6tl6_zJ616UlVnzfAY05cyWIK_UJXRxh9ZjXzfYcQi3HAWxyb-urIwJjkC5Ax6yeqQ',
    details: [
      'Pronunciation of individual Arabic throat letters (Makharij)',
      'Joining rules and dynamic vowels structure (Fathah, Kasrah, Dammah)',
      'Introduction to Al-Qaida Al-Nourania reading exercises',
      'One-on-one reading test sessions'
    ],
    duration: '3 Months / 3 Bilood',
    level: 'Beginner'
  },
  {
    id: 'c2',
    title: 'Quran Memorization (Hifz)',
    titleSomali: "Xifdiga Qur'aanka Kariimka",
    category: 'Core',
    categorySomali: 'Laf-dhabar',
    description: "Systematic memorization schedules tailored to each student's capacity and pace.",
    descriptionSomali: 'Xifdiga quranka muddo kooban.',
    progressPercent: 50,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjCk7rd9WP4PovtN8W1aO9s-espn8Uc6ZPQdwVOpd8F64pYOUI52hfflXgYsNXY4IEh8FQrHI9tkz-niyCnDtLy16f8w1FfrsQd1fDEmsaMS-qfob5yWMOSKvpnHVO918Oevfq3Kdv71l3TZWhAkJW0dvJ4xDHFYRvqUuvFd1Fbi_YiLdM-DIfKCx5EqEmJX1PhTOOmSohK6MSDe9ptQBbMZM-ha8v68Yrlaj5aOk_Q559J-OGsPwqg9hPWkXG8VRZnXRa8mZju-Y',
    details: [
      'Tailor-made schedules based on modern retention techniques',
      'Daily revision (Sabaq, Sabqi, Amfta)',
      'Weekly oral tests of memorized sections',
      'Comprehensive mentorship and focus strategy'
    ],
    duration: 'Highly Tailored / Muddo Kooban',
    level: 'Core'
  },
  {
    id: 'c3',
    title: 'Arabic Language Program',
    titleSomali: 'Barashada Luuqada Carabiga',
    category: 'Core',
    categorySomali: 'Laf-dhabar',
    description: 'Comprehensive course covering daily conversations, writing, and vocabulary.',
    descriptionSomali: 'Barashada luuqada carabiga muddo 6 month.',
    progressPercent: 75,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3-fkWd4cin-MMPcQsODSjMN7anEv3L--TwOH_5Y16hldKTNlsxETcesHM0pHIPkWJuQ66W5gmLLp4uWDKUPHbqpye6jrWPoZN-5U2fgrYfBS1bQ2vD__gsdBsBMb1YNDiem4cw853qpzMK09Xzn2F6Wx8Ozky2OTF_pEx7MfqgD5gcAQF1f8D0mcH-wpiYXzbkFFoqAcZYg_6DrQjftlIMMcncXlo_USicPHjp9YyC2POBg2QaJuyRrLmAXuRkgWlZd5j4JM8wpI',
    details: [
      'Arabic vocabulary for daily life settings',
      'Basic and intermediate dialogue practice',
      'Rules of writing and reading comprehension',
      'Regular conversational mock tests'
    ],
    duration: '6 Months / 6 Bilood',
    level: 'Core'
  },
  {
    id: 'c4',
    title: 'Islamic Sharia Sciences',
    titleSomali: 'Culuumta Shareecada Islaamka',
    category: 'Advanced',
    categorySomali: 'Sare',
    description: 'Comprehensive study of Fiqh, Tafsir, Hadith, Nahwi, Sarfi, Aqeedah, Mutuun, Tajweed, and Quran Recitations.',
    descriptionSomali: 'Culuumta shareecada islamka xadiiska tafsiir fiqih naxwe sarfi caqiido mutuunta tajwiidka iyo 10 qira ad.',
    progressPercent: 100,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6FsEYkdcXCqT0dS1CHdLSRAAsWYfTPTyz-Kg9ncq19tmHCBr2weqniNBuuBSv190dtsyBIHDV3NU_1waD7Ux4Kg2-yBtRHRD6eNNNMk2ju8BG2IAb7B3azG3jFabKRQxdMP30hZrjLtEBpd5_lNA9_WwkXhaid3V7Mugb3vqcT4hHj0ByU0Px9U8n2_7tDdd-qUCdMq3bKC1H2ezVgqYfXvMthvd4836wdmD8NWhSizAWZIzfkl-NK2PoMCt_bqggZju34inpPd8',
    details: [
      'Xadiiska iyo Tafsiirka Qur\'aanka Kariimka',
      'Naxwe (Grammar), Sarfi (Morphology), iyo Caqiidada saxda ah',
      'Ogow Mutuunta la isku raacsan yahay',
      'Ahmiyada Tajwiidka sare iyo 10-ka Qira\'adood ee caanka ah'
    ],
    duration: 'Ongoing program',
    level: 'Advanced'
  }
];

export const quranQuotes: QuranVerse[] = [
  {
    arabic: "وَإِنَّهُ لَتَنْزِيلُ رَبِّ الْعَالَمِينَ * نَزَلَ بِهِ الرُّوحُ الْأَمِينُ * عَلَىٰ قَلْبِكَ لِتَكُونَ مِنَ الْمُنْذِرِينَ * بِلِسَانٍ عَرَبِيٍّ مُبِينٍ",
    somali: "Qurʼaankuna waa soo dajintii Barbaariyaha uumiyaha. Waxaa kula soo degay Ruuxii Aaminka ahaa (Jibriil). Isagoo ku riday Qalbigaaga si aad uga mid noqoto u-digayaasha. Af Carabi oo cad.",
    english: "And indeed, the Quran is the revelation of the Lord of the worlds. The Trustworthy Spirit has brought it down. Upon your heart, [O Muhammad] - that you may be of the warners. In a clear Arabic language.",
    reference: "Surah Ash-Shu'ara (26:192-195)"
  },
  {
    arabic: "إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ",
    somali: "Anagaa soo dejinay xusidda (Qur'aanka) anagaana u dhowrayna.",
    english: "Indeed, it is We who sent down the Quran and indeed, We will be its guardian.",
    reference: "Surah Al-Hijr (15:9)"
  },
  {
    arabic: "كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ وَلِيَتَذَكَّرَ أُولُو الْأَلْبَابِ",
    somali: "Kani waa Kitaab barakaysan oo aan kuu soo dejinnay si ay u dhuuxaan aayadihiisa, waano u qaataan kuwa garaadka lihi.",
    english: "This is a blessed Book which We have revealed to you, [O Muhammad], that they might reflect upon its verses and that those of understanding would be reminded.",
    reference: "Surah Sad (38:29)"
  },
  {
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    somali: "\"Kan ugu wanaagsan kiinna waa kan barta Qur'aanka, dadkana bara.\"",
    english: "\"The best among you are those who learn the Quran and teach it.\"",
    reference: "Nabiga (NNKH) / Prophet Muhammad (PBUH)"
  }
];

export const faqs: FAQItem[] = [
  {
    question: "Sidee u bilawdaan fasalada?",
    questionSomali: "Sidee u bilawdaan fasalada?",
    answer: "Fasalladayadu waxay ku dhacaan internetka. Markaad is-diiwaangeliso, maamulkayagu wuxuu kula xiriirayaa WhatsApp si uu u habeeyo jadwalkaaga iyo gelitaanka fasalkaaga Tooska ah.",
    answerSomali: "We offer interactive 1-on-1 virtual classrooms on Zoom, Skype, and customized digital platforms to suit your children's learning speed."
  },
  {
    question: "Do you provide certificates upon program completion?",
    questionSomali: "Miyaad bixisaan shahaadooyin markii la dhameeyo koorsada?",
    answer: "Yes, all students who successfully complete a defined course level receive an official, validated academy certificate with their teachers evaluation.",
    answerSomali: "Haa, dhammaan ardayda ku guuleysta inay dhammeeyaan heerarka kooras kasta iyo imtixaanka waxay helayaan Shahaado rasmi ah."
  },
  {
    question: "Waa kuwan jadwalada diyaarka ah?",
    questionSomali: "Maxay yihiin jadwalada waxbarashada ee jira?",
    answer: "We offer highly flexible timings: morning, afternoon, and evening tracks across global time zones (Europe, North America, East Africa).",
    answerSomali: "Waxa aan bixinaa jadwal aad u dabacsan oo ku habboon waqtiga firaaqadaada: subax, galab, iyo habeen intaba si ay fursad u helaan dhammaan ardaydu."
  },
  {
    question: "How do you ensure child safety during online lessons?",
    questionSomali: "Sidee loo xaqiijiyaa bedqabka carruurta inta lagu jiro fasallada?",
    answer: "All live classes are 100% private, recorded for parents-only security auditing, and taught exclusively by verified, certified teachers.",
    answerSomali: "Fasalladu waa kuwo ammaan ah oo gaar ah, waxaa la hubiyaa macallimiinta, sidoo kale waalidiintu waxay heli karaan warbixin iyo duubis muujinaya kalsoonida."
  }
];
