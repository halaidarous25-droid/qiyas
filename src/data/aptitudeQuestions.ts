// ============================================================
// اختبار القدرات التجريبي — مشابه لاختبار القدرات العامة (قياس)
// 15 سؤالاً لفظياً + 15 سؤالاً كمياً = 30 سؤالاً
// ============================================================

export type AptitudeSection = "verbal" | "quantitative";

export interface AptitudeQuestion {
  id: string;
  n: number;
  section: AptitudeSection;
  subType:
    | "analogy"        // تناظر لفظي
    | "oddWord"        // الكلمة الشاذة
    | "sentenceComp"   // إكمال الجمل
    | "inference"      // الاستنتاج
    | "sequence"       // المتتاليات الرقمية
    | "arithmetic"     // العمليات الحسابية
    | "algebra"        // الجبر
    | "geometry"       // الهندسة
    | "logic";         // المنطق الرياضي
  text: string;
  options: string[];   // 4 خيارات (أ، ب، ج، د)
  correct: number;     // فهرس الإجابة الصحيحة (0-3)
  explanation?: string;
}

export const APTITUDE_SECTION_META: Record<AptitudeSection, { label: string; color: string; desc: string }> = {
  verbal:       { label: "القسم اللفظي",  color: "brand",   desc: "يقيس قدرتك على فهم العلاقات بين الكلمات والاستنتاج من النصوص" },
  quantitative: { label: "القسم الكمي",   color: "gold",    desc: "يقيس قدرتك على التفكير المنطقي الرياضي وحل المسائل الكمية" },
};

export const APTITUDE_QUESTIONS: AptitudeQuestion[] = [

  // ═══════════════════════════════════════════════════════════
  // القسم اللفظي (١–١٥)
  // ═══════════════════════════════════════════════════════════

  // تناظر لفظي
  {
    id: "v1", n: 1, section: "verbal", subType: "analogy",
    text: "الكتاب للقراءة كالمقص لـ…",
    options: ["الكتابة", "القطع", "الرسم", "القياس"],
    correct: 1,
    explanation: "الكتاب أداة للقراءة، والمقص أداة للقطع.",
  },
  {
    id: "v2", n: 2, section: "verbal", subType: "analogy",
    text: "الطبيب للمستشفى كالمعلم لـ…",
    options: ["المكتبة", "الملعب", "المدرسة", "الوزارة"],
    correct: 2,
    explanation: "الطبيب يعمل في المستشفى، والمعلم يعمل في المدرسة.",
  },
  {
    id: "v3", n: 3, section: "verbal", subType: "analogy",
    text: "الماء للسمك كالهواء لـ…",
    options: ["الغواصة", "الطيور", "النباتات", "الأسماك"],
    correct: 1,
    explanation: "السمك يعيش في الماء، والطيور تعيش في الهواء.",
  },
  {
    id: "v4", n: 4, section: "verbal", subType: "analogy",
    text: "الحرارة لـ «الثلج» كالضوء لـ…",
    options: ["الليل", "النهار", "الشمس", "الظلام"],
    correct: 3,
    explanation: "الحرارة تُذيب الثلج، والضوء يُزيل الظلام.",
  },

  // الكلمة الشاذة
  {
    id: "v5", n: 5, section: "verbal", subType: "oddWord",
    text: "أيّ الكلمات التالية لا تنتمي للمجموعة؟",
    options: ["القمر", "الشمس", "النجم", "النهر"],
    correct: 3,
    explanation: "القمر والشمس والنجم أجرام سماوية، أما النهر فهو عنصر مائي أرضي.",
  },
  {
    id: "v6", n: 6, section: "verbal", subType: "oddWord",
    text: "أيّ الكلمات لا تنتمي لمجموعة وسائل النقل؟",
    options: ["الطائرة", "القطار", "الجسر", "السفينة"],
    correct: 2,
    explanation: "الطائرة والقطار والسفينة وسائل نقل، أما الجسر فهو منشأة معمارية.",
  },
  {
    id: "v7", n: 7, section: "verbal", subType: "oddWord",
    text: "أيّ الكلمات لا تنتمي للمجموعة؟",
    options: ["التفاحة", "البرتقالة", "الجزر", "المانجو"],
    correct: 2,
    explanation: "التفاحة والبرتقالة والمانجو فواكه، أما الجزر فهو خضروات.",
  },

  // إكمال الجمل
  {
    id: "v8", n: 8, section: "verbal", subType: "sentenceComp",
    text: "كان الطالب _____ في دراسته حتى تفوّق على أقرانه.",
    options: ["مهملاً", "كسولاً", "مجتهداً", "متغيباً"],
    correct: 2,
    explanation: "السياق يتحدث عن التفوق، ما يستلزم الاجتهاد.",
  },
  {
    id: "v9", n: 9, section: "verbal", subType: "sentenceComp",
    text: "الصدق _____ الكذب في بناء الثقة بين الناس.",
    options: ["أضعف من", "مثل", "أقل من", "خير من"],
    correct: 3,
    explanation: "المقارنة تُرجّح الصدق على الكذب في بناء الثقة.",
  },
  {
    id: "v10", n: 10, section: "verbal", subType: "sentenceComp",
    text: "الماء _____ الحياة؛ لا يمكن للكائنات العيش دونه.",
    options: ["عدو", "أساس", "عائق", "عبء"],
    correct: 1,
    explanation: "الجملة تُعبّر عن أهمية الماء الجوهرية للحياة.",
  },

  // الاستنتاج من النص
  {
    id: "v11", n: 11, section: "verbal", subType: "inference",
    text: "«كل الطلاب المتفوقين يحضرون الندوات العلمية. سعد طالب متفوق.» ماذا نستنتج؟",
    options: [
      "سعد لا يحضر الندوات",
      "سعد يحضر الندوات العلمية",
      "بعض المتفوقين لا يحضرون",
      "الندوات مفيدة لغير المتفوقين",
    ],
    correct: 1,
    explanation: "بالقياس المنطقي: كل المتفوقين يحضرون، وسعد متفوق، إذن سعد يحضر.",
  },
  {
    id: "v12", n: 12, section: "verbal", subType: "inference",
    text: "«لا يوجد في المدينة أ أي مطعم يعمل بعد منتصف الليل. المطعم ب يعمل حتى الساعة الثانية صباحاً.» ماذا نستنتج؟",
    options: [
      "المطعم ب في مدينة أ",
      "المطعم ب ليس في مدينة أ",
      "مدينة أ لا يوجد فيها مطاعم",
      "المطعم ب مغلق بعد منتصف الليل",
    ],
    correct: 1,
    explanation: "لأن المطعم ب يعمل بعد منتصف الليل وهذا لا ينطبق على مطاعم مدينة أ، إذن المطعم ب ليس في مدينة أ.",
  },
  {
    id: "v13", n: 13, section: "verbal", subType: "inference",
    text: "«بعض المهندسين موسيقيون. كل الموسيقيين مبدعون.» أيّ الاستنتاجات صحيح؟",
    options: [
      "كل المهندسين مبدعون",
      "لا يوجد مهندس مبدع",
      "بعض المهندسين مبدعون",
      "كل المبدعين مهندسون",
    ],
    correct: 2,
    explanation: "بما أن «بعض» المهندسين موسيقيون وكل الموسيقيين مبدعون، فـ«بعض» المهندسين مبدعون.",
  },
  {
    id: "v14", n: 14, section: "verbal", subType: "analogy",
    text: "الفصل للسنة كالساعة لـ…",
    options: ["الثانية", "الدقيقة", "اليوم", "الشهر"],
    correct: 2,
    explanation: "الفصل جزء من السنة، والساعة جزء من اليوم.",
  },
  {
    id: "v15", n: 15, section: "verbal", subType: "sentenceComp",
    text: "نجح المشروع لأن الفريق كان _____ في العمل والتخطيط.",
    options: ["متقاعساً", "منقسماً", "متناسقاً", "مترددًا"],
    correct: 2,
    explanation: "النجاح ثمرة التناسق والتعاون في الفريق.",
  },

  // ═══════════════════════════════════════════════════════════
  // القسم الكمي (١٦–٣٠)
  // ═══════════════════════════════════════════════════════════

  // المتتاليات الرقمية
  {
    id: "q1", n: 16, section: "quantitative", subType: "sequence",
    text: "ما العدد التالي في المتتالية: 2، 4، 8، 16، ؟",
    options: ["24", "32", "30", "18"],
    correct: 1,
    explanation: "كل عدد يُضاعَف: 2×2=4، 4×2=8، 8×2=16، 16×2=32.",
  },
  {
    id: "q2", n: 17, section: "quantitative", subType: "sequence",
    text: "ما العدد التالي في المتتالية: 1، 4، 9، 16، 25، ؟",
    options: ["30", "36", "32", "49"],
    correct: 1,
    explanation: "هذه مربعات الأعداد الطبيعية: 1²=1، 2²=4، 3²=9، 4²=16، 5²=25، 6²=36.",
  },
  {
    id: "q3", n: 18, section: "quantitative", subType: "sequence",
    text: "ما العدد التالي في المتتالية: 100، 90، 81، 73، ؟",
    options: ["65", "66", "64", "60"],
    correct: 1,
    explanation: "الفروق تتناقص: -10، -9، -8، -7 → 73-7=66.",
  },

  // العمليات الحسابية
  {
    id: "q4", n: 19, section: "quantitative", subType: "arithmetic",
    text: "إذا كان ثمن 5 كتب 75 ريالاً، فكم يكلّف 8 كتب؟",
    options: ["100 ريال", "120 ريال", "110 ريال", "90 ريال"],
    correct: 1,
    explanation: "سعر الكتاب الواحد = 75÷5=15 ريال. ثمن 8 كتب = 15×8=120 ريال.",
  },
  {
    id: "q5", n: 20, section: "quantitative", subType: "arithmetic",
    text: "يعمل 6 عمال في إنجاز مشروع خلال 12 يوماً. كم يوماً يستغرق 9 عمال لإنجاز نفس المشروع؟",
    options: ["10 أيام", "8 أيام", "9 أيام", "6 أيام"],
    correct: 1,
    explanation: "العمل الكلي = 6×12=72 عامل×يوم. مع 9 عمال: 72÷9=8 أيام.",
  },
  {
    id: "q6", n: 21, section: "quantitative", subType: "arithmetic",
    text: "اشترى أحمد قلماً بـ 12 ريالاً وباعه بربح 25%. ما سعر البيع؟",
    options: ["14 ريال", "15 ريال", "16 ريال", "18 ريال"],
    correct: 1,
    explanation: "الربح = 25% × 12 = 3 ريال. سعر البيع = 12+3=15 ريال.",
  },
  {
    id: "q7", n: 22, section: "quantitative", subType: "arithmetic",
    text: "إذا كان 30% من عدد ما = 60، فما هو العدد؟",
    options: ["150", "200", "180", "120"],
    correct: 1,
    explanation: "العدد = 60÷0.30 = 200.",
  },

  // الجبر
  {
    id: "q8", n: 23, section: "quantitative", subType: "algebra",
    text: "إذا كان 3x + 7 = 22، فما قيمة x؟",
    options: ["3", "4", "5", "6"],
    correct: 2,
    explanation: "3x = 22-7 = 15، إذن x = 5.",
  },
  {
    id: "q9", n: 24, section: "quantitative", subType: "algebra",
    text: "إذا كان y = 2x وكان x = 4، فما قيمة y² - x?",
    options: ["60", "64", "56", "58"],
    correct: 0,
    explanation: "y = 2×4 = 8، y² = 64، y²-x = 64-4 = 60.",
  },
  {
    id: "q10", n: 25, section: "quantitative", subType: "algebra",
    text: "عمر محمد ضعف عمر أخيه. مجموع عمريهما 36 سنة. كم عمر محمد؟",
    options: ["18", "24", "12", "20"],
    correct: 1,
    explanation: "لتكن أخوه x، محمد 2x. x+2x=36 → x=12، محمد=24.",
  },

  // الهندسة
  {
    id: "q11", n: 26, section: "quantitative", subType: "geometry",
    text: "مستطيل طوله 10 سم وعرضه 6 سم. ما مساحته؟",
    options: ["60 سم²", "32 سم²", "50 سم²", "16 سم²"],
    correct: 0,
    explanation: "المساحة = الطول × العرض = 10×6 = 60 سم².",
  },
  {
    id: "q12", n: 27, section: "quantitative", subType: "geometry",
    text: "مثلث قائم الزاوية، الضلعان المحيطان بالزاوية القائمة طولاهما 3 سم و4 سم. ما طول الوتر؟",
    options: ["5 سم", "6 سم", "7 سم", "4.5 سم"],
    correct: 0,
    explanation: "بنظرية فيثاغورس: الوتر² = 3²+4² = 9+16 = 25، الوتر = 5 سم.",
  },

  // المنطق الرياضي
  {
    id: "q13", n: 28, section: "quantitative", subType: "logic",
    text: "إذا كان اليوم الأربعاء، فأيّ يوم سيكون بعد 100 يوم؟",
    options: ["الجمعة", "الثلاثاء", "السبت", "الأحد"],
    correct: 0,
    explanation: "100 ÷ 7 = 14 أسبوعاً وباقي 2. الأربعاء + يومان = الجمعة.",
  },
  {
    id: "q14", n: 29, section: "quantitative", subType: "logic",
    text: "في ساعة تقليدية، كم زاوية تشكّل عقربا الساعة عند الثالثة تماماً؟",
    options: ["60°", "90°", "45°", "120°"],
    correct: 1,
    explanation: "عند الثالثة، عقرب الساعات على الـ3 وعقرب الدقائق على الـ12، المسافة = 3 أقسام من 12 = 3/12 × 360° = 90°.",
  },
  {
    id: "q15", n: 30, section: "quantitative", subType: "logic",
    text: "إذا كانت تكلفة تلوين 10 كرات بنفس السعر 50 ريالاً، فكم تكلّف تلوين 1000 كرة؟",
    options: ["500 ريال", "5000 ريال", "1000 ريال", "2500 ريال"],
    correct: 1,
    explanation: "سعر الكرة الواحدة = 50÷10 = 5 ريال. 1000 كرة = 5×1000 = 5000 ريال.",
  },
];

// ── أنواع النتيجة ─────────────────────────────────────────────────────────────
export interface AptitudeAnswers {
  [questionId: string]: number; // فهرس الخيار المختار
}

export interface AptitudeResult {
  verbalCorrect:  number;   // من 15
  quantCorrect:   number;   // من 15
  totalCorrect:   number;   // من 30
  verbalScore:    number;   // 0..100
  quantScore:     number;   // 0..100
  totalScore:     number;   // 0..100
  band:           "ممتاز" | "جيد جداً" | "جيد" | "مقبول" | "يحتاج تطوير";
  bandColor:      "success" | "brand" | "warning" | "gold" | "muted";
  weakSection:    AptitudeSection | null;
  wrongIds:       string[];
}

export function scoreAptitude(answers: AptitudeAnswers): AptitudeResult {
  const verbal = APTITUDE_QUESTIONS.filter((q) => q.section === "verbal");
  const quant  = APTITUDE_QUESTIONS.filter((q) => q.section === "quantitative");

  const verbalCorrect = verbal.filter((q) => answers[q.id] === q.correct).length;
  const quantCorrect  = quant.filter((q) => answers[q.id] === q.correct).length;
  const totalCorrect  = verbalCorrect + quantCorrect;

  const verbalScore = Math.round((verbalCorrect / 15) * 100);
  const quantScore  = Math.round((quantCorrect  / 15) * 100);
  const totalScore  = Math.round((totalCorrect  / 30) * 100);

  const band =
    totalScore >= 90 ? "ممتاز" :
    totalScore >= 75 ? "جيد جداً" :
    totalScore >= 60 ? "جيد" :
    totalScore >= 50 ? "مقبول" : "يحتاج تطوير";

  const bandColor =
    band === "ممتاز"           ? "success" :
    band === "جيد جداً"        ? "brand"   :
    band === "جيد"             ? "warning"  :
    band === "مقبول"           ? "gold"     : "muted";

  const weakSection =
    verbalScore < quantScore - 15 ? "verbal" :
    quantScore  < verbalScore - 15 ? "quantitative" : null;

  const wrongIds = APTITUDE_QUESTIONS
    .filter((q) => answers[q.id] !== q.correct)
    .map((q) => q.id);

  return { verbalCorrect, quantCorrect, totalCorrect, verbalScore, quantScore, totalScore, band, bandColor, weakSection, wrongIds };
}
