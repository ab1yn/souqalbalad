// ========================================
// سوق البلد - Product Data & Management
// ========================================

const products = [
  {
    id: 1,
    name: 'لبنة بلدية طازجة',
    nameEn: 'Fresh Labneh',
    category: 'dairy',
    categoryAr: 'ألبان وأجبان',
    price: 3.5,
    image: 'assets/images/dairy_products_labneh_1766495842378.png',
    description: 'لبنة طازجة مصنوعة يومياً من حليب الأغنام البلدي، كريمية وغنية بالنكهة الأصيلة',
    descriptionEn: 'Fresh labneh made daily from local sheep milk, creamy and rich in authentic flavor',
    maker: {
      name: 'أم أحمد الكركية',
      nameEn: 'Um Ahmad from Karak',
      region: 'الكرك',
      regionEn: 'Karak',
      story: 'تصنع أم أحمد اللبنة منذ أكثر من 30 عاماً بنفس الطريقة التقليدية التي تعلمتها من والدتها. تستخدم حليب الأغنام من مزرعتها الخاصة في جبال الكرك.',
      storyEn: 'Um Ahmad has been making labneh for over 30 years using the same traditional method she learned from her mother. She uses sheep milk from her own farm in the Karak mountains.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'يُصفى اللبن الطازج في قطعة قماش قطنية لمدة 24 ساعة، ثم يُخلط مع قليل من الملح ويُحفظ في زيت الزيتون البلدي',
    preparationEn: 'Fresh yogurt is strained in cotton cloth for 24 hours, then mixed with a little salt and preserved in local olive oil',
    featured: true,
    stock: 15
  },
  {
    id: 2,
    name: 'منسف كركي بلدي',
    nameEn: 'Authentic Karak Mansaf',
    category: 'traditional',
    categoryAr: 'أكل تراثي',
    price: 25.0,
    image: 'assets/images/JordanianMansafmeal.jpg',
    description: 'منسف كركي كامل يكفي شخص واحد  مع لحم الخروف واللبن الجميد والأرز',
    descriptionEn: 'Complete Karak mansaf serving 6-8 people, with lamb, jameed yogurt, and rice',
    maker: {
      name: 'أبو خليل ',
      nameEn: 'Abu Khalil',
      region: 'الكرك - المزار',
      regionEn: 'Karak - Al-Mazar',
      story: 'أبو خليل من عائلة معروفة بإعداد المنسف الكركي البلدي . يربي الأغنام في مراعي الكرك ويصنع الجميد بنفسه حسب الطريقة التقليدية.',
      storyEn: 'Abu Khalil comes from a family known for preparing authentic mansaf. He raises sheep in Karak pastures and makes jameed himself using traditional methods.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُطبخ اللحم مع الجميد المذاب لساعات طويلة حتى ينضج تماماً، يُقدم على طبقة من خبز الشراك والأرز المفلفل، ويُزين باللوز والصنوبر المحمص',
    preparationEn: 'Meat is cooked with dissolved jameed for hours until fully tender, served on a layer of shrak bread and spiced rice, garnished with roasted almonds and pine nuts',
    featured: true,
    stock: 5
  },
  {
    id: 3,
    name: 'سلة خضار وفواكة  بلدية مشكلة',
    nameEn: 'Fresh Seasonal Vegetables',
    category: 'vegetables',
    categoryAr: 'خضار وفواكه',
    price: 5.0,
    image: 'assets/images/basketvegetablesfruits.jpg',
    description: 'سلة متنوعة من الخضار والفواكة  الموسمية الطازجة من مزارع الأغوار',
    descriptionEn: 'Assorted basket of fresh seasonal vegetables from Jordan Valley farms',
    maker: {
      name: 'أبو محمد ',
      nameEn: 'Abu Mohammad ',
      region: 'الأغوار الشمالية',
      regionEn: 'Northern Jordan Valley',
      story: 'مزارع من الجيل الثالث، يزرع الخضار العضوية في أرض عائلته منذ 40 عاماً. يستخدم طرق الري التقليدية والأسمدة الطبيعية فقط.',
      storyEn: 'Third-generation farmer growing organic vegetables on his family land for 40 years. Uses traditional irrigation methods and only natural fertilizers.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'تُقطف الخضار في الصباح الباكر وتُغسل وتُعبأ مباشرة للحفاظ على نضارتها',
    preparationEn: 'Vegetables are picked early morning, washed and packed immediately to maintain freshness',
    featured: true,
    stock: 20
  },
  {
    id: 4,
    name: 'جميد بلدي',
    nameEn: 'Traditional Jameed',
    category: 'dairy',
    categoryAr: 'ألبان وأجبان',
    price: 8.0,
    image: 'assets/images/jameed.jpg',
    description: 'جميد أصيل مصنوع من لبن الأغنام، مجفف تحت أشعة الشمس حسب الطريقة التقليدية',
    descriptionEn: 'Authentic jameed made from sheep yogurt, sun-dried using traditional methods',
    maker: {
      name: 'أم أحمد ',
      nameEn: 'Um Ahmad ',
      region: 'الكرك',
      regionEn: 'Karak',
      story: 'تصنع أم أحمد الجميد في الصيف من فائض اللبن، وتجففه على سطح بيتها الحجري القديم.',
      storyEn: 'Um Ahmad makes jameed in summer from surplus yogurt, drying it on the roof of her old stone house.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'يُملح اللبن ويُصفى جيداً، ثم يُشكل على شكل كرات ويُجفف تحت الشمس لعدة أسابيع حتى يتصلب',
    preparationEn: 'Yogurt is salted and well-drained, then shaped into balls and sun-dried for several weeks until hardened',
    featured: false,
    stock: 12
  },
  {
    id: 5,
    name: 'شنينة بلدية',
    nameEn: 'Shanina (Buttermilk)',
    category: 'dairy',
    categoryAr: 'ألبان وأجبان',
    price: 2.5,
    image: 'assets/images/shaninah.jpg',
    description: 'لبن مخيض طازج منعش، مثالي للصيف ومع الأكل',
    descriptionEn: 'Fresh refreshing buttermilk, perfect for summer and with mansaf',
    maker: {
      name: 'أم أحمد ',
      nameEn: 'Um Ahmad ',
      region: 'الكرك',
      regionEn: 'Karak',
      story: 'تحضر أم أحمد الشنينة يومياً من اللبن الطازج بعد خض الزبدة.',
      storyEn: 'Um Ahmad prepares shanina daily from fresh yogurt after churning butter.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'يُخض اللبن الطازج في القربة الجلدية التقليدية حتى تنفصل الزبدة، والسائل المتبقي هو الشنينة',
    preparationEn: 'Fresh yogurt is churned in traditional leather skin until butter separates, the remaining liquid is shanina',
    featured: false,
    stock: 10
  },
  {
    id: 6,
    name: 'مسخن فلسطيني',
    nameEn: 'Palestinian Musakhan',
    category: 'traditional',
    categoryAr: 'أكلات تراثي',
    price: 18.0,
    image: 'assets/images/PalestinianMusakhanmeal.jpg',
    description: 'دجاج مشوي مع البصل والسماق على خبز الطابون',
    descriptionEn: 'Roasted chicken with onions and sumac on taboon bread',
    maker: {
      name: 'أم ياسر  ',
      nameEn: 'Um Yaser ',
      region: 'عمّان',
      regionEn: 'Amman',
      story: 'أم ياسر فلسطينية من أصول يافاوية، تحضر المسخن بنفس طريقة جدتها التي ورثتها عبر الأجيال.',
      storyEn: 'Um Yaser is Palestinian with roots from Jaffa, preparing musakhan the same way her grandmother taught her across generations.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'يُشوى الدجاج مع البصل المكرمل والسماق وزيت الزيتون، ويُقدم على خبز الطابون الطازج مع الصنوبر',
    preparationEn: 'Chicken is roasted with caramelized onions, sumac and olive oil, served on fresh taboon bread with pine nuts',
    featured: false,
    stock: 8
  },
  {
    id: 7,
    name: 'مقلوبة بالباذنجان',
    nameEn: 'Eggplant Maqluba',
    category: 'traditional',
    categoryAr: 'أكلات تراثي',
    price: 15.0,
    image: 'assets/images/Makloubeh.jpg',
    description: 'مقلوبة تقليدية بالباذنجان والدجاج والأرز المبهر',
    descriptionEn: 'Traditional maqluba with eggplant, chicken and spiced rice',
    maker: {
      name: 'أم سامي ',
      nameEn: 'Um Sami ',
      region: 'إربد',
      regionEn: 'Irbid',
      story: 'أم سامي معروفة في حيها بمقلوبتها الشهية، تستخدم الباذنجان من حديقة بيتها.',
      storyEn: 'Um Sami is known in her neighborhood for her delicious maqluba, using eggplant from her home garden.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'يُقلى الباذنجان ويُطبخ مع الدجاج والأرز بالبهارات، ثم يُقلب في طبق التقديم',
    preparationEn: 'Eggplant is fried and cooked with chicken and spiced rice, then flipped onto serving platter',
    featured: false,
    stock: 6
  },
  {
    id: 8,
    name: 'زيتون أخضر مخلل',
    nameEn: 'Pickled Green Olives',
    category: 'vegetables',
    categoryAr: 'خضار وفواكه',
    price: 6.0,
    image: 'assets/images/pickledgreenolives.jpg',
    description: 'زيتون أخضر مخلل بالطريقة البلدية مع الليمون والفلفل الحار',
    descriptionEn: 'Green olives pickled traditional style with lemon and hot peppers',
    maker: {
      name: 'أبو خليل ',
      nameEn: 'Abu Khalil ',
      region: 'عجلون',
      regionEn: 'Ajloun',
      story: 'يقطف أبو خليل الزيتون من أشجاره المعمرة في جبال عجلون ويخلله بوصفة عائلية قديمة.',
      storyEn: 'Abu Khalil picks olives from his ancient trees in Ajloun mountains and pickles them with an old family recipe.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُنقع الزيتون في ماء مملح مع الليمون والفلفل الحار والثوم لعدة أسابيع',
    preparationEn: 'Olives are soaked in salted water with lemon, hot peppers and garlic for several weeks',
    featured: false,
    stock: 18
  },

  // ========== منتجات الحبوب ==========
  {
    id: 9,
    name: 'طحين قمح بلدي',
    nameEn: 'Traditional Wheat Flour',
    category: 'grains',
    categoryAr: 'منتجات الحبوب',
    price: 4.5,
    image: 'assets/images/flour.jpg',
    description: 'طحين قمح بلدي مطحون على الحجر، غني بالألياف والعناصر الغذائية',
    descriptionEn: 'Traditional wheat flour stone-ground, rich in fiber and nutrients',
    maker: {
      name: 'أبو يوسف ',
      nameEn: 'Abu Yousef ',
      region: 'حوران',
      regionEn: 'Houran',
      story: 'يزرع أبو يوسف القمح البلدي في سهول حوران ويطحنه في طاحونته الحجرية القديمة.',
      storyEn: 'Abu Yousef grows traditional wheat in Houran plains and grinds it in his old stone mill.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُطحن القمح على الحجر ببطء للحفاظ على جميع العناصر الغذائية',
    preparationEn: 'Wheat is slowly stone-ground to preserve all nutrients',
    featured: false,
    stock: 25
  },
  {
    id: 10,
    name: 'قمح حب كامل',
    nameEn: 'Whole Wheat Grains',
    category: 'grains',
    categoryAr: 'منتجات الحبوب',
    price: 3.5,
    image: 'assets/images/wheatgrains.jpg',
    description: 'حبوب قمح كاملة بلدية، مثالية للطبخ والحساء',
    descriptionEn: 'Whole traditional wheat grains, perfect for cooking and soups',
    maker: {
      name: 'أبو يوسف ',
      nameEn: 'Abu Yousef ',
      region: 'حوران',
      regionEn: 'Houran',
      story: 'قمح بلدي أصيل من حقول حوران الخصبة.',
      storyEn: 'Authentic traditional wheat from fertile Houran fields.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُنقى القمح ويُجفف تحت الشمس',
    preparationEn: 'Wheat is cleaned and sun-dried',
    featured: false,
    stock: 30
  },
  {
    id: 11,
    name: 'قمح مجروش',
    nameEn: 'Cracked Wheat',
    category: 'grains',
    categoryAr: 'منتجات الحبوب',
    price: 3.8,
    image: 'assets/images/crackedwheat.jpg',
    description: 'قمح مجروش بلدي، مثالي للحساء والمعجنات',
    descriptionEn: 'Traditional cracked wheat, ideal for soups and pastries',
    maker: {
      name: 'أبو يوسف ',
      nameEn: 'Abu Yousef ',
      region: 'حوران',
      regionEn: 'Houran',
      story: 'يُجرش القمح بطريقة تقليدية للحفاظ على قيمته الغذائية.',
      storyEn: 'Wheat is cracked traditionally to preserve nutritional value.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُجرش القمح بدرجة متوسطة',
    preparationEn: 'Wheat is medium-cracked',
    featured: false,
    stock: 22
  },
  {
    id: 12,
    name: 'برغل بلدي خشن',
    nameEn: 'Coarse Traditional Bulgur',
    category: 'grains',
    categoryAr: 'منتجات الحبوب',
    price: 4.0,
    image: 'assets/images/coarsebulgur.jpg',
    description: 'برغل خشن بلدي، مثالي للمحاشي والكبة',
    descriptionEn: 'Coarse traditional bulgur, perfect for stuffing and kibbeh',
    maker: {
      name: 'أبويوسف ',
      nameEn: 'Abu Yousef ',
      region: 'حوران',
      regionEn: 'Houran',
      story: 'برغل محضر بالطريقة التقليدية من قمح حوران.',
      storyEn: 'Bulgur prepared traditionally from Houran wheat.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُسلق القمح ويُجفف ثم يُجرش',
    preparationEn: 'Wheat is boiled, dried, then cracked',
    featured: false,
    stock: 20
  },
  {
    id: 13,
    name: 'برغل بلدي ناعم',
    nameEn: 'Fine Traditional Bulgur',
    category: 'grains',
    categoryAr: 'منتجات الحبوب',
    price: 4.2,
    image: 'assets/images/finebulgur.jpg',
    description: 'برغل ناعم بلدي، مثالي للتبولة والكبة النية',
    descriptionEn: 'Fine traditional bulgur, perfect for tabbouleh and raw kibbeh',
    maker: {
      name: 'أبو يوسف ',
      nameEn: 'Abu Yousef ',
      region: 'حوران',
      regionEn: 'Houran',
      story: 'برغل ناعم عالي الجودة من قمح بلدي أصيل.',
      storyEn: 'High-quality fine bulgur from authentic traditional wheat.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُجرش البرغل جرشاً ناعماً',
    preparationEn: 'Bulgur is finely cracked',
    featured: false,
    stock: 18
  },
  {
    id: 14,
    name: 'عدس بلدي',
    nameEn: 'Traditional Lentils',
    category: 'grains',
    categoryAr: 'منتجات الحبوب',
    price: 3.0,
    image: 'assets/images/lentils.jpg',
    description: 'عدس بلدي أحمر وأصفر، غني بالبروتين',
    descriptionEn: 'Traditional red and yellow lentils, rich in protein',
    maker: {
      name: 'أبو محمد ',
      nameEn: 'Abu Mohammad ',
      region: 'البلقاء',
      regionEn: 'Balqa',
      story: 'عدس بلدي من مزارع البلقاء، منتقى بعناية.',
      storyEn: 'Traditional lentils from Balqa farms, carefully selected.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُنقى العدس ويُجفف',
    preparationEn: 'Lentils are cleaned and dried',
    featured: false,
    stock: 35
  },
  {
    id: 15,
    name: 'حمص بلدي',
    nameEn: 'Traditional Chickpeas',
    category: 'grains',
    categoryAr: 'منتجات الحبوب',
    price: 3.2,
    image: 'assets/images/chickpeas.jpg',
    description: 'حمص بلدي كبير الحجم، مثالي للحمص والفتة',
    descriptionEn: 'Large traditional chickpeas, perfect for hummus and fatteh',
    maker: {
      name: 'أبو محمد ',
      nameEn: 'Abu Mohammad ',
      region: 'البلقاء',
      regionEn: 'Balqa',
      story: 'حمص بلدي كبير من أجود الأنواع.',
      storyEn: 'Large traditional chickpeas of finest quality.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُنقى الحمص ويُجفف',
    preparationEn: 'Chickpeas are cleaned and dried',
    featured: false,
    stock: 28
  },

  // ========== التمور ==========
  {
    id: 16,
    name: 'تمر أردني بلدي',
    nameEn: 'Traditional Jordanian Dates',
    category: 'dates',
    categoryAr: 'التمور',
    price: 7.5,
    image: 'assets/images/date.jpg',
    description: 'تمر أردني بلدي من الأغوار، طازج وحلو',
    descriptionEn: 'Traditional Jordanian dates from Jordan Valley, fresh and sweet',
    maker: {
      name: 'أبو سالم ',
      nameEn: 'Abu Salem ',
      region: 'الأغوار الجنوبية',
      regionEn: 'Southern Jordan Valley',
      story: 'يزرع أبو سالم النخيل في الأغوار منذ 40 عاماً.',
      storyEn: 'Abu Salem has been growing palm trees in Jordan Valley for 40 years.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُقطف التمر في موسمه ويُجفف طبيعياً',
    preparationEn: 'Dates are picked in season and naturally dried',
    featured: true,
    stock: 40
  },
  {
    id: 17,
    name: 'تمر مجدول',
    nameEn: 'Medjool Dates',
    category: 'dates',
    categoryAr: 'التمور',
    price: 12.0,
    image: 'assets/images/madjouldate.jpg',
    description: 'تمر مجدول فاخر، كبير الحجم وطري',
    descriptionEn: 'Premium Medjool dates, large and soft',
    maker: {
      name: 'أبو سالم ',
      nameEn: 'Abu Salem ',
      region: 'الأغوار الجنوبية',
      regionEn: 'Southern Jordan Valley',
      story: 'تمر مجدول من أجود الأنواع، يُعتنى به بعناية فائقة.',
      storyEn: 'Medjool dates of finest quality, carefully tended.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُقطف يدوياً ويُفرز بعناية',
    preparationEn: 'Hand-picked and carefully sorted',
    featured: true,
    stock: 25
  },
  {
    id: 18,
    name: 'تمر خلاص',
    nameEn: 'Khlas Dates',
    category: 'dates',
    categoryAr: 'التمور',
    price: 9.0,
    image: 'assets/images/khalasdate.jpg',
    description: 'تمر خلاص ذهبي اللون، حلو المذاق',
    descriptionEn: 'Golden Khlas dates, sweet taste',
    maker: {
      name: 'أبو سالم ',
      nameEn: 'Abu Salem ',
      region: 'الأغوار الجنوبية',
      regionEn: 'Southern Jordan Valley',
      story: 'تمر خلاص من نخيل الأغوار الأصيل.',
      storyEn: 'Khlas dates from authentic Jordan Valley palms.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُجفف طبيعياً تحت الشمس',
    preparationEn: 'Naturally sun-dried',
    featured: false,
    stock: 30
  },
  {
    id: 19,
    name: 'تمر سكري',
    nameEn: 'Sukkari Dates',
    category: 'dates',
    categoryAr: 'التمور',
    price: 10.5,
    image: 'assets/images/sukarydates.jpg',
    description: 'تمر سكري فاخر، حلو جداً وطري',
    descriptionEn: 'Premium Sukkari dates, very sweet and soft',
    maker: {
      name: 'أبو سالم ',
      nameEn: 'Abu Salem ',
      region: 'الأغوار الجنوبية',
      regionEn: 'Southern Jordan Valley',
      story: 'تمر سكري من أحلى أنواع التمور.',
      storyEn: 'Sukkari dates among the sweetest varieties.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُقطف في مرحلة النضج المثالية',
    preparationEn: 'Picked at perfect ripeness',
    featured: false,
    stock: 22
  },
  {
    id: 20,
    name: 'معجون تمر بلدي',
    nameEn: 'Traditional Date Paste',
    category: 'dates',
    categoryAr: 'التمور',
    price: 6.5,
    image: 'assets/images/datepaste.jpg',
    description: 'معجون تمر طبيعي 100%، بدون إضافات',
    descriptionEn: '100% natural date paste, no additives',
    maker: {
      name: 'أم خالد ',
      nameEn: 'Um Khaled ',
      region: 'الأغوار',
      regionEn: 'Jordan Valley',
      story: 'تحضر أم خالد معجون التمر من تمر طازج بطريقة تقليدية.',
      storyEn: 'Um Khaled prepares date paste from fresh dates traditionally.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'يُطبخ التمر ويُهرس حتى يصبح معجوناً',
    preparationEn: 'Dates are cooked and mashed into paste',
    featured: false,
    stock: 18
  },

  // ========== الأعشاب والتوابل ==========
  {
    id: 21,
    name: 'زعتر بلدي',
    nameEn: 'Traditional Thyme Mix',
    category: 'herbs',
    categoryAr: 'الأعشاب والتوابل',
    price: 5.5,
    image: 'assets/images/zaatar.jpg',
    description: 'زعتر بلدي مطحون مع السماق والسمسم',
    descriptionEn: 'Traditional thyme mix with sumac and sesame',
    maker: {
      name: 'أم فادي ',
      nameEn: 'Um Fadi ',
      region: 'عجلون',
      regionEn: 'Ajloun',
      story: 'تجمع أم فادي الزعتر من جبال عجلون وتطحنه بوصفة عائلية.',
      storyEn: 'Um Fadi collects thyme from Ajloun mountains and grinds it with family recipe.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'يُجفف الزعتر ويُطحن مع السماق والسمسم المحمص',
    preparationEn: 'Thyme is dried and ground with sumac and roasted sesame',
    featured: true,
    stock: 50
  },
  {
    id: 22,
    name: 'ميرمية',
    nameEn: 'Sage',
    category: 'herbs',
    categoryAr: 'الأعشاب والتوابل',
    price: 4.0,
    image: 'assets/images/Driedsage.jpg',
    description: 'مريمية جبلية مجففة، للشاي والطبخ',
    descriptionEn: 'Dried mountain sage, for tea and cooking',
    maker: {
      name: 'أم فادي ',
      nameEn: 'Um Fadi ',
      region: 'عجلون',
      regionEn: 'Ajloun',
      story: 'مريمية جبلية من أعالي عجلون.',
      storyEn: 'Mountain sage from high Ajloun.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'تُجفف المريمية في الظل',
    preparationEn: 'Sage is shade-dried',
    featured: false,
    stock: 35
  },
  {
    id: 23,
    name: 'بابونج',
    nameEn: 'Chamomile',
    category: 'herbs',
    categoryAr: 'الأعشاب والتوابل',
    price: 4.5,
    image: 'assets/images/chamomile.jpg',
    description: 'بابونج بلدي مجفف، مهدئ ومفيد',
    descriptionEn: 'Dried traditional chamomile, soothing and beneficial',
    maker: {
      name: 'أم فادي ',
      nameEn: 'Um Fadi ',
      region: 'عجلون',
      regionEn: 'Ajloun',
      story: 'بابونج جبلي طبيعي من حقول عجلون.',
      storyEn: 'Natural mountain chamomile from Ajloun fields.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'يُجفف البابونج في الظل',
    preparationEn: 'Chamomile is shade-dried',
    featured: false,
    stock: 28
  },
  {
    id: 24,
    name: 'نعنع يابس',
    nameEn: 'Dried Mint',
    category: 'herbs',
    categoryAr: 'الأعشاب والتوابل',
    price: 3.5,
    image: 'assets/images/driedmint.jpg',
    description: 'نعنع بلدي مجفف، للشاي والطبخ',
    descriptionEn: 'Dried traditional mint, for tea and cooking',
    maker: {
      name: 'أم فادي ',
      nameEn: 'Um Fadi ',
      region: 'عجلون',
      regionEn: 'Ajloun',
      story: 'نعنع جبلي عطري من حدائق عجلون.',
      storyEn: 'Aromatic mountain mint from Ajloun gardens.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'يُجفف النعنع في الظل',
    preparationEn: 'Mint is shade-dried',
    featured: false,
    stock: 32
  },
  {
    id: 25,
    name: 'كركم بلدي',
    nameEn: 'Traditional Turmeric',
    category: 'herbs',
    categoryAr: 'الأعشاب والتوابل',
    price: 6.0,
    image: 'assets/images/turmeric.jpg',
    description: 'كركم بلدي مطحون، عالي الجودة',
    descriptionEn: 'Ground traditional turmeric, high quality',
    maker: {
      name: 'أبو عمر ',
      nameEn: 'Abu Omar ',
      region: 'عمّان',
      regionEn: 'Amman',
      story: 'عطار من الجيل الثالث، يختار أجود أنواع التوابل.',
      storyEn: 'Third-generation spice merchant, selecting finest spices.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُطحن الكركم طحناً ناعماً',
    preparationEn: 'Turmeric is finely ground',
    featured: false,
    stock: 25
  },
  {
    id: 26,
    name: 'فلفل أحمر مجفف',
    nameEn: 'Dried Red Pepper',
    category: 'herbs',
    categoryAr: 'الأعشاب والتوابل',
    price: 5.0,
    image: 'assets/images/driedredpepper.jpg',
    description: 'فلفل أحمر حار مجفف ومطحون',
    descriptionEn: 'Dried and ground hot red pepper',
    maker: {
      name: 'أبو عمر ',
      nameEn: 'Abu Omar ',
      region: 'عمّان',
      regionEn: 'Amman',
      story: 'فلفل حار من أجود الأنواع.',
      storyEn: 'Hot pepper of finest quality.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُجفف الفلفل ويُطحن',
    preparationEn: 'Pepper is dried and ground',
    featured: false,
    stock: 30
  },
  {
    id: 27,
    name: 'بهارات مشكلة بلدية',
    nameEn: 'Traditional Mixed Spices',
    category: 'herbs',
    categoryAr: 'الأعشاب والتوابل',
    price: 5.5,
    image: 'assets/images/mixedspices.jpg',
    description: 'خلطة بهارات بلدية مشكلة للطبخ',
    descriptionEn: 'Traditional mixed spice blend for cooking',
    maker: {
      name: 'أبو عمر ',
      nameEn: 'Abu Omar ',
      region: 'عمّان',
      regionEn: 'Amman',
      story: 'خلطة بهارات بوصفة عائلية قديمة.',
      storyEn: 'Spice blend with old family recipe.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'تُخلط التوابل بنسب محددة',
    preparationEn: 'Spices are mixed in specific ratios',
    featured: false,
    stock: 28
  },

  // ========== المنتجات الأساسية الأردنية ==========

  // الشماغ الأردني
  {
    id: 28,
    name: 'شماغ أردني أحمر مهدب',
    nameEn: 'Red Fringed Jordanian Shemagh',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 25.0,
    image: 'assets/images/shemagh_red.jpg',
    description: 'شماغ أردني أحمر مهدب، مصنوع محليا، يستخدم باللبس اليومي والمناسبات',
    descriptionEn: 'Red fringed Jordanian shemagh, locally made, used for daily wear and occasions',
    maker: {
      name: 'أبو فيصل الحرفي',
      nameEn: 'Abu Faisal Al-Harafi',
      region: 'عمّان',
      regionEn: 'Amman',
      story: 'يصنع أبو فيصل الشماغ الأردني التقليدي منذ 30 عاماً بجودة عالية.',
      storyEn: 'Abu Faisal has been making traditional Jordanian shemagh for 30 years with high quality.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُنسج القماش ويُهدب يدوياً بطريقة تقليدية',
    preparationEn: 'Fabric is woven and fringed by hand in traditional way',
    featured: true,
    stock: 20
  },
  {
    id: 29,
    name: 'شماغ أردني أبيض مهدب',
    nameEn: 'White Fringed Jordanian Shemagh',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 25.0,
    image: 'assets/images/shemagh_white.jpg',
    description: 'شماغ أردني أبيض مهدب، مصنوع محليا، مناسب لجميع المناسبات',
    descriptionEn: 'White fringed Jordanian shemagh, locally made, suitable for all occasions',
    maker: {
      name: 'أبو فيصل الحرفي',
      nameEn: 'Abu Faisal Al-Harafi',
      region: 'عمّان',
      regionEn: 'Amman',
      story: 'شماغ أبيض تقليدي بجودة عالية.',
      storyEn: 'Traditional white shemagh with high quality.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'يُنسج ويُهدب بعناية فائقة',
    preparationEn: 'Woven and fringed with great care',
    featured: false,
    stock: 18
  },

  // الدشداشة الأردنية
  {
    id: 30,
    name: 'دشداشة قطن بلدي',
    nameEn: 'Traditional Cotton Dishdasha',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 45.0,
    image: 'assets/images/dishdasha_cotton.jpg',
    description: 'دشداشة قطن بلدي، قص أردني تقليدي، مريحة للاستخدام اليومي',
    descriptionEn: 'Traditional cotton dishdasha, Jordanian cut, comfortable for daily use',
    maker: {
      name: 'أبو عبدالله الخياط',
      nameEn: 'Abu Abdullah Al-Khayyat',
      region: 'إربد',
      regionEn: 'Irbid',
      story: 'خياط من الجيل الثالث، متخصص في الدشداشة الأردنية التقليدية.',
      storyEn: 'Third-generation tailor, specialized in traditional Jordanian dishdasha.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'تُخاط يدوياً بقص أردني أصيل',
    preparationEn: 'Hand-sewn with authentic Jordanian cut',
    featured: true,
    stock: 15
  },
  {
    id: 31,
    name: 'دشداشة صيفية',
    nameEn: 'Summer Dishdasha',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 40.0,
    image: 'assets/images/dishdasha_summer.jpg',
    description: 'دشداشة صيفية خفيفة، قماش قطني مريح للصيف',
    descriptionEn: 'Light summer dishdasha, comfortable cotton fabric for summer',
    maker: {
      name: 'أبو عبدالله الخياط',
      nameEn: 'Abu Abdullah Al-Khayyat',
      region: 'إربد',
      regionEn: 'Irbid',
      story: 'دشداشة صيفية خفيفة ومريحة.',
      storyEn: 'Light and comfortable summer dishdasha.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'تُخاط من قماش قطني خفيف',
    preparationEn: 'Sewn from light cotton fabric',
    featured: false,
    stock: 12
  },
  {
    id: 32,
    name: 'دشداشة شتوية',
    nameEn: 'Winter Dishdasha',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 55.0,
    image: 'assets/images/dishdasha_winter.jpg',
    description: 'دشداشة شتوية دافئة، قماش سميك للشتاء',
    descriptionEn: 'Warm winter dishdasha, thick fabric for winter',
    maker: {
      name: 'أبو عبدالله الخياط',
      nameEn: 'Abu Abdullah Al-Khayyat',
      region: 'إربد',
      regionEn: 'Irbid',
      story: 'دشداشة شتوية دافئة بقماش عالي الجودة.',
      storyEn: 'Warm winter dishdasha with high-quality fabric.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'تُخاط من قماش شتوي سميك',
    preparationEn: 'Sewn from thick winter fabric',
    featured: false,
    stock: 10
  },

  // الفروة
  {
    id: 33,
    name: 'فروة شتوية أردنية',
    nameEn: 'Jordanian Winter Farwa',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 120.0,
    image: 'assets/images/farwa_winter.jpg',
    description: 'فروة شتوية أردنية من صوف طبيعي، تستخدم بالشتاء والبادية',
    descriptionEn: 'Jordanian winter farwa from natural wool, used in winter and desert',
    maker: {
      name: 'أبو راشد البدوي',
      nameEn: 'Abu Rashed Al-Badawi',
      region: 'البادية الشمالية',
      regionEn: 'Northern Badia',
      story: 'يصنع أبو راشد الفروة البدوية التقليدية من صوف الأغنام المحلية.',
      storyEn: 'Abu Rashed makes traditional Bedouin farwa from local sheep wool.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'تُصنع من صوف طبيعي وتُدبغ بطريقة تقليدية',
    preparationEn: 'Made from natural wool and tanned traditionally',
    featured: true,
    stock: 8
  },

  // العباءة الرجالية
  {
    id: 34,
    name: 'عباءة بدوية رجالية',
    nameEn: 'Bedouin Men\'s Abaya',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 85.0,
    image: 'assets/images/abaya_bedouin.jpg',
    description: 'عباءة بدوية رجالية، مناسبة للمناسبات والتراث',
    descriptionEn: 'Bedouin men\'s abaya, suitable for occasions and heritage',
    maker: {
      name: 'أبو راشد البدوي',
      nameEn: 'Abu Rashed Al-Badawi',
      region: 'البادية الشمالية',
      regionEn: 'Northern Badia',
      story: 'عباءة بدوية تقليدية بتصميم أصيل.',
      storyEn: 'Traditional Bedouin abaya with authentic design.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'تُخاط بقماش فاخر وتطريز تقليدي',
    preparationEn: 'Sewn with luxurious fabric and traditional embroidery',
    featured: false,
    stock: 12
  },
  {
    id: 35,
    name: 'عباءة شتوية رجالية',
    nameEn: 'Winter Men\'s Abaya',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 95.0,
    image: 'assets/images/abaya_winter.jpg',
    description: 'عباءة شتوية رجالية دافئة، مناسبة للشتاء',
    descriptionEn: 'Warm winter men\'s abaya, suitable for winter',
    maker: {
      name: 'أبو راشد البدوي',
      nameEn: 'Abu Rashed Al-Badawi',
      region: 'البادية الشمالية',
      regionEn: 'Northern Badia',
      story: 'عباءة شتوية دافئة بقماش سميك.',
      storyEn: 'Warm winter abaya with thick fabric.',
      image: 'assets/images/farmer_portrait_abu_khalil_1766495900099.png'
    },
    preparation: 'تُخاط من قماش شتوي دافئ',
    preparationEn: 'Sewn from warm winter fabric',
    featured: false,
    stock: 10
  },

  // ========== منتجات تراثية مكملة ==========

  {
    id: 36,
    name: 'سجاد بدوي صغير منسوج يدوياً',
    nameEn: 'Small Hand-woven Bedouin Rug',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 65.0,
    image: 'assets/images/bedouin_rug.jpg',
    description: 'سجاد بدوي صغير منسوج يدوياً بنقوش بدوية أردنية أصيلة',
    descriptionEn: 'Small hand-woven Bedouin rug with authentic Jordanian Bedouin patterns',
    maker: {
      name: 'أم حسن البدوية',
      nameEn: 'Um Hassan Al-Badawiya',
      region: 'البادية',
      regionEn: 'Badia',
      story: 'تنسج أم حسن السجاد البدوي بطريقة تقليدية موروثة عبر الأجيال.',
      storyEn: 'Um Hassan weaves Bedouin rugs in traditional way inherited through generations.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'يُنسج يدوياً بصوف طبيعي ملون',
    preparationEn: 'Hand-woven with naturally dyed wool',
    featured: true,
    stock: 6
  },
  {
    id: 37,
    name: 'مخدات تراثية أردنية',
    nameEn: 'Traditional Jordanian Cushions',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 30.0,
    image: 'assets/images/cushions_traditional.jpg',
    description: 'مخدات بقماش تراثي أردني، للاستخدام أو الزينة',
    descriptionEn: 'Cushions with traditional Jordanian fabric, for use or decoration',
    maker: {
      name: 'أم ياسين الحرفية',
      nameEn: 'Um Yaseen Al-Harafiya',
      region: 'مادبا',
      regionEn: 'Madaba',
      story: 'تصنع أم ياسين المخدات التراثية بتطريز يدوي جميل.',
      storyEn: 'Um Yaseen makes traditional cushions with beautiful hand embroidery.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'تُخاط وتُطرز بنقوش تراثية',
    preparationEn: 'Sewn and embroidered with traditional patterns',
    featured: false,
    stock: 15
  },
  {
    id: 38,
    name: 'أكياس قماش تراثية للخبز',
    nameEn: 'Traditional Fabric Bread Bags',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 18.0,
    image: 'assets/images/bread_bags.jpg',
    description: 'أكياس قماش تراثية للخبز، بنقوش أردنية أصيلة',
    descriptionEn: 'Traditional fabric bread bags with authentic Jordanian patterns',
    maker: {
      name: 'أم ياسين الحرفية',
      nameEn: 'Um Yaseen Al-Harafiya',
      region: 'مادبا',
      regionEn: 'Madaba',
      story: 'أكياس عملية وجميلة للخبز البلدي.',
      storyEn: 'Practical and beautiful bags for traditional bread.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'تُخاط من قماش قطني بنقوش تراثية',
    preparationEn: 'Sewn from cotton fabric with traditional patterns',
    featured: false,
    stock: 20
  },
  {
    id: 39,
    name: 'أكياس قماش تراثية للتخزين',
    nameEn: 'Traditional Fabric Storage Bags',
    category: 'handicrafts',
    categoryAr: 'المنتجات الأساسية الأردنية',
    price: 22.0,
    image: 'assets/images/storage_bags.jpg',
    description: 'أكياس قماش تراثية للتخزين، بنقوش أردنية جميلة',
    descriptionEn: 'Traditional fabric storage bags with beautiful Jordanian patterns',
    maker: {
      name: 'أم ياسين الحرفية',
      nameEn: 'Um Yaseen Al-Harafiya',
      region: 'مادبا',
      regionEn: 'Madaba',
      story: 'أكياس تخزين عملية بتصميم تراثي أنيق.',
      storyEn: 'Practical storage bags with elegant traditional design.',
      image: 'assets/images/maker_portrait_um_ahmad_1766495885954.png'
    },
    preparation: 'تُخاط من قماش متين بنقوش يدوية',
    preparationEn: 'Sewn from durable fabric with hand-drawn patterns',
    featured: false,
    stock: 18
  }
];

// Category definitions
const categories = [
  { id: 'all', nameAr: 'الكل', nameEn: 'All' },
  { id: 'dairy', nameAr: 'ألبان وأجبان', nameEn: 'Dairy Products' },
  { id: 'vegetables', nameAr: 'خضار وفواكه', nameEn: 'Vegetables & Fruits' },
  { id: 'traditional', nameAr: 'أكلات تراثية', nameEn: 'Traditional Dishes' },
  { id: 'grains', nameAr: 'منتجات الحبوب', nameEn: 'Grain Products' },
  { id: 'dates', nameAr: 'التمور', nameEn: 'Dates' },
  { id: 'herbs', nameAr: 'الأعشاب والتوابل', nameEn: 'Herbs & Spices' },
  { id: 'handicrafts', nameAr: 'المنتجات الأساسية الأردنية', nameEn: 'Jordanian Essential Products' }
];

// Get products by category
function getProductsByCategory(category) {
  if (category === 'all') {
    return products;
  }
  return products.filter(product => product.category === category);
}

// Get featured products
function getFeaturedProducts() {
  return products.filter(product => product.featured);
}

// Get product by ID
function getProductById(id) {
  return products.find(product => product.id === id);
}

// Search products
function searchProducts(query) {
  const lowerQuery = query.toLowerCase();
  return products.filter(product =>
    product.name.toLowerCase().includes(lowerQuery) ||
    product.nameEn.toLowerCase().includes(lowerQuery) ||
    product.description.toLowerCase().includes(lowerQuery)
  );
}

// Render product card
function renderProductCard(product) {
  return `
    <div class="product-card" data-product-id="${product.id}" onclick="openProductModal(${product.id})">
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <div class="product-info">
        <div class="product-category">${product.categoryAr}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-maker">
          <span>👤</span>
          <span>${product.maker.name} - ${product.maker.region}</span>
        </div>
        <div class="product-price">${product.price.toFixed(2)} دينار</div>
        <div class="product-actions">
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${product.id})">
            🛒 أضف للسلة
          </button>
          <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); openProductModal(${product.id})">
            عرض التفاصيل
          </button>
        </div>
      </div>
    </div>
  `;
}

// Render products grid
function renderProducts(productsToRender) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  if (productsToRender.length === 0) {
    grid.innerHTML = '<p class="text-center" style="grid-column: 1/-1; padding: 3rem;">لا توجد منتجات في هذا القسم</p>';
    return;
  }

  grid.innerHTML = productsToRender.map(product => renderProductCard(product)).join('');
}

// Filter products by category
function filterProducts(category) {
  const filteredProducts = getProductsByCategory(category);
  renderProducts(filteredProducts);

  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
}

// Initialize products display
function initProducts() {
  // Render featured products
  const featuredGrid = document.getElementById('featuredGrid');
  if (featuredGrid) {
    const featured = getFeaturedProducts();
    featuredGrid.innerHTML = featured.map(product => renderProductCard(product)).join('');
  }

  // Render all products
  renderProducts(products);
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    products,
    categories,
    getProductsByCategory,
    getFeaturedProducts,
    getProductById,
    searchProducts
  };
}
