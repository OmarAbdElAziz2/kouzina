/* كوزينة — content. Arabic is the source; English mirrors it.
   The same shape is seeded into MongoDB by server/seed.js, so the site renders
   identically from the API or from this file. */
var KZ = (window.KZ = window.KZ || {});

KZ.teachers = [
  { slug: "mona-abdelrahman", role: { ar: "حلويات شرقية", en: "Oriental pastry" }, mono: "ح", tone: "m2",
    specialties: { ar: ["كنافة", "بسبوسة", "بقلاوة", "قطر"], en: ["Kunafa", "Basbousa", "Baklava", "Syrup"] } },
  { slug: "karim-fathy", role: { ar: "مطبخ مصري", en: "Egyptian kitchen" }, mono: "م", tone: "m3",
    specialties: { ar: ["كشري", "ملوخية", "محشي", "طواجن"], en: ["Koshari", "Molokhia", "Mahshi", "Tagen"] } },
  { slug: "salma-elhag", role: { ar: "خبز ومعجنات", en: "Bread and dough" }, mono: "خ", tone: "m4",
    specialties: { ar: ["عجين", "خمير", "خبز بلدي", "فينو"], en: ["Dough", "Yeast", "Baladi bread", "Fino"] } },
  { slug: "youssef-shaker", role: { ar: "مشاوي ومطبخ متوسطي", en: "Grill and Mediterranean" }, mono: "ش", tone: "m2",
    specialties: { ar: ["شوي", "سمك", "سلطات", "توابل"], en: ["Grilling", "Fish", "Salads", "Spices"] } }
];

KZ.categories = [
  { slug: "basics",  name: { ar: "أساسيات المطبخ", en: "Kitchen basics" } },
  { slug: "egyptian", name: { ar: "مطبخ مصري", en: "Egyptian kitchen" } },
  { slug: "bakery",  name: { ar: "عجين ومخبوزات", en: "Dough and bread" } },
  { slug: "sweets",  name: { ar: "حلويات", en: "Sweets" } },
  { slug: "healthy", name: { ar: "صحي ومتوسطي", en: "Healthy and Mediterranean" } },
  { slug: "grill",   name: { ar: "مشاوي", en: "Grill" } },
  { slug: "coffee",  name: { ar: "قهوة ومشروبات", en: "Coffee and drinks" } }
];

KZ.levels = {
  beginner:     { ar: "مبتدئ",  en: "Beginner" },
  intermediate: { ar: "متوسط",  en: "Intermediate" },
  advanced:     { ar: "متقدم",  en: "Advanced" }
};

KZ.courses = [
  {
    slug: "kitchen-basics-knife", photo: "course-knife", category: "basics", level: "beginner",
    title: { ar: "أساسيات المطبخ: السكين والتقطيع", en: "Kitchen basics: knife and prep" },
    summary: { ar: "قبل أي وصفة: إمساك السكين صح، وتقطيع متساوي، وتنظيم محطة العمل.", en: "Before any recipe: hold the knife right, cut evenly, and set up your station." },
    art: "art-knife.svg", price: 450, minutes: 240,
    teacher: "salma-elhag",
    description: { ar: "الدورة اللي كان المفروض تبدأ بيها. ١٢ درس قصير ياخدوك من إمساك السكين لتنظيم محطة عمل كاملة: تقطيع البصل من غير دموع، فرم الثوم، تحضير الطماطم، وتخزين كل حاجة بشكل يوفّر وقت الأسبوع كله.", en: "The course you should have started with. Twelve short lessons from holding the knife to a fully set-up station: onions without tears, garlic paste, tomato prep, and storage that saves your whole week." },
    learn: {
      ar: ["إمساك السكين وأنواع التقطيع الأساسية", "تجهيز البصل والثوم والطماطم بسرعة", "تنظيم محطة العمل وتقليل الفوضى", "تخزين المكوّنات المقطعة بأمان"],
      en: ["Knife grip and the core cuts", "Fast prep for onion, garlic and tomato", "Setting up a station and cutting the mess", "Storing prepped ingredients safely"]
    },
    lessons: [
      { title: { ar: "السكين: أنواعه وأي واحدة تحتاجها", en: "Knives: types and the one you need" }, minutes: 11, free: true },
      { title: { ar: "إمساك السكين ووضع اليد الثانية", en: "Grip and the guiding hand" }, minutes: 14, free: true },
      { title: { ar: "التقطيع الأساسي: شرائح ومكعبات", en: "Core cuts: slices and cubes" }, minutes: 18 },
      { title: { ar: "البصل من غير دموع", en: "Onion without tears" }, minutes: 12 },
      { title: { ar: "الثوم: فرم، عجينة، وتخزين", en: "Garlic: mince, paste, storage" }, minutes: 13 },
      { title: { ar: "الطماطم والفلفل", en: "Tomato and pepper" }, minutes: 15 },
      { title: { ar: "الأعشاب: تقطيع وتخزين", en: "Herbs: cutting and keeping" }, minutes: 10 },
      { title: { ar: "محطة العمل الكاملة", en: "The full station" }, minutes: 16 }
    ]
  },
  {
    slug: "baladi-bread", photo: "course-bread", category: "bakery", level: "beginner",
    title: { ar: "عجين الخبز البلدي والفينو", en: "Baladi and fino bread" },
    summary: { ar: "عجينة واحدة، ثلاث نتايج: خبز بلدي، فينو، وصمون. بالوزن والحرارة.", en: "One dough, three results: baladi, fino and rolls. By weight and temperature." },
    art: "art-bread.svg", price: 390, minutes: 210,
    teacher: "salma-elhag",
    description: { ar: "الخبز مش حظ. الدورة دي بتفكّ العجين لخطوات مضبوطة: نسبة الماء، درجة حرارة العجين، وقت التخمير، وشكل الفرن. هتخرج وانت تعرف تعمل خبز بلدي طري من أول مرة، وتعرف إيه اللي حصل لو طلع ناشف.", en: "Bread is not luck. This course breaks dough into measured steps: hydration, dough temperature, proofing time and oven setup. You leave knowing how to bake a soft baladi loaf on the first try, and what happened if it came out dry." },
    learn: {
      ar: ["نسب الماء والدقيق بالوزن", "تخمير مضبوط وعلامات الجاهزية", "تشكيل الخبز البلدي والفينو", "تشخيص العجين اللي مش بيطلع"],
      en: ["Flour and water ratios by weight", "Controlled proofing and the readiness signs", "Shaping baladi and fino", "Diagnosing dough that fails"]
    },
    lessons: [
      { title: { ar: "المقادير بالوزن: ليه الميزان أهم من الكوب", en: "By weight: why the scale beats the cup" }, minutes: 12, free: true },
      { title: { ar: "الخميرة والماء ودرجة الحرارة", en: "Yeast, water and temperature" }, minutes: 16 },
      { title: { ar: "العجن والتخمير الأول", en: "Kneading and the first proof" }, minutes: 18 },
      { title: { ar: "تشكيل الخبز البلدي", en: "Shaping baladi" }, minutes: 15 },
      { title: { ar: "الفينو والصمون", en: "Fino and rolls" }, minutes: 17 },
      { title: { ar: "الفرن البيتي: حرارة وبخار", en: "The home oven: heat and steam" }, minutes: 14 },
      { title: { ar: "التخزين والتجميد", en: "Storing and freezing" }, minutes: 9 }
    ]
  },
  {
    slug: "egyptian-everyday", photo: "course-egyptian", category: "egyptian", level: "intermediate",
    title: { ar: "أطباق مصرية لكل يوم", en: "Egyptian dishes for every day" },
    summary: { ar: "كشري، ملوخية، محشي، وطواجن: نفس الطعم كل مرة، بمقادير مضبوطة.", en: "Koshari, molokhia, mahshi and tagen: the same taste every time, measured." },
    art: "art-pot.svg", price: 590, minutes: 300,
    teacher: "karim-fathy",
    description: { ar: "أكل البيت المصري بيتظبط بالتفاصيل: كمية الشطة في الدقة، وقت الملوخية على النار، وطبقات المحشي. كريم بيشرح الأطباق دي بمقادير ثابتة وخطوات مرتبة، عشان تطلع بنفس الطعم في بيتك مهما كان الفرن أو الحلة.", en: "Egyptian home food lives in the details: the chilli balance in the dakka, how long molokhia stays on the heat, the layers in mahshi. Karim teaches these dishes with fixed measures and ordered steps, so they come out the same in your kitchen whatever your pot or oven." },
    learn: {
      ar: ["كشري كامل من العدس للدقة", "ملوخية من غير ما تسيب", "محشي ورق عنب وكوسة", "طواجن وتوزيع الحرارة"],
      en: ["A full koshari, lentils to dakka", "Molokhia that never slimes", "Vine leaves and courgette mahshi", "Tagen and heat distribution"]
    },
    lessons: [
      { title: { ar: "خطة الطبخ: أربع أطباق في ساعتين", en: "The plan: four dishes in two hours" }, minutes: 13, free: true },
      { title: { ar: "الكشري: العدس والأرز والمكرونة", en: "Koshari: lentils, rice, pasta" }, minutes: 22 },
      { title: { ar: "الدقة والصلصة والتقلية", en: "Dakka, sauce and fried onions" }, minutes: 18 },
      { title: { ar: "الملوخية: القوام والطعم", en: "Molokhia: texture and taste" }, minutes: 17 },
      { title: { ar: "المحشي: التحضير واللف", en: "Mahshi: prep and rolling" }, minutes: 24 },
      { title: { ar: "الطواجن في الفرن", en: "Tagen in the oven" }, minutes: 19 },
      { title: { ar: "تخزين وتسخين من غير ما يبوظ", en: "Storing and reheating without damage" }, minutes: 11 }
    ]
  },
  {
    slug: "oriental-sweets", photo: "course-sweets", category: "sweets", level: "intermediate",
    title: { ar: "الحلويات الشرقية: كنافة وبسبوسة", en: "Oriental sweets: kunafa and basbousa" },
    summary: { ar: "قطر بالعيار، كنافة مقرمشة، وبسبوسة طرية من أول مرة.", en: "Syrup by the measure, crisp kunafa, and soft basbousa on the first try." },
    art: "art-sweets.svg", price: 650, minutes: 270,
    teacher: "mona-abdelrahman",
    description: { ar: "الكنافة مش بتخبّ، هي بتتحسب. الدورة بتغطي القطر وتركيزه، درجة حرارة السمن، وطبقات الكنافة، والبسبوسة اللي بتبقى طرية بعد يومين. وكل درس فيه طريقة تخزين وتقديم.", en: "Kunafa is not guessed, it is calculated. This course covers syrup and its concentration, ghee temperature, kunafa layers, and basbousa that stays soft two days later. Every lesson includes storage and serving." },
    learn: {
      ar: ["قطر مضبوط بتركيز ونكهة", "كنافة ناعمة وخشنة", "بسبوسة طرية وطويلة", "تقديم وتغليف كهدية"],
      en: ["Syrup with the right concentration", "Fine and coarse kunafa", "Basbousa that keeps", "Serving and gifting"]
    },
    lessons: [
      { title: { ar: "القطر: عيار السكر والليمون", en: "Syrup: sugar and lemon" }, minutes: 12, free: true },
      { title: { ar: "الكنافة الناعمة بالكريمة", en: "Fine kunafa with cream" }, minutes: 21 },
      { title: { ar: "الكنافة الخشنة بالمكسرات", en: "Coarse kunafa with nuts" }, minutes: 19 },
      { title: { ar: "البسبوسة: القوام الصح", en: "Basbousa: the right crumb" }, minutes: 17 },
      { title: { ar: "بقلاوة على البيت", en: "Baklava at home" }, minutes: 23 },
      { title: { ar: "التقديم والتغليف", en: "Serving and packing" }, minutes: 10 }
    ]
  },
  {
    slug: "mediterranean-healthy", photo: "course-salad", category: "healthy", level: "beginner",
    title: { ar: "مطبخ البحر المتوسط الصحي", en: "Healthy Mediterranean kitchen" },
    summary: { ar: "أكل خفيف ومشبع: سلطات، حبوب، سمك، وتوابل تفرق فعلاً.", en: "Light food that fills: salads, grains, fish, and spices that matter." },
    art: "art-salad.svg", price: 490, minutes: 240,
    teacher: "karim-fathy",
    description: { ar: "دورة للأكل اليومي الخفيف من غير ما تحس إنك على دايت. بنبني أطباق متوازنة: بروتين، حبوب كاملة، وخضار بنكهة قوية، مع تخطيط وجبات أسبوع يوفّر وقت ومصاريف.", en: "A course for everyday light food that does not feel like a diet. We build balanced plates: protein, whole grains and vegetables with real flavour, plus a week of meal planning that saves time and money." },
    learn: {
      ar: ["بناء طبق متوازن بسرعة", "حبوب وسلطات بتشبع", "سمك ودجاج بتتبيلة صح", "خطة وجبات أسبوع كامل"],
      en: ["Building a balanced plate fast", "Grains and salads that satisfy", "Fish and chicken with the right marinade", "A full week of meal planning"]
    },
    lessons: [
      { title: { ar: "قواعد الطبق المتوازن", en: "The balanced plate rules" }, minutes: 12, free: true },
      { title: { ar: "السلطات اللي بتشبع", en: "Salads that satisfy" }, minutes: 15 },
      { title: { ar: "الحبوب: برغل، فريكة، كسكس", en: "Grains: bulgur, freekeh, couscous" }, minutes: 17 },
      { title: { ar: "السمك في الفرن", en: "Fish in the oven" }, minutes: 16 },
      { title: { ar: "تتبيلات وتوابل", en: "Marinades and spices" }, minutes: 14 },
      { title: { ar: "خطة أسبوع كامل", en: "A full week plan" }, minutes: 18 }
    ]
  },
  {
    slug: "grill-mastery", photo: "course-grill", category: "grill", level: "advanced",
    title: { ar: "المشاوي: تحكم في الحرارة", en: "Grill mastery: heat control" },
    summary: { ar: "شوي على الفحم والغاز: مناطق حرارة، وقت راحة، وقشرة صح.", en: "Charcoal and gas: heat zones, resting, and the right crust." },
    art: "art-grill.svg", price: 750, minutes: 210,
    teacher: "youssef-shaker",
    description: { ar: "الفرق بين مشوي عادي ومشوي مطعم هو الحرارة والوقت. الدورة بتشرح مناطق الحرارة، إمتى تقلب، وإمتى تسيب اللحم يرتاح، وإزاي تتحكم في الدخان والنار.", en: "The gap between home grilling and restaurant grilling is heat and time. This course covers heat zones, when to turn, when to let meat rest, and how to control smoke and flame." },
    learn: {
      ar: ["مناطق الحرارة على الفحم والغاز", "توقيت القلي والراحة", "تتبيلات وتخليل", "تنظيف وصيانة الشواية"],
      en: ["Heat zones on charcoal and gas", "Sear timing and resting", "Marinades and brines", "Cleaning and keeping the grill"]
    },
    lessons: [
      { title: { ar: "الشواية: فحم، غاز، وأدوات", en: "The grill: charcoal, gas, tools" }, minutes: 13, free: true },
      { title: { ar: "مناطق الحرارة", en: "Heat zones" }, minutes: 17 },
      { title: { ar: "اللحم: توقيت وراحة", en: "Meat: timing and rest" }, minutes: 20 },
      { title: { ar: "الفراخ والسمك", en: "Chicken and fish" }, minutes: 18 },
      { title: { ar: "الخضار على الشواية", en: "Vegetables on the grill" }, minutes: 12 },
      { title: { ar: "تنظيف وصيانة", en: "Cleaning and care" }, minutes: 9 }
    ]
  },
  {
    slug: "celebration-cakes", photo: "course-cake", category: "sweets", level: "intermediate",
    title: { ar: "الكيك والتورتة للمناسبات", en: "Cakes for occasions" },
    summary: { ar: "كيك ثابت النتيجة، كريمة متماسكة، وتزيين بسيط وشكله حلو.", en: "Reliable sponge, stable cream, and simple decoration that looks good." },
    art: "art-sweets.svg", price: 720, minutes: 300,
    teacher: "mona-abdelrahman",
    description: { ar: "تورتة عيد ميلاد من غير توتر: كيكة نسبة مضبوطة، كريمة مش هتسيح، وطبقات متساوية. الدورة فيها تدريب على التزيين بأدوات بسيطة موجودة في أي مطبخ.", en: "A birthday cake without stress: a measured sponge, cream that will not collapse, and even layers. The course includes decoration practice with simple tools you already own." },
    learn: {
      ar: ["كيك إسفنجي بنسب مضبوطة", "كريمة زبدة وكريمة شانتيه", "تجميع وتشطيب التورتة", "تزيين بأدوات بسيطة"],
      en: ["Sponge with measured ratios", "Buttercream and chantilly", "Assembling and finishing", "Decorating with simple tools"]
    },
    lessons: [
      { title: { ar: "نسب الكيك الإسفنجي", en: "Sponge ratios" }, minutes: 14, free: true },
      { title: { ar: "الخبز والتسوية", en: "Baking and doneness" }, minutes: 16 },
      { title: { ar: "الكريمة: أنواع وثبات", en: "Cream: types and stability" }, minutes: 19 },
      { title: { ar: "التجميع والتسوية", en: "Assembly and levelling" }, minutes: 17 },
      { title: { ar: "التزيين البسيط", en: "Simple decoration" }, minutes: 20 },
      { title: { ar: "النقل والتخزين", en: "Transport and storage" }, minutes: 11 }
    ]
  },
  {
    slug: "specialty-coffee", photo: "course-coffee", category: "coffee", level: "beginner",
    title: { ar: "القهوة المختصة في البيت", en: "Specialty coffee at home" },
    summary: { ar: "من الحبة للفنجان: طحن، نسبة، وقت، وماء. من غير أجهزة غالية.", en: "Bean to cup: grind, ratio, time, water. Without expensive gear." },
    art: "art-coffee.svg", price: 420, minutes: 180,
    teacher: "youssef-shaker",
    description: { ar: "لو قهوتك في البيت طعمها مش ثابت، المشكلة في النسبة أو الطحن أو الماء. الدورة بتعلمك تظبط التلاتة بأدوات بسيطة: V60، إسبريسو منزلي، وكولد برو.", en: "If your home coffee tastes different every day, the problem is ratio, grind or water. This course teaches you to fix all three with simple gear: V60, home espresso and cold brew." },
    learn: {
      ar: ["نسبة القهوة للماء ووقت التحضير", "درجة الطحن لكل طريقة", "ماء مناسب للقهوة", "V60 وكولد برو خطوة بخطوة"],
      en: ["Coffee to water ratio and brew time", "Grind size for each method", "Water that suits coffee", "V60 and cold brew step by step"]
    },
    lessons: [
      { title: { ar: "الحبة: تحميص وطزاجة", en: "The bean: roast and freshness" }, minutes: 11, free: true },
      { title: { ar: "الطحن وأدواته", en: "Grinding and grinders" }, minutes: 13 },
      { title: { ar: "النسبة والوقت", en: "Ratio and time" }, minutes: 15 },
      { title: { ar: "V60 خطوة بخطوة", en: "V60 step by step" }, minutes: 18 },
      { title: { ar: "إسبريسو منزلي", en: "Home espresso" }, minutes: 16 },
      { title: { ar: "كولد برو", en: "Cold brew" }, minutes: 10 }
    ]
  }
];

KZ.testimonials = [];   /* no quotes until there are real learners to quote */

KZ.partners = [];   /* no partner strip until there are real partners */

KZ.stats = [];   /* filled from the catalogue itself in renderStats() */
