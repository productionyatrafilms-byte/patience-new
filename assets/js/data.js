// All topic content for the subpoint pages: titles and captions in English (en), Hindi (hi) and Gujarati (gj).
// Each slide plays assets/videos/<folder>/<image name>.mp4 (image: "3.png" -> 3.mp4). Pages are built from this file by topic.js.
// Hindi and Gujarati text was written by Claude: have a native speaker review it.

window.PATIENCE_DATA = {
  // Text shared by the index, loading and home pages. A backslash-n in a string is a line break.
  common: {
    patience: { en: "PATIENCE", hi: "धैर्य", gj: "ધૈર્ય" },
    pranamTitle: { en: "Pranam", hi: "प्रणाम", gj: "પ્રણામ" },
    pranamHome: { en: "HOME", hi: "होम", gj: "હોમ" },
    watchVideo: { en: "Watch Video", hi: "वीडियो देखें", gj: "વીડિયો જુઓ" },
    loading: {
      en: "Loading....",
      hi: "Loading....",
      gj: "Loading....",
    },
  },
  topics: [
    {
      id: 1,
      page: "define.html",
      folder: "1",
      title: {
        en: "What is Patience?",
        hi: "धैर्य क्या है?",
        gj: "ધૈર્ય એટલે શું?",
      },
      card: {
        en: "What is\nPatience?",
        hi: "धैर्य\nक्या है?",
        gj: "ધૈર્ય\nએટલે શું?",
      },
      slides: [
        {
          image: "1.jpg",
          caption: {
            en: "Patience is not about how long we wait, but about our ability to maintain a good attitude while waiting.",
            hi: "धैर्य यह नहीं है कि हम कितना इंतजार करते हैं, बल्कि इंतजार के दौरान अच्छा रवैया बनाए रखने की हमारी क्षमता है।",
            gj: "ધૈર્ય એ નથી કે આપણે કેટલી રાહ જોઈએ છીએ પરંતુ રાહ જોતી વખતે સારું વલણ રાખવાની આપણી ક્ષમતા છે",
          },
        },
        {
          image: "2.jpg",
          caption: {
            en: "Patience is the quality of staying calm and not getting frustrated while we wait.",
            hi: "धैर्य शांत रहने और प्रतीक्षा करते समय निराश न होने का गुण है।",
            gj: "ધૈર્ય એ રાહ જોતી વખતે શાંત રહેવાની અને નિરાશ ન થવાની ક્ષમતા છે",
          },
        },
        {
          image: "3.jpg",
          caption: {
            en: "Patience is when you are about to get angry, but you choose to understand.",
            hi: "धैर्य तब होता है, जब आप क्रोधित होने वाले होते हैं, लेकिन समझने का विकल्प चुनते हैं।",
            gj: "ધૈર્ય ત્યારે હોય છે, જ્યારે તમને ગુસ્સો આવવાનો હોય, પરંતુ તમે સમજવાનો વિકલ્પ પસંદ કરો છો.",
          },
        },
      ],
    },

    {
      id: 2,
      page: "when.html",
      folder: "2",
      title: {
        en: "When do we get impatient?",
        hi: "हम कब अधीर हो जाते हैं?",
        gj: "આપણે ક્યારે અધીરા થઈ જઈએ છીએ?",
      },
      card: {
        en: "When do\nwe get\nimpatient?",
        hi: "हम कब\nअधीर\nहो जाते हैं?",
        gj: "આપણે ક્યારે\nઅધીરા\nથઈ જઈએ છીએ?",
      },
      slides: [
        {
          image: "1.png",
          caption: {
            en: "When our food is served a bit late",
            hi: "जब हमारा खाना थोड़ा देर से परोसा जाता है।",
            gj: "જ્યારે આપણને જમવાનું થોડું મોડું પીરસવામાં આવે છે",
          },
        },
        {
          image: "2.png",
          caption: {
            en: "When we are waiting for our turn in a queue",
            hi: "जब हम कतार में लगकर अपनी बारी का इंतजार कर रहे होते हैं।",
            gj: "જ્યારે આપણે કોઈ લાઈનમાં આપણા વારાની રાહ જોઈ રહ્યા છીએ",
          },
        },
        {
          image: "3.png",
          caption: {
            en: "When we ring the doorbell but someone does not open immediately",
            hi: "जब हम दरवाजे की घंटी बजाते हैं, लेकिन कोई तुरंत नहीं खोलता।",
            gj: "જ્યારે આપણે ડોરબેલ વગાડીએ છીએ પણ કોઈ દરવાજો તરત ખોલતું નથી",
          },
        },
        {
          image: "4.png",
          caption: {
            en: "When someone doesn’t act according to our mind",
            hi: "जब कोई हमारे मन के अनुसार कार्य नहीं करता है।",
            gj: "જ્યારે કોઈ વ્યક્તિ આપણી ઈચ્છા પ્રમાણે વર્તતું નથી",
          },
        },
        {
          image: "5.png",
          caption: {
            en: "When we fail at our task more often",
            hi: "जब हम अपने कार्य में अक्सर असफल हो जाते हैं।",
            gj: "જ્યારે આપણે કોઈ કામમાં વધુ વખત નિષ્ફળ થઈએ છીએ.",
          },
        },
        {
          image: "6.png",
          caption: {
            en: "When someone doesn’t pick up the phone",
            hi: "जब कोई हमारा फोन नहीं उठाता।",
            gj: "જ્યારે કોઈ ફોન ઉપાડતું નથી",
          },
        },
        {
          image: "7.png",
          caption: {
            en: "When we have to wait for our turn in a game",
            hi: "जब हमें किसी गेम में अपनी बारी का इंतजार करना पड़ता है।",
            gj: "જ્યારે આપણને કોઈ ગેમમાં આપણા વારાની રાહ જોવી પડે છે",
          },
        },
        {
          image: "8.png",
          caption: {
            en: "When there is heavy traffic & our car moves slowly",
            hi: "जब भारी ट्रैफिक हो और हमारी कार धीरे-धीरे चलती हो।",
            gj: "જ્યારે ભારે ટ્રાફિક હોય અને આપણી કાર ધીમે - ધીમે ચાલે.",
          },
        },
        {
          image: "9.png",
          caption: {
            en: "While counting a Mala, performing Samayik or doing Chaudas Pratikraman",
            hi: "माला फेरते समय, सामायिक करते समय या चौदस का प्रतिक्रमण करते समय।",
            gj: "માળા ગણતી વખતે, સામાયિક કરતી વખતે, ચૌદસનું પ્રતિક્રમણ કરતી વખતે",
          },
        },
        {
          image: "10.png",
          caption: {
            en: "When we wait for lift to come",
            hi: "जब हम लिफ्ट आने का इंतजार कर रहे होते हैं।",
            gj: "જ્યારે આપણે લિફ્ટ આવવાની રાહ જોઈએ છીએ",
          },
        },
      ],
    },

    {
      id: 3,
      page: "rewards.html",
      folder: "3",
      title: {
        en: "What are the rewards of being patient?",
        hi: "धैर्य रखने के क्या लाभ हैं?",
        gj: "ધૈર્ય રાખવાથી શું લાભ થાય છે?",
      },
      card: {
        en: "What are\nthe rewards\nof being\npatient?",
        hi: "धैर्य रखने\nके क्या\nलाभ\nहैं?",
        gj: "ધૈર્ય\nરાખવાથી\nશું લાભ\nથાય છે?",
      },
      slides: [
        {
          image: "1.png",
          caption: {
            en: "Patience improves our ability to accept setbacks in life.",
            hi: "धैर्य जीवन में असफलताओं को स्वीकार करने की हमारी क्षमता में सुधार करता है।",
            gj: "ધૈર્ય આપણા જીવનમાં આવતી સમસ્યાઓ સ્વીકારવાની આપણી ક્ષમતા સુધારે છે",
          },
        },
        {
          image: "2.png",
          caption: {
            en: "Patience leads us to greater success",
            hi: "धैर्य हमें अधिक सफलता की ओर ले जाता है",
            gj: "ધૈર્ય આપણને મોટી સફળતા અપાવે છે",
          },
        },
        {
          image: "3.png",
          caption: {
            en: "“Good things come to those who wait”",
            hi: '"इंतजार करने वालों को अच्छी चीजें मिलती हैं"।',
            gj: '"જેઓ રાહ જુએ છે તેમને સારું ફળ મળે છે"',
          },
        },
        {
          image: "4.png",
          caption: {
            en: "People like us more due to our patient nature",
            hi: "हमारे धैर्यवान स्वभाव के कारण लोग हमें अधिक पसंद करते हैं।",
            gj: "આપણા ધૈર્યવાન સ્વભાવને કારણે લોકો આપણને વધુ પસંદ કરે છે",
          },
        },
        {
          image: "5.png",
          caption: {
            en: "Patient people have a greater sense of gratitude",
            hi: "धैर्यवान लोगों में कृतज्ञता की भावना अधिक होती है।",
            gj: "ધૈર્યવાન લોકોમાં કૃતજ્ઞતાની ભાવના વધુ હોય છે",
          },
        },
        {
          image: "6.png",
          caption: {
            en: "A patient person can accomplish whatever they want",
            hi: "जो धैर्यवान होता है, वह जो चाहे हासिल कर सकता है।",
            gj: "જે વ્યક્તિ ધીરજ રાખે છે તે પોતાની કોઈપણ ઇચ્છા પૂરી કરી શકે છે.",
          },
        },
        {
          image: "7.png",
          caption: {
            en: "Whatever one can achieve with patience & perseverance cannot be achieved through haste",
            hi: "जो कुछ भी व्यक्ति धैर्य और लगन से हासिल कर सकता है, वह जल्दबाजी से हासिल नहीं किया जा सकता।",
            gj: "ધૈર્ય અને ખંતથી જે પણ પ્રાપ્ત કરી શકાય છે તે ઉતાવળથી પ્રાપ્ત કરી શકાતું નથી",
          },
        },
        {
          image: "8.png",
          caption: {
            en: "Patience is bitter but its fruits are sweet",
            hi: "धैर्य कड़वा होता है, लेकिन उसका फल मीठा होता है।",
            gj: "ધૈર્ય કડવું હોય છે, પરંતુ તેનું ફળ મીઠું હોય છે.",
          },
        },
        {
          image: "9.png",
          caption: {
            en: "Patience brings the quality of acceptance in us which makes us stronger in unfavourable situation like failure",
            hi: "  धैर्य हमारे अंदर स्वीकार्यता का गुण लाता है, जो हमें असफलता जैसी प्रतिकूल परिस्थिति में भी मजबूत बनाता है।",
            gj: "ધીરજ આપણામાં સ્વીકૃતિના ગુણ લાવે છે જે આપણને નિષ્ફળતા જેવી પ્રતિકુળ પરિસ્થિતિમાં મજબૂત બનાવે છે",
          },
        },
      ],
    },

    {
      id: 4,
      page: "why.html",
      folder: "4",
      title: {
        en: "Why do we get impatient?",
        hi: "हम अधीर क्यों हो जाते हैं?",
        gj: "આપણે શા માટે અધીરા થઈએ છીએ?",
      },
      card: {
        en: "Why do\nwe get\nimpatient?",
        hi: "हम अधीर\nक्यों\nहो जाते हैं?",
        gj: "આપણે\nશા માટે \nઅધીરા\nથઈએ છીએ?",
      },
      slides: [
        {
          image: "1.png",
          caption: {
            en: "Too much screen time (use of gadgets) has reduced our attention span",
            hi: "बहुत अधिक स्क्रीन टाइम (गैजेट्स के उपयोग) ने हमारी एकाग्रता को कम कर दिया है।",
            gj: "ખૂબ વધારે સ્ક્રીન ટાઈમ (ગેજેટ્સનો ઉપયોગ)ને કારણે આપણી ધ્યાન કેન્દ્રિત કરવાની ક્ષમતા ઘટી ગઈ છે.",
          },
        },
        {
          image: "2.png",
          caption: {
            en: "We have become short tempered and restless",
            hi: "हम क्रोधित और बेचैन हो गए हैं",
            gj: "આપણે તરત જ ક્રોધિત અને બેચેન થઈ જઈએ છીએ",
          },
        },
        {
          image: "3.png",
          caption: {
            en: "We cannot accept failure",
            hi: "हम असफलता को स्वीकार नहीं कर पाते।",
            gj: "આપણે નિષ્ફળતાને સ્વીકારી શકતા નથી",
          },
        },
        {
          image: "4.png",
          caption: {
            en: "We have become intolerant to anything against our mind",
            hi: "हम अपने मन मुताबिक न होने वाली किसी भी चीज़ के प्रति असहिष्णु हो गए हैं।",
            gj: "જો આપણી ઇચ્છા મુજબ કંઈ ન થાય તો આપણે તે સહન કરી શકતા નથી",
          },
        },
        {
          image: "5.png",
          caption: {
            en: "We have lost habit of doing monotonous work so we want to do something new every time",
            hi: "हमारी एक जैसा काम करने की आदत छूट गई है, इसलिए हम हर बार कुछ नया करना चाहते हैं।",
            gj: "આપણે એકધારું કામ કરવાની આદત છોડી દીધી છે, તેથી આપણે દર વખતે કંઈક નવું કરવા માંગીએ છીએ",
          },
        },
        {
          image: "6.png",
          caption: {
            en: "Limited physical interaction has reduced our habit of waiting",
            hi: "सीमित शारीरिक संपर्क ने हमारी प्रतीक्षा करने की आदत को कम कर दिया है।",
            gj: "મર્યાદિત શારીરિક સંપર્કને કારણે આપણી રાહ જોવાની આદત ઘટી ગઈ છે.",
          },
        },
        {
          image: "7.png",
          caption: {
            en: "We have reduced playing outside.",
            hi: "हमने बाहर खेलना कम कर दिया है।",
            gj: "આપણે બહાર રમવાનું ઓછું કરી દીધું છે.",
          },
        },
      ],
    },

    {
      id: 5,
      page: "how.html",
      folder: "5",
      title: {
        en: "How to be patient?",
        hi: "धैर्य कैसे रखें?",
        gj: "આપણે કેવી રીતે ધૈર્યવાન બનવું જોઈએ?",
      },
      card: {
        en: "How to be\npatient?",
        hi: "धैर्य\nकैसे रखें?",
        gj: "આપણે કેવી રીતે\nધૈર્યવાન બનવું જોઈએ?",
      },
      slides: [
        {
          image: "1.png",
          caption: {
            en: "Patience with family is love",
            hi: "परिवार के साथ धैर्य रखना ही प्रेम है।",
            gj: "પરિવાર સાથે ધીરજ રાખવી એ પ્રેમ છે",
          },
        },
        {
          image: "2.png",
          caption: {
            en: "Patience with others is respect",
            hi: "दूसरों के प्रति धैर्य रखना ही सम्मान है।",
            gj: "બીજાઓ સાથે ધીરજ રાખવી એ આદર છે",
          },
        },
        {
          image: "3.png",
          caption: {
            en: "Patience with self is confidence",
            hi: "स्वयं के प्रति धैर्य रखना ही आत्मविश्वास है।",
            gj: "પોતા સાથે ધીરજ રાખવી એ આત્મવિશ્વાસ છે",
          },
        },
        {
          image: "4.png",
          caption: {
            en: "Patience with God is faith",
            hi: "ईश्वर के प्रति धैर्य रखना ही विश्वास है।",
            gj: "ભગવાન સાથે ધીરજ રાખવી એ વિશ્વાસ છે",
          },
        },
      ],
    },
  ],
};
