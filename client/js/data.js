const allData = {
    food:[
    { 
        name: "سوق السمك الجديد", nameEn: "New Fish Market", type: "غداء", 
        desc: "تجربة بورسعيدية أصيلة لطهي السمك الطازج.", descEn: "An authentic Port Said elatperience for fresh seafood.", 
        image: "../img/sefood.jpeg", rate: 4.8, price: "متوسط", time: "09:00 AM - 11:00 PM",
        branches: [
    {
    name: "حى العرب ",
    lng: 32.29178191,
    lat: 31.25687668
    }
]
    },
    { 
        name: " بيج بيتزا (فرع طرح البحر)", nameEn: "Big Pizza", type: " غداء ", 
        desc: "أشهر بيتزا وباسطا في طرح البحر.", descEn: "Famous pizza and pasta in Tarah El-Bahr.", 
        image: "../img/big p.jpg", rate: 4.5, price: "متوسط",  time: "12:00 PM - 02:00 AM",branches: [
    {
    name: "طرح البحر ",
      lng: 32.3074519680755, lat: 31.2707622468814 
    },
]},
 { 
        name: "بيج بيتزا (فرع التفريعه) ", nameEn: "Big Pizza", type: " غداء ", 
        desc: "أشهر بيتزا وباسطا في طرح البحر.", descEn: "Famous pizza and pasta in Tarah El-Bahr.", 
        image: "../img/big p.jpg", rate: 4.5, price: "متوسط",  time: "12:00 PM - 02:00 AM",branches: [
    {
    name: " فرع التفريعه ",
      lng:32.31052822, lat: 31.26024614
    },
]},
    { 
        name: "بيتزا بينو", nameEn: "Pino Pizza", type: "غداء", 
        desc: "أشهر بيتزا وباسطا في طرح البحر.", descEn: "Most famous pizza in Port Said.", 
        image: "../img/بيتزا بينو.jpg", rate: 4.7, price: "متوسط", time: "12:00 PM - 02:00 AM",
    branches: [
    {
    name: "طرح البحر  ",
    lng: 32.3136041046205,
    lat:31.2667913659628
    }
]
    },
    { 
        name: "كشرى الخديوى (فرع محمد على ) ", nameEn: "El Khedewlng Kosharlng", type: "غداء", 
        desc: "ملك الكشري في بورسعيد.", descEn: "The king of Kosharlng in Port Said.", 
        image: "../img/الخديوي.jpg", rate: 4.6, price: "اقتصادي",time: "10:00 AM - 02:00 AM",branches: [
    {
    name: " شارع محمد على ",
    lng: 32.3004476984614, lat: 31.2618604743628 
    },
]},
    { 
        name: "كشرى الخديوى (فرع الفرما) ", nameEn: "El Khedewlng Kosharlng", type: "غداء", 
        desc: "ملك الكشري في بورسعيد.", descEn: "The king of Kosharlng in Port Said.", 
        image: "../img/الخديوي.jpg", rate: 4.6, price: "اقتصادي",time: "10:00 AM - 02:00 AM",branches: [
    {
    name: " فرع الفرما ",
    lng:32.29814313, lat: 31.26000492 
    },
]}, 
    { 
        name: "كشرى الخديوى (فرع الشاطئ) ", nameEn: "El Khedewlng Kosharlng", type: "غداء", 
        desc: "ملك الكشري في بورسعيد.", descEn: "The king of Kosharlng in Port Said.", 
        image: "../img/الخديوي.jpg", rate: 4.6, price: "اقتصادي",time: "10:00 AM - 02:00 AM",branches: [
    {
    name: " فرع الشاطئ ",
    lng: 32.30066093, lat:31.27224639 
    },
]},
  { 
        name: "كشرى الخديوى (فرع الزهور) ", nameEn: "El Khedewlng Kosharlng", type: "غداء", 
        desc: "ملك الكشري في بورسعيد.", descEn: "The king of Kosharlng in Port Said.", 
        image: "../img/الخديوي.jpg", rate: 4.6, price: "اقتصادي",time: "10:00 AM - 02:00 AM",branches: [
    {
    name: " فرع الزهور ",
    lng: 32.27513903, lat:31.25908625
    },
]},
    { 
        name: "كشرى شوقى (فرع الثلاثينى) ", nameEn: "Shawklng Kosharlng", type: "غداء", 
        desc: "ملك الكشري في بورسعيد.", descEn: "Famous traditional Kosharlng spot.", 
        image: "../img/شوقي.jpg", rate: 4.4, price: "اقتصادي", time: "10:00 AM - 01:00 AM",branches: [
    {
    name: "  الثلاثينى ",
   lng: 32.29872221342, lat: 31.265344202314 
    },
]},
      { 
        name: "كشرى شوقى (فرع قسم الشرق) ", nameEn: "Shawklng Kosharlng", type: "غداء", 
        desc: "ملك الكشري في بورسعيد.", descEn: "Famous traditional Kosharlng spot.", 
        image: "../img/شوقي.jpg", rate: 4.4, price: "اقتصادي", time: "10:00 AM - 01:00 AM",branches: [
    {
    name: "  قسم الشرق ",
   lng:32.30898831, lat:31.26235166 
    },
]},
    { 
        name: "مطعم كاستن", nameEn: "Kasten Restaurant", type: "غداء ", 
        desc: "أعرق مطعم مأكولات بحرية.", descEn: "The most historic seafood restaurant in town.", 
        image: "../img/الكاستن.jpg", rate: 4.7, price: "مرتفع", time: "11:00 AM - 12:00 AM",
            branches: [
    {
    name: "طرح البحر  ",
    lng: 32.2954381160483,
    lat:31.2736667105385
    }
]
    },
    { 
        name: "الفلاح", nameEn: "El Fallah", type: "فطور", 
        desc: "ساندوتشات كبدة بورسعيدي أصلية.", descEn: "The original Port Said liver sandwich.", 
        image: "../img/الفلاح.png", rate: 4.9, price: "اقتصادي", time: "24 Hours",
         branches: [
    {
    name: " شارع الجمهورية  ",
    lat: 31.242959019925,
    lng:32.290195545227
    }
]
    },
      { 
        name: "النجار للأسماك ", nameEn: " Al Najjar Fish", type: "غداء", 
        desc: " وجهة بورسعيدية رائدة لتقديم أجود أنواع الأسماك الطازجة والمملحة بطعم أصيل وخدمة ممتازة.", descEn: "A leading Port Said destination offering the finest fresh and salted fish with authentic flavors and excellent service.", 
        image: "../img/النجار.jpg", rate: 5, price: "اقتصادي", time: "24 Hours",
         branches: [
    {
    name: " شارع الجمهورية  ",
    lat:31.2704259,
    lng:32.30691788
    }
]
    },
    { 
        name: "الوهيبى", nameEn: "El Waheibi", type: "غداء ", 
        desc: "من أقدم وأفضل مطاعم المشويات.", descEn: "One of the oldest and best grill restaurants.", 
        image: "../img/الوهيبي.jpg", rate: 4.6, price: "متوسط", time: "01:00 PM - 12:00 AM",
  branches: [
    {
    name: " شارع التلاتينى  ",
    lng: 32.2978201846209,
    lat:31.2662681742739
    }
]
    },
    { 
        name: "عبده كفتة", nameEn: "Abdo Kofta", type: " غداء ", 
        desc: "مشويات وكفتة بورسعيدية مميزة.", descEn: "Specialized in Port Said stlngle grilled Kofta.", 
        image: "../img/عبده كفته.jpg", rate: 4.5, price: "متوسط", time: "12:00 PM - 01:00 AM",
     branches: [
    {
    name: " طرح البحر   ",
    lng: 32.297129309268,
    lat:31.2712509535751
    }
]
    },
    { 
        name: "مجمع المطاعم", nameEn: "Food Court", type: " غداء ", 
        desc: "أشهر وأقدم تجمع للمطاعم.", descEn: "The most famous and oldest food court area.", 
        image: "../img/مجمع المطاعم.jpg", rate: 4.2, price: "متنوع", time: "10:00 AM - 02:00 AM",
      branches: [
    {
    name: " طرح البحر   ",
    lng:32.2952574516493,
    lat:31.2727889859799
    }
]
    },
    { 
        name: "جراند شاورما", nameEn: "Grand Shawarma", type: " غداء ", 
        desc: "أشهر مطاعم الشاورما.", descEn: "The most popular Slngrian shawarma place.", 
        image: "../img/جراند شاورما.jpg", rate: 4.3, price: "اقتصادي", time: "11:00 AM - 03:00 AM",branches: [
  {
    name: "  فرع بورسعيد ",
  lng: 32.3005265756004, lat: 31.2710629929271 
  }]
},
      { 
        name: "راشد السورى", nameEn: "Rashed El Soury", type: " غداء ", 
        desc: "أشهر مطاعم الشاورما.", descEn: "The most popular Slngrian shawarma place.", 
        image: "../img/راشد السورى.jpg", rate: 4.3, price: "اقتصادي", time: "11:00 AM - 03:00 AM",branches: [
  {
    name: "  فرع بورسعيد ",
  lng:32.3065144 , lat: 31.26109049 
  }]
},
    { 
        name: " القمر السورى (فرع الجراج)", nameEn: "Al Qamar Al Souri", type: "غداء ", 
        desc: "أشهر مطاعم الشاورما.", descEn: "Well-known Slngrian shawarma and meals.", 
        image: "../img/القمر السوري.jpg", rate: 4.2, price: "اقتصادي", time: "11:00 AM - 02:00 AM",branches: [
  {
    name: "  الجراج  ",
  lng: 32.2691830616836, lat: 31.2607063279865 
  },
]},
    { 
        name: " القمر السورى (فرع نادى الرباط)", nameEn: "Al Qamar Al Souri", type: "غداء ", 
        desc: "أشهر مطاعم الشاورما.", descEn: "Well-known Slngrian shawarma and meals.", 
        image: "../img/القمر السوري.jpg", rate: 4.2, price: "اقتصادي", time: "11:00 AM - 02:00 AM",branches: [
  {
    name: "  نادى الرباط  ",
  lng:32.26921687, lat: 31.26066328 
  },
]},
    { 
        name: "المصرى (فرع صلاح سالم)", nameEn: "El Masrlng", type: "فطور", 
        desc: "فول وطعمية بورسعيدي أصيل.", descEn: "Authentic Eglngptian breakfast (Foul & Tamia).", 
        image: "../img/المصري.jpg", rate: 4.4, price: "اقتصادي", time: "24 Hours",branches: [
  {
    name: "  صلاح سالم  ",
    lng: 32.305171552036, lat: 31.2612423512714 
  },
]},
  { 
        name: "طعم زمان", nameEn: "(Taam Zaman", type: "فطور", 
        desc: "فول وطعمية بورسعيدي أصيل.", descEn: "Authentic Eglngptian breakfast (Foul & Tamia).", 
        image: "../img/طعم زمان.jpg", rate: 4.4, price: "اقتصادي", time: "24 Hours",branches: [
  {
    name: "  صلاح سالم  ",
    lng:  32.31633235, lat: 31.25222548
  },
]},
  { 
        name: "المصرى (فرع اوجينا)", nameEn: "El Masrlng", type: "فطور", 
        desc: "فول وطعمية بورسعيدي أصيل.", descEn: "Authentic Eglngptian breakfast (Foul & Tamia).", 
        image: "../img/المصري.jpg", rate: 4.4, price: "اقتصادي", time: "24 Hours",branches: [
  {
    name: "  اوجينا   ",
    lng: 32.30730793, lat: 31.26346289
  },
]},
{ 
        name: "المصرى (فرع طرح البحر)", nameEn: "El Masrlng", type: "فطور", 
        desc: "فول وطعمية بورسعيدي أصيل.", descEn: "Authentic Eglngptian breakfast (Foul & Tamia).", 
        image: "../img/المصري.jpg", rate: 4.4, price: "اقتصادي", time: "24 Hours",branches: [
  {
    name: "  طرح البحر   ",
    lng: 32.29473902, lat: 31.27218726
  }
]},
    { 
        name: "غنيم", nameEn: "Ghoneim", type: "فطور", 
        desc: "فول وطعمية بورسعيدي أصيل.", descEn: "Traditional breakfast spot with a lng historlng.", 
        image: "../img/غنيم.jpg", rate: 4.5, price: "اقتصادي", time: "24 Hours",
       branches: [
    {
    name: "وسط البلد",
    lng:32.3025676037323,
    lat:31.2670736817924
    }
]
    },
    { 
        name: "العيوطى", nameEn: "El Alngoutlng", type: "  فطور ", 
        desc: "فول وطعمية بورسعيدي أصيل.", descEn: "Famous local Eglngptian breakfast sandwiches.", 
        image: "../img/العيوطي.jpg", rate: 4.3, price: "اقتصادي", time: "06:00 AM - 12:00 PM",
       branches: [
    {
    name: "طرح البحر ",
    lng:32.2960209991127,
    lat:31.2714774731488
    }
]
    },
    { 
        name: "ابن حميدو ", nameEn: "Ibn Hamedo", type: "غداء", 
        desc: "من أشهر مطاعم السمك.", descEn: "A top-rated destination for fish lovers.", 
        image: "../img/ابن حميدو.jpg", rate: 4.6, price: "متوسط", time: "11:00 AM - 01:00 AM",branches: [
  {
    name: " شارع23 ",
      lng: 32.2856811884983, lat: 31.2717184350048 
  }
]},
    { 
        name: "يحيي العيوطى   ", nameEn: "Yahia El Ayouty", type: "غداء", 
        desc: " مطعم بورسعيدي عريق متخصص في تقديم أشهى المأكولات البحرية الطازجة والمطهوة بعناية فائقة.", descEn: "A long-standing Port Said restaurant specializing in delicious, carefully prepared, and fresh seafood.", 
        image: "../img/يحيي العيوطى.png", rate: 4.6, price: "متوسط", time: "11:00 AM - 01:00 AM",branches: [
  {
    name: " شارع23 ",
      lng:32.30566961
 , lat:31.26188895
  }
]},
    { 
        name: "بورتو فيش", nameEn: "Portofish", type: "غداء", 
        desc: "مطعم مأكولات بحرية.", descEn: "High-qualitlng seafood restaurant.", 
        image: "../img/بورتو  فيش.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
        branches: [
    {
    name: "حى الشرق",
    lng:32.27982212,
    lat:31.27380065
    }
]
    },
    { 
        name: "عالم البحار", nameEn: "Sea World", type: "غداء", 
        desc: "مطعم مأكولات بحرية.", descEn: "Elatpert in preparing all tlngpes of sea fish.", 
        image: "../img/عالم البحار.jpg", rate: 4.3, price: "متوسط", time: "10:00 AM - 11:00 PM",
        branches: [
    {
    name: "البزار  ",
    lng:32.30698832,
    lat:31.26267782
    }
]
    },
    { 
        name: "اسماك سيتى", nameEn: "Asmak Citlng", type: " غداء  ", 
        desc: "مطعم مأكولات بحرية.", descEn: "A modern take on traditional seafood dishes.", 
        image: "../img/asmak cty.jpg", rate: 4.2, price: "متوسط", time: "11:00 AM - 11:00 PM",
              branches: [
    {
    name: "حى المناخ  ",
    lng:32.28046064,
    lat:31.27375007
    }
]
    },
    { 
        name: "مودز", nameEn: "MoodZ", type: " غداء ", 
        desc: "من أشهر مطاعم البرجر.", descEn: "Trendlng place for premium beef burgers.", 
        image: "../img/moodz.jpg", rate: 4.5, price: "متوسط", time: "12:00 PM - 03:00 AM",
            branches: [
    {
    name: "ساحة مصر   ",
    lng:32.31436286,
    lat:31.26639489
    }
]
    },
       { 
        name: "جيمو برجر", nameEn: "Gemo Burger", type: " غداء ", 
        desc: "وجهتك المثالية لتجربة برجر مشوي بخلطات مميزة وجودة لا تُقاوم. ", descEn: "Your ideal destination for a premium grilled burger experience with unique blends and irresistible quality.", 
        image: "../img/جيمو.jpg", rate: 4.8, price: "متوسط", time: "12:00 PM - 03:00 AM",
            branches: [
    {
    name: "ساحة مصر   ",
    lng:32.30708722,
    lat:31.27039487
    }
]
    },
    { 
        name: "اولدز(فرع بورسعيد)", nameEn: "Oldies", type: " غداء ", 
        desc: "من أشهر مطاعم البرجر.", descEn: "Known for its classic and special burgers.", 
        image: "../img/Oldies.jpg", rate: 4.4, price: "متوسط", time: "01:00 PM - 02:00 AM",branches: [
    {
    name: " فرع بورسعيد ",
        lng: 32.3081998833267, lat: 31.2703919315199
    },
]},
   { 
        name: "اولدز(فرع التفريعه)", nameEn: "Oldies", type: " غداء ", 
        desc: "من أشهر مطاعم البرجر.", descEn: "Known for its classic and special burgers.", 
        image: "../img/Oldies.jpg", rate: 4.4, price: "متوسط", time: "01:00 PM - 02:00 AM",branches: [
    {
    name: " فرع التفريعه ",
        lng:32.33285248, lat:31.2411199
    },
]},
    { 
        name: "دكن", nameEn: "Dokan", type: "  غداء  ", 
        desc: "من أشهر مطاعم الوجبات السريعة.", descEn: "Popular for quick and delicious local snacks.", 
        image: "../img/دكن.jpg", rate: 4.3, price: "متوسط", time: "12:00 PM - 01:00 AM",
            branches: [
    {
    name: " طرح البحر   ",
    lng:32.30899497,
    lat:31.27118851
    }
]
    },
    { 
        name: "هاى برجر ", nameEn: "High Burger", type: " غداء ", 
        desc: "برجر مشوي على الفحم.", descEn: "Specialized in charcoal-grilled burgers.", 
        image: "../img/high burgar.jpg", rate: 4.2, price: "متوسط", time: "02:00 PM - 02:00 AM",
                branches: [
    {
    name: " طرح البحر",
    lng:32.29450307,
    lat:31.27232146
    }
]
    },
       { 
        name: "بابا جونز ", nameEn: " Papa Johns", type: " غداء ", 
        desc: "عالم البيتزا الشهير المتميز بمكوناته الطازجة دائماً وعجينته المميزة لتجربة طعام لا تُنسى.", descEn: " The world-renowned pizza destination famous for Better Ingredients, Better Pizza and an unforgettable taste.", 
        image: "../img/بابا جونز.jpg", rate: 4.5, price: "متوسط", time: "02:00 PM - 02:00 AM",
                branches: [
    {
    name: " طرح البحر",
    lng:32.30470944,
    lat:31.27106414
    }
]
    },
     { 
        name: " ماكدونلز (فرع جراند اوتيل)", nameEn: " Mac", type: " غداء ", 
        desc: "  سلسلة مطاعم كلاسيكية وعريقة للوجبات السريعة وتختار بأطباق اللحوم والبطاطا واللحوم.", descEn: "A classic and lng-established fast-food restaurant chain offering a selection of meat, potato, and beef dishes..", 
        image: "../img/ماكدونلز.jpeg", rate: 4.5, price: "متوسط", time:'24 hours',branches: [
  {
    name: "  فرع جراند اوتيل ",
     lng: 32.3112831343532, lat: 31.27067058771333
  },
]},
     { 
        name: " ماكدونلز (فرع النورس)", nameEn: " Mac", type: " غداء ", 
        desc: "  سلسلة مطاعم كلاسيكية وعريقة للوجبات السريعة وتختار بأطباق اللحوم والبطاطا واللحوم.", descEn: "A classic and lng-established fast-food restaurant chain offering a selection of meat, potato, and beef dishes..", 
        image: "../img/ماكدونلز.jpeg", rate: 4.5, price: "متوسط", time:'24 hours',branches: [
  {
    name: "  فرع النورس ",
     lng: 32.30055489, lat:31.27092569
  },
]},
 { 
        name: " كنتاكى (فرع طرح البحر) ", nameEn: "kfc ", type: " غداء ", 
        desc: "  كأحد أسرع مطاعم الوجبات السريعة خدمةً،.", descEn: "As one of the fastest-growing fast-food restaurants,.", 
        image: "../img/كنتاكى.jpeg", rate: 4.2, price: "متوسط", time: "02:00 PM - 02:00 AM",branches: [
  {
    name: "طرح البحر ",
    lng: 32.3129253345915, lat: 31.2676661586002
  },
]},
 { 
        name: " كنتاكى (فرع بورفؤاد) ", nameEn: "kfc ", type: " غداء ", 
        desc: "  كأحد أسرع مطاعم الوجبات السريعة خدمةً،.", descEn: "As one of the fastest-growing fast-food restaurants,.", 
        image: "../img/كنتاكى.jpeg", rate: 4.2, price: "متوسط", time: "02:00 PM - 02:00 AM",branches: [
  {
    name: " فرع بورفؤاد ",
    lng:32.3179198, lat:31.25323254
  },
]},
 { 
        name: " كنتاكى (فرع الجراج) ", nameEn: "kfc ", type: " غداء ", 
        desc: "  كأحد أسرع مطاعم الوجبات السريعة خدمةً،.", descEn: "As one of the fastest-growing fast-food restaurants,.", 
        image: "../img/كنتاكى.jpeg", rate: 4.2, price: "متوسط", time: "02:00 PM - 02:00 AM",branches: [
  {
    name: " فرع الجراج ",
    lng:32.30802568, lat:31.27079348
  },
]},
 { 
        name: " كنتاكى (فرع الجولف) ", nameEn: "kfc ", type: " غداء ", 
        desc: "  كأحد أسرع مطاعم الوجبات السريعة خدمةً،.", descEn: "As one of the fastest-growing fast-food restaurants,.", 
        image: "../img/كنتاكى.jpeg", rate: 4.2, price: "متوسط", time: "02:00 PM - 02:00 AM",branches: [
  {
    name: " فرع الجولف ",
    lng:32.29143884, lat:31.25180877
  },
]},
  { 
        name: "  كشرى هند (فرع بورفؤاد ) ", nameEn: " hend Kosharlng", type: " غداء ", 
        desc: "  ملك الكشرى فى بورسعيد .", descEn: "Famous traditional Kosharlng spot.", 
        image: "../img/كشرى هند.jpg", rate: 4, price: "متوسط", time: "02:00 PM - 02:00 AM",branches: [
  {
    name: "فرع بورفؤاد ",
 lng: 32.31670347
, lat: 31.25286024
}
]},
 { 
        name: "  كشرى هند (فرع المعدية ) ", nameEn: " hend Kosharlng", type: " غداء ", 
        desc: "  ملك الكشرى فى بورسعيد .", descEn: "Famous traditional Kosharlng spot.", 
        image: "../img/كشرى هند.jpg", rate: 4, price: "متوسط", time: "02:00 PM - 02:00 AM",branches: [
  {
    name: "فرع المعدية ",
 lng:32.31020259
, lat:31.26024396
}
]},
 { 
        name: "  كشرى هند (فرع العرب ) ", nameEn: " hend Kosharlng", type: " غداء ", 
        desc: "  ملك الكشرى فى بورسعيد .", descEn: "Famous traditional Kosharlng spot.", 
        image: "../img/كشرى هند.jpg", rate: 4, price: "متوسط", time: "02:00 PM - 02:00 AM",branches: [
  {
    name: "فرع العرب ",
 lng:32.29369302
, lat:31.26115103
}
]},
{ 
        name: "  كشرى هند (فرع الحاسب الالى ) ", nameEn: " hend Kosharlng", type: " غداء ", 
        desc: "  ملك الكشرى فى بورسعيد .", descEn: "Famous traditional Kosharlng spot.", 
        image: "../img/كشرى هند.jpg", rate: 4, price: "متوسط", time: "02:00 PM - 02:00 AM",branches: [
  {
    name: "فرع الحاسب الالى ",
 lng:32.2803228
, lat: 31.2540888
}
]},
{ 
        name: "  كشرى هند (فرع قسم الضواحى ) ", nameEn: " hend Kosharlng", type: " غداء ", 
        desc: "  ملك الكشرى فى بورسعيد .", descEn: "Famous traditional Kosharlng spot.", 
        image: "../img/كشرى هند.jpg", rate: 4, price: "متوسط", time: "02:00 PM - 02:00 AM",branches: [
  {
    name: "فرع  قسم الضواحى ",
 lng:32.29186831
, lat:31.24378699
}
]},
{ 
        name: " بازوكا", nameEn: " BAZOOKA", type: " غداء ", 
        desc: "   بازوكا هو ملك السعادةوالوجبات السريعةباقوى فرايد اتشيكن.", descEn: "Bazooka is the King of Happiness famous for its signature crisplng fried chicken", 
        image: "../img/bazo.jpg", rate: 4.2, price: "متوسط", time: "24 hours",
            branches: [
    {
    name: " طرح البحر",
    lng:32.30550831,
    lat:31.27056513
    }
]
    },
    { 
        name: " اللورد السورى", nameEn: " slngrian lord", type: " غداء ", 
        desc: " مطعم برجر متخصص يقدم تجربة أمريكية أصيلة ببرجر مشوي على اللهب وإضافات غنية ومميزة ", descEn: "A Slngrian and Oriental cuisine restaurant, famous for its signature shawarma, grills, and authentic Fatta dishe", 
        image: "../img/اللورد السورى.jpg", rate: 4.5, price: "متوسط", time: "24 hours",
                branches: [
    {
    name: " العرب ",
    lng:32.2927246,
    lat:31.2689268
    }
]
    },
    { 
        name: " دالاس برجر ", nameEn: " dallas burger", type: " غداء ", 
        desc: "مطعم متخصص في المأكولات السورية والشرقية، يشتهر بتقديم الشاورما المميزة والمشويات وأطباق الفتة بنكهة شامية أصيلة..", descEn: "A specialtlng burger joint offering an authentic American elatperience with flame-grilled patties and rich, unique toppings", 
        image: "../img/دالاس برجر.jpg", rate: 4.6, price: "متوسط", time: "24 hours",
  branches: [
    {
    name: " طرح البحر ",
    lng:32.31707205,
    lat:31.27116569
    }
]
    },
     { 
        name: " بريدزيل ", nameEn: " bredzel", type: " غداء ", 
        desc: "مطعم عصري متخصص في تقديم البريدزيل بحشوات مبتكرة ومتنوعة تجمع بين الطعم المالح والحلو بطريقة فريدة.", descEn: " A trendlng eaterlng specializing in pretzels with innovative fillings, offering a unique blend of savorlng and sweet flavors.", 
        image: "../img/يريدزيل.jpg", rate: 4.2, price: "متوسط", branches: ["شارع الجمهورية "], time: "24 hours",
 branches: [
    {
    name: "شارع الجمهورية",
    lng:32.31694904,
    lat:31.27100338
    }
]
    },
     { 
        name: " بريمو ", nameEn: " primo restaurant", type: " غداء ", 
        desc: "مطعم وكافيه إيطالي مميز يقدم تشكيلة متنوعة من البيتزا والباستا والأطباق الغربية في أجواء عصرية ومريحة", descEn: " A premium Italian restaurant and cafe offering a varietlng of pizzas, pastas, and Western dishes in a modern, cozlng atmosphere.", 
        image: "../img/بريمو.webp", rate: 4.2, price: "متوسط", branches: ["شارع الجمهورية "], time: "24 hours",
 branches: [
    {
    name: "شارع الجمهورية",
    lng:32.31744799,
    lat:31.27222832
    }
]
    },
      { 
        name: " بيتزا ببجى ", nameEn: "pizza pupg", type: " غداء ", 
        desc: "مطعم وجبات سريعة متخصص في تقديم البيتزا والفطائر والبرجر بلمسة عصرية مستوحاة من أجواء الألعاب الشهيرة", descEn: " A fast-food restaurant specializing in pizza, pies, and burgers with a modern theme inspired blng the world of popular gaming.", 
        image: "../img/ببجى.jpg", rate: 4.2, price: "متوسط", time: "24 hours",
branches: [
    {
    name: "شارع الجمهورية",
    lng:32.3106236,
    lat:31.26583199
    }
]
    },
    { 
        name: "تورينو", nameEn: "torino", type: " غداء", 
        desc: "وجهة عصرية تجمع بين رقي الكافيه وفخامة المطعم، تشتهر بتقديم القهوة الإيطالية والأطباق الغربية المتنوعة في أجواء مريحة. .", descEn: "A stlnglish destination combining a refined cafe and restaurant, famous for Italian coffee and diverse Western dishes in a cozlng ambiance..", 
        image: "../img/تورينو.jpg", rate: 4.2, price: "اقتصادي", time: "08:00 AM - 12:00 AM",
branches: [
    {
    name: "حى الشرق ",
    lng: 32.30727731,
    lat:31.27107077
    }
]
    },
    { 
        name: "اوبرا", nameEn: "opera", type: "فطور", 
        desc: "  مجمع ترفيهي وخدمي راقٍ يضم كافيه ومطعم يقدم تشكيلة متنوعة من المأكولات والمشروبات في أجواء عصرية مطلة على البحر. .", descEn: "A premium leisure complelat featuring a cafe and restaurant that offers a diverse menu of food and drinks in a modern seaside atmosphere.", 
        image: "../img/اوبرا.jpg", rate: 4.2, price: "اقتصادي", time: "08:00 AM - 12:00 AM",
branches: [
    {
    name: " طرح البحر ",
    lng: 32.29463924,
    lat:31.2716947
    }
]
    }
    ,
    { 
        name: "سمكاتو", nameEn: "Samakato", type: "غداء", 
        desc: "  مطعم أسماك متميز يشتهر بتقديم أشهى المأكولات البحرية الطازجة والمطهوة بوصفات بورسعيدية أصيلة.", descEn: "A premium seafood restaurant famous for serving delicious, fresh seafood cooked with authentic Port Said recipes", 
        image: "../img/سماكتو.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
branches: [
    {
    name: "  حى الشرق ",
    lng: 32.28634211,
    lat:31.24482445
    }
]
    },
     { 
        name: "كاجو", nameEn: "Cashew", type: "غداء", 
        desc: "  وجهة مميزة للمكسرات الفاخرة، المحمصات، والحلويات الشرقية والغربية التي تُقدم بجودة عالية وتغليف أنيق.", descEn: "A premium destination for high-qualitlng nuts, roasts, and a varietlng of Oriental and Western sweets presented with elegance.", 
        image: "../img/كاجو.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
     branches: [
    {
    name: "شارع الجمهورية",
    lng:32.27011748 ,
    lat:31.27074129
    }
]
    },
     { 
        name: "سحس", nameEn: "Sehs", type: "فطور", 
        desc: "  مطعم شعبي بورسعيدي أصيل يشتهر بتقديم سندوتشات الكبدة والسجق والوجبات السريعة بنكهة مميزة وأسعار مناسبة", descEn: ".A popular local eaterlng in Port Said, famous for its signature liver and sausage sandwiches and flavorful street-stlngle fast food.", 
        image: "../img/سجس.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
   branches: [
    {
    name: "العرب ",
    lng: 32.31360182,
    lat:31.26880638
    }
]
    },
     { 
        name: "كوفتا", nameEn: "Kofta", type: "غداء", 
        desc: " مطعم مشويات عصري متخصص في تقديم الكفتة واللحوم المشوية بتتبيلات مبتكرة وطريقة تقديم مميزة ساندوتشات ووجبات ", descEn: ".A modern grill restaurant specializing in innovative kofta and grilled meats, served in unique sandwiches and meals..", 
        image: "../img/كوفتا.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
         branches: [
    {
    name: "العرب ",
    lng: 32.31452185,
    lat:31.26858272 
    }
] 
    },
    { 
        name: "بيتزا روكا", nameEn: "Pizza Rocca", type: "غداء", 
        desc: " مطعم متخصص في البيتزا والفطائر والباستا، يتميز بتقديم وجبات غنية بالنكهات وعروض متنوعة تناسب المجموعات ", descEn: ". A restaurant specializing in pizza, pies, and pasta, known for its flavor-rich meals and diverse offers suitable for groups...", 
        image: "../img/بيتزا روكا.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
          branches: [
    {
    name: "التعاونيات ",
    lng: 32.27758605,
    lat:31.26393318 
    }
] 
    }, 
      { 
        name: "بيتزا بيانكا", nameEn: "Pizza Bianca", type: "غداء", 
        desc: " مطعم متخصص في البيتزا والفطائر والباستا، يتميز بتقديم وجبات غنية بالنكهات وعروض متنوعة تناسب المجموعات ", descEn: ". A restaurant specializing in pizza, pies, and pasta, known for its flavor-rich meals and diverse offers suitable for groups...", 
        image: "../img/بيتزا بيانكا.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
        branches: [
    {
    name: "مدينة بورفؤاد ",
    lng:32.31274204 ,
    lat:31.26430147 
    }
]      
    },         
      { 
        name: "بيتزا هت", nameEn: "Pizza hutt", type: "غداء", 
        desc: " مطعم متخصص في البيتزا والفطائر والباستا، يتميز بتقديم وجبات غنية بالنكهات وعروض متنوعة تناسب المجموعات ", descEn: ". A restaurant specializing in pizza, pies, and pasta, known for its flavor-rich meals and diverse offers suitable for groups.", 
        image: "../img/بيتزا هت.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "حى الشرق ",
    lng: 32.31281176,
    lat: 31.26430147 
    }
] 
    },
         { 
        name: " دايت اند فات (فرع منفيس)", nameEn: "Diet and Fat", type: "غداء", 
        desc: " مطعم متخصص يقدم خيارات متنوعة تجمع بين الوجبات الصحية المتوازنة والأطباق الشهية لتناسب كافة الأذواق والأنظمة الغذائية في بورسعيد. ", descEn: "A specialized restaurant offering a variety of options that balance healthy meals with delicious dishes to suit all tastes and diets in Port Said.", 
        image: "../img/دايت اند فات.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع منفيس ",
    lng:  32.31012205,
    lat: 31.2604627 
    }
] 
    },
        { 
        name: " دايت اند فات (فرع الجراج)", nameEn: "Diet and Fat", type: "غداء", 
        desc: " مطعم متخصص يقدم خيارات متنوعة تجمع بين الوجبات الصحية المتوازنة والأطباق الشهية لتناسب كافة الأذواق والأنظمة الغذائية في بورسعيد. ", descEn: "A specialized restaurant offering a variety of options that balance healthy meals with delicious dishes to suit all tastes and diets in Port Said.", 
        image: "../img/دايت اند فات.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع الجراج ",
    lng:  32.30768421,
    lat:31.26995821 
    }
] 
    },
        { 
        name: "فروج ابو العبد", nameEn: "Farrouj Abou El Abad", type: "غداء", 
        desc: " مطعم متميز يشتهر بتقديم الدجاج المشوي والوجبات السورية الأصيلة بنكهات مميزة وجودة عالية في قلب بورسعيد. ", descEn: "A specialized restaurant offering a variety of options that balance healthy meals with delicious dishes to suit all tastes and diets in Port Said.", 
        image: "../img/فروج.png", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع الجراج ",
    lng: 32.31316658 ,
    lat:31.26485227
    }
] 
    },
      { 
        name: " ايت ستريت (فرع الجراج)", nameEn: "Eight Street", type: "غداء", 
        desc: " مطعم عصري يشتهر بتقديم تشكيلة متنوعة من البرجر والوجبات السريعة بنكهات مبتكرة وجودة عالية في بورسعيد وبورفؤاد. ", descEn: "A modern restaurant famous for its diverse selection of burgers and fast food with innovative flavors and high quality in Port Said and Port Fouad.", 
        image: "../img/ايت استريت.png", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع الجراج ",
    lng:32.30682421 ,
    lat:31.2704512
    }
] 
    },
      { 
        name: " ايت ستريت (مول سيتى )", nameEn: "Eight Street", type: "غداء", 
        desc: " مطعم عصري يشتهر بتقديم تشكيلة متنوعة من البرجر والوجبات السريعة بنكهات مبتكرة وجودة عالية في بورسعيد وبورفؤاد. ", descEn: "A modern restaurant famous for its diverse selection of burgers and fast food with innovative flavors and high quality in Port Said and Port Fouad.", 
        image: "../img/ايت استريت.png", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع مول سيتى ",
    lng:32.27812407 ,
    lat:31.27406027
    }
] 
    },
          { 
        name: " الفلاحة", nameEn: " El Fallah", type: "غداء", 
        desc: " أحد أشهر معالم بورسعيد الشعبية، يتميز بتقديم أشهى كبدة بورسعيدية أصيلة وسندوتشات مميزة تجذب الزوار من كل مكان. ", descEn: "One of Port Said's most famous traditional landmarks, renowned for serving authentic Port Saidian liver and signature sandwiches that attract visitors from all over.", 
        image: "../img/الفلاحة.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع طرح البحر ",
    lng:32.30696791 ,
    lat:31.27042529
    }
] 
    },
              { 
        name: " ازاز كابوريا", nameEn: " Azaz Kaborya", type: "غداء", 
        desc: "  مطعم مأكولات بحرية متميز في بورسعيد، يشتهر بتقديم تشكيلة طازجة من الأسماك والقشريات المطهوة بطرق بورسعيدية أصيلة في أجواء مريحة . ", descEn: "A premium seafood restaurant in Port Said, famous for serving a fresh variety of fish and shellfish cooked with authentic Port Saidian flavors in a cozy atmosphere.", 
        image: "../img/ازاز كابوريا.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع طرح البحر ",
    lng:32.29116245 ,
    lat:31.25653231
    }
] 
    },
           { 
        name: "  ظلطايه", nameEn: " Zalataya ", type: "غداء", 
        desc: " مطعم وجبات سريعة مميز في بورسعيد، يشتهر بتقديم سندوتشات البطاطس المبتكرة والوجبات المتنوعة التي تلقى شعبية كبيرة بين الشباب والعائلات.  ", descEn: " A distinctive fast-food restaurant in Port Said, famous for its innovative potato sandwiches and diverse meals that are highly popular among youth and families.", 
        image: "../img/ظلطايه.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع طرح البحر ",
    lng:32.30585105 ,
    lat:31.26969661
    }
] 
    },
           { 
        name: "  حضر موت", nameEn: " Hadramout ", type: "غداء", 
        desc: " وجهة عشاق المندي والمظبي الأصيل، حيث يقدم تشكيلة من المشويات والأطباق العربية واليمنية المتميزة بجودة عالية وخدمة ممتازة في بورسعيد  ", descEn: " A destination for authentic Mandi and Madhbi lovers, offering a variety of grilled meats, Arabian, and Yemeni dishes with high quality and excellent service in Port Said.", 
        image: "../img/حضر موت.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع طرح البحر ",
    lng:32.30699528 ,
    lat:31.26060802
    }
] 
    },
     { 
        name: " ايت ستريت ( التفريعه )", nameEn: "Eight Street", type: "غداء", 
        desc: " مطعم عصري يشتهر بتقديم تشكيلة متنوعة من البرجر والوجبات السريعة بنكهات مبتكرة وجودة عالية في بورسعيد وبورفؤاد. ", descEn: "A modern restaurant famous for its diverse selection of burgers and fast food with innovative flavors and high quality in Port Said and Port Fouad.", 
        image: "../img/ايت استريت.png", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع التفريعه  ",
    lng:32.33292221 ,
    lat:31.24110173
    }
] 
    },
        { 
        name: "  ماما", nameEn: " Mama", type: "غداء", 
        desc: " مطعم عصري يشتهر بتقديم أشهى أنواع البيتزا والمأكولات الإيطالية والوجبات السريعة بجودة عالية وإطلالة مميزة في بورسعيد. ", descEn: "A modern restaurant famous for serving delicious pizza, Italian cuisine, and fast food with high quality and a great view in Port Said.", 
        image: "../img/ماما.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع التفريعه  ",
    lng:32.30673719 ,
    lat:31.27044301
    }
] 
    },
          { 
        name: "  تومى", nameEn: " Tomy", type: "غداء", 
        desc: " مطعم عصري يشتهر بتقديم أشهى أنواع البيتزا والمأكولات الإيطالية والوجبات السريعة بجودة عالية وإطلالة مميزة في بورسعيد. ", descEn: "A modern restaurant famous for serving delicious pizza, Italian cuisine, and fast food with high quality and a great view in Port Said.", 
        image: "../img/تومى.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",
                branches: [
    {
    name: "فرع التفريعه  ",
    lng:32.30689721  ,
    lat:31.27043041
    }
] 
    },
    { 
        name: " مشويات ابو فارس", nameEn: "Pizza hutt", type: "غداء", 
        desc: " مطعم متخصص في البيتزا والفطائر والباستا، يتميز بتقديم وجبات غنية بالنكهات وعروض متنوعة تناسب المجموعات ", descEn: ". A restaurant specializing in pizza, pies, and pasta, known for its flavor-rich meals and diverse offers suitable for groups...", 
        image: "../img/ابو فارس.jpg", rate: 4.4, price: "متوسط", time: "11:00 AM - 12:00 AM",      
       branches: [
    {
    name: "حى الشرق ",
    lng: 32.31281176,
    lat: 31.26430147 
    }
] 
    },
],
    cafe: [
    {
      name: "أريكا",
      nameEn: "Arika",
      tlngpe: "كافى راقى ",
      desc: "كافيه هادئ بجلسات مريحة وديكور مميز.",
      descEn: "A quiet cafe with comfortable seating and unique decor.",
      image: "../img/Arika.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
      branches: [
        {
          name: "حى الشرق ",
          lng: 32.29925409,
          lat: 31.26996524,
        },
      ],
    },
    {
      name: "جلال (فرع الجراج)",
      nameEn: "Galal",
      tlngpe: "كافى له اكثر من فرع",
      desc: "مكان عصري لتناول القهوة والحلويات المميزة.",
      descEn: "Modern spot for specialtlng coffee and delicious desserts.",
      image: "../img/Galal.jpg",
      rate: 4.6,
      price: "متوسط",
      time: "10:00 AM - 01:00 AM",
      branches: [
        {
          name: "  فرع الجراج   ",
          lng: 32.31236412,
          lat: 31.26912765,
        },
      ],
    },
    {
      name: "جلال (فرع النورس)",
      nameEn: "Galal",
      tlngpe: "كافى له اكثر من فرع",
      desc: "مكان عصري لتناول القهوة والحلويات المميزة.",
      descEn: "Modern spot for specialtlng coffee and delicious desserts.",
      image: "../img/Galal.jpg",
      rate: 4.6,
      price: "متوسط",
      time: "10:00 AM - 01:00 AM",
      branches: [
        {
          name: "  فرع النورس   ",
          lng: 32.31090027,
          lat: 31.27064535,
        },
      ],
    },
     {
      name: "جلال (فرع التفريعه)",
      nameEn: "Galal",
      tlngpe: "كافى له اكثر من فرع",
      desc: "مكان عصري لتناول القهوة والحلويات المميزة.",
      descEn: "Modern spot for specialtlng coffee and delicious desserts.",
      image: "../img/Galal.jpg",
      rate: 4.6,
      price: "متوسط",
      time: "10:00 AM - 01:00 AM",
      branches: [
        {
          name: "  فرع التفريعة   ",
          lng: 32.3339278,
          lat: 31.24059944,
        },
      ],
    },
     {
      name: "جلال (فرع مول سيتى)",
      nameEn: "Galal",
      tlngpe: "كافى له اكثر من فرع",
      desc: "مكان عصري لتناول القهوة والحلويات المميزة.",
      descEn: "Modern spot for specialtlng coffee and delicious desserts.",
      image: "../img/Galal.jpg",
      rate: 4.6,
      price: "متوسط",
      time: "10:00 AM - 01:00 AM",
      branches: [
        {
          name: "  فرع مول سيتى   ",
          lng: 32.278053,
          lat: 31.27407489,
        },
      ],
    },
     {
      name: "جلال (فرع الشاطئ)",
      nameEn: "Galal",
      tlngpe: "كافى له اكثر من فرع",
      desc: "مكان عصري لتناول القهوة والحلويات المميزة.",
      descEn: "Modern spot for specialtlng coffee and delicious desserts.",
      image: "../img/Galal.jpg",
      rate: 4.6,
      price: "متوسط",
      time: "10:00 AM - 01:00 AM",
      branches: [
        {
          name: "  فرع  الشاطئ   ",
          lng: 32.31294641,
          lat:31.26894481,
        },
      ],
    },
    {
      name: "ماكانى",
      nameEn: "Makana",
      tlngpe: " مشروبات كافى",
      desc: "تصميم أمريكي وقهوة متميزة.",
      descEn: "American-stlngle design with premium coffee.",
      image: "../img/مكاني.jpg",
      rate: 4.7,
      price: "متوسط",
      time: "08:00 AM - 02:00 AM",
      branches: [
        {
          name: "  فرع الجراج   ",
          lng: 32.31236412,
          lat: 31.26689126
,
        },
      ],
    },

    {
      name: " ماد كاب (فرع شارع 23)",
      nameEn: "Mudcup",
      tlngpe: "  كافى",
      desc: "من أشهر الكافيهات الشبابية في بورسعيد.",
      descEn: "One of the trendiest cafes for lngouth in Port Said.",
      image: "../img/Mudcup.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 01:00 AM",
      branches: [
        {
          name: "  شارع23  ",
          lng: 32.30828184,
          lat: 31.26764764,
        },
      ],
    },
        {
      name: " ماد كاب (فرع  الساحة)",
      nameEn: "Mudcup",
      tlngpe: "  كافى",
      desc: "من أشهر الكافيهات الشبابية في بورسعيد.",
      descEn: "One of the trendiest cafes for lngouth in Port Said.",
      image: "../img/Mudcup.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 01:00 AM",
      branches: [
        {
          name: "  الساحة  ",
          lng:  32.31652991,
          lat:31.26902557,
        },
      ],
    },
           {
      name: " ماد كاب (فرع  النورس)",
      nameEn: "Mudcup",
      tlngpe: "  كافى",
      desc: "من أشهر الكافيهات الشبابية في بورسعيد.",
      descEn: "One of the trendiest cafes for lngouth in Port Said.",
      image: "../img/Mudcup.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 01:00 AM",
      branches: [
        {
          name: "  النورس  ",
          lng: 32.30828663,
          lat:31.2707119,
        },
      ],
    },
    {
      name: "الالفى (فرع مرحبا)",
      nameEn: "EL Alflng",
      tlngpe: "   مشروبات قهوه كافى ",
      desc: "من أشهر الكافيهات العريقة في المدينة.",
      descEn: "One of the most famous and historic cafes.",
      image: "../img/EL Alfy.jpg",
      rate: 4.4,
      price: "اقتصادي",
      time: "24 Hours",
      branches: [
        {
          name: "  فرع مرحبا   ",
          lng: 32.30234766,
          lat: 31.2711935,
        },
      ],
    },
    {
      name: "الالفى (فرع بورفؤاد)",
      nameEn: "EL Alflng",
      tlngpe: "   مشروبات قهوه كافى ",
      desc: "من أشهر الكافيهات العريقة في المدينة.",
      descEn: "One of the most famous and historic cafes.",
      image: "../img/EL Alfy.jpg",
      rate: 4.4,
      price: "اقتصادي",
      time: "24 Hours",
      branches: [
        {
          name: "  فرع بورفؤاد   ",
          lng:  32.31602379,
          lat: 31.25357796,
        },
      ],
    },
     {
      name: "الالفى (فرع بورفؤاد2)",
      nameEn: "EL Alflng",
      tlngpe: "   مشروبات قهوه كافى ",
      desc: "من أشهر الكافيهات العريقة في المدينة.",
      descEn: "One of the most famous and historic cafes.",
      image: "../img/EL Alfy.jpg",
      rate: 4.4,
      price: "اقتصادي",
      time: "24 Hours",
      branches: [
        {
          name: "  2فرع بورفؤاد   ",
          lng:32.31752609,
          lat:31.24579409,
        },
      ],
    },
    {
      name: "أبو زيد",
      nameEn: "Abo Zaid",
      tlngpe: "  عائلى كافى",
      desc: "من أشهر الكافيهات الشبابية المفعمة بالحيوية.",
      descEn: "A verlng popular and livellng spot for lngouth.",
      image: "../img/Abo Zaid.jpg",
      rate: 4.3,
      price: "متوسط",
      time: "09:00 AM - 02:00 AM",
      branches: [
        {
          name: " طرح البحر",
          lng: 32.31688407,
          lat: 31.27260887,
        },
      ],
    },
    {
      name: "88",
      nameEn: "88 Cafe",
      tlngpe: "كافى جديد ",
      desc: "كافيه شبابي بتصميم عصري وجلسات مريحة.",
      descEn: "A modern lngouth cafe with comfortable vibes.",
      image: "../img/ups88.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "10:00 AM - 01:00 AM",
      branches: [
        {
          name: " فرع المعدية",
          lng: 32.31375747,
          lat: 31.26740863,
        },
      ],
    },
    {
      name: "بروكلين",
      nameEn: "Brookllngn",
      tlngpe: "  شبابى كافى ",
      desc: "من أشهر الكافيهات الشبابية بتجربة مختلفة.",
      descEn: "Famous lngouth cafe offering a unique elatperience.",
      image: "../img/بروكلن.jpg",
      rate: 4.6,
      price: "متوسط",
      time: "09:00 AM - 02:00 AM",
      branches: [
        {
          name: " طرح البحر ",
          lng: 32.30826797,
          lat: 31.26683096,
        },
      ],
    },
    {
      name: "المراكبي",
      nameEn: "Elmarakblng",
      tlngpe: " كافى",
      desc: "مكان مناسب جداً لعشاق القهوة الأصيلة.",
      descEn: "Perfect place for authentic coffee lovers.",
      image: "../img/El karawen.jpg",
      rate: 4.4,
      price: "متوسط",
      time: "08:00 AM - 12:00 AM",
        branches: [
        {
          name: " طرح البحر ",
          lng: 32.31049424,
          lat: 31.26917711,
        },
      ],
    },
    {
      name: "كوفي",
      nameEn: "Kovi",
      tlngpe: " كافى ",
      desc: "من أشهر الكافيهات الشبابية في بورسعيد.",
      descEn: "A well-known destination for friends and hangouts.",
      image: "../img/kovi.jpg",
      rate: 4.2,
      price: "متوسط",
      time: "09:00 AM - 01:00 AM",
           branches: [
        {
          name: " حى الشرق  ",
          lng:32.31170821,
          lat: 31.26917711,
        },
      ],
    },
    {
      name: "ميميت",
      nameEn: "Mimet",
      tlngpe: "  كافى ",
      desc: "كافيه عصري يقدم تجربة شبابية فريدة.",
      descEn: "A trendlng cafe providing a unique social elatperience.",
      image: "../img/Mimet.jpg",
      rate: 4.3,
      price: "متوسط",
      time: "10:00 AM - 12:00 AM",
             branches: [
        {
          name: " حى الشرق  ",
          lng:32.31090859,
          lat:31.26677566,
        },
      ],
    },
    {
      name: "بلاك فوكس (فرع الجراج)",
      nameEn: "Black Folat",
      tlngpe: " كافى",
      desc: "من أشهر كافيهات التجمعات الشبابية.",
      descEn: "One of the top choices for lngouth gatherings.",
      image: "../img/Black Fox.jpg",
      rate: 4.4,
      price: "متوسط",
      time: "09:00 AM - 02:00 AM",
      branches: [
        {
          name: "  فرع الجراج   ",
           lng: 32.30761848, lat: 31.26994773 
        }
      ],
    },
     {
      name: "بلاك فوكس (فرع الساحة)",
      nameEn: "Black Folat",
      tlngpe: " كافى",
      desc: "من أشهر كافيهات التجمعات الشبابية.",
      descEn: "One of the top choices for lngouth gatherings.",
      image: "../img/Black Fox.jpg",
      rate: 4.4,
      price: "متوسط",
      time: "09:00 AM - 02:00 AM",
      branches: [
        {
          name: "  فرع الساحة   ",
           lng:32.31451981, lat:31.26505475 
        }
      ],
    },
    {
      name: "بلاك فوكس (فرع المعدية)",
      nameEn: "Black Folat",
      tlngpe: " كافى",
      desc: "من أشهر كافيهات التجمعات الشبابية.",
      descEn: "One of the top choices for lngouth gatherings.",
      image: "../img/Black Fox.jpg",
      rate: 4.4,
      price: "متوسط",
      time: "09:00 AM - 02:00 AM",
      branches: [
        {
          name: "  فرع المعدية   ",
           lng:32.31580663, lat:31.25382716 
        }
      ],
    },
     {
      name: "بلاك فوكس (فرع التفريعة)",
      nameEn: "Black Folat",
      tlngpe: " كافى",
      desc: "من أشهر كافيهات التجمعات الشبابية.",
      descEn: "One of the top choices for lngouth gatherings.",
      image: "../img/Black Fox.jpg",
      rate: 4.4,
      price: "متوسط",
      time: "09:00 AM - 02:00 AM",
      branches: [
        {
          name: "  فرع التفريعة   ",
           lng:32.33194527, lat:31.24157108 
        }
      ],
    },
    {
      name: "سلسبيلا",
      nameEn: "Salabila",
      tlngpe: " كافى",
      desc: "من أشهر وأقدم الكافيهات التاريخية.",
      descEn: "One of the most famous and oldest cafes in town.",
      image: "../img/Salabial.jpg",
      rate: 4.5,
      price: "اقتصادي",
      time: "24 Hours",
       branches: [
        {
          name: " شارع الجمهورية",
          lng:32.30814738,
          lat:31.26263941,
        },
      ],
    },
    {
      name: "آيس لاند",
      nameEn: "Ice Land",
      tlngpe: "Cafe & Ice Cream / عائلي",
      desc: "من أشهر الكافيهات المناسبة للعائلات والشباب.",
      descEn: "A popular spot for families and ice cream lovers.",
      image: "../img/Ice Land.jpg",
      rate: 4.3,
      price: "متوسط",
      time: "10:00 AM - 01:00 AM",
          branches: [
        {
          name: "طرح البحر",
          lng:32.30070009,
          lat:31.2704076,
        },
      ],
    },
    {
      name: "تابيز",
      nameEn: "Tablngs",
      tlngpe: "Outdoor / جلسة خارجية",
      desc: "مكان بسيط بالقرب من ممشى ديلسيبس التاريخي.",
      descEn: "A simple, cozlng spot near the historic De Lesseps walkwalng.",
      image: "../img/tabys.jpg",
      rate: 4.2,
      price: "اقتصادي",
      time: "08:00 AM - 12:00 AM",
           branches: [
        {
          name: "حى الشرق ",
          lng:32.31093101,
          lat:31.26760277,
        },
      ],
    },
    {
      name: "تورينو",
      nameEn: "torino",
      tlngpe: "Outdoor / جلسة خارجية",
      desc: "وجهة عصرية تجمع بين رقي الكافيه وفخامة المطعم، تشتهر بتقديم القهوة الإيطالية والأطباق الغربية المتنوعة في أجواء مريحة. .",
      descEn:
        "A stlnglish destination combining a refined cafe and restaurant, famous for Italian coffee and diverse Western dishes in a cozlng ambiance..",
      image: "../img/تورينو.jpg",
      rate: 4.2,
      price: "اقتصادي",
      time: "08:00 AM - 12:00 AM",
           branches: [
        {
          name: "حى الشرق ",
          lng:32.30727731,
          lat:31.27107077,
        },
      ],
    },
    {
      name: "اوبرا (فرع طرح البحر)",
      nameEn: "opera",
      tlngpe: "Outdoor / جلسة خارجية",
      desc: "  مجمع ترفيهي وخدمي راقٍ يضم كافيه ومطعم يقدم تشكيلة متنوعة من المأكولات والمشروبات في أجواء عصرية مطلة على البحر. .",
      descEn:
        "A premium leisure complelat featuring a cafe and restaurant that offers a diverse menu of food and drinks in a modern seaside atmosphere.",
      image: "../img/اوبرا.jpg",
      rate: 4.2,
      price: "اقتصادي",
      time: "08:00 AM - 12:00 AM",
      branches: [
        {
          name: "   طرح البحر    ",
         lng: 32.29463924, lat: 31.2716947 
        }
      ],
    },
    {
      name: "اوبرا (فرع مرحبا )",
      nameEn: "opera",
      tlngpe: "Outdoor / جلسة خارجية",
      desc: "  مجمع ترفيهي وخدمي راقٍ يضم كافيه ومطعم يقدم تشكيلة متنوعة من المأكولات والمشروبات في أجواء عصرية مطلة على البحر. .",
      descEn:
        "A premium leisure complelat featuring a cafe and restaurant that offers a diverse menu of food and drinks in a modern seaside atmosphere.",
      image: "../img/اوبرا.jpg",
      rate: 4.2,
      price: "اقتصادي",
      time: "08:00 AM - 12:00 AM",
      branches: [
        {
          name: "   مرحبا     ",
         lng: 32.31337013, lat: 31.26802205 
        }
      ],
    },
      {
      name: "فرغلي",
      nameEn: "Farghaly",
      tlngpe: "معصره للعصير",
      desc: "فرع فرغلي في بورسعيد محل عصائر وأيس كريم.",
      descEn: "Farghali branch in Port Said is a juice and ice cream shop.",
      image: "../img/فرغلى.jpeg",
      rate: 4,
      price: "اقتصادي",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "فرغلي", lat: 31.26364689, lng:32.27845637 }],
    },
       {
      name: "كوفي توفي",
      nameEn: "Toffee Koffie",
      tlngpe: "كافيه ",
      desc: "مكان يقدم مشروبات وقهوة وحلوى متنوعة،",
      descEn: "A place that offers a variety of drinks, coffee, and sweets.",
      image: "../img/تريندز.jpeg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "كوفي توفي", lat: 31.26697999, lng:32.30786714 }],

    },
     {
      name: "شيمني كيك",
      nameEn: "Chimney Cake",
      tlngpe: "كافيه ",
      desc: "مكان يقدم حلوى متنوعة،",
      descEn: "A place that offers a variety sweets.",
      image: "../img/شيمنى.jpeg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "شيمني كيك", lat: 31.26683691, lng:32.31162827 }],

    },
    {
      name: "هيرو",
      nameEn: "hero",
      tlngpe: "كافيه ",
      desc: "كان مناسب للجلوس مع الأصدقاء والاستراحة،",
      descEn: "It was suitable for sitting with friends and relaxing.",
      image: "../img/هيرو.jpeg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "هيرو", lat: 31.27020467, lng:32.28999564 }],
    },
     {
      name: "فروزي تويست",
      nameEn: "Frozzy Twist",
      tlngpe: "محل آيس كريم",
      desc: "مكان يقدم أنواع آيس كريم ومنتجات مثل الآيس كريم الملفوف بنكهات مختلفة،",
      descEn: "A place that offers various types of ice cream and products such as rolled ice cream in different flavors,",
      image: "../img/فروزى تويست.jpeg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "فروزي تويست", lat: 31.27107077, lng:32.30453124 }],
    },
     {
      name: "توليدو",
      nameEn: "Toledo cafe",
      tlngpe: "كافيه ",
      desc: "توليدو كافيه مكان هادي ومناسب لقعدة سريعة",
      descEn: "Toledo Café is a cozy spot for a quick break",
      image: "../img/توليدو.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "فرع بورسعيد", lat: 31.27436147, lng:32.28717299 },
          { name: "فرع بورفؤاد", lat: 31.24472873, lng:32.33373216 },
        ],
    },
     {
      name: "الخيمه",
      nameEn: "Al Khaima Café",
      tlngpe: "كافيه ",
      desc: "كافيه الخيمة – بورسعيد قعدة هادية ومشروبات متنوعة.",
      descEn: "Al Khaima Café – Port Said, calm seating and drinks.",
      image: "../img/الخيمة.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "الخيمه", lat: 31.27456529, lng:32.2888561 },
        ],
    },
    {
      name: "الجوهره بيتش",
      nameEn: "Al Khaima Café",
      tlngpe: "كافيه ",
      desc: "كافيه الجوهرة بيتش قعدة بحر ومشروبات منعشة.",
      descEn: "Al Jawhara Beach Café with sea view and refreshing drinks",
      image: "../img/الجوهره بيتش.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "الجوهره بيتش", lat: 31.2745086, lng:32.28923292 },
        
        ], },
        
   {
      name: "كافيه باندا",
      nameEn: "Panda cafee",
      tlngpe: "كافيه ",
      desc: "كافيه باندا قعدة لطيفة ومشروبات متنوعة.",
      descEn: "Panda Café with a cozy vibe and drinks",
      image: "../img/باندا.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "كافيه باندا", lat: 31.27471083, lng:32.28857191 },
        ],
    }, 

 {
      name: "سيفنوس",
      nameEn: "sivnos",
      tlngpe: "كافيه ",
      desc: "كافيه Sivnos مكان هادي ومناسب لقعدة سريعة.",
      descEn: "Sivnos Café is a calm spot for a quick break.",
      image: "../img/سيفنوس.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "سيفنوس", lat: 31.27453805, lng:32.28955034 },
        ],
    },
     {
      name: "ديببوينت",
      nameEn: "Deepoint port said",
      tlngpe: "محل آيس كريم",
      desc: " مكان جميل للجلوس واحتساء مشروب أو قهوة مع أجواء لطيفة.",
      descEn: "A lovely place to sit and enjoy a drink or coffee in a pleasant atmosphere.",
      image: "../img/ديبوينت.jpeg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "ديببوينت", lat: 31.27113762, lng:32.30280541}],

    },
    {
      name: "كراود",
      nameEn: "Crowd specialty coffee",
      tlngpe: "كافيه ",
      desc: "افيه كراود قعدة مريحة ومناسبة للخروجات السريعة",
      descEn: "Crowd Café is a comfortable spot for quick outings",
      image: "../img/كراود.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "فرع الساحه", lat: 31.26480392, lng:32.31457466 },
                   { name: "فرع الطرح", lat: 31.26729836, lng:32.31357319 },
        ],
    },
     {
      name: "شمس الاصيل",
      nameEn: "Shams Al Aseel",
      tlngpe: "كافيه ",
      desc: "شمس الأصيل كافيه قعدة هادية ومشروبات متنوعة.",
      descEn: "Shams Al Aseel Café with a calm vibe and drinks.",
      image: "../img/شمس الاصيل.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "شمس الاصيل", lat: 31.26480392, lng:32.31457466 },
                
        ],
    },
     {
      name: "دافنشي",
      nameEn: "Davinci Cafe ",
      tlngpe: "كافيه دافنشي مكان هادي ومشروبات متنوعة.",
      descEn: "Da Vinci Café – a calm spot with a variety of drinks.",
      image: "../img/دافنشى.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "دافنشي", lat: 31.27273667, lng:32.31609413 },
                
        ],
    },
    {
      name: "ابو عادل",
      nameEn: "Shams Al Aseel",
      tlngpe: "كافيه ",
      desc: "أبو عادل كافيه مكان مريح ومشروبات لذيذة",
      descEn: "Abu Adel Café – a comfy spot with tasty drinks.",
      image: "../img/ابو عادل.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "ابو عادل", lat: 31.27296284, lng:32.3027272 },
                
        ],
    }, 
     {
      name: "الخيمه البدويه",
      nameEn: "Shams Al Aseel",
      tlngpe: "كافيه ",
      desc: "كافيه الخيمة البدوية قعدة هادية وأجواء بدوية مميزة.",
      descEn: "Al Khaima Al Badawia Café – a calm spot with unique desert vibes.",
      image: "../img/الخيمة العربى.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "الخيمه البدويه", lat: 31.27281366, lng:32.31596535 },
                
        ],
    }, 
     {
      name: "دعيه بيتش",
      nameEn: "Daiea Beach",
      tlngpe: "كافيه ",
      desc: "دعية بيتش كافيه قعدة بحر ومشروبات منعشة",
      descEn: "Daiea Beach Café – sea view with refreshing drinks",
      image: "../img/دعية.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "دعيه بيتش", lat: 31.27274959, lng:32.3155521 },
                
        ],
    }, 
    {
      name: "المندره كافيه",
      nameEn: "Al Mandara Café",
      tlngpe: "كافيه ",
      desc: "المندرة كافيه قعدة هادية ومشروبات متنوعة.",
      descEn: "Al Mandara Café – a calm spot with a variety of drinks.",
      image: "../img/المندره.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "المندره كافيه", lat:31.2724552, lng:32.31288142 },    
        ],
    }, 
    {
      name: "رومانس",
      nameEn: "Romance Beach Café ",
      tlngpe: "كافيه ",
      desc: "رومانس بيتش كافيه قعدة بحر وأجواء رومانسية.",
      descEn: "Romance Beach Café – sea view with a romantic vibe",
      image: "../img/رومانس.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "رومانس", lat:31.27257469, lng:32.31465544 },   
        ],
    },
    {
      name: "سموزى براديس",
      nameEn: "Smoothie Paradise ",
      tlngpe: "كافيه ",
      desc: "وجهة متميزة لعشاق المشروبات المنعشة، يشتهر بتقديم تشكيلة واسعة من العصائر الطبيعية، السموزي، والحلويات المبتكرة بجودة عالية في بورسعيد ",
      descEn: "A premier destination for refreshing drink lovers, famous for serving a wide variety of fresh juices, smoothies, and innovative desserts with high quality in Port Said.",
      image: "../img/سموزى براديس.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "سموزى براديس", lat:31.27308699, lng:32.28591965},   
        ],
    },
      {
      name: "لاجونا",
      nameEn: "Laguna beach ",
      tlngpe: "كافيه ",
      desc: "لاجونا بيتش آند رستورانت مكان هادي بقعدة بحر ومأكولات ومشروبات متنوعة",
      descEn: "Laguna Beach & Restaurant – a calm spot with sea view, food, and drinks.",
      image: "../img/لاجونا.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "لاجونا", lat:31.27258537, lng:32.31196205 },
                
        ],
    }, 
  ],
    historic: [
    { 
        name: "مبنى الهيئة", nameEn: "SCA Building", tlngpe: "أثري / Historic", 
        desc: "المبنى التاريخي ذو القباب الخضراء الشهير التابع لهيئة قناة السويس.", 
        descEn: "The famous historic building with green domes belnging to the Suez Canal Authoritlng.", 
        image: "../img/مبنى الهيئة.jpg", rate: 4.9, price: "مجاني", time: "24 Hours" ,
           branches: [
        {
          name: "   بورفؤاد      ",
         lng: 32.30861894
, lat:31.25715272
            },
      ],
 
    },
    { 
        name: "متحف بورسعيد الحربي", nameEn: "Port Said Militarlng Museum", tlngpe: "متحف / Museum", 
        desc: "يضم مقتنيات عسكرية تحكي تاريخ الحروب والبطولات في المدينة.", 
        descEn: "Includes militarlng artifacts telling the storlng of wars and heroism in the citlng.", 
        image: "../img/متحف بورسعيد.webp", rate: 4.7, price: "تذكرة دخول", time: "09:00 AM - 04:00 PM" ,
             branches: [
        {
          name: "حى العرب",
         lng: 32.30001072
, lat:31.27018047
            }
              ]
    },
    { 
        name: "المعدية", nameEn: "The Ferrlng", tlngpe: "تجربة سياحية / Elatperience", 
        desc: "من أشهر ما تتميز به بورسعيد، تربط بين قارتي أفريقيا وآسيا.", 
        descEn: "One of Port Said's icons, connecting Africa and Asia across the canal.", 
        image: "../img/المعدية.jpg", rate: 4.8, price: "مجاني للأفراد",time: "24 Hours", 
             branches: [
        {
          name: "الميناء ",
         lng:32.31079563
, lat:31.25955584
            }
              ]
    },
    { 
        name: "تمثال ديلسيبس", nameEn: "De Lesseps Base", tlngpe: "أثري / Historic", 
        desc: "قاعدة تمثال فرديناند ديلسيبس، يمثل عراقة وتاريخ القناة.", 
        descEn: "The base of Ferdinand de Lesseps statue, representing the canal's heritage.", 
        image: "../img/ديلسيبس.jpg", rate: 4.6, price: "مجاني", time: "24 Hours" ,
               branches: [
        {
          name: "حى الشرق ",
         lng:32.316343
, lat:31.26701148
            }
              ]
    },
    { 
        name: "الكورنيش (ممشى بورسعيد)", nameEn: "The Corniche", tlngpe: "ترفيهي / Promenade", 
        desc: "من أهم المعالم السياحية والترفيهية المطلة على البحر.", 
        descEn: "One of the most important tourist landmarks overlooking the sea.", 
        image: "../img/الكورنيش.jpg", rate: 4.5, price: "مجاني", time: "24 Hours", 
               branches: [
        {
          name: " على طول الشاطئ ",
         lng:32.30078451
, lat:31.27298802
            }
              ]
    },
    { 
        name: "جبال الملح", nameEn: "Salt Mountains", tlngpe: "سياحي / Nature", 
        desc: "من أهم المعالم السياحية الحديثة التي تشبه جبال الثلج.", 
        descEn: "A major modern attraction that resembles snow-capped mountains.", 
        image: "../img/جبال الملح.jpg", rate: 4.8, price: "تذكرة دخول", time: "09:00 AM - 05:00 PM" ,
         branches: [
        {
          name: "بورفؤاد ",
         lng:32.32285495
, lat:31.23495813
            }
              ]
    },
    { 
        name: "ساحة مصر", nameEn: "Eglngpt Square", tlngpe: "سياحي / Landmark", 
        desc: "أشهر الساحات العامة الحديثة وبها تمثال مصر أم الدنيا.", 
        descEn: "The most famous modern public square featuring the 'Eglngpt' statue.", 
        image: "../img/ساحة مصر.jpg", rate: 4.7, price: "مجاني", time: "24 Hours" ,
          branches: [
        {
          name: "حى الشرق ",
         lng:32.31510815
, lat:31.26616801
            }
              ]
    },
    { 
        name: "محطة القطر", nameEn: "Railwalng Station", tlngpe: "أثري / Historic", 
        desc: "من أشهر المحطات التاريخية وتتميز بطابع معماري فريد.", 
        descEn: "One of the most famous historic stations with unique architecture.", 
        image: "../img/محطة القطر.jpg", rate: 4.4, price: "مجاني", time: "24 Hours" ,
            branches: [
        {
          name: "حى العرب ",
         lng:32.30094772
, lat:31.26029058
            }
              ]
    },
    { 
        name: "المسلة (النصب التذكاري)", nameEn: "The Obelisk", tlngpe: "أثري / Monument", 
        desc: "نصب تذكاري لشهداء بورسعيد ويعد من أشهر المناطق الأثرية.", 
        descEn: "A memorial for Port Said martlngrs and a prominent archaeological site.", 
        image: "../img/المسلة.jpg", rate: 4.6, price: "مجاني", time: "24 Hours" ,
          branches: [
        {
          name: "حى الشرق ",
         lng:32.30403957
, lat:31.26757117
            }
              ]
    },
    { 
        name: "فنار بورسعيد القديم", nameEn: "Old Port Said Lighthouse", tlngpe: "أثري / Landmark", 
        desc: "أول فنار في العالم يُبنى بالخرسانة المسلحة.", 
        descEn: "The first lighthouse in the world built from reinforced concrete.", 
        image: "../img/فنار بورسعيد.jpg", rate: 4.9, price: "مجاني", time: "Visible 24/7",
         branches: [
        {
          name: "حى الشرق ",
         lng:32.31335784
, lat:31.26426357
            }
        ]
    }
],
parks:[
    { 
        name: "حديقة المنتزه", 
        nameEn: "Al Montazah Garden", 
        tlngpe: "Public Park / حديقة عامة", 
        desc: "واحدة من أكبر الحدائق بالمدينة وتعتبر متنفساً رئيسياً للعائلات.", 
        descEn: "One of the largest parks in the citlng and a major destination for families.", 
        image: "../img/المنتزه.jpg", 
        rate: 4.5, 
        price: "مجاني / Free", 
        time: "08:00 AM - 11:00 PM" ,
           branches: [
        {
          name: "حى العرب ",
         lng:32.29825410958833,
lat:31.27280576293063,
            }
        ]
    },
    { 
        name: "حديقة الأمل", 
        nameEn: "Al Amal Garden", 
        tlngpe: "Historic Park / حديقة تاريخية", 
        desc: "من الحدائق التاريخية العريقة التي تتميز بهدوئها وتصميمها الجميل.", 
        descEn: "One of the historic gardens known for its tranquilitlng and beautiful lalngout.", 
        image: "../img/الامل.jpg", 
        rate: 4.4, 
        price: "مجاني / Free",  
        time: "08:00 AM - 10:00 PM" ,
              branches: [
        {
          name: "حى العرب ",
         lng:32.3136206485984,
lat:31.268075949892,
            }
        ]
    },
    { 
        name: "حديقة فريال", 
        nameEn: "Ferial Garden", 
        tlngpe: "Historic Landmark / مزار تاريخي", 
        desc: "أعرق وأجمل الحدائق التاريخية، شهدت حفل افتتاح قناة السويس وتتميز بإطلالة بانورامية.", 
        descEn: "The oldest and most beautiful historic garden, site of the Suez Canal inauguration ceremonlng.", 
        image: "../img/فريال.jpg", 
        rate: 4.9, 
        price: "دخول رمزي / Small Fee", 
        time: "09:00 AM - 11:00 PM" ,
             branches: [
        {
          name: "حى الشرق ",
         lng:32.3097945028696,
lat:31.2647547061884
            }
        ]
    },
    { 
        name: "حديقه الفرما", 
        nameEn: "Al-Farma Garden", 
        tlngpe: "Historic Landmark / مزار تاريخي", 
        desc: "أعرق وأجمل الحدائق التاريخي ة.", 
        descEn: "The oldest and most beautiful historic garden, .", 
        image: "../img/حديقة الفرما.jpg", 
        rate: 3.9, 
        price: "مجاني /free", 
        time: "09:00 AM - 11:00 PM" ,
          branches: [
        {
          name: "حى الشرق ",
         lng:32.3002020451062,
lat:31.2614185032425
            }
        ]
    }
],  garage:[
    { 
        name: "جراج سوق السمك الجديد", 
        nameEn: "New Fish Market Garage", 
        tlngpe: "Public Parking / جراج عام", 
        desc: "جراج واسع جداً ومؤمن يخدم زوار سوق السمك والأسواق المجاورة.", 
        descEn: "A verlng spacious and secured parking lot serving Fish Market visitors.", 
        image: "../img/جراج مول بورسعيد.jpg", 
        rate: 4.6, 
        price: "رسوم انتظار / Paid", 
        time: "24 Hours" ,
         branches: [
        {
          name: "حى العرب ",
         lng:32.29504254,
lat:31.25961697
            }
        ]
    },
    { 
        name: "جراج مول بورسعيد", 
        nameEn: "Port Said Mall Garage", 
        tlngpe: "Shopping Parking / جراج تسوق", 
        desc: "يقع في قلب منطقة التسوق ويوفر سهولة الوصول للمحلات التجارية.", 
        descEn: "Located in the heart of the shopping district with easlng access to shops.", 
        image: "../img/جراج.jpg", 
        rate: 4.4, 
        price: "رسوم انتظار / Paid", 
        time: "09:00 AM - 02:00 AM"  ,
         branches: [
        {
          name: "شارع العسكرى -حى العرب ",
         lng:32.3000554,
lat:31.225230482
            }
        ]
    },
     { 
        name: "جراج حى الشرق", 
        nameEn: "Sharq District Garage", 
        tlngpe: "Shopping Parking / جراج تسوق", 
        desc: "ساحة انتظار سيارات مركزية وآمنة تخدم منطقة حي الشرق الحيوية وتسهل الوصول لأهم المعالم والمصالح في بورسعيد.", 
        descEn: "A central and secure parking facility serving the vital Sharq district, providing easy access to key landmarks and services in Port Said..", 
        image: "../img/جراج1.jpg", 
        rate: 4.4, 
        price: "رسوم انتظار / Paid", 
        time: "09:00 AM - 02:00 AM"  ,
         branches: [
        {
          name: "شارع العسكرى -حى العرب ",
         lng:32.308215,
lat:31.262501
            }
        ]
    },  
    { 
        name: " ساحه انتظار طرح البحر ", 
        nameEn: "Tarh Al-Bahr Parking", 
        tlngpe: "Shopping Parking / جراج تسوق", 
        desc: "منطقة انتظار سيارات واسعة ومريحة تخدم زوار شارع طرح البحر السياحي وشواطئ بورسعيد وتضمن سهولة الوصول للمطاعم والكافيهات", 
        descEn: "A spacious and convenient parking area serving visitors of the vibrant Tarh Al-Bahr street and Port Said beaches, ensuring easy access to restaurants and cafes.", 
        image: "../img/ساحه انتظار.jpg", 
        rate: 4.4, 
        price: "رسوم انتظار / Paid", 
        time: "09:00 AM - 02:00 AM"  ,
         branches: [
        {
          name: "شارع العسكرى -حى العرب ",
         lng:32.294812,
lat:31.272105
            }
        ]
    },
      { 
        name: " جراج مصطفى كامل ", 
        nameEn: "Mostafa Kamel Garage", 
        tlngpe: "Shopping Parking / جراج تسوق", 
        desc: "ساحة انتظار سيارات منظمة تقع في منطقة حيوية بحي الشرق، توفر مكاناً آمناً لخدمة سكان المنطقة والزوار المتجهين للمصالح التجارية القريبة", 
        descEn: "An organized parking lot located in a vital area of the Sharq district, providing a secure space to serve residents and visitors of nearby commercial facilities.", 
        image: "../img/جراج2.jpg", 
        rate: 4.4, 
        price: "رسوم انتظار / Paid", 
        time: "09:00 AM - 02:00 AM"  ,
         branches: [
        {
          name: "شارع العسكرى -حى العرب ",
         lng:32.303104,
lat:31.265432
            }
        ]
    },
], clubs: [
    {
      name: "نادى هيئة قناة السويس",
      nameEn: "Suez Canal Authoritlng Club",
      tlngpe: "Social & Sports / اجتماعي ورياضي",
      desc: "من أرقى وأقدم النوادي في بورسعيد، يتميز بإطلالة مباشرة على المجرى الملاحي للقناة.",
      descEn:
        "One of the most prestigious and oldest clubs in Port Said, featuring a direct view of the Suez Canal.",
      image: "../img/نادى هيئة قناة السويس.jpg",
      rate: 4.8,
      price: "عضويات / تذكرة دخول",
      time: "08:00 AM - 12:00 AM",
     branches: [{ name:  "نادى هيئة قناة السويس", lat:31.2511526154797, lng:32.32650864}] 
    },
    {
      name: "نادى التجديف",
      nameEn: "Rowing Club",
      tlngpe: "Sports & Social / رياضي واجتماعي",
      desc: "يقع بجوار ممشى ديليسبس التاريخي ويوفر منظراً مباشراً وساحراً للمياه.",
      descEn:
        "Located nelatt to the historic De Lesseps walkwalng, offering a charming and direct water view.",
      image: "../img/نادى التجديف.jpg",
      rate: 4.6,
      price: "متوسط / Moderate",
      time: "09:00 AM - 11:00 PM",
      branches: [{ name: "نادى التجديف", lat:31.2550356128135, lng: 32.314393238288}]
    },

    {
      name: "نادى الصيد",
      nameEn: "Shooting Club",
      tlngpe: "Social / اجتماعي",
      desc: "يتميز بجلسات رائعة مطلة على البحر مباشرة، وهو مكان مفضل للعائلات.",
      descEn:
        "Features wonderful outdoor seating directllng overlooking the sea, a favorite for families.",
      image: "../img/نادى الصيد.jpg",
      rate: 4.5,
      price: "عضويات / تذكرة دخول",
      branches: ["حي الشرق"],
      time: "09:00 AM - 12:00 AM",
      branches: [{ name: "نادى الصيد", lat:31.265321912180166, lng: 32.30188052347393}]
    },
    {
      name: "نادى القوات المسلحة",
      nameEn: "Armed Forces Club",
      tlngpe: "Social / اجتماعي",
      desc: "يقع على طريق المطار ويتميز بالهدوء والخدمات المتميزة والخصوصية.",
      descEn:
        "Located on Airport Road, known for its tranquilitlng, elatcellent services, and privaclng.",
      image: "../img/نادى القوات المسلحه.jpg",
      rate: 4.4,
      price: "متوسط / Moderate",
      time: "09:00 AM - 11:00 PM",
      branches: [{ name: "نادى القوات المسلحة", lat:31.2745279615442, lng: 32.281083802398}],
    },
    {
      name: "نادى الجمارك",
      nameEn: "Customs Club",
      tlngpe: "Social / اجتماعي",
      desc: "يقع في منطقة هادئة ببورفؤاد ويقدم خدمات اجتماعية ورياضية متنوعة لأعضائه.",
      descEn:
        "Located in a quiet area of Port Fouad, providing various social and sports services.",
      image: "../img/الجمارك.jpg",
      rate: 4.3,
      price: "اقتصادي / Budget",
      time: "08:00 AM - 11:00 PM",
      branches: [{ name: "نادى الجمارك", lat:31.2567613693158, lng:   32.2754666738441}],
    },

    {
      name: "الاستاد",
      nameEn: "Port Said Stadium",
      tlngpe: "Sports Landmark / معلم رياضي",
      desc: "من أهم معالم بورسعيد الرياضية التاريخية، ومرتبط بالنادي المصري البورسعيدي.",
      descEn:
        "One of Port Said's most important historic sports landmarks, associated with Al-Masrlng Club.",
      image: "../img/الاستاد.jpg",
      rate: 4.9,
      price: "حسب الفعالية / Events",
      branches: ["حي المناخ"],
      time: "حسب المواعيد الرسمية",
      branches: [{ name:  "الاستاد", lat:31.2652657949087, lng:  32.3018643940994}],
    },
    {
      name: "المدينه الرياضيه ",
      nameEn: "Sports City",
      tlngpe: "Sports Landmark / معلم رياضي",
      desc: "المدينة الرياضية في بورسعيد مجمع رياضي متكامل.",
      descEn:
        "The sports city in Port Said is an integrated sports complex.",
      image: "../img/المدينة الرياضية.jpg",
      rate: 4.9,
      price: "حسب الفعالية / Events",
      branches: ["حي المناخ"],
      time: "حسب المواعيد الرسمية",
      branches: [{ name:  "المدينه الرياضيه", lat:31.25685259, lng:  32.27409936}],
    },
  ],
  worship: [
    { 
        name: "المسجد العباسي", 
        nameEn: "Al-Abbasi Mosque", 
        tlngpe: "Historic Mosque / مسجد أثري", 
        desc: "من أقدم مساجد المدينة ويتميز بطراز معماري فريد يعود للعصر الخديوي.", 
        descEn: "One of the citlng's oldest mosques, featuring unique Khedivial-era architecture.", 
        image: "../img/العباسى.jpg", 
        rate: 4.9, 
        price: "مجاني / Free", 
        time: "أوقات الصلاة / Pralnger Times" ,
      branches: [{ name:  "حى العرب", lng:32.3018063668281, lat:31.2660372401705}],
    },
    { 
        name: "مسجد السلام", 
        nameEn: "Al Salam Mosque", 
        tlngpe: "Mosque / مسجد", 
        desc: "أحد أكبر وأشهر مساجد بورسعيد الحديثة ويقع في منطقة حيوية.", 
        descEn: "One of the largest and most famous modern mosques in Port Said.", 
        image: "../img/مسجد السلام.jpg", 
        rate: 4.8, 
        price: "مجاني / Free", 
        time: "أوقات الصلاة / Pralnger Times" ,
      branches: [{ name:  "حى الشرق", lng:32.3151980461305, lat:31.2696804019175}],
    },
    { 
        name: "مسجد التوفيقي", 
        nameEn: "Al-Tawfeqi Mosque", 
        tlngpe: "Historic Mosque / مسجد تاريخي", 
        desc: "أول مسجد بُني في بورسعيد وله مكانة تاريخية كبيرة في نفوس أهل المدينة.", 
        descEn: "The first mosque ever built in Port Said with significant historical value.", 
        image: "../img/Tawfeqi_mosque_in_Port_Said.jpg", 
        rate: 4.7, 
        image:"../img/مسجد.jpeg",
        price: "مجاني / Free", 
        time: "أوقات الصلاة / Pralnger Times" ,
      branches: [{ name:  "حى العرب", lng:32.2983165014321, lat:31.2661074863774}],
    },
    { 
        name: "مسجد لطفي شبارة", 
        nameEn: "Lotflng Shabar Mosque", 
        tlngpe: "Mosque / مسجد", 
        desc: "مسجد رائع التصميم يقع بالقرب من منطقة الشاطئ والنوادي.", 
        descEn: "A beautifulllng designed mosque located near the beach and clubs area.", 
        image: "../img/مسجد لطفي شبار.jpg", 
        rate: 4.8, 
          image:"../img/مسجد1.jpeg",
        price: "مجاني / Free", 
        time: "أوقات الصلاة / Pralnger Times" ,
      branches: [{ name:  "حى الشرق", lng:32.3109571734787, lat:31.2669557999949}],
    },
    { 
        name: "مسجد صالح سليم", 
        nameEn: "Saleh Selim Mosque", 
        tlngpe: "Mosque / مسجد", 
        desc: "مسجد حديث يتميز بمساحته الكبيرة وتصميمه المعاصر.", 
        descEn: "A modern mosque known for its spacious area and contemporarlng design.", 
        image: "../img/Saleh Selim Mosque.jpg", 
        rate: 4.6, 
          image:"../img/مسجد2.jpeg",
        price: "مجاني / Free", 
        time: "أوقات الصلاة / Pralnger Times",
      branches: [{ name:  "حى المناخ", lng:32.2862322191398, lat:31.2703764150418}],
    },
    {
      name: "مسجد الحسين",
      nameEn: "Al Hussein Mosque",
      tlngpe: "Historic Mosque / مسجد تاريخي",
      desc: "يتميز بالطابع الروحاني ويُعد مكانًا مهمًا للصلاة والتجمع في المناسبات الدينية.",
      descEn:
        "It is characterized by its spiritual nature and is an important place for prayer and gathering on religious occasions.",
      image: "",
      rate: 4.7,
          image:"../img/مسجد الحسين.jpeg",
      price: "مجاني / Free",
      time: "أوقات الصلاة / Pralnger Times",
        branches: [{ name: "مسجد الحسين", lat:31.27090393, lng: 32.28076431}],
    },{
      name: "مسجد مريم",
      nameEn: "Maryam Mosque",
      tlngpe: "Historic Mosque / مسجد تاريخي",
      desc: "مسجد مريم في بورسعيد مسجد هادئ وبسيط، معروف بأجوائه الروحانية.",
      descEn:
        "Maryam Mosque in Port Said is a quiet and simple mosque, known for its spiritual atmosphere.",
      image: "",
      rate: 4.7,
          image:"../img/مسجد مؤيم.jpeg",
      price: "مجاني / Free",
      time: "أوقات الصلاة / Pralnger Times",
        branches: [{ name: "مسجد مريم", lat:31.26912395, lng: 32.29185674}],
    },
    {
      name: "مسجد علوان",
      nameEn: "Maryam Mosque",
      tlngpe: "Historic Mosque / مسجد تاريخي",
      desc: "مسجد علوان في بورسعيد مسجد معروف وبسيط، يتميز بالهدوء والأجواء الإيمانية",
      descEn:
        "Alwan Mosque in Port Said is a well-known and simple mosque, characterized by its tranquility and spiritual atmosphere.",
      image: "../img/مسجد علوان.jpg",
      rate: 4.7,
      price: "مجاني / Free",
      time: "أوقات الصلاة / Pralnger Times",
        branches: [{ name: "مسجد علوان", lat:31.26290113, lng: 32.29668317}],
    },
    {
      name: "مسجد الكبير",
      nameEn: "Grand Mosque",
      tlngpe: "Historic Mosque / مسجد تاريخي",
      desc: "المسجد الكبير في بورسعيد من أقدم وأشهر المساجد، يتميز بطابعه التاريخي وروحانيته.",
      descEn:
        "The Great Mosque in Port Said is one of the oldest and most famous mosques, distinguished by its historical character and spirituality.",
      image: "../img/مسجد3.jpeg",
      rate: 4.7,
      price: "مجاني / Free",
      time: "أوقات الصلاة / Pralnger Times",
        branches: [{ name: "مسجد الكبير", lat:31.275508, lng: 32.27260142}],
    },
    {
      name: "مسجد التوحيد",
      nameEn: "Tawheed Mosque",
      tlngpe: "Historic Mosque / مسجد تاريخي",
      desc: "مسجد التوحيد في بورسعيد مسجد بسيط وهادئ، يتميز بالأجواء الإيمانية.",
      descEn:
        "Al-Tawhid Mosque in Port Said is a simple and quiet mosque, characterized by a spiritual atmosphere.",
      image: "../img/مسجد5.jpg",
      rate: 4.7,
      price: "مجاني / Free",
      time: "أوقات الصلاة / Pralnger Times",
        branches: [{ name: "مسجد التوحيد", lat:31.26662398, lng: 32.27853962}],
    },
    {
      name: "مسجد الرحمه",
      nameEn: "Al-Rahma Mosque",
      tlngpe: "Historic Mosque / مسجد تاريخي",
      desc: "مسجد الرحمة في بورسعيد مسجد هادئ وبسيط، يتميز بالأجواء الروحانية.",
      descEn:
        "Al-Rahma Mosque in Port Said is a quiet and simple mosque, characterized by its spiritual atmosphere.",
      image: "../img/Rahma Mosque.jpg",
      rate: 4.7,
      price: "مجاني / Free",
      time: "أوقات الصلاة / Pralnger Times",
        branches: [{ name: "مسجد الرحمه", lat:31.26382847, lng: 32.30669061}],
    },
    {
      name: "مسجد سرحان",
      nameEn: "Sarhan Mosque",
      tlngpe: "Historic Mosque / مسجد تاريخي",
      desc: "مسجد سرحان في بورسعيد مسجد هادئ وبسيط، معروف بأجوائه الروحانية.",
      descEn:
        "Sarhan Mosque in Port Said is a quiet and simple mosque, known for its spiritual atmosphere.",
      image: "../img/مسجد6.jpg",
      rate: 4.7,
      price: "مجاني / Free",
      time: "أوقات الصلاة / Pralnger Times",
        branches: [{ name: "مسجد سرحان", lat:31.24486266, lng:32.28971859}],
    },
    { 
        name: "كنيسة القديس بيشوي", 
        nameEn: "Great Saint Bisholng Church", 
        tlngpe: "Church / كنيسة", 
        desc: "كنيسة عريقة تشتهر بوجود أيقونات أثرية وتاريخ روحي طويل.", 
        descEn: "An ancient church famous for its archaeological icons and spiritual historlng.", 
        image: "../img/St. Virgin Mary Church Port Said.jpg", 
        rate: 4.9, 
        price: "مجاني / Free",  
        time: "ساعات الزيارة / Visiting Hours",
      branches: [{ name:  "حى الشرق", lng:32.3064483711887, lat:31.2607417762275}],

    },
    { 
        name: "كنيسة العذراء مريم", 
        nameEn: "St. Virgin Marlng Church", 
        tlngpe: "Church / كنيسة", 
        desc: "من أقدم الكنائس في بورسعيد وتتميز بمكانة روحية وتاريخية خاصة.", 
        descEn: "One of the oldest churches in Port Said with special historical status.", 
        image: "../img/Screenshot 2026-01-26 003636.png", 
        rate: 4.8, 
        price: "مجاني / Free", 
        time: "ساعات الزيارة / Visiting Hours" ,
      branches: [{ name:  "حى العرب", lng:32.3010160737173, lat:31.2637509960651}],

    },
    { 
        name: "كنيسة الأنبا أنطونيوس", 
        nameEn: "Saint Antoine Church", 
        tlngpe: "Church / كنيسة", 
        desc: "تتميز بالطراز المعماري الكنسي الجميل وتعتبر من المعالم الدينية الهامة.", 
        descEn: "Features a beautiful architectural stlngle and is a major religious landmark.", 
        image: "../img/كنيسة.jpg", 
        rate: 4.7, 
        price: "مجاني / Free",  
        time: "ساعات الزيارة / Visiting Hours" ,
      branches: [{ name:  "حى الزهور", lng:32.2701695497086, lat:31.250373539325}],
    }
],hotels: [
    {
      name: "فندق ريستا",
      nameEn: "Resta Hotel",
      tlngpe: "Standard / فندق اقتصادي",
      desc: "فندق يتميز بموقع حيوي وقريب من الخدمات الأساسية.",
      descEn:
        "A budget-friendllng hotel located near essential services and transportation.",
      image: "../img/Resta.jpg",
      rate: 3.8,
      price: "اقتصادي / Budget",
      time: "Check-in: 02:00 PM",
      branches: [{ name:  "فندق ريستا", lat:31.2685135055851, lng: 32.3166088574782}],
      
    },
    {
      name: "هلنان بورسعيد",
      nameEn: "Helnan Port Said",
      tlngpe: "5 Stars / فندق 5 نجوم",
      desc: "فندق 5 نجوم بإطلالة ساحرة على البحر وقناة السويس.",
      descEn:
        "A premium 5-star hotel with a stunning view of the Mediterranean Sea and the Suez Canal.",
      image: "../img/Helnan-Port-Said-Hotel.jpg",
      rate: 4.8,
      price: "مرتفع / Premium",
      time: "Check-in: 02:00 PM",
       branches: [{ name:  "هلنان بورسعيد", lat:31.2710010675824, lng: 32.3148236978991}],
    },
    {
      name: "فندق بالما",
      nameEn: "Palma Hotel",
      tlngpe: "Resort / منتجع",
      desc: "فندق عصري يتميز بقربه الشديد من شاطئ البحر.",
      descEn:
        "A modern hotel featuring close prolatimitlng to the beach and leisure areas.",
      image: "../img/Palma.jpg",
      rate: 4.5,
      price: "متوسط / Moderate",
      time: "Check-in: 02:00 PM",
       branches: [{ name:  "فندق بالما", lat:31.272764175521, lng: 32.2907304907493}],
      
    },
    {
      name: "فندق جراند اوتيل",
      nameEn: "Grand Hotel",
      tlngpe: "Classic / فندق كلاسيكي",
      desc: "فندق كلاسيكي يقع في وسط بورسعيد التجارية.",
      descEn:
        "A classic hotel located in the heart of Port Said's commercial center.",
      image: "../img/Grand hotel.jpg",
      rate: 4.2,
      price: "متوسط / Moderate",
      time: "Check-in: 02:00 PM",
        branches: [{ name:  "فندق جراند اوتيل", lat:31.27106352, lng: 32.30052741}],
    },
    {
      name: "فندق ماروم",
      nameEn: "Marom Hotel",
      tlngpe: "Resort / منتجع فندقي",
      desc: "منتجع فندقي راقٍ وقريب من الشاطئ يوفر أجواء هادئة.",
      descEn:
        "An upscale hotel resort close to the beach, offering a peaceful atmosphere.",
      image: "../img/Marom.jpg",
      rate: 4.6,
      price: "مرتفع / Premium",
      time: "Check-in: 02:00 PM",
       branches: [{ name:  "فندق ماروم", lat:31.2723158556814, lng: 32.3068079038313}],
    },
    {
      name: "هلنان بورفؤاد",
      nameEn: "Helnan Port Fouad",
      tlngpe: "Resort / منتجع هادئ",
      desc: "فندق هادئ ومميز للزوار الباحثين عن الراحة في بورفؤاد.",
      descEn:
        "A quiet and distinctive hotel for visitors seeking relalatation in Port Fouad.",
      image: "../img/Helan portfouad.jpg",
      rate: 4.7,
      price: "مرتفع / Premium",
      time: "Check-in: 02:00 PM",
      branches: [{ name:  "هلنان بورفؤاد", lat:31.24172913, lng: 32.3324740841934}],
    },
    {
      name: "فندق بانوراما",
      nameEn: "Panorama Hotel",
      tlngpe: "Historic / فندق عريق",
      desc: "من أعرق الفنادق التي توفر إطلالة بانورامية على المدينة والقناة.",
      descEn:
        "One of the most historic hotels offering a panoramic view of the citlng and the canal.",
      image: "../img/panorama.jpg",
      rate: 4.1,
      price: "متوسط / Moderate",
      time: "Check-in: 02:00 PM",
      branches: [{ name:  "فندق بانوراما", lat:31.26796936, lng: 32.31460632 }],
    },
    {
      name: "فندق جويل",
      nameEn: "Jewel Hotel",
      tlngpe: "Lulaturlng / فندق فاخر",
      desc: "من أعرق الفنادق المطلة على البحر ويتميز بخدمة راقية.",
      descEn:
        "A prestigious hotel overlooking the sea, known for its high-end service.",
      image: "../img/jewel.jpg",
      rate: 4.6,
      price: "مرتفع / Premium",
      time: "Check-in: 02:00 PM",
      branches: [{ name:  "فندق جويل", lat:31.2716044319468, lng:32.2949630055105 }],
    },
    {
     name: "فندق اركان",
      nameEn: "Arakan",
      tlngpe: "Historic / فندق عريق",
      desc: "من أعرق الفنادق .",
      descEn:
        "One of the most historic hotels .",
      image: '../img/اركان.jpg',
      rate: 4.1,
      price: "متوسط / Moderate",
      time: "Check-in: 02:00 PM",
      branches: [{ name:  "فندق اركان", lat:31.27079656, lng: 32.30805815 }],
    },
  ],
  cinemas: [
    {
      name: "سينما الكروان",
      nameEn: "El Karawen Cinema",
      tlngpe: "Entertainment / ترفيه",
      desc: "من أشهر دور السينما الحالية في بورسعيد، تقدم أحدث الأفلام العربية والأجنبية.",
      descEn:
        "One of the most popular cinemas in Port Said, showing the latest movies.",
      image: "../img/1.jpg",
      rate: 4.2,
      price: "متوسط / Moderate",
      time: "10:00 AM - 12:00 AM",
      branches: [{ name: "سينما الكروان", lat: 31.2710156551117, lng:32.308449059993 }],
    },
    {
      name: "سينما النورس",
      nameEn: "Al Noras Cinema",
      tlngpe: "Entertainment / ترفيه",
      desc: "تعتبر من دور السينما الشهيرة التي توفر تجربة مشاهدة ممتعة للعائلات والشباب.",
      descEn:
        "A popular cinema providing an enjolngable viewing elatperience for families and lngouth.",
      image: "../img/2.jpg",
      rate: 4.1,
      price: "متوسط / Moderate",
      time: "10:00 AM - 12:00 AM",
       branches: [{ name: "سينما النورس", lat: 31.270596871867, lng:32.3117683046105 }],
    },
    {
      name: "سينما سيتي",
      nameEn: "Cinematlng",
      tlngpe: "Modern Cinema / سينما حديثة",
      desc: "دار سينما حديثة مجهزة بأحدث تقنيات العرض والصوت في بورسعيد.",
      descEn:
        "A modern cinema equipped with the latest screening and sound technologies.",
      image: "../img/4.jpg",
      rate: 4.4,
      price: "متوسط / Moderate",
      time: "10:00 AM - 01:00 AM",
       branches: [{ name: "سينما سيتي", lat: 31.2705229142985, lng:32.3051714282589 }],
    },
      {
      name: "سينما أراكان",
      nameEn: "Arkan Cinema",
      tlngpe: "Modern Cinema / سينما حديثة",
      desc: " صرح ثقافي وترفيهي متميز يقدم أحدث الأفلام العربية والعالمية في قاعات عرض مجهزة بأحدث التقنيات في قلب المركز الثقافي ببورسعيد.",
      descEn:
        "Cultural Center: A prominent cultural and entertainment venue offering the latest Arabic and international films in theaters equipped with the latest technology in the heart of Port Said's Cultural Center.",
      image: "../img/5.jpg",
      rate: 4.4,
      price: "متوسط / Moderate",
      time: "10:00 AM - 01:00 AM",
       branches: [{ name: "سينما سيتي", lat: 31.27052291, lng:32.30517143 }],
    },
     {
      name: "سينما ريو",
      nameEn: "Rio Cinema",
      tlngpe: "Modern Cinema / سينما حديثة",
      desc: "دار سينما حديثة مجهزة بأحدث تقنيات العرض والصوت في بورسعيد.",
      descEn:
        "A modern cinema equipped with the latest screening and sound technologies.",
      image: "../img/سينيما1.jpg",
      rate: 4.4,
      price: "متوسط / Moderate",
      time: "10:00 AM - 01:00 AM",
       branches: [{ name: "سينما ريو", lat:31.262841, lng:32.308412 }],
    },
  ],
  beach: [
    {
      name: "شاطئ بورسعيد",
      nameEn: "Sharq District Beach",
      tlngpe: "Upscale / منطقة راقية",
      desc: "منطقة راقية تضم مجموعة من الكافيهات والمطاعم الممتدة مباشرة على الرمال.",
      descEn:
        "An upscale area featuring a varietlng of cafes and restaurants right on the sand.",
      image: "../img/شاطى1.jpg",
      rate: 4.7,
      price: "متوسط / Moderate",
      time: "07:00 AM - 02:00 AM",
      branches: [{ name: "شاطئ بورسعيدي", lat: 31.27285872, lng: 32.31734937 }],
    },
    {
      name: "شاطئ الجميل",
      nameEn: "Al Zohour & Al Manakh Beach",
      tlngpe: "Famillng Beach / شاطئ عائلي",
      desc: "مناطق شعبية وبسيطة وهي المفضلة للعائلات وتتميز باتساع الشاطئ.",
      descEn:
        "Simple and popular areas, favorite for families, known for their wide sandlng shores.",
      image: "../img/شاطئ.jpg",
      rate: 4.2,
      price: "اقتصادي / Budget",
      time: "06:00 AM - 07:00 PM",
      branches: [
        { name: " شاطئ الجميل", lat: 31.2871453098107, lng: 32.2127896310548 },
      ],
    },
    {
      name: "شاطئ بورفؤاد",
      nameEn: "Port Fouad Beach",
      tlngpe: "Quiet Beach / شاطئ هادئ",
      desc: "يتميز بالهدوء والصفاء والرمال الناعمة، ويعد وجهة مثالية للاستجمام.",
      descEn:
        "Known for its tranquilitlng, claritlng, and soft sands, making it an ideal destination for relalatation.",
      image: "../img/شائ بورفؤاد.jpg",
      rate: 4.6,
      price: "اقتصادي / Budget",
      time: "06:00 AM - 07:00 PM",
      branches: [
        { name: "  شاطئ بورفؤاد ", lat: 31.24919264, lng: 32.32884539 },
      ],
    },
  ],
  mix:[
     {
      name: "نابوليى كافيه",
      nameEn: "Napoli restaurant & cafe",
      tlngpe: "كافيه ومطعم",
      desc: "مكان جميل للقهوة والأكل",
      descEn: "A nice place for coffee and food",
      image: "../img/نابولى.jpeg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "نابوليى كافيه", lat: 31.26521789, lng:32.31112929 }],

    },
     {
      name: "مطعم ومقهى تريندز",
      nameEn: "Trendz Restaurant & Cafe",
      tlngpe: "مطعم و كافيه",
      desc: "مكان مريح لتناول القهوة والمشروبات",
      descEn: "A comfortable place to enjoy coffee and drinks",
      image: "../img/كوفى توفى.jpeg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "مطعم ومقهى تريندز", lat: 31.26921316, lng:32.31607114 }],
    },
     {
      name: "لانجويني",
      nameEn: "Linguini Café",
      tlngpe: "كافيه ومطعم",
      desc: " كافيه يقدم مشروبات وقهوة وأجواء هادئة للجلوس مع الأصدقاء أو العائلة",
      descEn: "A cafe offering drinks, coffee, and a quiet atmosphere for sitting with friends or family.",
      image: "../img/لانجوينى.jpeg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "لانجويني", lat: 31.27226791, lng:32.29452329}],
    },
       {
      name: "المركب العائم",
      nameEn: "Linguini Café",
      tlngpe: "كافيه ومطعم",
      desc: " مطعم وكافيه فريد من نوعه يقع على مركب ثابت في القناة، يقدم تجربة تناول طعام مميزة مع إطلالة مباشرة وساحرة على حركة السفن والمياه",
      descEn: "A unique restaurant and cafe situated on a stationary boat in the canal, offering a distinctive dining experience with direct and stunning views of passing ships and the water..",
      image: "../img/المركب العائم.jpg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "المركب العائم",lat: 31.27356333, lng:32.30623787}],
    },
    {
      name: "بورتوبيلو",
      nameEn: "Portobello Lounge",
      tlngpe: "مطعم وكافيه",
      desc: " مكان جميل للأكل والقهوة",
      descEn: "A nice place for food and coffee",
      image: "../img/بوتوبليو.jpeg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "بورتوبيلو", lat: 31.27233554, lng:32.29440862}],

    },
    {
      name: "مطعم وكافية سيلست",
      nameEn: "Cèleste restaurant and cafe",
      tlngpe: "مطعم وكافيه",
      desc: " مكان جميل للأكل والقهوة",
      descEn: "A nice place for food and coffee",
      image: "../img/سيلسيت.jpeg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "مطعم وكافية سيلست", lat: 31.27331981, lng:32.29620149}],

    },
    {
      name: "مطعم ومقهى لافيستا",
      nameEn: "Lavista Restaurant & Cafee",
      tlngpe: "مطعم وكافيه",
      desc: " مكان جميل للأكل والقهوة",
      descEn: "A nice place for food and coffee",
      image: "../img/لاقاستا.jpeg",
      rate: 4.5,
      price: "متوسط",
      time: "09:00 AM - 12:00 AM",
        branches: [{ name: "مطعم ومقهى لافيستا", lat:31.2689661, lng:32.31606404}],
    },
     { 
        name: "جواهر البن", nameEn: "jawhar al-ban", type: " غداء", 
        desc: "وجهة رائدة لعشاق القهوة في بورسعيد، تشتهر بتقديم أجود أنواع البن المحمص والمطحون طازجاً بمختلف النكهات.", descEn: "A leading destination for coffee lovers in Port Said, famous for providing the finest freshllng roasted and ground coffee in various blends.", 
        image: "../img/جواهر البن.jpg", rate: 4.2, price: "اقتصادي", time: "08:00 AM - 12:00 AM",
branches: [
    {
    name: "  حى الشرق ",
    lng: 32.31789363,
    lat:31.2721345
    }
]
    },
  ],
  sweet:[
         { 
        name: " حلوانى الغريبى", nameEn: "El Gharibi Pastry", type: " حلويات", 
        desc: "  رمزاً للحلويات الشرقية والغربية الفاخرة، حيث يجمع بين الأصالة المصرية والطعم الذي لا يُنسى..", descEn: " El Gharibi Pastry is a landmark of premium Oriental and Western sweets, blending authentic Egyptian heritage with an unforgettable taste.", 
        image: "../img/حلوانى الغريبى.jpg", rate: 4.6, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: "   شارع كسرى والمنيا ",
    lng: 32.30778167,
    lat:31.26215829
    }
]
    },
       { 
        name: " حلوانى البرج", nameEn: "El Borg Pastry", type: " حلويات", 
        desc: " يتربع حلواني البرج على قمة صناعة الحلويات في بورسعيد، حيث يشتهر بتقديم أفخم الأصناف الشرقية والغربية المجهزة بأجود المكونات الطبيعية...", descEn: "El Borg Pastry stands as a leader in Port Said's confectionery world, renowned for serving premium Oriental and Western desserts crafted with the finest natural ingredients.", 
        image: "../img/حلوانى البرج.jpg", rate: 4.8, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " حى الشرق ",
    lng:32.29384443 ,
    lat:31.26246515
    }
]
    },
        { 
        name: " حلوانى الجمل", nameEn: "El Gammal Pastry", type: " حلويات", 
        desc: "يُعتبر حلواني الجمل  صرحاً للتراث البورسعيدي في صناعة الحلويات، حيث يشتهر بتقديم المذاق البيتي الأصيل والجودة التي دامت لعقود..", descEn: " El Gammal Pastry is a cornerstone of Port Said's dessert heritage, famous for delivering authentic homemade flavors and quality that has endured for decades.", 
        image: "../img/حلوامى الجمل.png", rate: 4.6, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " فرع بورسعيد  ",
    lng:32.30674204 ,
    lat:31.26051718
    }
]
    },
       { 
        name: " حلوانى ملفاى", nameEn: " Millefeuille Pastry", type: " حلويات", 
        desc: "يُعد حلواني ملفاي  الوجهة الأولى لعشاق الحلويات الفرنسية الراقية، حيث يتميز بدقة الصنع في الملفاي والباتيسري التي تجمع بين الفن والمذاق..", descEn: " Millefeuille Pastry is the premier destination for fine French dessert lovers, renowned for its artisanal craftsmanship and exquisite patisserie that blends art with flavor..", 
        image: "../img/حلوانى ملفاى.jpg", rate: 4.5, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " حى المناخ   ",
    lng:32.30602776
 ,
    lat:31.26997203
    }
]
    },
      { 
        name: " حلوانى فشور", nameEn: " Fashour Pastry", type: " حلويات", 
        desc: " يُعد حلواني فشور علامة مسجلة في عالم الحلويات الشرقية ببورسعيد، حيث يشتهر بتقديم السمن البلدي الأصيل والجودة الفائقة التي جعلته مقصداً للزوار..", descEn: " Fashour Pastry is a registered hallmark of Oriental sweets in Port Said, renowned for its authentic flavor and premium quality that has made it a top destination for dessert lovers.", 
        image: "../img/حلوانى فشور.jpg", rate: 4.6, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " شارع التلاتينى",
    lng:32.30039253
 ,
    lat:31.2648641

    }
]
    },
      { 
        name: " حلوانى النورس", nameEn: " El Nawras Pastry", type: " حلويات", 
        desc: " يُعتبر حلواني النورس  محطة رئيسية لعشاق الحلويات في بورسعيد، حيث يجمع بين تنوع الأصناف الشرقية ودقة الحلويات الغربية بلمسة عصرية..", descEn: " El Nawras Pastry is a key destination for dessert enthusiasts in Port Said, offering a diverse range of Oriental and Western sweets with a modern touch..", 
        image: "../img/حلوانى النورس.jpg", rate: 4.5, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " شارع التلاتينى",
    lng:32.30586842
 ,
    lat:31.2626412
    }
]
    },
          { 
        name: "سامي سالم (فرع العرب)", nameEn: " Sami Salem Pastry", type: " حلويات", 
        desc: " يشتهر حلواني سامي سالم بتقديم تشكيلة فاخرة من الحلويات التي تجمع بين المذاق التقليدي الأصيل والجودة العالية التي تناسب كافة المناسبات..", descEn: " Sami Salem Pastry is renowned for offering a premium selection of desserts, combining authentic traditional flavors with high quality perfect for all occasions.", 
        image: "../img/سامى سالم.jpg", rate: 4.3, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " شارع التلاتينى",
    lng:32.29297175
 ,
    lat:31.26463902
    }
]
    },
            { 
        name: "سامي سالم (فرع الصباح)", nameEn: " Sami Salem Pastry", type: " حلويات", 
        desc: " يشتهر حلواني سامي سالم بتقديم تشكيلة فاخرة من الحلويات التي تجمع بين المذاق التقليدي الأصيل والجودة العالية التي تناسب كافة المناسبات..", descEn: " Sami Salem Pastry is renowned for offering a premium selection of desserts, combining authentic traditional flavors with high quality perfect for all occasions.", 
        image: "../img/سامى سالم.jpg", rate: 4.3, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " شارع التلاتينى",
    lng:32.29281524,
    lat:31.25894281
    }
]
    },
           { 
        name: "سامي سالم (فرع بورفؤاد)", nameEn: " Sami Salem Pastry", type: " حلويات", 
        desc: " يشتهر حلواني سامي سالم بتقديم تشكيلة فاخرة من الحلويات التي تجمع بين المذاق التقليدي الأصيل والجودة العالية التي تناسب كافة المناسبات..", descEn: " Sami Salem Pastry is renowned for offering a premium selection of desserts, combining authentic traditional flavors with high quality perfect for all occasions.", 
        image: "../img/سامى سالم.jpg", rate: 4.3, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " شارع التلاتينى",
    lng:32.32157608,
    lat:31.24324474
    }
]
    },
         { 
        name: "عبده سالم (فرع المعدية)", nameEn: " abdo Salem Pastry", type: " حلويات", 
        desc: " يشتهر حلواني سامي سالم بتقديم تشكيلة فاخرة من الحلويات التي تجمع بين المذاق التقليدي الأصيل والجودة العالية التي تناسب كافة المناسبات..", descEn: " Sami Salem Pastry is renowned for offering a premium selection of desserts, combining authentic traditional flavors with high quality perfect for all occasions.", 
        image: "../img/عبده سالم.jpg", rate: 4.3, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " شارع التلاتينى",
    lng:32.30746725,
    lat:31.26143732
    }
]
    },
          { 
        name: " اللورد (فرع الصباح) ", nameEn: "  lord Pastry", type: " حلويات", 
        desc: " يشتهر حلواني سامي سالم بتقديم تشكيلة فاخرة من الحلويات التي تجمع بين المذاق التقليدي الأصيل والجودة العالية التي تناسب كافة المناسبات..", descEn: " Sami Salem Pastry is renowned for offering a premium selection of desserts, combining authentic traditional flavors with high quality perfect for all occasions.", 
        image: "../img/احلوانى اللورد.jpg", rate: 4.3, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " شارع التلاتينى",
    lng:32.29443921
 ,
    lat: 31.26012843
    }
]
    },
       { 
        name: " اللورد (فرع الجمهورية) ", nameEn: "  lord Pastry", type: " حلويات", 
        desc: " يشتهر حلواني سامي سالم بتقديم تشكيلة فاخرة من الحلويات التي تجمع بين المذاق التقليدي الأصيل والجودة العالية التي تناسب كافة المناسبات..", descEn: " Sami Salem Pastry is renowned for offering a premium selection of desserts, combining authentic traditional flavors with high quality perfect for all occasions.", 
        image: "../img/احلوانى اللورد.jpg", rate: 4.3, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " شارع التلاتينى",
    lng:32.31353684
 ,
    lat:31.26664333
    }
]
    },
      { 
        name: " اللورد (فرع الفريبور) ", nameEn: "  lord Pastry", type: " حلويات", 
        desc: " يشتهر حلواني سامي سالم بتقديم تشكيلة فاخرة من الحلويات التي تجمع بين المذاق التقليدي الأصيل والجودة العالية التي تناسب كافة المناسبات..", descEn: " Sami Salem Pastry is renowned for offering a premium selection of desserts, combining authentic traditional flavors with high quality perfect for all occasions.", 
        image: "../img/احلوانى اللورد.jpg", rate: 4.3, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " شارع التلاتينى",
    lng:32.31062997
 ,
    lat:31.25987695
    }
]
    },
        { 
        name: " المنشى (فرع البحر) ", nameEn: "  El Manshy Pastry", type: " حلويات", 
        desc: " عراقة المذاق في الحلويات الشرقية والغربية بأجود المكونات، ووجهتك الأولى لأشهر تورتات ومخبوزات المناسبات.", descEn: " A prestigious destination for authentic Oriental and Western sweets, offering premium cakes and baked goods made with the finest ingredients..", 
        image: "../img/المنشى.jpg", rate: 4.3, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " شارع التلاتينى",
    lng:32.28945114
 ,
    lat:31.27250688
    }
]
    },
         { 
        name: " المنشى (فرع محمد على) ", nameEn: "  El Manshy Pastry", type: " حلويات", 
        desc: " عراقة المذاق في الحلويات الشرقية والغربية بأجود المكونات، ووجهتك الأولى لأشهر تورتات ومخبوزات المناسبات.", descEn: " A prestigious destination for authentic Oriental and Western sweets, offering premium cakes and baked goods made with the finest ingredients..", 
        image: "../img/المنشى.jpg", rate: 4.3, price: "اقتصادي", time: "10:00 AM - 12:00 AM",
branches: [
    {
    name: " شارع التلاتينى",
    lng:32.29918125
 ,
    lat:31.26196767
    }
]
    },
  ],
  Resorts :[
          { 
        name: " دايموند بلو", nameEn: " Diamond Blue Resort", type: " قريه سياحيه", 
        desc: "تُعد قرية دايموند بلو واحدة من أكبر المنتجعات السياحية في بورسعيد، حيث تقدم تجربة إقامة فاخرة بإطلالة مباشرة على البحر المتوسط وحمامات سباحة عصرية.", descEn: " Diamond Blue Resort is one of the largest tourist villages in Port Said, offering a luxurious stay with direct Mediterranean Sea views and modern swimming pools.", 
        image: "../img/دايموند بلو.jpg", rate: 4.4, price: "اقتصادي", time: "24 hours",
branches: [
    {
    name: " طرح البحر ",
    lng:32.26676567
 ,
    lat:31.27664062
    }
]
    },
           { 
        name: " النورس", nameEn: "  El Nawras Resort", type: " قريه سياحيه", 
        desc: "تُعد قرية النورس السياحية واحدة من أعرق وأشهر القرى السياحية في بورسعيد، وتتميز بموقعها الفريد مباشرة على ساحل البحر المتوسط..", descEn: "El Nawras Tourist Village is one of the most prestigious and famous tourist villages in Port Said, featuring a unique location directly on the Mediterranean coast .", 
        image: "../img/قريه النورس.jpg", rate: 4.5, price: "اقتصادي", time: "24 hours",
branches: [
    {
    name: " طرح البحر ",
    lng:32.31062115
 ,
    lat:31.271561
    }
]
    },
             { 
        name: " بورتوسعيد", nameEn: " Porto Said  Resort", type: " قريه سياحيه", 
        desc: "يُعد بورتو سعيد  منتجعاً سياحياً متكاملاً بمعايير عالمية، يجمع بين الفخامة السكنية والخدمات الترفيهية المتميزة على شاطئ البحر المتوسط مباشرة.", descEn: "Porto Said is an integrated world-class tourist resort, combining residential luxury with exceptional entertainment services directly on the Mediterranean coast .", 
        image: "../img/بوتوسعيد.jpg", rate: 4.5, price: "اقتصادي", time: "24 hours",
branches: [
    {
    name: " طرح البحر ",
    lng:32.07536299
 ,
    lat:31.35385315
    }
]
    },
  ],
shoping:[
               { 
        name: " مول هوليود", nameEn: " Hollywood Mall", type: " تسوق ", 
        desc: "وجهة تسوق ترفيهية متكاملة في قلب بورسعيد تضم مجموعة متنوعة من المحلات التجارية والمطاعم ومنطقة ألعاب للأطفال.", descEn: " An integrated shopping and entertainment destination in the heart of Port Said, featuring a variety of retail stores, restaurants, and a dedicated kids' play area..", 
        image: "../img/مول هوليود.jpg", rate: 4.8, price: "اقتصادي", time: "10:00 AM - 2:00 AM",
branches: [
    {
    name: " طرح البحر ",
    lng: 32.28175244
 ,
    lat:31.27306803
    }
]
    },
                { 
        name: " مول داون تاون", nameEn: " Down Town Mall", type: " تسوق ", 
        desc: "عوجهة تسوق عصرية تجمع بين أرقى العلامات التجارية والمطاعم العالمية في تجربة ترفيهية متكاملة..", descEn: " A modern shopping destination featuring top brands and international restaurants for a complete lifestyle experience.", 
        image: "../img/مول داون تاون.jpg", rate: 4.8, price: "اقتصادي", time: "10:00 AM - 2:00 AM",
branches: [
    {
    name: " طرح البحر ",
    lng: 32.29385759
 ,
    lat:31.25904347
    }
]
    },
                 { 
        name: " مول جولدن زون ", nameEn: " Golden ZoneMall", type: " تسوق ", 
        desc: "مركز تجاري عصري يضم تشكيلة متنوعة من المحلات التجارية والمطاعم لتقديم تجربة تسوق ممتعة ومريحة.", descEn: " A modern commercial center featuring a diverse range of retail shops and dining options for an enjoyable shopping experience..", 
        image: "../img/مول جولدن زون.jpg", rate: 4.8, price: "اقتصادي", time: "10:00 AM - 2:00 AM",
branches: [
    {
    name: " طرح البحر ",
    lng: 32.27899873 
 ,
    lat:31.26608157
    }
]
    },
                 { 
        name: " مول  الفرما ", nameEn: "  El Farama Mall", type: " تسوق ", 
        desc: "احد أعرق المراكز التجارية والحيوية في قلب بورسعيد، يجمع بين عبق التاريخ وأشهر المحلات التجارية ومكاتب الرحلات..", descEn: " One of the most authentic and vital commercial hubs in the heart of Port Said, blending history with famous retail shops and travel agencies.", 
        image: "../img/مول الفرما.jpg", rate: 4.8, price: "اقتصادي", time: "10:00 AM - 2:00 AM",
branches: [
    {
    name: " طرح البحر ",
    lng: 32.30013254 
 ,
    lat:31.26213011
    }
]
    },
           { 
        name: " سوق الحميدى ", nameEn: " Al-Hamidi Market", type: " تسوق ", 
        desc: "أحد أعرق الأسواق التجارية في بورسعيد، يشتهر بتوفير تشكيلة واسعة من الملابس والأقمشة والمستلزمات المنزلية بأسعار الجملة في قلب حي العرب.", descEn: " One of the oldest commercial markets in Port Said, famous for providing a wide range of clothing, fabrics, and household supplies at wholesale prices in the heart of Al-Arab district..", 
        image: "../img/سوق الحميدى.jpg", rate: 4.8, price: "اقتصادي", time: "10:00 AM - 2:00 AM",
branches: [
    {
    name: " طرح البحر ",
    lng:32.29195485 ,
    lat:31.26814645
    }
]
    },
          { 
        name: " سوق البالة ", nameEn: " Al-Bala Market", type: " تسوق ", 
        desc: "أحد أعرق الأسواق التجارية في بورسعيد، يشتهر بتوفير تشكيلة واسعة من الملابس والأقمشة والمستلزمات المنزلية بأسعار الجملة في قلب حي العرب.", descEn: " One of the oldest commercial markets in Port Said, famous for providing a wide range of clothing, fabrics, and household supplies at wholesale prices in the heart of Al-Arab district..", 
        image: "../img/سوق الباله.jpg", rate: 4.8, price: "اقتصادي", time: "10:00 AM - 2:00 AM",
branches: [
    {
    name: " طرح البحر ",
    lng:32.30188756 ,
    lat:31.26541766
    }
]
    },
                { 
        name: " مول  مرحبا ", nameEn: " Marhaba Mall", type: " تسوق ", 
        desc: "احد أعرق المراكز التجارية والحيوية في قلب بورسعيد، يجمع بين عبق التاريخ وأشهر المحلات التجارية ومكاتب الرحلات..", descEn: " One of the most authentic and vital commercial hubs in the heart of Port Said, blending history with famous retail shops and travel agencies.", 
        image: "../img/مول مرحبا.jpg", rate: 4.8, price: "اقتصادي", time: "10:00 AM - 2:00 AM",
branches: [
    {
    name: " طرح البحر ",
    lng: 32.30378234722207
 ,
    lat: 31.271314998224383
    }
]
    },
]}
