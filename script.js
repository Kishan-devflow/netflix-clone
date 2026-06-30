window.addEventListener("DOMContentLoaded", () => {
    const selects = document.querySelectorAll("select.language-select");
    const translatableElements = document.querySelectorAll("[data-i18n]");

    const translations = {
        en: {
            hero_title: "Enjoy big movies, hit series and more from ₹149.",
            hero_subtitle: "Join today. Cancel anytime.",
            hero_cta: "Ready to watch? Enter your email to create or restart your membership.",
            sec1_title: "Enjoy on your TV",
            sec1_text: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
            sec2_title: "Download your shows to watch offline",
            sec2_text: "Save your favourites easily and always have something to watch.",
            sec3_title: "Watch everywhere",
            sec3_text: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
            sec4_title: "Create profiles for kids",
            sec4_text: "Send children on adventures with their favourite characters in a space made just for them—free with your membership.",
            faq_title: "Frequently Asked Questions"
        },

        hi: {
            hero_title: "बड़ी फ़िल्में, हिट सीरीज़ और बहुत कुछ ₹149 से देखें।",
            hero_subtitle: "आज ही जुड़ें। कभी भी रद्द करें।",
            hero_cta: "देखना शुरू करने के लिए अपना ईमेल दर्ज करें।",
            sec1_title: "अपने टीवी पर आनंद लें",
            sec1_text: "स्मार्ट टीवी, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray प्लेयर और अधिक पर देखें।",
            sec2_title: "ऑफ़लाइन देखने के लिए डाउनलोड करें",
            sec2_text: "अपने पसंदीदा शो आसानी से सेव करें।",
            sec3_title: "हर जगह देखें",
            sec3_text: "अपने फोन, टैबलेट, लैपटॉप और टीवी पर देखें।",
            sec4_title: "बच्चों के लिए प्रोफ़ाइल बनाएं",
            sec4_text: "बच्चों के लिए सुरक्षित प्रोफ़ाइल बनाएं।",
            faq_title: "अक्सर पूछे जाने वाले प्रश्न"
        },

        te: {
            hero_title: "₹149 నుండి పెద్ద సినిమాలు, హిట్ సిరీస్ మరియు మరిన్ని చూడండి.",
            hero_subtitle: "ఈరోజే చేరండి. ఎప్పుడైనా రద్దు చేయండి.",
            hero_cta: "మీ సభ్యత్వాన్ని ప్రారంభించడానికి మీ ఇమెయిల్ నమోదు చేయండి.",
            sec1_title: "మీ టీవీలో ఆనందించండి",
            sec1_text: "స్మార్ట్ టీవీలు, PlayStation, Xbox, Chromecast, Apple TV మరియు మరిన్ని.",
            sec2_title: "ఆఫ్‌లైన్‌లో చూడటానికి డౌన్‌లోడ్ చేయండి",
            sec2_text: "మీ ఇష్టమైన షోలను సులభంగా సేవ్ చేయండి.",
            sec3_title: "ఎక్కడైనా చూడండి",
            sec3_text: "మీ ఫోన్, టాబ్లెట్, ల్యాప్‌టాప్ మరియు టీవీలో చూడండి.",
            sec4_title: "పిల్లల కోసం ప్రొఫైల్స్ సృష్టించండి",
            sec4_text: "పిల్లల కోసం ప్రత్యేక ప్రొఫైల్‌లు రూపొందించండి.",
            faq_title: "తరచుగా అడిగే ప్రశ్నలు"
        },

        bn: {
            hero_title: "₹149 থেকে বড় সিনেমা, হিট সিরিজ এবং আরও দেখুন।",
            hero_subtitle: "আজই যোগ দিন। যেকোনো সময় বাতিল করুন।",
            hero_cta: "আপনার সদস্যতা শুরু করতে ইমেল লিখুন।",
            sec1_title: "আপনার টিভিতে উপভোগ করুন",
            sec1_text: "স্মার্ট টিভি, PlayStation, Xbox, Chromecast, Apple TV এবং আরও।",
            sec2_title: "অফলাইনে দেখার জন্য ডাউনলোড করুন",
            sec2_text: "আপনার পছন্দের শোগুলো সংরক্ষণ করুন।",
            sec3_title: "যেকোনো জায়গায় দেখুন",
            sec3_text: "ফোন, ট্যাবলেট, ল্যাপটপ ও টিভিতে দেখুন।",
            sec4_title: "শিশুদের জন্য প্রোফাইল তৈরি করুন",
            sec4_text: "শিশুদের জন্য আলাদা প্রোফাইল তৈরি করুন।",
            faq_title: "প্রায়শই জিজ্ঞাসিত প্রশ্ন"
        }
        ,
        kn: {
            hero_title: "₹149 ರಿಂದ ದೊಡ್ಡ ಚಲನಚಿತ್ರಗಳು, ಹಿಟ್ ಸರಣಿಗಳು ಮತ್ತು ಇನ್ನಷ್ಟು ಅನುಭವಿಸಿ.",
            hero_subtitle: "ಇದೀಗ ಸೇರುತ್ತಿರಿ. ಯಾವಾಗ ಬೇಕಾದರೂ ರದ್ದುಮಾಡಿ.",
            hero_cta: "ನೋಡಲು ಸಿದ್ಧವೇ? ಸದಸ್ಯತ್ವವನ್ನು ಸೃಷ್ಟಿಸಲು ಅಥವಾ ಮರುಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ.",
            sec1_title: "ನಿಮ್ಮ ಟಿವಿಯಲ್ಲಿ ಆನಂದಿಸಿ",
            sec1_text: "ಸ್ಮಾರ್ಟ್ ಟಿವಿಗಳು, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray ಪ್ಲೇಯರ್ ಮತ್ತು ಇನ್ನಷ್ಟು.",
            sec2_title: "ಆಫ್‌ಲೈನ್‌ಗೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
            sec2_text: "ನಿಮ್ಮ ಇಷ್ಟದ ಶೋಗಳನ್ನು ಸುಲಭವಾಗಿ ಉಳಿಸಿ.",
            sec3_title: "ಎಲ್ಲಿಯೂ ವೀಕ್ಷಿಸಿ",
            sec3_text: "ನಿಮ್ಮ ಫೋನ್, ಟ್ಯಾಬ್ಲೆಟ್, ಲ್ಯಾಪ್‌ಟಾಪ್ ಮತ್ತು ಟಿವಿಯಲ್ಲಿ ಸ್ಟ್ರೀಮ್ ಮಾಡಿ.",
            sec4_title: "ಮಕ್ಕಳಿಗಾಗಿ ಪ್ರೊಫೈಲ್ ರಚಿಸಿ",
            sec4_text: "ಮಕ್ಕಳಿಗಾಗಿ ವಿಶೇಷ ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ರಚಿಸಿ.",
            faq_title: "ಅक्सर ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು"
        }
    };

    function applyTranslations(lang) {
        const translation = translations[lang] || translations.en;

        translatableElements.forEach((element) => {
            const key = element.dataset.i18n;
            if (translation[key]) {
                element.textContent = translation[key];
            }
        });
    }

    function setLanguage(lang) {
        document.documentElement.lang = lang;

        // Sync all language dropdowns
        selects.forEach((select) => {
            select.value = lang;
        });

        applyTranslations(lang);
    }

    // Listen to every language selector
    selects.forEach((select) => {
        select.addEventListener("change", (e) => {
            setLanguage(e.target.value);
        });
    });

    // Set initial language
    const defaultLang = selects.length ? selects[0].value : "en";
    setLanguage(defaultLang);

    // Hero Get Start button: validate email and navigate to login with email prefilled
    const heroEmailInput = document.getElementById('hero-email');
    const getStartedBtn = document.getElementById('get-started-btn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            const email = heroEmailInput ? heroEmailInput.value.trim() : '';
            const emailPattern = /^\S+@\S+\.\S+$/;
            if (!email || !emailPattern.test(email)) {
                alert('Please enter a valid email address.');
                if (heroEmailInput) heroEmailInput.focus();
                return;
            }
            window.location.href = 'login.html?email=' + encodeURIComponent(email);
        });
    }
});