(() => {
  "use strict";

  const CITIES = [
    { id: "lahore", name: "Lahore", urName: "Lahore", lat: 31.5204, lon: 74.3587 },
    { id: "karachi", name: "Karachi", urName: "Karachi", lat: 24.8607, lon: 67.0011 },
    { id: "islamabad", name: "Islamabad", urName: "Islamabad", lat: 33.6844, lon: 73.0479 },
    { id: "rawalpindi", name: "Rawalpindi", urName: "Rawalpindi", lat: 33.5651, lon: 73.0169 },
    { id: "faisalabad", name: "Faisalabad", urName: "Faisalabad", lat: 31.4504, lon: 73.1350 },
    { id: "multan", name: "Multan", urName: "Multan", lat: 30.1575, lon: 71.5249 },
    { id: "peshawar", name: "Peshawar", urName: "Peshawar", lat: 34.0151, lon: 71.5249 },
    { id: "quetta", name: "Quetta", urName: "Quetta", lat: 30.1798, lon: 66.9750 },
    { id: "gujranwala", name: "Gujranwala", urName: "Gujranwala", lat: 32.1877, lon: 74.1945 },
    { id: "sialkot", name: "Sialkot", urName: "Sialkot", lat: 32.4945, lon: 74.5229 },
    { id: "hyderabad", name: "Hyderabad", urName: "Hyderabad", lat: 25.3960, lon: 68.3578 },
    { id: "bahawalpur", name: "Bahawalpur", urName: "Bahawalpur", lat: 29.3956, lon: 71.6836 }
  ];

  const GROUPS = [
    { id: "everyone" },
    { id: "children" },
    { id: "elderly" },
    { id: "sensitive" },
    { id: "workers" },
    { id: "athletes" }
  ];

  const AQI_CATEGORIES = [
    { key: "good", min: 0, max: 50, color: "#16a34a", lightInk: false },
    { key: "moderate", min: 51, max: 100, color: "#eab308", lightInk: true },
    { key: "usg", min: 101, max: 150, color: "#ea580c", lightInk: false },
    { key: "unhealthy", min: 151, max: 200, color: "#dc2626", lightInk: false },
    { key: "very_unhealthy", min: 201, max: 300, color: "#7e22ce", lightInk: false },
    { key: "hazardous", min: 301, max: Infinity, color: "#881337", lightInk: false }
  ];

  const STORAGE_KEYS = {
    city: "smog_pk_city",
    group: "smog_pk_group",
    lang: "smog_pk_lang",
    theme: "smog_pk_theme",
    cityCache: "smog_pk_city_cache_v1",
    rankCache: "smog_pk_rank_cache_v1"
  };

  const i18n = {
    en: {
      skipToMain: "Skip to main content",
      appTitle: "Smog Advisor Pakistan",
      appSubtitle: "Live Air Quality & Daily Guidance",
      shareBtn: "Share",
      selectCityLabel: "Choose a city",
      useLocation: "Use my location",
      otherCityBtn: "Other city",
      searchPlaceholder: "Search any city in Pakistan or worldwide...",
      searchBtn: "Search",
      usAqiLabel: "US AQI",
      lastUpdatedLabel: "Last updated",
      whatToDoTitle: "What should I do today?",
      chooseGroupPrompt: "Select who you are checking for:",
      bestWorstTitle: "Best & worst hours today",
      bestWorstSub: "2-hour windows between 6:00 AM and 9:00 PM",
      bestWindowLabel: "Best time to go out",
      worstWindowLabel: "Worst air today (avoid)",
      hourlyChartTitle: "Next 24 hours forecast",
      hourlyChartSub: "Hover or tap any hour to inspect AQI, PM2.5, and PM10",
      nowLabel: "Now",
      outlookTitle: "3-day outlook",
      outlookSub: "Daily minimum, average, and peak US AQI",
      cityComparisonTitle: "Pakistan cities right now",
      cityComparisonSub: "Ranked from cleanest to most polluted. Tap a city to switch.",
      refreshBtn: "Refresh",
      maskGuideTitle: "Mask & smog protection guide",
      maskGuideSub: "Why N95/KN95 works when AQI rises above 150",
      maskN95Caption: "Tight nose-to-chin seal filters microscopic PM2.5 smog.",
      maskClothCaption: "Cloth & blue surgical masks do not filter fine PM2.5.",
      svgN95Label: "N95 / KN95",
      svgN95Sub: "95%+ PM2.5 blocked",
      svgClothLabel: "Cloth / Surgical",
      svgClothSub: "Side gaps & coarse weave",
      footerDataNote: "Air quality forecast & current readings powered by Open-Meteo (Copernicus CAMS). Advice follows US EPA AQI categories.",
      footerMedicalNote: "Informational guidance only. Seek urgent medical care for breathing difficulty, chest pain, or severe cough.",
      cat_good: "Good",
      cat_moderate: "Moderate",
      cat_usg: "Unhealthy for Sensitive Groups",
      cat_usg_short: "Sensitive",
      cat_unhealthy: "Unhealthy",
      cat_very_unhealthy: "Very Unhealthy",
      cat_hazardous: "Hazardous",
      group_everyone: "Everyone",
      group_children: "Children",
      group_elderly: "Elderly",
      group_sensitive: "Asthma / Heart",
      group_workers: "Outdoor Workers",
      group_athletes: "Athletes",
      tagActivity: "Outdoors & School",
      tagMask: "Mask",
      tagIndoors: "Windows & Air",
      tagDoctor: "See a Doctor",
      summary_good: "Air is clean today. Great conditions for walks, school play, and fresh air.",
      summary_moderate: "Air is acceptable, though sensitive people may feel mild irritation.",
      summary_usg: "Children, elderly, and asthma or heart patients should cut back outdoor time.",
      summary_unhealthy: "Smog is unhealthy for everyone. Wear an N95/KN95 mask outdoors and limit exertion.",
      summary_very_unhealthy: "Health alert: stay indoors with windows shut and wear a fitted N95/KN95 if going out.",
      summary_hazardous: "Emergency smog levels. Avoid going outside; keep indoor air sealed and clean.",
      avgAqiPrefix: "Avg AQI",
      noWindowData: "Not enough daytime data for today.",
      timelineTitle: "Today 6 AM – 9 PM",
      timelineLegend: "Green: best • Red: worst",
      todayLabel: "Today",
      tomorrowLabel: "Tomorrow",
      minLabel: "Min",
      avgLabel: "Avg",
      maxLabel: "Max",
      offlineBanner: "Offline — showing cached data. Last updated at",
      offlineBadge: "Offline • last updated",
      nearestCityTag: "Nearest city",
      geoDenied: "Location permission denied. Pick a city manually from the list.",
      geoUnsupported: "Geolocation is not supported in this browser.",
      geoChecking: "Finding nearest Pakistani city...",
      geoError: "Could not get your location right now. Please select a city.",
      searchEmpty: "Enter at least 2 letters to search a city.",
      searchNone: "No matching city found. Try another spelling.",
      searchFailed: "City search failed. Check your internet connection.",
      copiedToast: "Copied AQI summary to clipboard!",
      sharedToast: "AQI summary shared!",
      loadingCity: "Loading live AQI...",
      fetchErrorNoCache: "Unable to load live data and no offline cache is saved for this city yet.",
      unavailable: "Unavailable",
      maskSteps: [
        "Choose a certified N95, KN95, or FFP2 respirator when AQI exceeds 150. Plain cloth and blue surgical masks leave gaps and cannot block fine PM2.5.",
        "Pinch the metal nose bridge firmly against your nose so fog does not escape upward.",
        "Check that edges press snugly against cheeks and under the chin (a clean shave helps the seal).",
        "Replace the mask if it gets damp, dusty, hard to breathe through, or loses strap tension."
      ]
    },
    ur: {
      skipToMain: "Asal hissay par jayein",
      appTitle: "Smog Advisor Pakistan",
      appSubtitle: "Taza Hawa ka Haal aur Rozana Hidayat",
      shareBtn: "Share Karein",
      selectCityLabel: "Shehar chunein",
      useLocation: "Meri location",
      otherCityBtn: "Koi aur shehar",
      searchPlaceholder: "Pakistan ya duniya ka koi bhi shehar likhein...",
      searchBtn: "Talash",
      usAqiLabel: "US AQI",
      lastUpdatedLabel: "Aakhri update",
      whatToDoTitle: "Aaj mujhe kya karna chahiye?",
      chooseGroupPrompt: "Batayein aap kis ke liye dekh rahe hain:",
      bestWorstTitle: "Aaj ke behtareen aur kharab auqat",
      bestWorstSub: "Subah 6 se raat 9 bajay ke darmiyan 2 ghantay ke waqfay",
      bestWindowLabel: "Bahar nikalne ka behtareen waqt",
      worstWindowLabel: "Sab se kharab hawa (parhez karein)",
      hourlyChartTitle: "Agle 24 ghantay ka andaza",
      hourlyChartSub: "AQI, PM2.5 aur PM10 dekhne ke liye kisi bhi ghantay par tap ya hover karein",
      nowLabel: "Abhi",
      outlookTitle: "3 din ka haal",
      outlookSub: "Rozana kam az kam, ausat aur zyada se zyada US AQI",
      cityComparisonTitle: "Pakistan ke shehar is waqt",
      cityComparisonSub: "Saaf se aalooda ki tartib. Badalne ke liye shehar par tap karein.",
      refreshBtn: "Taza karein",
      maskGuideTitle: "Mask aur smog se bachao",
      maskGuideSub: "Jab AQI 150 se barh jaye to N95/KN95 kyun zaroori hai",
      maskN95Caption: "Naak aur thori par tight seal barik PM2.5 smog ko rokta hai.",
      maskClothCaption: "Kapray ya neelay surgical mask barik PM2.5 ko nahi rokte.",
      svgN95Label: "N95 / KN95",
      svgN95Sub: "95%+ PM2.5 rukta hai",
      svgClothLabel: "Kapra / Surgical",
      svgClothSub: "Kinare khulay, barik zarra guzre",
      footerDataNote: "Hawa ka data aur forecast Open-Meteo (Copernicus CAMS) se liya gaya hai. Hidayat US EPA AQI ke mutabiq hain.",
      footerMedicalNote: "Yeh sirf maloomati hidayat hai. Saans phoolne, seenay mein dard ya tez khansi par foran doctor se ruju karein.",
      cat_good: "Saaf Hawa",
      cat_moderate: "Munasib",
      cat_usg: "Hassas Logon Ke Liye Kharab",
      cat_usg_short: "Hassas",
      cat_unhealthy: "Ghair Sehatmand",
      cat_very_unhealthy: "Bohat Kharab",
      cat_hazardous: "Khatarnak",
      group_everyone: "Sab Ke Liye",
      group_children: "Bachay",
      group_elderly: "Buzurg",
      group_sensitive: "Dama / Dil",
      group_workers: "Bahar Kaam",
      group_athletes: "Khiladi",
      tagActivity: "Bahar aur School",
      tagMask: "Mask",
      tagIndoors: "Khidkiyan aur Hawa",
      tagDoctor: "Doctor Kab",
      summary_good: "Aaj hawa saaf hai. Walk, school sports aur khuli hawa ke liye acha din hai.",
      summary_moderate: "Hawa theek hai, lekin bohat hassas logon ko halki jalan ho sakti hai.",
      summary_usg: "Bachay, buzurg aur dama ya dil ke mareez bahar waqt kam guzarein.",
      summary_unhealthy: "Smog sab ke liye nuqsandeh hai. Bahar N95/KN95 mask pehnein aur thakawat se bachein.",
      summary_very_unhealthy: "Sehat ka alert: khidkiyan band rakh kar andar rahein; zaroori bahar jana ho to N95/KN95 pehnein.",
      summary_hazardous: "Khatarnak smog. Bahar bilkul na niklein aur ghar ki hawa band aur saaf rakhein.",
      avgAqiPrefix: "Ausat AQI",
      noWindowData: "Aaj ke din ka kafi data maujood nahi.",
      timelineTitle: "Aaj Subah 6 – Raat 9",
      timelineLegend: "Sabz: behtareen • Surkh: kharab",
      todayLabel: "Aaj",
      tomorrowLabel: "Kal",
      minLabel: "Kam",
      avgLabel: "Ausat",
      maxLabel: "Zyada",
      offlineBanner: "Offline — purana mahfooz data dikhaya ja raha hai. Aakhri update:",
      offlineBadge: "Offline • aakhri update",
      nearestCityTag: "Qareebi shehar",
      geoDenied: "Location ki ijazat nahi mili. List se khud shehar chunein.",
      geoUnsupported: "Is browser mein location ki sahulat maujood nahi.",
      geoChecking: "Qareebi Pakistani shehar talash kiya ja raha hai...",
      geoError: "Location maloom nahi ho saki. Meharbani kar ke shehar chunein.",
      searchEmpty: "Talash ke liye kam az kam 2 harf likhein.",
      searchNone: "Koi shehar nahi mila. Doosra naam try karein.",
      searchFailed: "Talash nakam rahi. Internet check karein.",
      copiedToast: "AQI paigham copy ho gaya!",
      sharedToast: "AQI paigham share ho gaya!",
      loadingCity: "Taza AQI load ho raha hai...",
      fetchErrorNoCache: "Taza data load nahi ho saka aur is shehar ka offline data bhi maujood nahi.",
      unavailable: "Dastiyab nahi",
      maskSteps: [
        "Jab AQI 150 se zyada ho to certified N95, KN95 ya FFP2 mask pehnein. Aam kapray ya surgical mask barik PM2.5 ko nahi rokte.",
        "Mask ki dhat wali patti ko naak par achi tarah dabayein taake upar se hawa andar na jaye.",
        "Check karein ke kinare gaalon aur thori se bilkul chipke hon (saaf shave se seal behtar banti hai).",
        "Agar mask geela, ganda ho jaye ya saans lena mushkil lage to naya mask lagayein."
      ]
    }
  };

  // Complete 6 categories x 6 groups advice matrix (EN + Roman Urdu)
  // Covers: outdoor activity, children's school/play, mask (N95/KN95 > 150 + cloth/surgical note), windows closed, doctor warning.
  const ADVICE = {
    good: {
      everyone: {
        en: {
          headline: "Enjoy normal outdoor routines today.",
          activity: "Walks, errands, and school outdoor play or sports are safe all day.",
          mask: "No mask needed today. (Save N95/KN95 masks for days when AQI rises above 150; cloth or surgical masks do not block PM2.5.)",
          indoors: "Open windows during cooler hours for natural cross-ventilation.",
          doctor: "See a doctor if anyone ever develops sudden breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Aaj rozmarra ke bahar ke kaam befikr ho kar karein.",
          activity: "Walk, bahar ke kaam aur bachon ke school sports poore din mehfooz hain.",
          mask: "Aaj mask ki zaroorat nahi. (N95/KN95 jab AQI 150 se barhay tab rakhein; kapray ya surgical mask PM2.5 nahi rokte.)",
          indoors: "Taza hawa ke liye khidkiyan khol sakte hain.",
          doctor: "Agar kisi ko achanak saans ki takleef, seenay mein dard ya tez khansi ho to doctor ko dikhayein."
        }
      },
      children: {
        en: {
          headline: "Great day for school and outdoor play.",
          activity: "Kids can attend school, recess, and sports normally without restrictions.",
          mask: "No mask required for children today. Note that cloth or surgical masks do not filter PM2.5 on smoggy days.",
          indoors: "Keep classrooms and bedrooms aired out while air quality stays clean.",
          doctor: "Seek medical care if a child has wheezing, breathing trouble, chest pain, or a persistent severe cough."
        },
        ur: {
          headline: "School aur bahar khelne ke liye behtareen din.",
          activity: "Bachay baghair kisi rukawat ke school, break aur khel kood mein hissa le sakte hain.",
          mask: "Aaj bachon ko mask ki zaroorat nahi. Yaad rakhein kapray ya surgical mask smog ke dinon mein PM2.5 nahi rokte.",
          indoors: "Jab tak hawa saaf hai kamron aur classrooms ki khidkiyan khuli rakhein.",
          doctor: "Agar bachay ko seeti ki awaz, saans mein mushkil, seenay mein dard ya sakht khansi ho to doctor ke paas jayein."
        }
      },
      elderly: {
        en: {
          headline: "Safe for gentle walks and errands.",
          activity: "Morning or evening strolls are comfortable; stick to shaded or calm paths.",
          mask: "No mask needed right now. Keep an N95/KN95 handy for smog days above 150 AQI (cloth/surgical masks won't filter PM2.5).",
          indoors: "Open windows briefly to refresh indoor air, avoiding dusty main-road gusts.",
          doctor: "Get prompt medical help for shortness of breath, chest pain, dizziness, or a severe cough."
        },
        ur: {
          headline: "Halki walk aur rozmarra ke kaam ke liye mehfooz din.",
          activity: "Subah ya shaam ki walk aaram se kar sakte hain; bheed wali sarakon se door rahein.",
          mask: "Abhi mask zaroori nahi. AQI 150 se upar ke liye N95/KN95 rakhein (kapray/surgical mask PM2.5 nahi rokte).",
          indoors: "Kamray ki hawa badalne ke liye thori der khidki khol lein, main road ki gard se bachein.",
          doctor: "Saans phoolna, seenay mein dard, chakkar ya tez khansi ho to foran doctor se ruju karein."
        }
      },
      sensitive: {
        en: {
          headline: "Low smog risk today — keep rescue inhaler nearby.",
          activity: "Light to moderate outdoor activity and school routines are fine; pace yourself.",
          mask: "No mask required at 0–50 AQI. On >150 AQI days, use N95/KN95 since plain cloth or surgical masks don't block PM2.5.",
          indoors: "Ventilate indoors away from busy traffic; close windows if roadside dust picks up.",
          doctor: "Seek immediate care for breathing difficulty, chest pain/tightness, or a severe cough."
        },
        ur: {
          headline: "Aaj smog ka khatra kam hai — inhaler apne paas rakhein.",
          activity: "Halki se darmiyani bahar ki sargarmi aur school theek hai; apni raftaar munasib rakhein.",
          mask: "0–50 AQI par mask zaroori nahi. 150+ par N95/KN95 pehnein kyunke kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Traffic se door khidkiyan kholein; sarak ki dhool barhay to band kar dein.",
          doctor: "Saans rukna, seenay mein dard ya jakran, ya tez khansi par foran doctor ko dikhayein."
        }
      },
      workers: {
        en: {
          headline: "Normal outdoor work conditions.",
          activity: "Full shifts outdoors are safe from smog; stay hydrated and take sun breaks.",
          mask: "Smog mask not needed today; use dust/N95 protection only for active construction dust (cloth/surgical masks miss PM2.5).",
          indoors: "Air out rest areas and keep drinking water shaded.",
          doctor: "Stop work and seek medical help for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Bahar kaam karne ke liye aam aur mehfooz halaat.",
          activity: "Bahar poori shift kaam mehfooz hai; pani peete rahein aur dhoop mein waqfa lein.",
          mask: "Aaj smog mask zaroori nahi; sirf mitti ya dhool ke kaam par N95 pehnein (kapray/surgical mask PM2.5 nahi rokte).",
          indoors: "Aaram ki jagah hawa dar rakhein aur thanda pani peete rahein.",
          doctor: "Saans phoolne, seenay mein dard ya sakht khansi par kaam rok kar doctor se ruju karein."
        }
      },
      athletes: {
        en: {
          headline: "Ideal air for full training sessions.",
          activity: "Outdoor runs, cricket, and high-intensity drills are safe today.",
          mask: "No mask needed during exercise. Above 150 AQI you would need N95/KN95 and indoor training (cloth/surgical masks fail on PM2.5).",
          indoors: "Keep home and gym spaces ventilated.",
          doctor: "Stop training and see a doctor if you feel breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Mukammal training aur khel ke liye behtareen hawa.",
          activity: "Running, cricket aur tez warzish bahar mehfooz hai.",
          mask: "Warzish ke waqt mask zaroori nahi. 150+ AQI par N95/KN95 aur indoor training chahiye hoti hai (kapray/surgical bekaar hain).",
          indoors: "Ghar aur gym mein taza hawa aane dein.",
          doctor: "Saans mein dikkat, seenay mein dard ya tez khansi ho to training rok kar doctor se milein."
        }
      }
    },

    moderate: {
      everyone: {
        en: {
          headline: "Generally safe, with minor haze possible.",
          activity: "Regular outdoor work, walks, and school play are fine; avoid lingering beside heavy traffic.",
          mask: "Mask optional for healthy adults. Remember: when AQI > 150, only N95/KN95 filters PM2.5 (plain cloth/surgical masks do not).",
          indoors: "Open windows during the cleanest afternoon hours; shut them if evening smoke smells strong.",
          doctor: "See a doctor if anyone develops breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Aam tor par mehfooz, halki dhund ho sakti hai.",
          activity: "Rozana ke kaam, walk aur school sports theek hain; ghane traffic ke paas zyada der na rukein.",
          mask: "Sehatmand afraad ke liye mask zaroori nahi. Yaad rakhein 150+ par sirf N95/KN95 PM2.5 rokta hai (kapray/surgical nahi).",
          indoors: "Dopehar ke saaf waqt mein khidki kholein; shaam ko dhuwan barhay to band kar dein.",
          doctor: "Saans ki takleef, seenay mein dard ya tez khansi ho to doctor ko dikhayein."
        }
      },
      children: {
        en: {
          headline: "School is fine; watch kids with asthma.",
          activity: "Normal school and outdoor play are okay, though asthmatic kids should take gentler breaks.",
          mask: "Usually no mask needed at 51–100. Note: cloth or surgical masks do not block fine PM2.5 if smog worsens.",
          indoors: "Keep windows closed during morning traffic rush or evening cooking/burning smoke.",
          doctor: "See a doctor promptly if a child shows breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "School jana theek hai; dama walay bachon ka khayal rakhein.",
          activity: "Aam school aur khel theek hai, lekin hassas bachon ko daur bhag mein waqfa dein.",
          mask: "51–100 par aam tor par mask zaroori nahi. Smog barhne par kapray ya surgical mask PM2.5 nahi rokte.",
          indoors: "Subah ke traffic ya shaam ke dhuwein ke waqt khidkiyan band rakhein.",
          doctor: "Agar bachay ko saans lene mein dushwari, seenay mein dard ya tez khansi ho to foran doctor ke paas jayein."
        }
      },
      elderly: {
        en: {
          headline: "Safe for light walks; avoid peak rush hour.",
          activity: "Prefer mid-day or cleanest window walks over foggy early mornings.",
          mask: "Optional unless you notice throat irritation; plain cloth/surgical masks don't block PM2.5—use N95/KN95 if sensitive.",
          indoors: "Close street-facing windows during morning and evening traffic peaks.",
          doctor: "Consult a doctor right away for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Halki walk ke liye theek; rush hours se bachein.",
          activity: "Subah ke kohre ke bajaye dopehar ke behtareen waqt mein walk karein.",
          mask: "Agar gale mein kharash ho to N95/KN95 lagayein (kapray ya surgical mask PM2.5 nahi rokte).",
          indoors: "Subah aur shaam ke traffic ke waqt sarak ki taraf wali khidkiyan band rakhein.",
          doctor: "Saans phoolne, seenay mein dard ya tez khansi par foran doctor se mashwara karein."
        }
      },
      sensitive: {
        en: {
          headline: "Watch for mild symptoms during long outdoor stays.",
          activity: "Keep outdoor exercise light and pick the cleanest 2-hour window shown here.",
          mask: "Consider an N95/KN95 near busy roads; cloth and surgical masks do not filter fine PM2.5.",
          indoors: "Keep windows closed during hazy morning/night hours and run a clean fan or purifier.",
          doctor: "See a doctor urgently if breathing difficulty, chest pain, or a severe cough starts."
        },
        ur: {
          headline: "Bahar zyada der rehne par halki alamat par nazar rakhein.",
          activity: "Bahar halka kaam ya walk behtareen 2 ghantay ke waqt mein karein.",
          mask: "Masroof sarakon par N95/KN95 pehnein; kapray aur surgical mask barik PM2.5 nahi rokte.",
          indoors: "Subah aur raat ki dhund mein khidkiyan band rakhein.",
          doctor: "Saans ki takleef, seenay mein dard ya tez khansi shuru ho to foran doctor ke paas jayein."
        }
      },
      workers: {
        en: {
          headline: "Outdoor shifts okay; avoid burning trash or exhaust.",
          activity: "Work normally, taking short indoor/shaded breaks if roadside smoke feels thick.",
          mask: "Use an N95/KN95 if working beside diesel exhaust or dust (cloth/surgical masks won't stop PM2.5).",
          indoors: "Keep break rooms shut against roadside dust and fumes.",
          doctor: "Seek medical care if you experience breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Bahar kaam theek hai; dhuwein aur kachra jalane se door rahein.",
          activity: "Kaam aam rakhein, aur agar sarak ka dhuwan zyada ho to thori der chhaon/andar waqfa lein.",
          mask: "Gariyon ke dhuwein ya dhool ke paas N95/KN95 pehnein (kapray ya surgical mask PM2.5 nahi rokte).",
          indoors: "Aaram ke kamron ko sarak ki dhool aur dhuwein se band rakhein.",
          doctor: "Saans phoolne, seenay mein dard ya tez khansi ho to doctor ko dikhayein."
        }
      },
      athletes: {
        en: {
          headline: "Train normally, shifting hard sprints to the cleanest window.",
          activity: "Outdoor practice and school athletics are fine; avoid routes next to main roads.",
          mask: "No mask needed while running at 51–100 AQI (cloth/surgical masks don't filter PM2.5 anyway).",
          indoors: "Cool down indoors if evening haze rolls in, with windows closed.",
          doctor: "Stop and see a doctor if you notice breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Training aam rakhein, sakht daur behtareen waqt mein karein.",
          activity: "Bahar practice theek hai; main road ke bilkul sath running se bachein.",
          mask: "51–100 AQI par daurte waqt mask zaroori nahi (kapray/surgical waise bhi PM2.5 nahi rokte).",
          indoors: "Shaam ko dhund barhay to andar cool down karein aur khidkiyan band rakhein.",
          doctor: "Saans rukna, seenay mein dard ya tez khansi ho to foran training rok kar doctor se milein."
        }
      }
    },

    usg: {
      everyone: {
        en: {
          headline: "Cut back long outdoor exertion today.",
          activity: "Short errands are okay; shift walks and kids' outdoor play to the cleanest 2-hour window.",
          mask: "Sensitive people should wear an N95/KN95 outdoors; plain cloth or surgical masks do not filter fine PM2.5.",
          indoors: "Keep windows closed during smoky morning and evening hours.",
          doctor: "See a doctor if anyone experiences breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Aaj bahar zyada der aur mehnat wale kaam kam karein.",
          activity: "Zaroori kaam theek hain; walk aur bachon ka khel behtareen 2 ghantay mein rakhein.",
          mask: "Hassas log bahar N95/KN95 pehnein; aam kapray ya surgical mask barik PM2.5 nahi rokte.",
          indoors: "Subah aur shaam dhuwein ke waqt khidkiyan band rakhein.",
          doctor: "Saans ki takleef, seenay mein dard ya tez khansi ho to doctor ko dikhayein."
        }
      },
      children: {
        en: {
          headline: "Move school recess and play indoors.",
          activity: "Attending school is okay, but skip intense outdoor PE, sports, and long playground play.",
          mask: "Use a well-fitted child KN95/N95 for commutes if dusty; cloth and surgical masks do not block PM2.5.",
          indoors: "Keep classroom and home windows closed during peak smog hours.",
          doctor: "Seek medical help immediately for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "School ki break aur khel andar (indoor) rakhein.",
          activity: "School jana theek hai, lekin bahar tez khel kood, PT aur lamba waqt ground mein na guzarein.",
          mask: "Aane jane mein bachon ke liye chhota KN95/N95 lagayein; kapray ya surgical mask PM2.5 nahi rokte.",
          indoors: "Tez smog ke auqat mein school aur ghar ki khidkiyan band rakhein.",
          doctor: "Saans lene mein dushwari, seenay mein dard ya tez khansi par foran doctor ke paas jayein."
        }
      },
      elderly: {
        en: {
          headline: "Avoid morning walks and stay indoors during peak haze.",
          activity: "Skip early/late outdoor strolls; do light movement inside or only during the cleanest window.",
          mask: "Wear a snug N95/KN95 if stepping outside; plain cloth or surgical masks do not filter PM2.5.",
          indoors: "Keep windows and outer doors closed; wipe dust with a damp cloth instead of sweeping.",
          doctor: "See a doctor right away for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Subah ki walk tark karein aur tez dhund mein andar rahein.",
          activity: "Subah ya raat ki sair na karein; ghar ke andar halki chahal qadmi karein.",
          mask: "Bahar jana zaroori ho to tight N95/KN95 pehnein; kapray ya surgical mask PM2.5 nahi rokte.",
          indoors: "Khidkiyan aur bahar ke darwaze band rakhein; jharu ke bajaye geelay kapray se safai karein.",
          doctor: "Saans phoolne, seenay mein dard ya tez khansi par foran doctor ko dikhayein."
        }
      },
      sensitive: {
        en: {
          headline: "Stay indoors as much as possible today.",
          activity: "Avoid outdoor exercise and keep kids with asthma out of schoolyards today.",
          mask: "Always wear a sealed N95/KN95 outside — cloth and surgical masks let PM2.5 straight through.",
          indoors: "Seal windows, avoid incense/agarbatti or frying smoke indoors, and keep medicines close.",
          doctor: "Seek urgent medical care for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Aaj jitna ho sake ghar ke andar rahein.",
          activity: "Bahar warzish bilkul na karein aur dama walay bachon ko school ground se door rakhein.",
          mask: "Bahar hamesha tight N95/KN95 pehnein — kapray aur surgical mask se PM2.5 andar aa jata hai.",
          indoors: "Khidkiyan band rakhein, ghar mein agarbatti/dhuwan na karein aur dawai paas rakhein.",
          doctor: "Saans rukna, seenay mein dard ya tez khansi ho to foran hospital/doctor se ruju karein."
        }
      },
      workers: {
        en: {
          headline: "Take frequent indoor breaks and wear respiratory protection.",
          activity: "Rotate heavy tasks to the cleanest hours and avoid unnecessary exertion in thick roadside smog.",
          mask: "Wear an N95/KN95 on shift; plain cloth or surgical masks do not protect lungs from fine PM2.5.",
          indoors: "Rest in closed rooms away from open road dust.",
          doctor: "Stop work and see a doctor if you have breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Thori thori der baad andar aaram karein aur mask pehnein.",
          activity: "Bhari kaam saaf ghanton mein karein aur ghane traffic ke dhuwein mein zyada zor na lagayein.",
          mask: "Duty ke dauran N95/KN95 pehnein; aam kapray ya surgical mask phephron ko PM2.5 se nahi bachate.",
          indoors: "Aaram ke waqt band aur saaf kamray mein baithein.",
          doctor: "Saans phoolne, seenay mein dard ya tez khansi par kaam rok kar doctor ko dikhayein."
        }
      },
      athletes: {
        en: {
          headline: "Shift intense workouts indoors today.",
          activity: "Replace long outdoor runs or matches with indoor gym or mobility sessions.",
          mask: "Wear an N95/KN95 when commuting to training (cloth/surgical masks do not filter PM2.5); don't sprint in heavy smog.",
          indoors: "Keep gym windows closed while smog lingers.",
          doctor: "See a doctor immediately for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Aaj sakht training andar (indoor) shift karein.",
          activity: "Bahar lambi running ya match ki jagah indoor gym ya stretching karein.",
          mask: "Aane jane mein N95/KN95 pehnein (kapray/surgical mask PM2.5 nahi rokte); tez smog mein sprint na karein.",
          indoors: "Smog ke dauran gym ki khidkiyan band rakhein.",
          doctor: "Saans ki takleef, seenay mein dard ya tez khansi par foran doctor ko dikhayein."
        }
      }
    },

    unhealthy: {
      everyone: {
        en: {
          headline: "Avoid prolonged outdoor activity; wear N95/KN95 outside.",
          activity: "Skip morning/evening walks and cancel outdoor play for kids; stay indoors as much as possible.",
          mask: "Wear an N95 or KN95 mask outdoors (AQI > 150). Plain cloth or surgical masks do not filter fine PM2.5.",
          indoors: "Keep all windows and doors closed; run an air purifier or wet-mop floors.",
          doctor: "See a doctor urgently for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Bahar zyada der na rahein; bahar N95/KN95 mask lazmi pehnein.",
          activity: "Subah/shaam ki walk chhor dein aur bachon ka bahar khel band karein; andar rahein.",
          mask: "AQI 150 se zyada hai — bahar N95 ya KN95 pehnein. Kapray ya surgical mask barik PM2.5 nahi rokte.",
          indoors: "Tamam khidkiyan aur darwaze band rakhein; air purifier chalayein ya geela pocha lagayein.",
          doctor: "Saans phoolne, seenay mein dard ya tez khansi par foran doctor ke paas jayein."
        }
      },
      children: {
        en: {
          headline: "Keep children indoors; no outdoor school play.",
          activity: "School classes must stay inside with zero outdoor recess, sports, or assemblies.",
          mask: "Put a snug child-sized KN95/N95 on kids during school travel (AQI > 150); cloth and surgical masks fail against PM2.5.",
          indoors: "Keep windows sealed at home and school; encourage quiet indoor games.",
          doctor: "Go to a doctor immediately if a child has breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Bachon ko andar rakhein; school mein bahar khelna mana hai.",
          activity: "School mein assembly, break aur sports bilkul andar rakhein, bahar na bhejein.",
          mask: "School aane jane mein bachon ko tight KN95/N95 pehnayein (AQI > 150); kapray/surgical mask bekaar hain.",
          indoors: "Ghar aur school ki khidkiyan band rakhein aur bachon ko andar khelne dein.",
          doctor: "Bachay ko saans mein takleef, seenay mein dard ya sakht khansi ho to foran doctor ko dikhayein."
        }
      },
      elderly: {
        en: {
          headline: "Stay indoors and skip all outdoor walks.",
          activity: "Do not go out for morning walks or errands unless urgent; use delivery or family help.",
          mask: "If you must step out (AQI > 150), wear a fitted N95/KN95 — plain cloth or surgical masks do not block PM2.5.",
          indoors: "Keep windows tightly shut and avoid indoor smoke from cooking or heaters.",
          doctor: "Seek prompt medical care for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Ghar ke andar rahein aur bahar ki walk bilkul band karein.",
          activity: "Walk ya chhotay kaam ke liye bahar na niklein; ghar ke afrad se madad lein.",
          mask: "Majbooran bahar jana paray (AQI > 150) to N95/KN95 pehnein — kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Khidkiyan mazbooti se band rakhein aur kamray mein dhuwein se bachein.",
          doctor: "Saans ki dushwari, seenay mein dard ya tez khansi par foran doctor se ruju karein."
        }
      },
      sensitive: {
        en: {
          headline: "High risk today — remain indoors with clean air.",
          activity: "Avoid going outside completely; keep asthma/heart kids home from outdoor school events.",
          mask: "An N95/KN95 is mandatory for any unavoidable trip out (AQI > 150); cloth and surgical masks do not filter PM2.5.",
          indoors: "Close all windows, seal door gaps with a damp towel if smoky, and follow your action plan.",
          doctor: "Seek emergency care at once for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Aaj bara khatra hai — saaf band kamray mein andar rahein.",
          activity: "Bahar bilkul na niklein; dama/dil walay bachon ko bahar ki taqreebat se door rakhein.",
          mask: "Zaroori bahar jana ho (AQI > 150) to N95/KN95 lazmi hai; kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Khidkiyan band rakhein, darwazon ke neeche geela kapra rakhein aur dawai waqt par lein.",
          doctor: "Saans rukne, seenay mein dard ya tez khansi par foran emergency doctor ke paas jayein."
        }
      },
      workers: {
        en: {
          headline: "Shorten outdoor shifts and wear N95/KN95 continuously.",
          activity: "Reduce heavy physical work outdoors, take indoor breaks every hour, and protect eyes with glasses.",
          mask: "Wear a tight N95/KN95 mask at all times outdoors (AQI > 150); plain cloth or surgical masks do not filter PM2.5.",
          indoors: "Keep break rooms closed to outside smog and hydrate often.",
          doctor: "Stop work and see a doctor right away for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Bahar ki shift kam karein aur musalsal N95/KN95 pehnein.",
          activity: "Bhari jismani kaam kam karein, har ghantay andar waqfa lein aur chashma lagayein.",
          mask: "Bahar har waqt tight N95/KN95 pehnein (AQI > 150); kapray ya surgical mask PM2.5 nahi rokte.",
          indoors: "Aaram ki jagah band rakhein aur bar bar pani peeyein.",
          doctor: "Saans phoolne, seenay mein dard ya tez khansi par kaam rok kar foran doctor ko dikhayein."
        }
      },
      athletes: {
        en: {
          headline: "Cancel all outdoor workouts and matches.",
          activity: "Move training strictly indoors; heavy breathing in 151–200 AQI pulls smog deep into lungs.",
          mask: "Wear an N95/KN95 while travelling outdoors (AQI > 150); cloth and surgical masks do not block PM2.5.",
          indoors: "Keep indoor gyms closed off from outside air and avoid dusty floors.",
          doctor: "See a doctor promptly if you get breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Bahar ki tamam warzish aur match mansookh karein.",
          activity: "Training sirf indoor karein; 151–200 AQI mein tez saans lene se smog phephron mein gehra jata hai.",
          mask: "Safar mein N95/KN95 pehnein (AQI > 150); kapray aur surgical mask PM2.5 nahi rokte.",
          indoors: "Indoor gym ki khidkiyan bahar ki hawa se band rakhein.",
          doctor: "Saans mein mushkil, seenay mein dard ya tez khansi ho to foran doctor se milein."
        }
      }
    },

    very_unhealthy: {
      everyone: {
        en: {
          headline: "Health alert: stay indoors and avoid non-essential travel.",
          activity: "Do not go out for walks or errands; keep children home or strictly indoors at school.",
          mask: "Wear a tight N95/KN95 anytime you step outside (AQI > 150). Cloth and surgical masks do not filter PM2.5.",
          indoors: "Keep every window and door shut; run HEPA/air purifiers if available.",
          doctor: "Seek urgent medical care for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Sehat ka bara alert: ghar mein rahein aur ghair zaroori safar na karein.",
          activity: "Walk ya bazaar na jayein; bachon ko ghar par rakhein ya school mein bilkul andar rakhein.",
          mask: "Bahar qadam rakhne par tight N95/KN95 lazmi hai (AQI > 150). Kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Har khidki aur darwaza band rakhein; agar ho to HEPA air purifier chalayein.",
          doctor: "Saans ki takleef, seenay mein dard ya tez khansi par foran doctor ke paas jayein."
        }
      },
      children: {
        en: {
          headline: "Avoid outdoor exposure; prefer online or indoor-only schooling.",
          activity: "Zero outdoor play, zero outdoor commutes if avoidable, and cancel school sports.",
          mask: "Use a properly fitted KN95/N95 if stepping out (AQI > 150); plain cloth or surgical masks do not block PM2.5.",
          indoors: "Keep windows closed all day and run clean indoor air circulation.",
          doctor: "See a doctor immediately if a child develops breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Bahar bilkul na nikalne dein; online ya mukammal indoor school behtar hai.",
          activity: "Bahar khelna, paidal aana jana aur school sports mukammal band rakhein.",
          mask: "Agar bahar jana paray (AQI > 150) to tight KN95/N95 pehnayein; kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Poora din khidkiyan band rakhein aur ghar ki hawa saaf rakhein.",
          doctor: "Bachay mein saans ki mushkil, seenay mein dard ya tez khansi ho to foran doctor se ruju karein."
        }
      },
      elderly: {
        en: {
          headline: "Remain indoors in a sealed room.",
          activity: "Avoid stepping outside altogether; postpone non-urgent errands and morning walks.",
          mask: "Wear an N95/KN95 for essential medical trips (AQI > 150); cloth and surgical masks fail to filter PM2.5.",
          indoors: "Keep windows shut, stay hydrated, and avoid kitchen smoke.",
          doctor: "Seek urgent medical help for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Band aur mehfooz kamray ke andar rahein.",
          activity: "Bahar bilkul na niklein; subah ki walk aur ghair zaroori kaam multavi karein.",
          mask: "Sirf zaroori ilaaj ke safar par N95/KN95 pehnein (AQI > 150); kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Khidkiyan band rakhein, pani peete rahein aur choolhe ke dhuwein se bachein.",
          doctor: "Saans phoolne, seenay mein dard ya tez khansi par foran doctor ko dikhayein."
        }
      },
      sensitive: {
        en: {
          headline: "Serious risk — strict indoor isolation with medication ready.",
          activity: "Do not go outdoors; keep asthma/heart patients out of traffic and schoolyards.",
          mask: "Wear a fitted N95/KN95 only if an emergency trip is unavoidable (AQI > 150); cloth/surgical masks do not filter PM2.5.",
          indoors: "Seal windows and doors, run an air purifier, and keep inhalers or heart meds within reach.",
          doctor: "Go to emergency care immediately for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Shadeed khatra — dawai paas rakh kar sakhti se andar rahein.",
          activity: "Bahar bilkul na jayein; dama/dil ke mareezon ko traffic aur school ground se door rakhein.",
          mask: "Sirf emergency safar mein tight N95/KN95 pehnein (AQI > 150); kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Khidkiyan aur darwaze seal rakhein, air purifier chalayein aur inhaler paas rakhein.",
          doctor: "Saans rukna, seenay mein dard ya tez khansi par foran emergency hospital jayein."
        }
      },
      workers: {
        en: {
          headline: "Suspend outdoor work if possible; strict N95/KN95 required.",
          activity: "Postpone non-essential outdoor labor; rotate critical tasks indoors frequently.",
          mask: "Mandatory tight-fitting N95/KN95 outdoors (AQI > 150); plain cloth or surgical masks do not protect from PM2.5.",
          indoors: "Take frequent breaks inside sealed rooms and wash face/eyes with clean water.",
          doctor: "Stop work immediately and see a doctor for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Mumkin ho to bahar kaam rok dein; sakhti se N95/KN95 zaroori hai.",
          activity: "Ghair zaroori bahar ka kaam multavi karein aur zaroori kaam mein bar bar andar waqfa lein.",
          mask: "Bahar tight N95/KN95 pehenna lazmi hai (AQI > 150); kapray ya surgical mask PM2.5 se nahi bachate.",
          indoors: "Band kamron mein waqfa karein aur saaf pani se chehra aur aankhein dhoyein.",
          doctor: "Saans ki takleef, seenay mein dard ya tez khansi par foran kaam rok kar doctor ko dikhayein."
        }
      },
      athletes: {
        en: {
          headline: "Stop all outdoor sport and heavy indoor exertion in unsealed spaces.",
          activity: "Only light stretching or low-heart-rate indoor mobility in clean filtered air.",
          mask: "Wear an N95/KN95 for any outdoor transit (AQI > 150); cloth and surgical masks do not stop PM2.5.",
          indoors: "Keep training rooms sealed tightly with clean air.",
          doctor: "Seek medical evaluation at once for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Bahar ke tamam khel aur khuli jagah ki warzish band karein.",
          activity: "Sirf saaf band kamray mein halki stretching karein; tez dil ki dhadkan wali warzish na karein.",
          mask: "Bahar aane jane mein N95/KN95 pehnein (AQI > 150); kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Training ke kamray ko bahar ki hawa se mukammal band rakhein.",
          doctor: "Saans mein dikkat, seenay mein dard ya tez khansi par foran doctor se ruju karein."
        }
      }
    },

    hazardous: {
      everyone: {
        en: {
          headline: "Emergency smog level — stay indoors with doors and windows sealed.",
          activity: "Cancel all outdoor activities, walks, and in-person outdoor schooling or play.",
          mask: "Wear a tight N95/KN95 if stepping out is unavoidable (AQI > 150). Plain cloth or surgical masks do not block PM2.5.",
          indoors: "Seal window gaps, keep doors closed, and run air purification or keep one clean room closed.",
          doctor: "Get emergency medical care for any breathing difficulty, chest pain, or severe cough."
        },
        ur: {
          headline: "Hangami smog — khidkiyan aur darwaze band kar ke andar rahein.",
          activity: "Bahar ke tamam kaam, walk aur school ke bahar khel mukammal band karein.",
          mask: "Agar bahar jana intehai zaroori ho (AQI > 150) to tight N95/KN95 pehnein. Kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Khidkiyon ki darar band karein, darwaze band rakhein aur kamra saaf rakhein.",
          doctor: "Saans ki takleef, seenay mein dard ya tez khansi par foran emergency doctor se ruju karein."
        }
      },
      children: {
        en: {
          headline: "Keep children inside all day; advocate for school closure or online classes.",
          activity: "No outdoor play, no waiting at open bus stops, and no outdoor PE.",
          mask: "Use a snug KN95/N95 if a child must briefly go out (AQI > 150); cloth and surgical masks do not filter PM2.5.",
          indoors: "Keep bedroom and playroom windows sealed tight and wipe surfaces with a damp cloth.",
          doctor: "Seek urgent medical care if a child shows breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Bachon ko poora din andar rakhein; school band ya online classes behtar hain.",
          activity: "Bahar khelna, khulay stop par intezar karna aur PT bilkul band rakhein.",
          mask: "Agar bachay ko foran bahar jana paray (AQI > 150) to tight KN95/N95 pehnayein; kapray/surgical mask bekaar hain.",
          indoors: "Kamray ki khidkiyan band rakhein aur geelay kapray se dhool saaf karein.",
          doctor: "Bachay mein saans ki dushwari, seenay mein dard ya tez khansi ho to foran doctor ke paas jayein."
        }
      },
      elderly: {
        en: {
          headline: "Stay strictly indoors; monitor heart and breathing closely.",
          activity: "Do not leave home; cancel walks and ask family to handle medicines and groceries.",
          mask: "Wear a fitted N95/KN95 even for brief outdoor steps (AQI > 150); cloth and surgical masks do not stop PM2.5.",
          indoors: "Seal windows, avoid smoke/candles, and keep emergency contacts nearby.",
          doctor: "Seek immediate emergency care for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Sakhti se andar rahein; dil aur saans ki halat par nazar rakhein.",
          activity: "Ghar se bahar na niklein; walk band karein aur dawai/sauda ghar walon se mangwayein.",
          mask: "Thori der bahar nikalne par bhi tight N95/KN95 pehnein (AQI > 150); kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Khidkiyan band rakhein, dhuwein/mombatti se door rahein aur emergency number paas rakhein.",
          doctor: "Saans phoolne, seenay mein dard ya tez khansi par foran hospital jayein."
        }
      },
      sensitive: {
        en: {
          headline: "Critical hazard — stay in a sealed, clean-air room.",
          activity: "Zero outdoor exposure; avoid even short walks to cars in open smog.",
          mask: "An N95/KN95 is essential for emergency hospital trips (AQI > 150); cloth and surgical masks fail against PM2.5.",
          indoors: "Seal windows with tape/towels if drafty, run an air purifier continuously, and keep rescue inhalers handy.",
          doctor: "Call emergency help right away for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Intehai khatarnak — band aur saaf hawa walay kamray mein rahein.",
          activity: "Bahar bilkul na jayein; gari tak paidal chalne se bhi parhez karein.",
          mask: "Hospital ke emergency safar mein N95/KN95 lazmi hai (AQI > 150); kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Khidkiyon ki hawa band karein, purifier chalayein aur inhaler har waqt haath mein rakhein.",
          doctor: "Saans rukne, seenay mein dard ya tez khansi par foran emergency madad lein."
        }
      },
      workers: {
        en: {
          headline: "Halt non-emergency outdoor work immediately.",
          activity: "Outdoor labor at 301+ AQI poses severe lung and heart danger; move work indoors.",
          mask: "Essential workers must wear a tightly sealed N95/KN95 (AQI > 150); cloth or surgical masks do not filter PM2.5.",
          indoors: "Remain inside closed shelter rooms with clean drinking water.",
          doctor: "Stop immediately and get emergency care for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Ghair emergency bahar ka kaam foran band karein.",
          activity: "301+ AQI mein bahar kaam phephron aur dil ke liye shadeed khatarnak hai; kaam andar karein.",
          mask: "Zaroori duty walay tight N95/KN95 lazmi pehnein (AQI > 150); kapray ya surgical mask PM2.5 nahi rokte.",
          indoors: "Band aur mehfooz kamray mein rahein aur saaf pani peete rahein.",
          doctor: "Saans ki takleef, seenay mein dard ya tez khansi par foran kaam rok kar hospital jayein."
        }
      },
      athletes: {
        en: {
          headline: "Full rest day — no outdoor or strenuous training.",
          activity: "Cancel all matches and heavy cardio; rest indoors until smog clears.",
          mask: "Wear an N95/KN95 if stepping outside for any reason (AQI > 150); cloth/surgical masks do not block PM2.5.",
          indoors: "Keep living spaces sealed from outside air and focus on hydration and recovery.",
          doctor: "Seek urgent medical care for breathing difficulty, chest pain, or a severe cough."
        },
        ur: {
          headline: "Mukammal aaram karein — bahar ya tez training bilkul band.",
          activity: "Tamam match aur sakht cardio mansookh karein; hawa saaf hone tak andar aaram karein.",
          mask: "Kisi bhi kaam se bahar nikalne par N95/KN95 pehnein (AQI > 150); kapray/surgical mask PM2.5 nahi rokte.",
          indoors: "Kamray ko bahar ki hawa se band rakhein aur aaram o pani par tawajjo dein.",
          doctor: "Saans mein mushkil, seenay mein dard ya tez khansi par foran doctor ko dikhayein."
        }
      }
    }
  };

  // App state
  const state = {
    cityId: "lahore",
    customCity: null, // { id: "custom", name, lat, lon }
    group: "everyone",
    lang: "en",
    theme: null, // null = system, "light" | "dark"
    activeData: null,
    isOffline: false,
    distanceKm: null,
    rankings: [],
    chartPoints: [],
    activeChartIdx: 0
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function safeReadJson(key, fallback) {
    const raw = safeStorageGet(key);
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function safeWriteJson(key, obj) {
    try {
      safeStorageSet(key, JSON.stringify(obj));
    } catch {
      // Ignore
    }
  }

  function t(key) {
    return (i18n[state.lang] && i18n[state.lang][key]) || i18n.en[key] || key;
  }

  function getCategory(aqi) {
    const val = Math.max(0, Math.round(Number(aqi) || 0));
    return AQI_CATEGORIES.find((c) => val >= c.min && val <= c.max) || AQI_CATEGORIES[AQI_CATEGORIES.length - 1];
  }

  function getCategoryLabel(catKey) {
    return t("cat_" + catKey);
  }

  function getSelectedCity() {
    if (state.cityId === "custom" && state.customCity) return state.customCity;
    return CITIES.find((c) => c.id === state.cityId) || CITIES[0];
  }

  function buildApiUrl(lat, lon, includeHourly) {
    const params = new URLSearchParams({
      latitude: String(lat),
      longitude: String(lon),
      current: "us_aqi,pm2_5,pm10",
      timezone: "auto"
    });
    if (includeHourly) {
      params.set("hourly", "us_aqi,pm2_5,pm10");
      params.set("forecast_days", "3");
    }
    return `https://air-quality-api.open-meteo.com/v1/air-quality?${params.toString()}`;
  }

  function formatIsoTime(isoStr) {
    if (!isoStr) return "--";
    const [datePart, timePart = "00:00"] = isoStr.split("T");
    const [hStr, mStr] = timePart.split(":");
    const hour24 = parseInt(hStr, 10);
    if (Number.isNaN(hour24)) return isoStr;
    const ampm = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    const [, month, day] = datePart.split("-").map(Number);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dateLabel = month && day ? `${months[month - 1]} ${day}, ` : "";
    return `${dateLabel}${hour12}:${mStr || "00"} ${ampm}`;
  }

  function formatHourRange(startHour24, endHour24) {
    const fmt = (h) => {
      const normalized = ((h % 24) + 24) % 24;
      const ampm = normalized >= 12 ? "PM" : "AM";
      const h12 = normalized % 12 === 0 ? 12 : normalized % 12;
      return `${h12}:00 ${ampm}`;
    };
    return `${fmt(startHour24)} – ${fmt(endHour24)}`;
  }

  function formatShortHour(isoStr) {
    const timePart = (isoStr || "").split("T")[1] || "00:00";
    const h = parseInt(timePart.split(":")[0], 10);
    if (Number.isNaN(h)) return "";
    const ampm = h >= 12 ? "p" : "a";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}${ampm}`;
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  // Theme management
  function applyTheme(theme) {
    const root = document.documentElement;
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
    const effectiveDark =
      theme === "dark" ||
      (!theme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", effectiveDark ? "#0c1015" : "#f5f5f2");
  }

  function toggleTheme() {
    const isDarkNow =
      state.theme === "dark" ||
      (!state.theme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    state.theme = isDarkNow ? "light" : "dark";
    safeStorageSet(STORAGE_KEYS.theme, state.theme);
    applyTheme(state.theme);
  }

  // URL hash & state sync
  function parseHash() {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return {};
    const params = new URLSearchParams(hash);
    return {
      city: params.get("city"),
      group: params.get("group"),
      lat: params.get("lat"),
      lon: params.get("lon"),
      name: params.get("name")
    };
  }

  function updateHash() {
    const params = new URLSearchParams();
    if (state.cityId === "custom" && state.customCity) {
      params.set("city", "custom");
      params.set("name", state.customCity.name);
      params.set("lat", state.customCity.lat.toFixed(4));
      params.set("lon", state.customCity.lon.toFixed(4));
    } else {
      params.set("city", state.cityId);
    }
    params.set("group", state.group);
    const nextHash = "#" + params.toString();
    if (window.location.hash !== nextHash) {
      history.replaceState(null, "", nextHash);
    }
  }

  function showToast(msg) {
    const toast = $("toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function setStatusBanner(msg, visible = true) {
    const banner = $("status-banner");
    if (!visible || !msg) {
      banner.hidden = true;
      banner.textContent = "";
      return;
    }
    banner.textContent = msg;
    banner.hidden = false;
  }

  // Render static/i18n UI text
  function applyTranslations() {
    document.documentElement.lang = state.lang === "ur" ? "ur-Latn" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll(".lang-toggle .toggle-pill").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
    });
    renderGroupSwitcher();
    renderMaskSteps();
    renderCitySelectors();
    if (state.activeData) {
      renderDashboard();
    }
    if (state.rankings.length) {
      renderRankings();
    }
  }

  function renderCitySelectors() {
    const chipsHost = $("city-chips");
    const selectEl = $("city-select");
    chipsHost.innerHTML = "";
    selectEl.innerHTML = "";

    const rankById = new Map(state.rankings.map((r) => [r.city.id, r]));

    CITIES.forEach((city) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "city-chip";
      btn.dataset.cityId = city.id;
      btn.setAttribute("aria-pressed", String(state.cityId === city.id));

      const rankEntry = rankById.get(city.id);
      if (rankEntry && rankEntry.ok) {
        const dot = document.createElement("span");
        dot.className = "city-chip-dot";
        dot.style.setProperty("--chip-dot", getCategory(rankEntry.us_aqi).color);
        btn.appendChild(dot);
      }

      const label = document.createElement("span");
      label.textContent = city.name;
      btn.appendChild(label);

      btn.addEventListener("click", () => selectCity(city.id));
      chipsHost.appendChild(btn);

      const opt = document.createElement("option");
      opt.value = city.id;
      opt.textContent = city.name;
      selectEl.appendChild(opt);
    });

    if (state.cityId === "custom" && state.customCity) {
      const customOpt = document.createElement("option");
      customOpt.value = "custom";
      customOpt.textContent = state.customCity.name;
      selectEl.appendChild(customOpt);
    }

    selectEl.value = state.cityId;
  }

  function renderGroupSwitcher() {
    const host = $("group-switcher");
    host.innerHTML = "";
    GROUPS.forEach((g) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "group-btn";
      btn.dataset.group = g.id;
      btn.setAttribute("aria-pressed", String(state.group === g.id));
      btn.textContent = t("group_" + g.id);
      btn.addEventListener("click", () => {
        state.group = g.id;
        safeStorageSet(STORAGE_KEYS.group, g.id);
        updateHash();
        renderGroupSwitcher();
        if (state.activeData) renderAdvice();
      });
      host.appendChild(btn);
    });
  }

  function renderMaskSteps() {
    const host = $("mask-steps");
    const steps = t("maskSteps");
    host.innerHTML = "";
    steps.forEach((stepText, idx) => {
      const row = document.createElement("div");
      row.className = "mask-step";
      const num = document.createElement("span");
      num.className = "mask-step-num";
      num.textContent = String(idx + 1);
      const txt = document.createElement("span");
      txt.textContent = stepText;
      row.append(num, txt);
      host.appendChild(row);
    });
  }

  // Data fetching & caching
  async function loadCity(cityObj, isRefresh = false) {
    const cacheMap = safeReadJson(STORAGE_KEYS.cityCache, {});
    const cacheKey = cityObj.id === "custom" ? `custom:${cityObj.lat.toFixed(3)},${cityObj.lon.toFixed(3)}` : cityObj.id;

    if (!isRefresh && !state.activeData && cacheMap[cacheKey]) {
      state.activeData = cacheMap[cacheKey].payload;
      state.isOffline = false;
      renderDashboard();
    }

    setStatusBanner(state.activeData ? "" : t("loadingCity"), !state.activeData);

    try {
      const res = await fetch(buildApiUrl(cityObj.lat, cityObj.lon, true));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || !json.current || !json.hourly) throw new Error("Invalid API payload");

      state.activeData = json;
      state.isOffline = false;
      setStatusBanner("", false);

      cacheMap[cacheKey] = {
        savedAt: new Date().toISOString(),
        payload: json
      };
      safeWriteJson(STORAGE_KEYS.cityCache, cacheMap);
      renderDashboard();
    } catch {
      const cached = cacheMap[cacheKey];
      if (cached && cached.payload) {
        state.activeData = cached.payload;
        state.isOffline = true;
        const cachedTime = formatIsoTime(cached.payload.current?.time) || cached.savedAt;
        setStatusBanner(`${t("offlineBanner")} ${cachedTime}`, true);
        renderDashboard();
      } else {
        setStatusBanner(t("fetchErrorNoCache"), true);
      }
    }
  }

  async function loadAllCityRankings() {
    const cachedRankings = safeReadJson(STORAGE_KEYS.rankCache, null);
    const promises = CITIES.map(async (city) => {
      const res = await fetch(buildApiUrl(city.lat, city.lon, false));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const aqi = Math.round(Number(json.current?.us_aqi ?? 0));
      return {
        city,
        ok: true,
        us_aqi: aqi,
        pm2_5: json.current?.pm2_5 ?? null,
        pm10: json.current?.pm10 ?? null,
        time: json.current?.time ?? null
      };
    });

    const settled = await Promise.allSettled(promises);
    const results = settled.map((item, idx) => {
      if (item.status === "fulfilled") return item.value;
      return { city: CITIES[idx], ok: false, us_aqi: Infinity };
    });

    const anyOk = results.some((r) => r.ok);
    if (anyOk) {
      state.rankings = results;
      safeWriteJson(STORAGE_KEYS.rankCache, { savedAt: new Date().toISOString(), results });
    } else if (cachedRankings && Array.isArray(cachedRankings.results)) {
      state.rankings = cachedRankings.results;
    } else {
      state.rankings = results;
    }

    renderRankings();
    renderCitySelectors();
  }

  function selectCity(cityId, customCity = null, distanceKm = null) {
    state.cityId = cityId;
    state.customCity = customCity;
    state.distanceKm = distanceKm;
    if (cityId !== "custom") {
      safeStorageSet(STORAGE_KEYS.city, cityId);
    }
    updateHash();
    renderCitySelectors();
    renderRankings();
    loadCity(getSelectedCity());
  }

  // Rendering Dashboard Sections
  function renderDashboard() {
    if (!state.activeData) return;
    renderHero();
    renderAdvice();
    renderBestWorstWindows();
    renderHourlyChart();
    renderThreeDayOutlook();
  }

  function renderHero() {
    const city = getSelectedCity();
    const current = state.activeData.current;
    const aqi = Math.round(Number(current.us_aqi ?? 0));
    const cat = getCategory(aqi);

    const hero = $("aqi-hero");
    hero.setAttribute("data-category", cat.key);

    $("hero-city-name").textContent = city.name;
    $("hero-aqi-value").textContent = String(aqi);
    $("hero-category-badge").textContent = getCategoryLabel(cat.key);
    $("hero-summary-line").textContent = t("summary_" + cat.key);

    $("hero-pm25").textContent = current.pm2_5 != null ? Number(current.pm2_5).toFixed(1) : "--";
    $("hero-pm10").textContent = current.pm10 != null ? Number(current.pm10).toFixed(1) : "--";
    $("hero-updated").textContent = formatIsoTime(current.time);

    const distTag = $("hero-distance-tag");
    if (state.distanceKm != null) {
      distTag.textContent = `${t("nearestCityTag")} (~${Math.round(state.distanceKm)} km)`;
      distTag.hidden = false;
    } else {
      distTag.hidden = true;
    }

    const offlineTag = $("hero-offline-tag");
    if (state.isOffline) {
      offlineTag.textContent = `${t("offlineBadge")} ${formatIsoTime(current.time)}`;
      offlineTag.hidden = false;
    } else {
      offlineTag.hidden = true;
    }

    const segMap = ["good", "moderate", "usg", "unhealthy", "very_unhealthy", "hazardous"];
    document.querySelectorAll("#aqi-scale-bar .scale-seg").forEach((seg, idx) => {
      seg.classList.toggle("is-active", segMap[idx] === cat.key);
    });
  }

  function renderAdvice() {
    const aqi = Math.round(Number(state.activeData.current.us_aqi ?? 0));
    const cat = getCategory(aqi);
    const entry = ADVICE[cat.key]?.[state.group]?.[state.lang] || ADVICE.moderate.everyone.en;

    const host = $("advice-body");
    host.innerHTML = "";

    const headline = document.createElement("p");
    headline.className = "advice-headline";
    headline.textContent = entry.headline;
    host.appendChild(headline);

    const ul = document.createElement("ul");
    ul.className = "advice-list";

    const rows = [
      { tag: t("tagActivity"), text: entry.activity, cls: "" },
      { tag: t("tagMask"), text: entry.mask, cls: "" },
      { tag: t("tagIndoors"), text: entry.indoors, cls: "" },
      { tag: t("tagDoctor"), text: entry.doctor, cls: "advice-doctor" }
    ];

    rows.forEach((r) => {
      const li = document.createElement("li");
      li.className = `advice-item ${r.cls}`.trim();
      const tagEl = document.createElement("span");
      tagEl.className = "advice-tag";
      tagEl.textContent = r.tag;
      const textEl = document.createElement("p");
      textEl.className = "advice-text";
      textEl.textContent = r.text;
      li.append(tagEl, textEl);
      ul.appendChild(li);
    });

    host.appendChild(ul);
  }

  function createAqiPill(aqiValue) {
    const cat = getCategory(aqiValue);
    const pill = document.createElement("span");
    pill.className = `aqi-pill${cat.lightInk ? " is-light-ink" : ""}`;
    pill.style.backgroundColor = cat.color;
    pill.textContent = `${t("avgAqiPrefix")} ${Math.round(aqiValue)} • ${getCategoryLabel(cat.key)}`;
    return pill;
  }

  function renderBestWorstWindows() {
    const hourly = state.activeData.hourly;
    const todayDate = (state.activeData.current?.time || hourly.time[0] || "").slice(0, 10);

    // Map hours 6..20 for today (where hour h covers h:00..(h+1):00, so 2-hr window [h, h+1] ends at h+2 <= 21)
    const hourValues = new Map();
    hourly.time.forEach((ts, idx) => {
      if (ts.slice(0, 10) !== todayDate) return;
      const h = parseInt(ts.slice(11, 13), 10);
      const val = hourly.us_aqi[idx];
      if (h >= 6 && h <= 20 && val != null) {
        hourValues.set(h, Number(val));
      }
    });

    const windows = [];
    for (let h = 6; h <= 19; h += 1) {
      if (hourValues.has(h) && hourValues.has(h + 1)) {
        const avg = (hourValues.get(h) + hourValues.get(h + 1)) / 2;
        windows.push({ startHour: h, endHour: h + 2, avg });
      }
    }

    const timelineHost = $("daytime-timeline");
    if (!windows.length) {
      $("best-window-time").textContent = "--";
      $("best-window-meta").textContent = t("noWindowData");
      $("worst-window-time").textContent = "--";
      $("worst-window-meta").textContent = t("noWindowData");
      timelineHost.innerHTML = "";
      return;
    }

    let best = windows[0];
    let worst = windows[0];
    windows.forEach((w) => {
      if (w.avg < best.avg) best = w;
      if (w.avg > worst.avg) worst = w;
    });

    $("best-window-time").textContent = formatHourRange(best.startHour, best.endHour);
    const bestMeta = $("best-window-meta");
    bestMeta.innerHTML = "";
    bestMeta.appendChild(createAqiPill(best.avg));

    $("worst-window-time").textContent = formatHourRange(worst.startHour, worst.endHour);
    const worstMeta = $("worst-window-meta");
    worstMeta.innerHTML = "";
    worstMeta.appendChild(createAqiPill(worst.avg));

    // Render 6am-9pm (15 hourly bars: 6..20)
    const vals = Array.from(hourValues.values());
    const maxVal = Math.max(100, ...vals);
    timelineHost.innerHTML = "";

    const head = document.createElement("div");
    head.className = "timeline-label";
    head.innerHTML = `<span>${t("timelineTitle")}</span><span>${t("timelineLegend")}</span>`;
    timelineHost.appendChild(head);

    const bars = document.createElement("div");
    bars.className = "timeline-bars";
    for (let h = 6; h <= 20; h += 1) {
      const v = hourValues.get(h) ?? 0;
      const bar = document.createElement("div");
      bar.className = "timeline-bar";
      if (h === best.startHour || h === best.startHour + 1) bar.classList.add("is-best");
      if (h === worst.startHour || h === worst.startHour + 1) bar.classList.add("is-worst");
      bar.style.height = `${Math.max(12, Math.round((v / maxVal) * 100))}%`;
      bar.style.background = getCategory(v).color;
      bar.title = `${formatHourRange(h, h + 1)}: AQI ${Math.round(v)}`;
      bars.appendChild(bar);
    }
    timelineHost.appendChild(bars);

    const axis = document.createElement("div");
    axis.className = "timeline-hours";
    axis.innerHTML = "<span>6 AM</span><span>12 PM</span><span>6 PM</span><span>9 PM</span>";
    timelineHost.appendChild(axis);
  }

  // Hand-drawn inline SVG 24-hour chart with category bands, "Now" marker, and interactive tooltips
  function renderHourlyChart() {
    const hourly = state.activeData.hourly;
    const currentTime = state.activeData.current?.time || "";
    const currentHourPrefix = currentTime.slice(0, 13);

    let startIdx = hourly.time.findIndex((ts) => ts.slice(0, 13) === currentHourPrefix);
    if (startIdx < 0) {
      startIdx = hourly.time.findIndex((ts) => ts >= currentTime);
    }
    if (startIdx < 0) startIdx = 0;

    const points = [];
    for (let i = startIdx; i < Math.min(startIdx + 24, hourly.time.length); i += 1) {
      points.push({
        time: hourly.time[i],
        aqi: Math.round(Number(hourly.us_aqi[i] ?? 0)),
        pm25: hourly.pm2_5[i],
        pm10: hourly.pm10[i]
      });
    }

    state.chartPoints = points;
    const host = $("hourly-chart-svg-host");
    const tooltip = $("chart-tooltip");
    tooltip.hidden = true;
    if (!points.length) {
      host.innerHTML = "";
      return;
    }

    const W = 820;
    const H = 260;
    const pad = { top: 22, right: 18, bottom: 34, left: 42 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const peak = Math.max(...points.map((p) => p.aqi), 120);
    const yMax = Math.min(500, Math.ceil((peak + 25) / 50) * 50);

    const xAt = (i) => pad.left + (points.length === 1 ? plotW / 2 : (i / (points.length - 1)) * plotW);
    const yAt = (val) => pad.top + plotH - (Math.min(val, yMax) / yMax) * plotH;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", t("hourlyChartTitle"));

    const defs = document.createElementNS(svgNS, "defs");
    const grad = document.createElementNS(svgNS, "linearGradient");
    grad.setAttribute("id", "aqiAreaGrad");
    grad.setAttribute("x1", "0");
    grad.setAttribute("y1", "0");
    grad.setAttribute("x2", "0");
    grad.setAttribute("y2", "1");
    const stop1 = document.createElementNS(svgNS, "stop");
    stop1.setAttribute("offset", "0%");
    stop1.setAttribute("stop-color", getCategory(points[0].aqi).color);
    stop1.setAttribute("stop-opacity", "0.34");
    const stop2 = document.createElementNS(svgNS, "stop");
    stop2.setAttribute("offset", "100%");
    stop2.setAttribute("stop-color", getCategory(points[0].aqi).color);
    stop2.setAttribute("stop-opacity", "0.02");
    grad.append(stop1, stop2);
    defs.appendChild(grad);
    svg.appendChild(defs);

    // Horizontal AQI category background bands
    AQI_CATEGORIES.forEach((cat) => {
      const bandMin = cat.min;
      const bandMax = Math.min(cat.max === Infinity ? yMax : cat.max, yMax);
      if (bandMin >= yMax || bandMax <= 0) return;
      const yTop = yAt(bandMax);
      const yBot = yAt(bandMin);
      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", String(pad.left));
      rect.setAttribute("y", String(yTop));
      rect.setAttribute("width", String(plotW));
      rect.setAttribute("height", String(Math.max(0, yBot - yTop)));
      rect.setAttribute("fill", cat.color);
      rect.setAttribute("fill-opacity", "0.11");
      svg.appendChild(rect);
    });

    // Horizontal grid lines & Y labels
    const step = yMax <= 200 ? 50 : 100;
    for (let v = 0; v <= yMax; v += step) {
      const y = yAt(v);
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", String(pad.left));
      line.setAttribute("x2", String(W - pad.right));
      line.setAttribute("y1", String(y));
      line.setAttribute("y2", String(y));
      line.setAttribute("stroke", "currentColor");
      line.setAttribute("stroke-opacity", "0.12");
      line.setAttribute("stroke-dasharray", v === 0 ? "" : "3 3");
      svg.appendChild(line);

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", String(pad.left - 7));
      label.setAttribute("y", String(y + 4));
      label.setAttribute("text-anchor", "end");
      label.setAttribute("font-size", "11");
      label.setAttribute("fill", "currentColor");
      label.setAttribute("opacity", "0.65");
      label.textContent = String(v);
      svg.appendChild(label);
    }

    // Area + line paths
    const coords = points.map((p, i) => [xAt(i), yAt(p.aqi)]);
    const lineD = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    const areaD = `${lineD} L${coords[coords.length - 1][0].toFixed(1)},${yAt(0).toFixed(1)} L${coords[0][0].toFixed(1)},${yAt(0).toFixed(1)} Z`;

    const areaPath = document.createElementNS(svgNS, "path");
    areaPath.setAttribute("d", areaD);
    areaPath.setAttribute("fill", "url(#aqiAreaGrad)");
    svg.appendChild(areaPath);

    const linePath = document.createElementNS(svgNS, "path");
    linePath.setAttribute("d", lineD);
    linePath.setAttribute("fill", "none");
    linePath.setAttribute("stroke", "currentColor");
    linePath.setAttribute("stroke-width", "2.6");
    linePath.setAttribute("stroke-linejoin", "round");
    linePath.setAttribute("stroke-linecap", "round");
    svg.appendChild(linePath);

    // "Now" marker at index 0
    const nowX = xAt(0);
    const nowLine = document.createElementNS(svgNS, "line");
    nowLine.setAttribute("x1", String(nowX));
    nowLine.setAttribute("x2", String(nowX));
    nowLine.setAttribute("y1", String(pad.top));
    nowLine.setAttribute("y2", String(pad.top + plotH));
    nowLine.setAttribute("stroke", "currentColor");
    nowLine.setAttribute("stroke-width", "1.5");
    nowLine.setAttribute("stroke-dasharray", "4 3");
    nowLine.setAttribute("opacity", "0.7");
    svg.appendChild(nowLine);

    const nowBadge = document.createElementNS(svgNS, "text");
    nowBadge.setAttribute("x", String(nowX + 4));
    nowBadge.setAttribute("y", String(pad.top + 11));
    nowBadge.setAttribute("font-size", "11");
    nowBadge.setAttribute("font-weight", "700");
    nowBadge.setAttribute("fill", "currentColor");
    nowBadge.textContent = t("nowLabel");
    svg.appendChild(nowBadge);

    // X-axis hour ticks every 3 hours
    points.forEach((p, i) => {
      if (i % 3 !== 0 && i !== points.length - 1) return;
      const tx = xAt(i);
      const txt = document.createElementNS(svgNS, "text");
      txt.setAttribute("x", String(tx));
      txt.setAttribute("y", String(H - 10));
      txt.setAttribute("text-anchor", "middle");
      txt.setAttribute("font-size", "11");
      txt.setAttribute("fill", "currentColor");
      txt.setAttribute("opacity", "0.68");
      txt.textContent = formatShortHour(p.time);
      svg.appendChild(txt);
    });

    // Data dots colored by category
    points.forEach((p, i) => {
      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", String(xAt(i)));
      dot.setAttribute("cy", String(yAt(p.aqi)));
      dot.setAttribute("r", i === 0 ? "4.8" : "3.4");
      dot.setAttribute("fill", getCategory(p.aqi).color);
      dot.setAttribute("stroke", "#ffffff");
      dot.setAttribute("stroke-width", "1.4");
      svg.appendChild(dot);
    });

    // Active hover cursor & focus ring
    const cursorLine = document.createElementNS(svgNS, "line");
    cursorLine.setAttribute("y1", String(pad.top));
    cursorLine.setAttribute("y2", String(pad.top + plotH));
    cursorLine.setAttribute("stroke", "currentColor");
    cursorLine.setAttribute("stroke-opacity", "0.35");
    cursorLine.setAttribute("stroke-width", "1.5");
    cursorLine.style.display = "none";
    svg.appendChild(cursorLine);

    const activeRing = document.createElementNS(svgNS, "circle");
    activeRing.setAttribute("r", "7");
    activeRing.setAttribute("fill", "none");
    activeRing.setAttribute("stroke", "currentColor");
    activeRing.setAttribute("stroke-width", "2");
    activeRing.style.display = "none";
    svg.appendChild(activeRing);

    const showPointTooltip = (idx) => {
      const p = points[idx];
      if (!p) return;
      const cx = xAt(idx);
      const cy = yAt(p.aqi);
      const cat = getCategory(p.aqi);

      cursorLine.setAttribute("x1", String(cx));
      cursorLine.setAttribute("x2", String(cx));
      cursorLine.style.display = "block";

      activeRing.setAttribute("cx", String(cx));
      activeRing.setAttribute("cy", String(cy));
      activeRing.setAttribute("stroke", cat.color);
      activeRing.style.display = "block";

      const pm25Str = p.pm25 != null ? Number(p.pm25).toFixed(1) : "--";
      const pm10Str = p.pm10 != null ? Number(p.pm10).toFixed(1) : "--";
      tooltip.innerHTML = "";
      const timeEl = document.createElement("div");
      timeEl.className = "tooltip-time";
      timeEl.textContent = formatIsoTime(p.time);
      const aqiEl = document.createElement("div");
      aqiEl.className = "tooltip-aqi";
      const dot = document.createElement("span");
      dot.className = "legend-dot";
      dot.style.background = cat.color;
      const aqiText = document.createElement("span");
      aqiText.textContent = `US AQI ${p.aqi} (${getCategoryLabel(cat.key)})`;
      aqiEl.append(dot, aqiText);
      const pmEl = document.createElement("div");
      pmEl.className = "tooltip-pm";
      pmEl.textContent = `PM2.5: ${pm25Str} • PM10: ${pm10Str} µg/m³`;
      tooltip.append(timeEl, aqiEl, pmEl);
      tooltip.hidden = false;
    };

    // Invisible interactive hit columns for smooth pointer & touch scrubbing
    const colW = plotW / Math.max(1, points.length - 1);
    points.forEach((p, i) => {
      const hit = document.createElementNS(svgNS, "rect");
      const x = Math.max(pad.left, xAt(i) - colW / 2);
      const w = i === 0 || i === points.length - 1 ? colW / 2 + 6 : colW;
      hit.setAttribute("x", String(x));
      hit.setAttribute("y", String(pad.top));
      hit.setAttribute("width", String(w));
      hit.setAttribute("height", String(plotH));
      hit.setAttribute("fill", "transparent");
      hit.setAttribute("tabindex", "0");
      hit.setAttribute("aria-label", `${formatIsoTime(p.time)}: AQI ${p.aqi}`);
      hit.addEventListener("mouseenter", () => showPointTooltip(i));
      hit.addEventListener("focus", () => showPointTooltip(i));
      hit.addEventListener("click", () => showPointTooltip(i));
      svg.appendChild(hit);
    });

    svg.addEventListener("pointermove", (e) => {
      const rect = svg.getBoundingClientRect();
      const relX = ((e.clientX - rect.left) / rect.width) * W;
      const clamped = Math.max(pad.left, Math.min(W - pad.right, relX));
      const ratio = (clamped - pad.left) / plotW;
      const idx = Math.round(ratio * (points.length - 1));
      showPointTooltip(idx);
    });

    svg.addEventListener("mouseleave", () => {
      cursorLine.style.display = "none";
      activeRing.style.display = "none";
      tooltip.hidden = true;
    });

    host.innerHTML = "";
    host.appendChild(svg);
  }

  function renderThreeDayOutlook() {
    const hourly = state.activeData.hourly;
    const byDay = new Map();

    hourly.time.forEach((ts, i) => {
      const dayKey = ts.slice(0, 10);
      const val = hourly.us_aqi[i];
      if (val == null) return;
      if (!byDay.has(dayKey)) byDay.set(dayKey, []);
      byDay.get(dayKey).push(Number(val));
    });

    const days = Array.from(byDay.entries()).slice(0, 3);
    const host = $("outlook-strip");
    host.innerHTML = "";

    const weekdaysEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const weekdaysUr = ["Itwaar", "Peer", "Mangal", "Budh", "Jumerat", "Jumma", "Hafta"];
    const weekdays = state.lang === "ur" ? weekdaysUr : weekdaysEn;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    days.forEach(([dayKey, values], idx) => {
      const min = Math.round(Math.min(...values));
      const max = Math.round(Math.max(...values));
      const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
      const cat = getCategory(avg);

      const [y, m, d] = dayKey.split("-").map(Number);
      const dt = new Date(y, m - 1, d);
      const dayTitle = idx === 0 ? t("todayLabel") : idx === 1 ? t("tomorrowLabel") : weekdays[dt.getDay()];
      const dateStr = `${months[m - 1]} ${d}`;

      const card = document.createElement("div");
      card.className = "outlook-day";

      const top = document.createElement("div");
      top.className = "outlook-top";
      const nameEl = document.createElement("span");
      nameEl.className = "outlook-name";
      nameEl.textContent = dayTitle;
      const dateEl = document.createElement("span");
      dateEl.className = "outlook-date";
      dateEl.textContent = dateStr;
      top.append(nameEl, dateEl);

      const avgRow = document.createElement("div");
      avgRow.className = "outlook-avg";
      const avgNum = document.createElement("span");
      avgNum.className = "outlook-avg-num";
      avgNum.textContent = String(avg);
      const badge = document.createElement("span");
      badge.className = `aqi-pill${cat.lightInk ? " is-light-ink" : ""}`;
      badge.style.backgroundColor = cat.color;
      badge.textContent = getCategoryLabel(cat.key);
      avgRow.append(avgNum, badge);

      const track = document.createElement("div");
      track.className = "outlook-range-track";
      const fill = document.createElement("div");
      fill.className = "outlook-range-fill";
      const scaleMax = 350;
      const leftPct = Math.min(95, (min / scaleMax) * 100);
      const rightPct = Math.min(100, (max / scaleMax) * 100);
      fill.style.left = `${leftPct.toFixed(1)}%`;
      fill.style.width = `${Math.max(8, rightPct - leftPct).toFixed(1)}%`;
      fill.style.backgroundColor = cat.color;
      track.appendChild(fill);

      const minmax = document.createElement("div");
      minmax.className = "outlook-minmax";
      minmax.innerHTML = `<span>${t("minLabel")}: <strong>${min}</strong></span><span>${t("avgLabel")}: <strong>${avg}</strong></span><span>${t("maxLabel")}: <strong>${max}</strong></span>`;

      card.append(top, avgRow, track, minmax);
      host.appendChild(card);
    });
  }

  function renderRankings() {
    const host = $("city-rank-list");
    host.innerHTML = "";

    const sorted = [...state.rankings].sort((a, b) => a.us_aqi - b.us_aqi);
    const maxAqi = Math.max(200, ...sorted.filter((r) => r.ok).map((r) => r.us_aqi));

    sorted.forEach((entry, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rank-item";
      if (entry.city.id === state.cityId) btn.classList.add("is-selected");
      if (!entry.ok) btn.classList.add("rank-failed");

      const pos = document.createElement("span");
      pos.className = "rank-pos";
      pos.textContent = `#${idx + 1}`;

      const nameWrap = document.createElement("span");
      const name = document.createElement("span");
      name.className = "rank-name";
      name.textContent = entry.city.name;
      const catSpan = document.createElement("span");
      catSpan.className = "rank-cat";
      catSpan.textContent = entry.ok ? getCategoryLabel(getCategory(entry.us_aqi).key) : t("unavailable");
      nameWrap.append(name, catSpan);

      const barWrap = document.createElement("span");
      barWrap.className = "rank-bar-wrap";
      const bar = document.createElement("span");
      bar.className = "rank-bar";
      if (entry.ok) {
        const cat = getCategory(entry.us_aqi);
        bar.style.width = `${Math.max(8, Math.round((entry.us_aqi / maxAqi) * 100))}%`;
        bar.style.backgroundColor = cat.color;
      } else {
        bar.style.width = "0%";
      }
      barWrap.appendChild(bar);

      const val = document.createElement("span");
      val.className = "rank-aqi";
      val.textContent = entry.ok ? String(entry.us_aqi) : "--";

      btn.append(pos, nameWrap, barWrap, val);
      btn.addEventListener("click", () => {
        selectCity(entry.city.id);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      li.appendChild(btn);
      host.appendChild(li);
    });
  }

  // Geolocation -> nearest listed Pakistani city
  function handleGeolocation() {
    if (!navigator.geolocation) {
      setStatusBanner(t("geoUnsupported"), true);
      return;
    }
    setStatusBanner(t("geoChecking"), true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let nearest = CITIES[0];
        let minDist = Infinity;
        CITIES.forEach((c) => {
          const d = haversineKm(latitude, longitude, c.lat, c.lon);
          if (d < minDist) {
            minDist = d;
            nearest = c;
          }
        });
        setStatusBanner("", false);
        selectCity(nearest.id, null, minDist);
      },
      (err) => {
        setStatusBanner(err.code === 1 ? t("geoDenied") : t("geoError"), true);
      },
      { enableHighAccuracy: false, timeout: 9000, maximumAge: 300000 }
    );
  }

  // Optional "Other city" search using Open-Meteo Geocoding API
  async function handleCitySearch(e) {
    e.preventDefault();
    const query = $("city-search-input").value.trim();
    const resultsHost = $("city-search-results");
    resultsHost.innerHTML = "";

    if (query.length < 2) {
      resultsHost.textContent = t("searchEmpty");
      return;
    }

    try {
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Geocoding failed");
      const data = await res.json();
      const list = data.results || [];
      if (!list.length) {
        resultsHost.textContent = t("searchNone");
        return;
      }

      list.forEach((loc) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-result-btn";
        const parts = [loc.name, loc.admin1, loc.country].filter(Boolean);
        btn.textContent = parts.join(", ");
        btn.addEventListener("click", () => {
          $("city-search-panel").hidden = true;
          $("other-city-toggle").setAttribute("aria-expanded", "false");
          selectCity("custom", { id: "custom", name: loc.name, lat: loc.latitude, lon: loc.longitude });
        });
        resultsHost.appendChild(btn);
      });
    } catch {
      resultsHost.textContent = t("searchFailed");
    }
  }

  // Web Share API with clipboard fallback
  async function handleShare() {
    const city = getSelectedCity();
    const aqi = state.activeData ? Math.round(Number(state.activeData.current?.us_aqi ?? 0)) : "--";
    const cat = typeof aqi === "number" ? getCategory(aqi) : null;
    const catName = cat ? getCategoryLabel(cat.key) : "";

    let maskNote;
    if (state.lang === "ur") {
      maskNote = typeof aqi === "number" && aqi > 150
        ? "N95/KN95 mask pehenna zaroori hai."
        : typeof aqi === "number" && aqi > 100
          ? "Hassas logon ke liye mask munasib hai."
          : "Aam tor par mask ki zaroorat nahi.";
    } else {
      maskNote = typeof aqi === "number" && aqi > 150
        ? "Mask recommended."
        : typeof aqi === "number" && aqi > 100
          ? "Mask recommended for sensitive groups."
          : "No mask needed for most people.";
    }

    const text =
      state.lang === "ur"
        ? `${city.name} AQI is waqt ${aqi} (${catName}) hai. ${maskNote} Source: Smog Advisor Pakistan`
        : `${city.name} AQI is ${aqi} (${catName}). ${maskNote} Source: Smog Advisor Pakistan`;

    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title: t("appTitle"), text, url: shareUrl });
        showToast(t("sharedToast"));
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    const fullText = `${text}\n${shareUrl}`;
    try {
      await navigator.clipboard.writeText(fullText);
      showToast(t("copiedToast"));
    } catch {
      window.prompt("Copy this summary:", fullText);
    }
  }

  // Initialization
  function init() {
    const savedTheme = safeStorageGet(STORAGE_KEYS.theme);
    state.theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;
    applyTheme(state.theme);

    const savedLang = safeStorageGet(STORAGE_KEYS.lang);
    state.lang = savedLang === "ur" ? "ur" : "en";

    const hashData = parseHash();
    const savedCity = safeStorageGet(STORAGE_KEYS.city);
    const savedGroup = safeStorageGet(STORAGE_KEYS.group);

    if (hashData.city === "custom" && hashData.lat && hashData.lon && hashData.name) {
      const lat = parseFloat(hashData.lat);
      const lon = parseFloat(hashData.lon);
      if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
        state.cityId = "custom";
        state.customCity = { id: "custom", name: hashData.name, lat, lon };
      }
    } else if (hashData.city && CITIES.some((c) => c.id === hashData.city)) {
      state.cityId = hashData.city;
    } else if (savedCity && CITIES.some((c) => c.id === savedCity)) {
      state.cityId = savedCity;
    }

    if (hashData.group && GROUPS.some((g) => g.id === hashData.group)) {
      state.group = hashData.group;
    } else if (savedGroup && GROUPS.some((g) => g.id === savedGroup)) {
      state.group = savedGroup;
    }

    // Event bindings
    document.querySelectorAll(".lang-toggle .toggle-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        safeStorageSet(STORAGE_KEYS.lang, state.lang);
        applyTranslations();
      });
    });

    $("theme-toggle").addEventListener("click", toggleTheme);
    $("share-btn").addEventListener("click", handleShare);
    $("locate-btn").addEventListener("click", handleGeolocation);
    $("refresh-all-btn").addEventListener("click", () => {
      loadCity(getSelectedCity(), true);
      loadAllCityRankings();
    });

    $("city-select").addEventListener("change", (e) => {
      const val = e.target.value;
      if (val === "custom" && state.customCity) {
        selectCity("custom", state.customCity);
      } else {
        selectCity(val);
      }
    });

    $("other-city-toggle").addEventListener("click", () => {
      const panel = $("city-search-panel");
      const nextHidden = !panel.hidden;
      panel.hidden = nextHidden;
      $("other-city-toggle").setAttribute("aria-expanded", String(!nextHidden));
      if (!nextHidden) $("city-search-input").focus();
    });

    $("city-search-form").addEventListener("submit", handleCitySearch);

    window.addEventListener("hashchange", () => {
      const parsed = parseHash();
      if (parsed.group && GROUPS.some((g) => g.id === parsed.group) && parsed.group !== state.group) {
        state.group = parsed.group;
        renderGroupSwitcher();
        if (state.activeData) renderAdvice();
      }
      if (parsed.city && parsed.city !== state.cityId && CITIES.some((c) => c.id === parsed.city)) {
        selectCity(parsed.city);
      }
    });

    updateHash();
    applyTranslations();
    loadCity(getSelectedCity());
    loadAllCityRankings();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
