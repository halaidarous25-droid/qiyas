// =====================================================================
// اختبار التخصص — «كيف تختار تخصصك»
// مستقل تمامًا عن مقياس القيادة: أسئلته ومحاوره ونتائجه وصفحاته خاصة به.
//
// يقوم على أربعة أبعاد (قدرات أولًا ثم رغبات ثم فرص متاحة):
//   ١) أنماط التفكير A/B/C/D — مطوّرة من «مقياس كيف تختار تخصصك» (الملف المعتمد)،
//      ٤٨ عبارة (١٢ لكل نمط)، بسلّم رباعي ٠–٣ بدل الثلاثي لدقة أعلى.
//   ٢) الميول المهنية (نموذج هولاند RIASEC) — الأكثر استخدامًا عالميًا في التوجيه
//      لاختيار التخصص (مثل O*NET Interest Profiler)، ٣٦ نشاطًا (٦ لكل ميل).
//   ٣) الرغبات والوعي بالتخصص — الطالب يختار حتى ٥ تخصصات يرغبها، ويقيس وعيه بها.
//   ٤) الفرص المتاحة — المسار الثانوي، النسبة التقريبية، الاستعداد للانتقال.
// الناتج: النمط الغالب + رمز هولاند + ترتيب التخصصات الأنسب مع نسبة مواءمة وأسباب.
// =====================================================================

export type Pattern = "A" | "B" | "C" | "D";
export type Riasec = "R" | "I" | "A" | "S" | "E" | "C";
export type Track = "general" | "health" | "cs_eng" | "business" | "sharia";
export type GpaBand = "lt75" | "75_85" | "85_95" | "gt95";

// ---------------------------------------------------------------------
// ١) أنماط التفكير
// ---------------------------------------------------------------------
export const PATTERN_META: Record<Pattern, { name: string; short: string; desc: string; strengths: string[]; color: string }> = {
  A: {
    name: "النمط التحليلي المنطقي", short: "تحليلي",
    desc: "تفكّر بالدليل والبرهان، وتحب الأرقام والتحليل والتقنية، وتتخذ قرارك بالعقل لا بالعاطفة.",
    strengths: ["التحليل والاستنتاج", "التعامل مع الأرقام والتقنية", "الحزم وتطبيق الأنظمة"],
    color: "#2563eb",
  },
  B: {
    name: "النمط التنظيمي الإجرائي", short: "تنظيمي",
    desc: "منظّم ودقيق ومنضبط، تحب التعليمات الواضحة والتفاصيل والتنفيذ المتقن والمواعيد.",
    strengths: ["الدقة والإتقان", "التنظيم والترتيب", "الالتزام والانضباط"],
    color: "#059669",
  },
  C: {
    name: "النمط الاجتماعي الإنساني", short: "اجتماعي",
    desc: "تحب الناس ومساعدتهم والاستماع لهم، عاطفي ومتسامح، وتجد سعادتك في خدمة الآخرين.",
    strengths: ["التواصل والتعاطف", "مساعدة الآخرين", "بناء العلاقات"],
    color: "#db2777",
  },
  D: {
    name: "النمط الإبداعي الابتكاري", short: "إبداعي",
    desc: "تحب الفن والأفكار الجديدة والتغيير والمغامرة، وتنظر للصورة الكاملة لا للتفاصيل.",
    strengths: ["الخيال والابتكار", "المرونة وحب التغيير", "رؤية الصورة الكلية"],
    color: "#d97706",
  },
};

export interface PatternItem { id: string; pattern: Pattern; text: string }

export const PATTERN_ITEMS: PatternItem[] = [
  // A — التحليلي المنطقي
  { id: "pa1",  pattern: "A", text: "لا أصدّق الأمور ولا أتقبّلها إلا بالدليل والبرهان" },
  { id: "pa2",  pattern: "A", text: "أحب الحساب والتعامل مع الأرقام" },
  { id: "pa3",  pattern: "A", text: "أصرف مالي بحساب، ولا أنفقه إلا فيما أحتاجه ويهمّني" },
  { id: "pa4",  pattern: "A", text: "أستطيع التخطيط لرحلة أو الإشراف على ميزانيتها" },
  { id: "pa5",  pattern: "A", text: "أتخذ قراري وفق المنطق والعقل لا وفق العاطفة والمشاعر" },
  { id: "pa6",  pattern: "A", text: "أحب تحليل الأشياء ومعرفة أسبابها: لماذا حدث؟ وماذا نستنتج؟" },
  { id: "pa7",  pattern: "A", text: "يصفني الآخرون بأنني صريح أو منطقي" },
  { id: "pa8",  pattern: "A", text: "أُجيد التعامل مع الأجهزة والحاسب والتقنية" },
  { id: "pa9",  pattern: "A", text: "أتميّز في مادة الرياضيات أو أحبها" },
  { id: "pa10", pattern: "A", text: "يفضّلني الآخرون، أو أفضّل أنا، أن أكون قائدًا أو مسؤولًا عن العمل" },
  { id: "pa11", pattern: "A", text: "أمتلك معرفة جيدة بالموضوعات العلمية والتقنية وأتابعها" },
  { id: "pa12", pattern: "A", text: "أرى أن الأنظمة يجب أن تُطبَّق بحزم ودون مجاملات" },
  // B — التنظيمي الإجرائي
  { id: "pb1",  pattern: "B", text: "أنا حذر وحريص، وأهتم بعواقب الأمور" },
  { id: "pb2",  pattern: "B", text: "أنا منظّم ومرتّب، ولا أحب الفوضى في أموري" },
  { id: "pb3",  pattern: "B", text: "أحافظ على أغراضي وممتلكاتي" },
  { id: "pb4",  pattern: "B", text: "أنفّذ ما يُطلب مني بدقة" },
  { id: "pb5",  pattern: "B", text: "أرتاح في أعمال الترتيب والتنظيم والتصنيف" },
  { id: "pb6",  pattern: "B", text: "أهتم بمواعيدي ولا أتأخر عنها إلا نادرًا" },
  { id: "pb7",  pattern: "B", text: "يصفني الناس بأنني نظامي أو منضبط" },
  { id: "pb8",  pattern: "B", text: "أحب معرفة تفاصيل العمل الذي سأقوم به أو المكان الذي سأذهب إليه" },
  { id: "pb9",  pattern: "B", text: "إذا اشتريت جهازًا جديدًا قرأت دليل التشغيل قبل استخدامه" },
  { id: "pb10", pattern: "B", text: "أحب العمل والتنفيذ أكثر من التفكير والتخطيط" },
  { id: "pb11", pattern: "B", text: "أفضّل التعليمات المحددة الواضحة على ترك الأمر دون توجيه" },
  { id: "pb12", pattern: "B", text: "أنجز واجباتي أولًا بأول ولا أحب تأجيلها" },
  // C — الاجتماعي الإنساني
  { id: "pc1",  pattern: "C", text: "أحب مساعدة الآخرين وأستمتع بخدمتهم حتى دون مقابل" },
  { id: "pc2",  pattern: "C", text: "أحب الحديث مع الآخرين عن مشاعري أو مشاعرهم" },
  { id: "pc3",  pattern: "C", text: "يصفني الناس بأنني عاطفي أو حسّاس أو متسامح" },
  { id: "pc4",  pattern: "C", text: "أنا اجتماعي، أحب الاجتماع بالناس والحديث معهم" },
  { id: "pc5",  pattern: "C", text: "أبذل من وقتي ومالي للآخرين وأكرم من حولي" },
  { id: "pc6",  pattern: "C", text: "لا أحب أن أُغضب الآخرين أو أخسرهم حتى لو أساؤوا إليّ" },
  { id: "pc7",  pattern: "C", text: "أستمع لمشكلات الآخرين وأسعى لحلّها ما استطعت" },
  { id: "pc8",  pattern: "C", text: "كثيرًا ما أقدّم احتياجات الآخرين على احتياجاتي" },
  { id: "pc9",  pattern: "C", text: "أحب الشعر أو القصص أو الإلقاء" },
  { id: "pc10", pattern: "C", text: "أجمل اللحظات عندي هي التي أخدم فيها الآخرين" },
  { id: "pc11", pattern: "C", text: "علاقتي الطيبة مع الآخرين من أعزّ ما أملك" },
  { id: "pc12", pattern: "C", text: "يصعب عليّ أن أقول «لا» عندما يطلب مني أحد شيئًا" },
  // D — الإبداعي الابتكاري
  { id: "pd1",  pattern: "D", text: "أحب الرسم أو الخط أو الأعمال الفنية" },
  { id: "pd2",  pattern: "D", text: "أعمل بطريقتي الخاصة ولا أتقيّد كثيرًا بالترتيب" },
  { id: "pd3",  pattern: "D", text: "عند شراء جهاز جديد أجرّب تشغيله بنفسي دون الرجوع للتعليمات" },
  { id: "pd4",  pattern: "D", text: "أشعر أن كثرة الأنظمة والتعليمات تقيّدني" },
  { id: "pd5",  pattern: "D", text: "أحب المرونة في المواعيد أكثر من الالتزام الصارم بها" },
  { id: "pd6",  pattern: "D", text: "يصفني الناس بأنني مغامر أو أحب المفاجآت" },
  { id: "pd7",  pattern: "D", text: "أستمتع بروح الدعابة والمرح" },
  { id: "pd8",  pattern: "D", text: "أحب معرفة الخلاصة (الزبدة) ولا أحب التفاصيل الدقيقة" },
  { id: "pd9",  pattern: "D", text: "تأتيني أفكار غير عادية قد يراها الآخرون غريبة" },
  { id: "pd10", pattern: "D", text: "أحب التجديد في أدواتي وأجهزتي ولا أستمر على شيء واحد طويلًا" },
  { id: "pd11", pattern: "D", text: "أكره الروتين وأحب التغيير دائمًا" },
  { id: "pd12", pattern: "D", text: "أتحمّس لأهدافي وطموحاتي وأكرّس لها وقتي وجهدي" },
];

export const PATTERN_SCALE = [
  { value: 0, label: "لا تنطبق عليّ" },
  { value: 1, label: "نادرًا" },
  { value: 2, label: "أحيانًا" },
  { value: 3, label: "دائمًا" },
];

// ---------------------------------------------------------------------
// ٢) الميول المهنية (هولاند RIASEC)
// ---------------------------------------------------------------------
export const RIASEC_META: Record<Riasec, { name: string; desc: string; color: string }> = {
  R: { name: "الواقعي (العملي)",    desc: "يحب العمل باليدين والأدوات والآلات والأنشطة الميدانية.", color: "#64748b" },
  I: { name: "الباحث (العلمي)",     desc: "يحب البحث والتجريب وحل المسائل العلمية وفهم الظواهر.",  color: "#2563eb" },
  A: { name: "الفني (الإبداعي)",     desc: "يحب التعبير والتصميم والكتابة والفنون والأفكار الجديدة.", color: "#d97706" },
  S: { name: "الاجتماعي",           desc: "يحب التعليم والمساعدة والإرشاد والعناية بالناس.",        color: "#db2777" },
  E: { name: "المغامر (الريادي)",    desc: "يحب القيادة والإقناع والتجارة وإدارة المشاريع.",          color: "#7c3aed" },
  C: { name: "التقليدي (التنظيمي)", desc: "يحب البيانات والسجلات والأنظمة والعمل المكتبي الدقيق.",   color: "#059669" },
};

export interface InterestItem { id: string; type: Riasec; text: string }

export const INTEREST_ITEMS: InterestItem[] = [
  { id: "ir1", type: "R", text: "أصلح جهازًا أو دراجة أو قطعة أثاث بنفسي" },
  { id: "ir2", type: "R", text: "أعمل في ورشة أو مختبر بالأدوات والمعدات" },
  { id: "ir3", type: "R", text: "أركّب نموذجًا أو أبني مجسّمًا" },
  { id: "ir4", type: "R", text: "أعمل في الميدان أو خارج المكتب" },
  { id: "ir5", type: "R", text: "أشغّل آلات أو أقود مركبات أو طائرات" },
  { id: "ir6", type: "R", text: "أزرع نباتًا أو أعتني بالحيوانات" },

  { id: "ii1", type: "I", text: "أجري تجربة علمية وأسجّل نتائجها" },
  { id: "ii2", type: "I", text: "أحل مسألة رياضية أو لغزًا منطقيًا صعبًا" },
  { id: "ii3", type: "I", text: "أقرأ عن اكتشافات العلوم والطب والفضاء" },
  { id: "ii4", type: "I", text: "أبحث عن سبب ظاهرة طبيعية أو مرض" },
  { id: "ii5", type: "I", text: "أكتب برنامجًا حاسوبيًا أو أحلّل بيانات" },
  { id: "ii6", type: "I", text: "أدرس جسم الإنسان أو الكائنات الحية" },

  { id: "ia1", type: "A", text: "أرسم أو أصمّم شعارًا أو ملصقًا" },
  { id: "ia2", type: "A", text: "أكتب قصة أو مقالًا أو قصيدة" },
  { id: "ia3", type: "A", text: "أصوّر وأُنتج مقاطع مرئية" },
  { id: "ia4", type: "A", text: "أصمّم ديكورًا أو مبنى أو مساحة" },
  { id: "ia5", type: "A", text: "أقدّم عرضًا أو برنامجًا إعلاميًا" },
  { id: "ia6", type: "A", text: "أتعلم لغة جديدة وأتذوّق آدابها" },

  { id: "is1", type: "S", text: "أشرح درسًا لزملائي أو لطفل" },
  { id: "is2", type: "S", text: "أساعد مريضًا أو كبير سن" },
  { id: "is3", type: "S", text: "أشارك في عمل تطوعي أو خيري" },
  { id: "is4", type: "S", text: "أستمع لشخص لديه مشكلة وأرشده" },
  { id: "is5", type: "S", text: "أدرّب فريقًا رياضيًا أو أنظّم نشاطًا للطلاب" },
  { id: "is6", type: "S", text: "أوعّي الناس بالصحة أو الدين أو السلامة" },

  { id: "ie1", type: "E", text: "أقود فريقًا لإنجاز مشروع" },
  { id: "ie2", type: "E", text: "أبيع منتجًا أو أسوّق لفكرة" },
  { id: "ie3", type: "E", text: "أبدأ مشروعًا تجاريًا صغيرًا خاصًا بي" },
  { id: "ie4", type: "E", text: "أقنع الآخرين برأيي أو أفاوض على صفقة" },
  { id: "ie5", type: "E", text: "أترشّح لمنصب في المدرسة أو النادي" },
  { id: "ie6", type: "E", text: "أتابع أخبار الاقتصاد والشركات" },

  { id: "ic1", type: "C", text: "أنظّم ملفات وجداول بيانات" },
  { id: "ic2", type: "C", text: "أراجع حسابات أو فواتير للتأكد من صحتها" },
  { id: "ic3", type: "C", text: "أتبع إجراءات واضحة خطوة بخطوة" },
  { id: "ic4", type: "C", text: "أُدخل بيانات وأحدّث السجلات" },
  { id: "ic5", type: "C", text: "أرتّب مكتبة أو مستودعًا وأصنّف محتوياته" },
  { id: "ic6", type: "C", text: "أعدّ جدولًا زمنيًا أو ميزانية وألتزم بها" },
];

export const INTEREST_SCALE = [
  { value: 0, label: "لا أحبه" },
  { value: 1, label: "لا مانع" },
  { value: 2, label: "أحبه" },
];

// ---------------------------------------------------------------------
// ٣) الوعي بالتخصص (من قسم «ما رغباتك؟» في الملف)
// ---------------------------------------------------------------------
export const AWARENESS_ITEMS = [
  { id: "aw1", text: "أعرف معلومات كافية عن التخصص الذي أرغبه" },
  { id: "aw2", text: "أعرف مدة دراسة التخصص" },
  { id: "aw3", text: "أعرف النسبة المطلوبة للقبول فيه" },
  { id: "aw4", text: "أعرف طبيعة المواد التي سأدرسها وطريقة دراستها" },
  { id: "aw5", text: "سألت أحدًا يدرس في هذا التخصص عن طبيعة الدراسة" },
  { id: "aw6", text: "سألت أحد الخرّيجين عن طبيعة العمل وفرصه" },
  { id: "aw7", text: "زرت الجامعة أو تحدثت مع المرشد الأكاديمي" },
  { id: "aw8", text: "اطلعت على موقع الجامعة أو الكلية الإلكتروني" },
  { id: "aw9", text: "أعرف الوظائف التي يؤهلني لها التخصص" },
  { id: "aw10", text: "أعرف طبيعة العمل بعد التخرج" },
  { id: "aw11", text: "أعرف الجامعات التي تدرّس هذا التخصص" },
];
export const AWARENESS_SCALE = [
  { value: 0, label: "لا" },
  { value: 1, label: "نوعًا ما" },
  { value: 2, label: "نعم" },
];

export const CHOICE_SOURCES = ["رغبة شخصية", "الأهل", "الأصدقاء", "مشورة متخصص", "سمعة التخصص", "دون توجيه"];

// ---------------------------------------------------------------------
// ٤) الفرص المتاحة
// ---------------------------------------------------------------------
export const TRACKS: { key: Track; label: string }[] = [
  { key: "general",  label: "المسار العام" },
  { key: "health",   label: "مسار الصحة والحياة" },
  { key: "cs_eng",   label: "مسار علوم الحاسب والهندسة" },
  { key: "business", label: "مسار إدارة الأعمال" },
  { key: "sharia",   label: "المسار الشرعي" },
];
export const GPA_BANDS: { key: GpaBand; label: string; v: number }[] = [
  { key: "lt75",  label: "أقل من ٧٥٪",  v: 70 },
  { key: "75_85", label: "٧٥ – ٨٥٪",    v: 80 },
  { key: "85_95", label: "٨٥ – ٩٥٪",    v: 90 },
  { key: "gt95",  label: "أعلى من ٩٥٪", v: 97 },
];

// ---------------------------------------------------------------------
// دليل التخصصات: الأنماط من الملف المعتمد + رموز هولاند + المسارات المؤهلة + نسبة تقريبية
// (النسب استرشادية تختلف بين الجامعات — يتحقق الطالب منها في موقع الجامعة)
// ---------------------------------------------------------------------
export interface Major {
  key: string; name: string; field: string;
  patterns: Pattern[]; riasec: Riasec[];
  tracks: Track[] | "any"; minGpa: number;
}
const SCI: Track[] = ["general", "health", "cs_eng"];
const HEALTH: Track[] = ["general", "health"];
const ENG: Track[] = ["general", "cs_eng"];

export const MAJORS: Major[] = [
  // الهندسة والحاسب
  { key: "elec_eng",  name: "الهندسة الكهربائية",         field: "الهندسة",          patterns: ["A", "D"],      riasec: ["R", "I"],      tracks: ENG, minGpa: 85 },
  { key: "mech_eng",  name: "الهندسة الميكانيكية",        field: "الهندسة",          patterns: ["B", "A"],      riasec: ["R", "I"],      tracks: ENG, minGpa: 85 },
  { key: "civil_eng", name: "الهندسة المدنية",            field: "الهندسة",          patterns: ["A", "B"],      riasec: ["R", "I", "C"], tracks: ENG, minGpa: 85 },
  { key: "ind_eng",   name: "الهندسة الصناعية",           field: "الهندسة",          patterns: ["B", "A"],      riasec: ["I", "C", "E"], tracks: ENG, minGpa: 85 },
  { key: "pet_eng",   name: "هندسة البترول",              field: "الهندسة",          patterns: ["A"],           riasec: ["R", "I"],      tracks: ENG, minGpa: 90 },
  { key: "arch",      name: "العمارة وعلوم البناء",       field: "العمارة والتخطيط", patterns: ["D", "A", "B"], riasec: ["A", "R", "I"], tracks: ENG, minGpa: 85 },
  { key: "planning",  name: "التخطيط العمراني",           field: "العمارة والتخطيط", patterns: ["A", "D"],      riasec: ["I", "A", "E"], tracks: ENG, minGpa: 80 },
  { key: "cs",        name: "علوم الحاسب",                field: "الحاسب",           patterns: ["A", "B", "D"], riasec: ["I", "R", "C"], tracks: ENG, minGpa: 85 },
  { key: "cyber",     name: "الأمن السيبراني",            field: "الحاسب",           patterns: ["A", "B"],      riasec: ["I", "C", "R"], tracks: ENG, minGpa: 85 },
  { key: "ai_data",   name: "الذكاء الاصطناعي وعلم البيانات", field: "الحاسب",       patterns: ["A", "D"],      riasec: ["I", "C"],      tracks: ENG, minGpa: 88 },
  { key: "aviation",  name: "الطيران",                    field: "الطيران",          patterns: ["D", "A"],      riasec: ["R", "E"],      tracks: ENG, minGpa: 80 },
  // الصحة
  { key: "medicine",  name: "الطب البشري",               field: "الصحة",            patterns: ["B", "A", "C"], riasec: ["I", "S"],      tracks: HEALTH, minGpa: 95 },
  { key: "surgery",   name: "الجراحة والطب السريري",      field: "الصحة",            patterns: ["B", "A"],      riasec: ["I", "R", "S"], tracks: HEALTH, minGpa: 95 },
  { key: "pharmacy",  name: "الصيدلة",                   field: "الصحة",            patterns: ["B"],           riasec: ["I", "C"],      tracks: HEALTH, minGpa: 90 },
  { key: "nursing",   name: "التمريض",                   field: "الصحة",            patterns: ["C", "B"],      riasec: ["S", "I"],      tracks: HEALTH, minGpa: 80 },
  { key: "physio",    name: "العلاج الطبيعي",            field: "الصحة",            patterns: ["C"],           riasec: ["S", "R", "I"], tracks: HEALTH, minGpa: 88 },
  { key: "labs",      name: "المختبرات الطبية",          field: "الصحة",            patterns: ["B"],           riasec: ["I", "C", "R"], tracks: HEALTH, minGpa: 85 },
  { key: "health_info", name: "المعلوماتية والسجلات الصحية", field: "الصحة",        patterns: ["B"],           riasec: ["C", "I"],      tracks: SCI, minGpa: 75 },
  { key: "med_devices", name: "الأجهزة الطبية",          field: "الصحة",            patterns: ["B", "A"],      riasec: ["R", "I"],      tracks: SCI, minGpa: 80 },
  { key: "psych_med", name: "الطب النفسي",               field: "الصحة",            patterns: ["C", "A"],      riasec: ["I", "S"],      tracks: HEALTH, minGpa: 95 },
  // العلوم
  { key: "math",      name: "الرياضيات",                 field: "العلوم",           patterns: ["A"],           riasec: ["I", "C"],      tracks: SCI, minGpa: 75 },
  { key: "physics",   name: "الفيزياء",                  field: "العلوم",           patterns: ["A"],           riasec: ["I", "R"],      tracks: SCI, minGpa: 75 },
  { key: "chemistry", name: "الكيمياء",                  field: "العلوم",           patterns: ["B"],           riasec: ["I", "R"],      tracks: SCI, minGpa: 75 },
  { key: "biology",   name: "الأحياء والأحياء الدقيقة",  field: "العلوم",           patterns: ["B"],           riasec: ["I", "R"],      tracks: SCI, minGpa: 75 },
  { key: "astronomy", name: "الفلك وعلوم الفضاء",        field: "العلوم",           patterns: ["B", "A"],      riasec: ["I"],           tracks: SCI, minGpa: 80 },
  { key: "geology",   name: "الجيولوجيا",                field: "العلوم",           patterns: ["D"],           riasec: ["I", "R"],      tracks: SCI, minGpa: 75 },
  { key: "agri",      name: "العلوم الزراعية",           field: "العلوم",           patterns: ["A", "B", "C"], riasec: ["R", "I"],      tracks: SCI, minGpa: 70 },
  // الأعمال والقانون
  { key: "accounting", name: "المحاسبة",                 field: "الأعمال",          patterns: ["A", "B"],      riasec: ["C", "E"],      tracks: "any", minGpa: 80 },
  { key: "finance",   name: "المالية والاقتصاد",         field: "الأعمال",          patterns: ["A", "B", "D"], riasec: ["E", "I", "C"], tracks: "any", minGpa: 80 },
  { key: "bus_admin", name: "إدارة الأعمال",             field: "الأعمال",          patterns: ["A", "D"],      riasec: ["E", "C"],      tracks: "any", minGpa: 75 },
  { key: "pub_admin", name: "الإدارة العامة",            field: "الأعمال",          patterns: ["A", "B"],      riasec: ["E", "C"],      tracks: "any", minGpa: 75 },
  { key: "marketing", name: "التسويق",                   field: "الأعمال",          patterns: ["C", "D"],      riasec: ["E", "A", "S"], tracks: "any", minGpa: 75 },
  { key: "hospitality", name: "السياحة والإدارة الفندقية", field: "الأعمال",        patterns: ["C", "D"],      riasec: ["E", "S"],      tracks: "any", minGpa: 70 },
  { key: "law",       name: "القانون",                   field: "القانون والسياسة", patterns: ["A", "B"],      riasec: ["E", "I"],      tracks: "any", minGpa: 85 },
  { key: "politics",  name: "العلوم السياسية",           field: "القانون والسياسة", patterns: ["A"],           riasec: ["E", "S", "I"], tracks: "any", minGpa: 80 },
  { key: "military",  name: "الكليات العسكرية والأمنية", field: "القانون والسياسة", patterns: ["A", "B"],      riasec: ["R", "E"],      tracks: "any", minGpa: 75 },
  // الإنسانيات والتربية والشريعة
  { key: "arabic",    name: "اللغة العربية",             field: "اللغات",           patterns: ["A", "B"],      riasec: ["A", "S"],      tracks: "any", minGpa: 70 },
  { key: "languages", name: "اللغات الأجنبية والترجمة",  field: "اللغات",           patterns: ["A", "B"],      riasec: ["A", "S", "C"], tracks: "any", minGpa: 80 },
  { key: "media",     name: "الإعلام والاتصال",          field: "الإعلام",          patterns: ["D"],           riasec: ["A", "E", "S"], tracks: "any", minGpa: 80 },
  { key: "art_edu",   name: "التصميم والتربية الفنية",   field: "الفنون والتصميم",  patterns: ["D"],           riasec: ["A", "R"],      tracks: "any", minGpa: 70 },
  { key: "history",   name: "التاريخ والآثار والمتاحف",  field: "الإنسانيات",       patterns: ["B", "D", "C"], riasec: ["I", "A", "C"], tracks: "any", minGpa: 70 },
  { key: "geography", name: "الجغرافيا ونظم المعلومات الجغرافية", field: "الإنسانيات", patterns: ["D"],       riasec: ["I", "R"],      tracks: "any", minGpa: 70 },
  { key: "libraries", name: "المكتبات والمعلومات",       field: "الإنسانيات",       patterns: ["B"],           riasec: ["C", "I"],      tracks: "any", minGpa: 70 },
  { key: "psychology", name: "علم النفس",                field: "العلوم الاجتماعية", patterns: ["C"],          riasec: ["S", "I"],      tracks: "any", minGpa: 80 },
  { key: "sociology", name: "علم الاجتماع والخدمة الاجتماعية", field: "العلوم الاجتماعية", patterns: ["C"],    riasec: ["S"],           tracks: "any", minGpa: 70 },
  { key: "special_ed", name: "التربية الخاصة",           field: "التربية",          patterns: ["C"],           riasec: ["S"],           tracks: "any", minGpa: 75 },
  { key: "gifted_ed", name: "رعاية الموهوبين",           field: "التربية",          patterns: ["D", "C"],      riasec: ["S", "A"],      tracks: "any", minGpa: 80 },
  { key: "pe",        name: "التربية البدنية وعلوم الرياضة", field: "التربية",      patterns: ["C"],           riasec: ["S", "R"],      tracks: "any", minGpa: 70 },
  { key: "islamic",   name: "الدراسات الإسلامية والدعوة", field: "الشريعة",         patterns: ["C", "B"],      riasec: ["S", "I"],      tracks: "any", minGpa: 70 },
  { key: "sharia",    name: "أصول الدين والقراءات",      field: "الشريعة",          patterns: ["B"],           riasec: ["S", "C", "I"], tracks: "any", minGpa: 70 },
  { key: "home_econ", name: "الاقتصاد المنزلي وعلوم الأسرة", field: "الإنسانيات",   patterns: ["C", "D"],      riasec: ["S", "A", "R"], tracks: "any", minGpa: 70 },
];

// ---------------------------------------------------------------------
// الإجابات والتصحيح
// ---------------------------------------------------------------------
export interface SpecialtyAnswers {
  patterns: Record<string, number>;     // pa1.. → 0..3
  interests: Record<string, number>;    // ir1.. → 0..2
  desires: string[];                    // مفاتيح التخصصات بالترتيب (حتى ٥)
  choiceSource: string;
  awareness: Record<string, number>;    // aw1.. → 0..2
  track: Track | "";
  gpa: GpaBand | "";
  relocate: boolean | null;
}

export const emptySpecialtyAnswers = (): SpecialtyAnswers => ({
  patterns: {}, interests: {}, desires: [], choiceSource: "", awareness: {}, track: "", gpa: "", relocate: null,
});

export type Opportunity = "ok" | "check" | "blocked";

export interface MajorFit {
  major: Major; score: number; patternFit: number; interestFit: number; desired: number; // ترتيب الرغبة أو 0
  opportunity: Opportunity; reasons: string[]; notes: string[];
}

export interface SpecialtyResult {
  kind: "specialty";
  patternScores: Record<Pattern, number>;   // ٪
  patternRank: Pattern[];
  dominant: Pattern[];                      // النمط الغالب (أو نمطان متقاربان)
  weakest: Pattern;
  riasecScores: Record<Riasec, number>;    // ٪
  hollandCode: string;                      // أعلى ٣ ميول
  awareness: number;                        // ٪
  consistency: number;                      // ٪ اتساق الأنماط مع الميول
  top: MajorFit[];                          // التخصصات الأنسب (قدرات أولًا ثم رغبات)
  desiredFits: MajorFit[];                  // تقييم رغبات الطالب
  answeredAt: string;
}

const PATTERNS: Pattern[] = ["A", "B", "C", "D"];
const RIASECS: Riasec[] = ["R", "I", "A", "S", "E", "C"];

// تقارب الأنماط مع ميول هولاند — لقياس اتساق النتيجة
const PATTERN_RIASEC: Record<Pattern, Riasec[]> = {
  A: ["I", "E"], B: ["C", "R"], C: ["S"], D: ["A", "E"],
};

export function scoreSpecialty(a: SpecialtyAnswers): SpecialtyResult {
  const patternScores = {} as Record<Pattern, number>;
  for (const p of PATTERNS) {
    const items = PATTERN_ITEMS.filter((i) => i.pattern === p);
    const sum = items.reduce((s, i) => s + (a.patterns[i.id] ?? 0), 0);
    patternScores[p] = Math.round((sum / (items.length * 3)) * 100);
  }
  const patternRank = [...PATTERNS].sort((x, y) => patternScores[y] - patternScores[x]);
  const topP = patternScores[patternRank[0]];
  const dominant = patternRank.filter((p, i) => i === 0 || (i === 1 && topP - patternScores[p] <= 5));
  const weakest = patternRank[3];

  const riasecScores = {} as Record<Riasec, number>;
  for (const t of RIASECS) {
    const items = INTEREST_ITEMS.filter((i) => i.type === t);
    const sum = items.reduce((s, i) => s + (a.interests[i.id] ?? 0), 0);
    riasecScores[t] = Math.round((sum / (items.length * 2)) * 100);
  }
  const riasecRank = [...RIASECS].sort((x, y) => riasecScores[y] - riasecScores[x]);
  const hollandCode = riasecRank.slice(0, 3).join("");

  const awVals = AWARENESS_ITEMS.map((i) => a.awareness[i.id] ?? 0);
  const awareness = Math.round((awVals.reduce((s, v) => s + v, 0) / (AWARENESS_ITEMS.length * 2)) * 100);

  // الاتساق: هل الميول الأعلى تتوافق مع النمط الغالب؟
  const expected = new Set(dominant.flatMap((p) => PATTERN_RIASEC[p]));
  const hits = riasecRank.slice(0, 3).filter((t) => expected.has(t)).length;
  const consistency = Math.round(Math.min(1, hits / Math.min(3, expected.size)) * 100);

  const gpaV = GPA_BANDS.find((g) => g.key === a.gpa)?.v;

  // الدرجة النسبية: نصفها مطلق ونصفها مقارنةً بأعلى نمط/ميل لدى الطالب نفسه،
  // حتى يظهر الأنسب له بوضوح مهما كان أسلوبه في الإجابة (متحفّظ أو مبالغ)
  const maxP = Math.max(1, ...PATTERNS.map((p) => patternScores[p]));
  const maxR = Math.max(1, ...RIASECS.map((t) => riasecScores[t]));
  const relP = (p: Pattern) => patternScores[p] * 0.5 + (patternScores[p] / maxP) * 50;
  const relR = (t: Riasec) => riasecScores[t] * 0.5 + (riasecScores[t] / maxR) * 50;

  const fitOf = (m: Major): MajorFit => {
    // مواءمة النمط: أفضل نمط مرتبط بالتخصص، مع وزن أعلى للنمط الأول في قائمته
    const pf = Math.max(...m.patterns.map((p, i) => relP(p) * (i === 0 ? 1 : 0.9)));
    // مواءمة الميول: متوسط موزون لرموز هولاند الخاصة بالتخصص
    const w = [1, 0.7, 0.5];
    const iw = m.riasec.reduce((s, t, i) => s + relR(t) * w[i], 0);
    const ifit = iw / m.riasec.reduce((s, _t, i) => s + w[i], 0);
    const desiredIdx = a.desires.indexOf(m.key);
    const desired = desiredIdx >= 0 ? desiredIdx + 1 : 0;
    const desireBonus = desired ? (6 - desired) * 2 : 0; // ١٠ للرغبة الأولى … ٢ للخامسة
    const score = Math.round(Math.min(100, pf * 0.55 + ifit * 0.35 + desireBonus));

    const reasons: string[] = [];
    const bestP = m.patterns.find((p) => dominant.includes(p)) ?? m.patterns.find((p) => patternRank.slice(0, 2).includes(p));
    if (bestP) reasons.push(`يناسب ${PATTERN_META[bestP].name}`);
    const bestI = m.riasec.filter((t) => riasecRank.slice(0, 3).includes(t));
    if (bestI.length) reasons.push(`يوافق ميولك ${bestI.map((t) => RIASEC_META[t].name).join(" و")}`);
    if (desired) reasons.push(`ضمن رغباتك (الرغبة ${desired})`);

    let opportunity: Opportunity = "ok";
    const notes: string[] = [];
    if (a.track && m.tracks !== "any" && !m.tracks.includes(a.track as Track)) {
      opportunity = "blocked"; notes.push("مسارك الثانوي لا يؤهّل غالبًا لهذا التخصص");
    }
    if (gpaV !== undefined && gpaV < m.minGpa) {
      if (m.minGpa - gpaV > 10) { opportunity = "blocked"; notes.push("نسبتك أقل بكثير من المعتاد للقبول فيه"); }
      else { if (opportunity === "ok") opportunity = "check"; notes.push("النسبة المطلوبة قد تكون أعلى من نسبتك — تحقّق منها"); }
    }
    if (a.relocate === false && ["pet_eng", "aviation", "astronomy", "geology"].includes(m.key)) {
      if (opportunity === "ok") opportunity = "check"; notes.push("يتوفر في جامعات محدودة — تحقّق من توفره في مدينتك");
    }
    return { major: m, score, patternFit: Math.round(pf), interestFit: Math.round(ifit), desired, opportunity, reasons, notes };
  };

  const all = MAJORS.map(fitOf);
  const ranked = [...all].sort((x, y) => {
    const ox = x.opportunity === "blocked" ? 1 : 0, oy = y.opportunity === "blocked" ? 1 : 0;
    return ox - oy || y.score - x.score;
  });
  const top = ranked.slice(0, 8);
  const desiredFits = a.desires.map((k) => all.find((f) => f.major.key === k)).filter(Boolean) as MajorFit[];

  return {
    kind: "specialty", patternScores, patternRank, dominant, weakest, riasecScores, hollandCode,
    awareness, consistency, top, desiredFits, answeredAt: new Date().toISOString(),
  };
}

export function fitBand(score: number) {
  if (score >= 80) return { label: "مواءمة عالية جدًا", tone: "text-emerald-700 bg-emerald-50 border-emerald-200" };
  if (score >= 65) return { label: "مواءمة عالية", tone: "text-violet-700 bg-violet-50 border-violet-200" };
  if (score >= 50) return { label: "مواءمة متوسطة", tone: "text-amber-700 bg-amber-50 border-amber-200" };
  return { label: "مواءمة منخفضة", tone: "text-rose-700 bg-rose-50 border-rose-200" };
}

// يُستخدم في رابط الاختبار العام لتمييز اختبار التخصص عن غيره
export function isSpecialtyExam(key?: string, name?: string) {
  return key === "specialty" || key === "major" || !!name?.includes("التخصص");
}
