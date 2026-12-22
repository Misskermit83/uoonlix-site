(function () {
  "use strict";

  var WAITLIST_ENDPOINT = "https://iiasaqvsindxswbhhfej.supabase.co/functions/v1/uoonlix-waitlist";
  var LANG_STORAGE_KEY = "uoonlix_lang";

  var COPY = {
    he: {
      dir: "rtl",
      lang: "he",
      toggleLabel: "EN",
      toggleAria: "Switch language to English",
      homeTitle: "UoonLiX | איפה המשתמשים נתקעים, ולמה",
      homeMetaDesc: "UoonLiX: Complex within. Simple for you. שולחים כמה צילומי מסך של תהליך אחד ומקבלים אבחון מדויק של נקודת העצירה והשינוי האחד ששווה לבדוק.",
      pilotTitle: "UoonLiX | שליחת תהליך לפיילוט",
      pilotMetaDesc: "UoonLiX: שלחו לנו תהליך אחד שתקוע (3-5 צילומי מסך, משימה אחת וסימן אחד) וקבלו דוח קצר ומדויק.",

      // Header & Footer
      navAria: "ניווט ראשי",
      footerAria: "קישורי תחתית",
      navCase: "תיק לדוגמה",
      navHow: "איך זה עובד",
      navPilot: "פיילוט",
      navPrivacy: "פרטיות",
      navCta: "לשלוח תהליך",
      footerContactLabel: "שאלה?",
      pBackHome: "לדף הראשי",

      // Hero (index.html)
      heroTitle: "איפה המשתמשים נתקעים, למה, ומה הדבר האחד ששווה לבדוק.",
      heroLeadHtml: 'שולחים ל-<span dir="ltr" class="brand-inline">UoonLiX</span> כמה צילומי מסך של תהליך אחד: הרשמה, הזמנה, קביעת תור. מקבלים אבחון של נקודת העצירה. ואם לא צריך לגעת בכלום, זו התשובה שתקבלו.',
      heroCtaPrimary: "למצוא את ה-X בתיק לדוגמה",
      heroCtaSecondary: "לשלוח תהליך לפיילוט",
      heroTrust: "אבחון ממוקד בלי אינטגרציה, על בסיס ראיות ולא ניחושים. בלי גישה למייל, לנתונים או לקוד.",
      heroVisualAria: "דוגמה מומצאת של קלט ופלט",
      heroVisualFlow: "קלט: 3 מסכי הרשמה. פלט: דוח קצר.",
      heroInventedTag: "דוגמה מומצאת",
      heroMini1Head: "הרשמה",
      heroMini1Email: "מייל",
      heroMini1Pass: "סיסמה",
      heroMini1Btn: "המשך",
      heroMini2Head: "אימות",
      heroMini2Phone: "מספר טלפון",
      heroMini2Btn: "שליחה",
      heroMini3Head: "החשבון מוכן",
      heroMini3Body: "כניסה למוצר",
      heroMini3Btn: "סיום",
      heroReportXKey: "ה-X",
      heroReportXVal: "מסך 2, שדה הטלפון",
      heroReportWhyKey: "למה",
      heroReportWhyVal: "לא כתוב מי יתקשר ולמה",
      heroReportTestKey: "לבדוק",
      heroReportTestVal: 'שורה אחת מעל השדה: "רק לאימות החשבון"',
      heroVisualJump: "נסו לזהות את ה-X בתיק המלא למטה (4 מסכים)",

      // Interactive Sample Case
      caseDisclosure: "תיק מומצא להדגמה. גם המספרים שבו מומצאים.",
      caseIntro: "לקוחה רוצה לקבוע פגישת ייעוץ. ארבעה מסכים, ובאחד מהם היא נעצרת. לחצו על המסך שבו לדעתכם זה קורה.",
      caseSkip: "להראות לי את ה-X",
      caseReset: "לאפס ניחוש",
      caseScreensAria: "ארבעת מסכי התהליך",
      s1Head: "בחירת שירות",
      s1Title: "פגישת ייעוץ",
      s1Meta: "45 דקות",
      s1Cue: "אין אזכור לכרטיס אשראי",
      s1Btn: "בחירת מועד",
      s2Head: "בחירת מועד",
      s2Title: "בחרו יום ושעה",
      s2Slot: "יום שלישי, 10:30",
      s2Cue: "אין אזכור לכרטיס אשראי",
      s2Btn: "המשך",
      s3Head: "פרטים",
      s3NameLabel: "שם",
      s3NameVal: "דנה כהן",
      s3PhoneLabel: "טלפון",
      s3MovedTag: "הוקדם ממסך 4",
      s3MovedText: "לא מחייבים עכשיו. ביטול ללא עלות עד 24 שעות לפני הפגישה",
      s3CardLabel: "מספר כרטיס אשראי",
      s3CardNote: "נדרש כרטיס לשמירת התור",
      s3Btn: "אישור",
      s4Head: "סיום",
      s4Title: "התור נקבע.",
      s4Note: "לא חויבתם. ביטול ללא עלות עד 24 שעות לפני הפגישה",
      s4Status: "אישור נשלח למייל",

      guessTags: {
        "1": "מסך 1",
        "2": "מסך 2",
        "3": "מסך 3",
        "4": "מסך 4"
      },
      guessFeedback: {
        "1": "עוד לא. כאן היא רק בוחרת, בלי להתחייב לכלום.",
        "2": "קרוב. המועד נבחר, והיא עדיין רוצה את הפגישה.",
        "3": "זו הנקודה החשודה. עכשיו בודקים למה.",
        "4": "מי שהגיעה לכאן כבר סיימה. אבל שימו לב מה כתוב במסך הזה."
      },

      l1Name: "גוונים",
      l1Hint: "עברו עם העכבר או לחצו על ממצא כדי לסמן את המיקום המדויק במסכים למעלה.",
      mALoc: "א. מסכים 1 ו-3",
      mAText: "כרטיס אשראי נדרש במסך 3. במסכים 1 ו-2 אין לו שום אזכור.",
      mBLoc: "ב. מסך 3",
      mBText: "ליד שדה הכרטיס לא כתוב אם מחייבים עכשיו, וכמה.",
      mCLoc: "ג. מסכים 3 ו-4",
      mCText: 'תנאי הביטול מופיעים רק במסך 4, אחרי הלחיצה על "אישור".',

      l2Name: "מנגנון",
      l2SymptomKey: "הסימפטום",
      l2SymptomVal: "היא נעצרת ליד שדה הכרטיס.",
      l2TemptKey: "ההסבר המפתה",
      l2TemptVal: '"הטופס ארוך מדי". אבל יש בו רק שלושה שדות.',
      l2HypKey: "ההשערה",
      l2HypVal: "מבקשים ממנה להתחייב לפני שהיא יודעת למה. התשובה קיימת, אבל מופיעה מסך אחד מאוחר מדי.",
      l2DisproveKey: "מה יפריך אותה",
      l2DisproveVal: "אם גם כשהתנאים כתובים ליד השדה אנשים נעצרים באותו מקום, ההשערה שגויה.",

      l3Name: "תנאים",
      l3EnablesKey: "מאפשר",
      l3EnablesVal: "השירות והמועד כבר נבחרו. הביטול באמת ללא עלות.",
      l3BlocksKey: "חוסם",
      l3BlocksVal: 'אין תשובה ל"מחייבים אותי עכשיו?" ברגע שבו היא נשאלת.',
      l3UnknownKey: "לא ידוע",
      l3UnknownVal: "כמה נעצרות כאן בפועל, וכמה מהן קובעות בטלפון במקום.",

      l4Name: "הכרעה",
      l4Prompt: "אותם מסכים. מה אם הראיות היו אחרות?",
      l4TabsAria: "בחירת הכרעה",
      vInterveneLabel: "להתערב",
      vLeaveLabel: "לא להתערב",
      vInsufficientLabel: "אין מספיק ראיות",
      vEvidenceCol: "הראיה הנוספת",
      vReportCol: "הדוח",
      verdicts: {
        intervene: {
          evidence: "חמש נשים קיבלו את המשימה. ארבע נעצרו בשדה הכרטיס ושאלו אם מחייבים עכשיו.",
          reportHtml: '<strong>שינוי אחד לבדיקה:</strong> להקדים את המידע ממסך 4 אל מעל שדה הכרטיס: "לא מחייבים עכשיו. ביטול ללא עלות עד 24 שעות לפני הפגישה". לא נוגעים בשום דבר אחר. <strong>איך נדע:</strong> נותנים את אותה משימה לחמש נשים אחרות ובודקים אם השאלה נעלמה.'
        },
        leave: {
          evidence: "מתוך 40 שהגיעו למסך 3, 37 השלימו. אף אחת לא פנתה לשאול על חיוב.",
          reportHtml: "<strong>משאירים כמו שזה.</strong> הפער קיים, אבל אין סימן שהוא עוצר מישהי. <strong>מתי לחזור לזה:</strong> אם יתחילו להגיע שאלות על חיוב."
        },
        insufficient: {
          evidence: "אין. יש רק את ארבעת המסכים.",
          reportHtml: "<strong>לא מכריעים.</strong> יש פער ויש השערה, ואין סימן שמישהי נעצרה. <strong>מה חסר:</strong> כמה מגיעות למסך 3 וכמה מסיימות, או שלוש נשים שינסו לקבוע תור מולכם."
        }
      },
      caseClosingText: "זה הדוח. עכשיו עם תהליך שלכם?",
      caseClosingBtn: "לשלוח תהליך לפיילוט",

      // How it works (2.4)
      howTitle: "ארבע שאלות, לפי הסדר. לא קופצים לפתרון.",
      how1Name: "גוונים",
      how1BodyHtml: "<strong>מה רואים?</strong> רק פערים שמופיעים במסכים עצמם. לכל פער מצורף המקום המדויק שבו הוא נמצא.",
      how2Name: "מנגנון",
      how2BodyHtml: '<strong>למה זה עוצר?</strong> "הכפתור קטן" הוא סימפטום. אנחנו מחפשים מה חסר למשתמש ברגע ההחלטה, וכותבים את זה כהשערה.',
      how3Name: "תנאים",
      how3BodyHtml: "<strong>במה זה תלוי?</strong> מה עוזר להמשיך, מה חוסם, ומה עדיין לא ידוע.",
      how4Name: "הכרעה",
      how4BodyHtml: "<strong>אז מה עושים?</strong> שינוי אחד לבדיקה, לא לגעת, או אין מספיק ראיות.",

      // Three Possible Answers (2.5)
      answersTitle: "לא כל תהליך צריך תיקון.",
      ans1Title: "להתערב",
      ans1Desc: "יש פער, יש סימן שהוא עוצר אנשים, ויש שינוי אחד שאפשר לבדוק.",
      ans2Title: "לא להתערב",
      ans2Desc: "יש פער, אבל אנשים עוברים אותו. משאירים כמו שזה.",
      ans3Title: "אין מספיק ראיות",
      ans3Desc: "אי אפשר לדעת ממה שנשלח. כותבים בדיוק מה חסר, ולא מנחשים.",

      // Pilot CTA & Waitlist (2.6)
      ctaTitle: "יש לכם תהליך אחד שתקוע?",
      ctaLead: "שלחו 3-5 צילומי מסך, משימה אחת, וסימן אחד שמשהו לא עובד.",
      ctaBtn: "לשלוח תהליך לפיילוט",
      unifiedPrivacy: "החומרים וכתובת המייל משמשים להכנת הדוח ולמענה לפנייה בלבד ואינם נמסרים לצד שלישי. לפני השליחה השתמשו בנתוני דמה או טשטשו שמות, טלפונים ופרטים מזהים.",
      ctaPrivacy: "החומרים וכתובת המייל משמשים להכנת הדוח ולמענה לפנייה בלבד ואינם נמסרים לצד שלישי. לפני השליחה השתמשו בנתוני דמה או טשטשו שמות, טלפונים ופרטים מזהים.",
      mobTabsAria: "בחירת מסך לצפייה",
      mobTab1: "בחירת שירות",
      mobTab2: "מועד",
      mobTab3: "פרטים",
      mobTab4: "סיום",
      mobPrev: "הקודם",
      mobNext: "הבא",
      mobGuessPrompt: function (num) {
        return "הלקוחה נתקעת כאן? בדקו מסך 0" + num;
      },
      mobGuessedWrong: function (num) {
        return "בדקתם את מסך 0" + num + ". נסו מסך אחר";
      },
      mobFoundX: "נמצא ה-X במסך 03. הדוח פתוח למטה",
      wlIntro: "עוד לא? השאירו מייל ונעדכן כשנפתח לכולם.",
      wlEmailLabel: "כתובת אימייל",
      wlNoteLabel: "איזה מוצר או תהליך מעניין אתכם לבדוק?",
      wlNotePlaceholder: "למשל: הרשמה, הזמנה, קביעת תור",
      wlSubmit: "להירשם לעדכונים",
      wlSubmitLoading: "שומר...",
      wlPrivacyHtml: 'כתובת המייל והפרטים משמשים לטיפול בפנייה ולעדכוני <span dir="ltr" class="brand-inline">UoonLiX</span> בלבד ואינם נמסרים לצד שלישי.',
      wlReset: "להשתמש בכתובת אחרת",
      wlConfirmTitle: "נרשמתם לעדכונים.",
      wlConfirmTitleExisting: "הכתובת הזו כבר רשומה.",
      wlConfirmDetail: function (email, note, status) {
        if (status === "already_registered") {
          return note
            ? "עדכנו את ההערה עבור " + email + ". נעדכן כשנפתח לכולם."
            : "הכתובת " + email + " כבר שמורה אצלנו. נעדכן כשנפתח לכולם.";
        }
        return note
          ? "שמרנו את " + email + " עם ההערה שלכם. נעדכן כשנפתח לכולם."
          : "שמרנו את " + email + ". נעדכן כשנפתח לכולם.";
      },

      // Common form tags & errors
      reqTag: "(חובה)",
      optTag: "(רשות)",
      errEmail: "הכתובת לא נראית שלמה. חסר @ או סיומת?",
      errTask: "כדאי לכתוב במשפט אחד מה המשתמש מנסה לעשות.",
      errNetwork: "הפנייה לא נשלחה. מה שכתבתם נשמר כאן, נסו שוב.",

      // Pilot page (pilot.html)
      pHeroTitle: "שלחו לנו תהליך אחד שתקוע.",
      pHeroLead: "תקבלו דוח קצר: איפה הנקודה החשודה, למה היא כנראה עוצרת אנשים, ומה השינוי האחד ששווה לבדוק. או תשובה כנה שלא צריך לגעת בכלום.",
      pHeroAudience: "אבחון ממוקד בלי אינטגרציה, על בסיס ראיות ולא ניחושים. לבעלי אתרים, מוצרים ועסקים שיש להם תהליך שאנשים מתחילים ולא מסיימים.",
      pStepsAria: "איך השליחה עובדת",
      pStep1Title: "כאן בטופס",
      pStep1Desc: "פרטי התהליך, המשימה והסימן שמשהו תקוע.",
      pStep2Title: "במייל חוזר",
      pStep2DescHtml: 'שליחת 3-5 צילומי המסך (או ישירות ל-<bdi dir="ltr">hello@uoonlix.com</bdi>).',
      pSubmitStepNoteHtml: 'שלב 1 (כאן בטופס): פרטי התהליך, המשימה והסימן שמשהו תקוע. שלב 2 (במייל חוזר או ישירות ל-<bdi dir="ltr">hello@uoonlix.com</bdi>): שליחת 3-5 צילומי המסך.',
      pHeroBtn: "לשלוח תהליך",
      pSeeSample: "לראות דוח לדוגמה",
      pEmailLabel: "לאן לשלוח את הדוח?",
      pTaskLabel: "מה המשתמש מנסה לעשות?",
      pTaskPlaceholder: "למשל: לקוחה חדשה קובעת תור",
      pSignalLabel: "מה גורם לכם לחשוב שזה תקוע?",
      pSignalPlaceholder: "למשל: מתקשרים לשאול אם חויבו",
      pLinkLabel: "קישור לתהליך, אם הוא פתוח לכולם",
      pSubmitBtn: "לשלוח תהליך",
      pSubmitLoading: "שולח...",
      pFormPrivacy: "החומרים וכתובת המייל משמשים להכנת הדוח בלבד ואינם נמסרים לצד שלישי. בצילומי המסך השתמשו בנתוני דמה או טשטשו שמות, טלפונים ופרטים מזהים.",
      pSuccessTitle: "קיבלנו. נשאר צעד אחד.",
      pSuccessTextHtml: 'עכשיו עוברים לשלב 2: שלחו 3-5 צילומי מסך מאותה כתובת מייל ל-<bdi dir="ltr">hello@uoonlix.com</bdi> (בנתוני דמה או בטשטוש פרטים מזהים).',
      pSuccessBtn: "לפתוח מייל מוכן",
      pSuccessReset: "לשלוח תהליך נוסף",
      pMailtoSubject: "צילומי מסך לפיילוט UoonLiX",
      pMailtoBody: function (email, task, signal, link) {
        var lines = [
          "היי,",
          "מצורפים 3-5 צילומי מסך לפי הסדר עבור התהליך ששלחתי בפיילוט:",
          "",
          "משימה: " + task
        ];
        if (signal) lines.push("סימן: " + signal);
        if (link) lines.push("קישור: " + link);
        lines.push("מייל לתשובה: " + email);
        return lines.join("\n");
      },

      pExchangeTitle: "מה שולחים, מה מקבלים.",
      pSendHead: "מה שולחים",
      pSend1: "3-5 צילומי מסך, לפי הסדר",
      pSend2: 'משימה אחת. למשל: "לקוחה חדשה קובעת תור"',
      pSend3: 'סימן אחד שמשהו תקוע. למשל: "מתקשרים לשאול אם חויבו"',
      pGetHead: "מה מקבלים",
      pGet1: "הפערים שרואים במסכים, עם מיקום מדויק",
      pGet2: "השערה אחת: למה זה עוצר, ומה יפריך אותה",
      pGet3: "מה עוזר, מה חוסם ומה עוד לא ידוע",
      pGet4: "הכרעה: שינוי אחד לבדיקה, לא לגעת, או אין מספיק ראיות",

      pPrivacyTitle: "פרטיות ואמון.",
      qa1Q: "למה תצטרכו גישה?",
      qa1A: "לכלום. לא למייל, לא לבסיס הנתונים ולא לקוד. רק צילומי המסך והתיאור שתשלחו.",
      qa2Q: "ומה עם פרטים של לקוחות?",
      qa2A: "לפני השליחה השתמשו בנתוני דמה או טשטשו שמות, טלפונים ופרטים מזהים.",
      qa3Q: "מה תעשו עם הצילומים?",
      qa3A: "החומרים וכתובת המייל משמשים להכנת הדוח ולמענה לפנייה בלבד ואינם נמסרים לצד שלישי. לפני השליחה השתמשו בנתוני דמה או טשטשו שמות, טלפונים ופרטים מזהים.",
      qa4Q: "ואם אין לי סימן שמשהו תקוע?",
      qa4A: 'אפשר לשלוח. סביר שהתשובה תהיה "אין מספיק ראיות", עם פירוט של מה כדאי לבדוק קודם.',
      qa5Q: "אתם מבטיחים שיפור?",
      qa5A: "לא. אנחנו נותנים השערה מנומקת ודרך לבדוק אותה."
    },

    en: {
      dir: "ltr",
      lang: "en",
      toggleLabel: "עברית",
      toggleAria: "החלפת שפה לעברית",
      homeTitle: "UoonLiX | Where users get stuck, and why",
      homeMetaDesc: "UoonLiX: Complex within. Simple for you. Send a few screenshots of one flow and get a diagnosis of the sticking point and the one thing worth testing.",
      pilotTitle: "UoonLiX | Send a flow to the pilot",
      pilotMetaDesc: "UoonLiX: Send us one flow that is stuck (3-5 screenshots, one task, one sign) and get a short diagnostic report. No access to your email, data or code.",

      // Header & Footer
      navAria: "Primary navigation",
      footerAria: "Footer links",
      navCase: "Sample case",
      navHow: "How it works",
      navPilot: "Pilot",
      navPrivacy: "Privacy",
      navCta: "Send a flow",
      footerContactLabel: "Question?",
      pBackHome: "Back to home",

      // Hero (index.html)
      heroTitle: "Where users get stuck, why, and the one thing worth testing.",
      heroLeadHtml: 'Send <span dir="ltr" class="brand-inline">UoonLiX</span> a few screenshots of one flow: a signup, an order, a booking. Get a diagnosis of the sticking point. If nothing needs to change, that is the answer you get.',
      heroCtaPrimary: "Find the X in a sample case",
      heroCtaSecondary: "Send a flow to the pilot",
      heroTrust: "Focused diagnosis with zero integration, based on evidence instead of guesses. No access to your email, data or code.",
      heroVisualAria: "Invented example of input and output",
      heroVisualFlow: "Input: 3 signup screens. Output: short report.",
      heroInventedTag: "Invented example",
      heroMini1Head: "Sign up",
      heroMini1Email: "Email",
      heroMini1Pass: "Password",
      heroMini1Btn: "Continue",
      heroMini2Head: "Verify",
      heroMini2Phone: "Phone number",
      heroMini2Btn: "Submit",
      heroMini3Head: "Account ready",
      heroMini3Body: "Enter product",
      heroMini3Btn: "Done",
      heroReportXKey: "The X",
      heroReportXVal: "Screen 2, the phone field",
      heroReportWhyKey: "Why",
      heroReportWhyVal: "It does not say who will call, or why",
      heroReportTestKey: "To test",
      heroReportTestVal: 'One line above the field: "Only to verify your account"',
      heroVisualJump: "Try finding the X in the full 4-screen case below",

      // Interactive Sample Case
      caseDisclosure: "An invented case for demonstration. Its numbers are invented too.",
      caseIntro: "A customer wants to book a consultation. Four screens, and she stops at one of them. Click the screen where you think it happens.",
      caseSkip: "Show me the X",
      caseReset: "Reset guess",
      caseScreensAria: "The four screens of the flow",
      s1Head: "Choose service",
      s1Title: "Consultation",
      s1Meta: "45 minutes",
      s1Cue: "No mention of a card",
      s1Btn: "Choose a time",
      s2Head: "Choose time",
      s2Title: "Pick a day and time",
      s2Slot: "Tuesday, 10:30",
      s2Cue: "No mention of a card",
      s2Btn: "Continue",
      s3Head: "Details",
      s3NameLabel: "Name",
      s3NameVal: "Dana Cohen",
      s3PhoneLabel: "Phone",
      s3MovedTag: "Moved from screen 4",
      s3MovedText: "You will not be charged now. Free cancellation up to 24 hours before",
      s3CardLabel: "Card number",
      s3CardNote: "A card is required to hold your slot",
      s3Btn: "Confirm",
      s4Head: "Done",
      s4Title: "You are booked.",
      s4Note: "You have not been charged. Free cancellation up to 24 hours before",
      s4Status: "Confirmation sent by email",

      guessTags: {
        "1": "Screen 1",
        "2": "Screen 2",
        "3": "Screen 3",
        "4": "Screen 4"
      },
      guessFeedback: {
        "1": "Not yet. Here she is only choosing, with nothing at stake.",
        "2": "Close. She has a time and still wants the meeting.",
        "3": "This is the suspected point. Now let us check why.",
        "4": "Anyone here has already finished. But look at what this screen says."
      },

      l1Name: "Mismatches",
      l1Hint: "Hover, focus or click a finding to highlight its exact spot on the screens above.",
      mALoc: "a. Screens 1 & 3",
      mAText: "Screen 3 requires a card. Screens 1 and 2 never mention it.",
      mBLoc: "b. Screen 3",
      mBText: "Nothing by the card field says whether she is charged now, or how much.",
      mCLoc: "c. Screens 3 & 4",
      mCText: 'Cancellation terms appear only on screen 4, after she clicks "Confirm".',

      l2Name: "Mechanism",
      l2SymptomKey: "Symptom",
      l2SymptomVal: "She stops at the card field.",
      l2TemptKey: "The tempting explanation",
      l2TemptVal: '"The form is too long". It has only three fields.',
      l2HypKey: "Hypothesis",
      l2HypVal: "She is asked to commit before she knows to what. The answer exists, one screen too late.",
      l2DisproveKey: "What would disprove it",
      l2DisproveVal: "If people still stop there with the terms beside the field, the hypothesis is wrong.",

      l3Name: "Conditions",
      l3EnablesKey: "Enables",
      l3EnablesVal: "Service and time are already chosen. Cancellation really is free.",
      l3BlocksKey: "Blocks",
      l3BlocksVal: 'No answer to "am I being charged now?" when the question comes up.',
      l3UnknownKey: "Unknown",
      l3UnknownVal: "How many actually stop here, and how many call to book instead.",

      l4Name: "Verdict",
      l4Prompt: "Same screens. What if the evidence were different?",
      l4TabsAria: "Choose verdict",
      vInterveneLabel: "Intervene",
      vLeaveLabel: "Leave it alone",
      vInsufficientLabel: "Not enough evidence",
      vEvidenceCol: "Added evidence",
      vReportCol: "Report",
      verdicts: {
        intervene: {
          evidence: "Five women were given the task. Four stopped at the card field and asked if they were being charged.",
          reportHtml: '<strong>One change to test:</strong> move the information from screen 4 up, above the card field: "You will not be charged now. Free cancellation up to 24 hours before". Touch nothing else. <strong>How we will know:</strong> give five other women the same task and see if the question is gone.'
        },
        leave: {
          evidence: "Of 40 who reached screen 3, 37 finished. Nobody asked about charges.",
          reportHtml: "<strong>Leave it as it is.</strong> The gap is real, but nothing shows it stops anyone. <strong>When to revisit:</strong> if questions about charges start coming in."
        },
        insufficient: {
          evidence: "None. Only the four screens.",
          reportHtml: "<strong>No verdict.</strong> There is a gap and a hypothesis, but no sign that anyone stopped. <strong>What is missing:</strong> how many reach screen 3 and how many finish, or three women trying to book while you watch."
        }
      },
      caseClosingText: "That is the report. Ready to try it with your own flow?",
      caseClosingBtn: "Send a flow to the pilot",

      // How it works (2.4)
      howTitle: "Four questions, in order. No jumping to the fix.",
      how1Name: "Mismatches",
      how1BodyHtml: "<strong>What is visible?</strong> Only gaps that appear on the screens themselves, each tied to its exact location.",
      how2Name: "Mechanism",
      how2BodyHtml: '<strong>Why does it stop people?</strong> "The button is small" is a symptom. We look for what the user is missing at the moment of decision, and state it as a hypothesis.',
      how3Name: "Conditions",
      how3BodyHtml: "<strong>What does it depend on?</strong> What helps, what blocks, and what is still unknown.",
      how4Name: "Verdict",
      how4BodyHtml: "<strong>So what now?</strong> One change to test, leave it alone, or not enough evidence.",

      // Three Possible Answers (2.5)
      answersTitle: "Not every flow needs a fix.",
      ans1Title: "Intervene",
      ans1Desc: "There is a gap, a sign that it stops people, and one change you can test.",
      ans2Title: "Leave it alone",
      ans2Desc: "There is a gap, but people get past it. Leave it as it is.",
      ans3Title: "Not enough evidence",
      ans3Desc: "What was sent cannot settle it. We say exactly what is missing, and do not guess.",

      // Pilot CTA & Waitlist (2.6)
      ctaTitle: "Got one flow that is stuck?",
      ctaLead: "Send 3-5 screenshots, one task, and one sign that something is off.",
      ctaBtn: "Send a flow to the pilot",
      unifiedPrivacy: "Your materials and email address are used solely to prepare your report and reply to your request, and are never shared with third parties. Before sending, use dummy data or blur names, phone numbers, and identifying details.",
      ctaPrivacy: "Your materials and email address are used solely to prepare your report and reply to your request, and are never shared with third parties. Before sending, use dummy data or blur names, phone numbers, and identifying details.",
      mobTabsAria: "Select screen to inspect",
      mobTab1: "Service",
      mobTab2: "Time",
      mobTab3: "Details",
      mobTab4: "Done",
      mobPrev: "Prev",
      mobNext: "Next",
      mobGuessPrompt: function (num) {
        return "Does she stop here? Check Screen 0" + num;
      },
      mobGuessedWrong: function (num) {
        return "Checked Screen 0" + num + ". Try another screen";
      },
      mobFoundX: "X found on Screen 03. Report is open below",
      wlIntro: "Not yet? Leave your email and we will tell you when it opens to everyone.",
      wlEmailLabel: "Email address",
      wlNoteLabel: "What product or flow would you test first?",
      wlNotePlaceholder: "For example: signup, checkout, booking",
      wlSubmit: "Join updates",
      wlSubmitLoading: "Saving...",
      wlPrivacyHtml: 'Your email and details are used only to handle your request and share <span dir="ltr" class="brand-inline">UoonLiX</span> updates, and are never shared with third parties.',
      wlReset: "Use another email",
      wlConfirmTitle: "You are on the list.",
      wlConfirmTitleExisting: "You are already on the list.",
      wlConfirmDetail: function (email, note, status) {
        if (status === "already_registered") {
          return note
            ? "Updated your note for " + email + ". We will reach out when it opens to everyone."
            : "We already have " + email + " saved. We will reach out when it opens to everyone.";
        }
        return note
          ? "Saved " + email + " with your note. We will reach out when it opens to everyone."
          : "Saved " + email + ". We will reach out when it opens to everyone.";
      },

      // Common form tags & errors
      reqTag: "(required)",
      optTag: "(optional)",
      errEmail: "This address looks incomplete. Is the @ or the ending missing?",
      errTask: "Please add one line on what the user is trying to do.",
      errNetwork: "Your request was not sent. Your text is still here, please try again.",

      // Pilot page (pilot.html)
      pHeroTitle: "Send us one flow that is stuck.",
      pHeroLead: "You get a short report: the suspected sticking point, why it probably stops people, and the one change worth testing. Or an honest answer that nothing needs to change.",
      pHeroAudience: "Focused diagnosis with zero integration, based on evidence instead of guesses. For owners of sites, products and businesses with a flow people start and do not finish.",
      pStepsAria: "How submission works",
      pStep1Title: "This form",
      pStep1Desc: "Your flow, task, and the signal something is stuck.",
      pStep2Title: "By reply email",
      pStep2DescHtml: 'Send the 3-5 screenshots (or directly to <bdi dir="ltr">hello@uoonlix.com</bdi>).',
      pSubmitStepNoteHtml: 'Step 1 (this form): your flow, task, and the signal something is stuck. Step 2 (by reply email or directly to <bdi dir="ltr">hello@uoonlix.com</bdi>): send the 3-5 screenshots.',
      pHeroBtn: "Send a flow",
      pSeeSample: "See a sample report",
      pEmailLabel: "Where should we send the report?",
      pTaskLabel: "What is the user trying to do?",
      pTaskPlaceholder: "For example: a new customer books a slot",
      pSignalLabel: "What makes you think it is stuck?",
      pSignalPlaceholder: "For example: people call to ask if they were charged",
      pLinkLabel: "Link to the flow, if it is public",
      pSubmitBtn: "Send a flow",
      pSubmitLoading: "Sending...",
      pFormPrivacy: "Your email and materials are used only to prepare your report and are never shared with third parties. In screenshots, use dummy data or blur names, phone numbers and identifying details.",
      pSuccessTitle: "Got it. One step left.",
      pSuccessTextHtml: 'Now for Step 2: email 3-5 screenshots from the same address to <bdi dir="ltr">hello@uoonlix.com</bdi> (using dummy data or blurred identifying details).',
      pSuccessBtn: "Open a ready-made email",
      pSuccessReset: "Send another flow",
      pMailtoSubject: "Screenshots for UoonLiX pilot",
      pMailtoBody: function (email, task, signal, link) {
        var lines = [
          "Hi,",
          "Attached are 3-5 screenshots in order for the flow I submitted to the pilot:",
          "",
          "Task: " + task
        ];
        if (signal) lines.push("Signal: " + signal);
        if (link) lines.push("Link: " + link);
        lines.push("Reply email: " + email);
        return lines.join("\n");
      },

      pExchangeTitle: "What you send, what you get.",
      pSendHead: "What you send",
      pSend1: "3-5 screenshots, in order",
      pSend2: 'One task. For example: "a new customer books a slot"',
      pSend3: 'One sign that it is stuck. For example: "people call to ask if they were charged"',
      pGetHead: "What you get",
      pGet1: "The gaps visible on the screens, with exact locations",
      pGet2: "One hypothesis: why it stops people, and what would disprove it",
      pGet3: "What helps, what blocks, what is still unknown",
      pGet4: "A verdict: one change to test, leave it alone, or not enough evidence",

      pPrivacyTitle: "Privacy and trust.",
      qa1Q: "What access do you need?",
      qa1A: "None. Not your email, your database or your code. Only the screenshots and description you send.",
      qa2Q: "What about customer details?",
      qa2A: "Before sending, use dummy data or blur names, phone numbers, and identifying details.",
      qa3Q: "What happens to my screenshots?",
      qa3A: "Your materials and email address are used solely to prepare your report and reply to your request, and are never shared with third parties. Before sending, use dummy data or blur names, phone numbers, and identifying details.",
      qa4Q: "What if I have no sign it is stuck?",
      qa4A: 'You can still send it. The likely answer is "not enough evidence", with what to check first.',
      qa5Q: "Do you promise results?",
      qa5A: "No. You get a reasoned hypothesis and a way to test it."
    }
  };

  var pageType = document.body.getAttribute("data-page") || "home";
  var currentLang = "he";

  // Interactive case state
  var caseState = {
    mobileScreen: "1",
    guessedScreen: null,
    revealed: false,
    verdict: "intervene",
    pinnedFinding: null,
    hoverFinding: null
  };

  // Form states so language switching preserves messages cleanly
  var wlState = {
    errorKey: null,
    submission: null,
    isSubmitting: false
  };

  var pilotState = {
    errorKey: null,
    submission: null,
    isSubmitting: false
  };

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  }

  function getInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get("lang");
      if (qLang === "en" || qLang === "he") {
        localStorage.setItem(LANG_STORAGE_KEY, qLang);
        return qLang;
      }
      var saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "he") {
        return saved;
      }
    } catch (_e) {
      // Ignore storage failures in private browsing
    }
    return "he";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_e) {
      // Ignore storage failures
    }
  }

  function applyLanguage(lang) {
    if (lang !== "he" && lang !== "en") lang = "he";
    currentLang = lang;
    saveLang(lang);

    var dict = COPY[lang];
    document.documentElement.lang = dict.lang;
    document.documentElement.dir = dict.dir;

    document.title = pageType === "pilot" ? dict.pilotTitle : dict.homeTitle;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", pageType === "pilot" ? dict.pilotMetaDesc : dict.homeMetaDesc);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (typeof dict[key] === "string") {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (typeof dict[key] === "string") {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (typeof dict[key] === "string") {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (typeof dict[key] === "string") {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.textContent = dict.toggleLabel;
      btn.setAttribute("aria-label", dict.toggleAria);
    });

    // Re-render dynamic states in the newly selected language
    if (pageType === "home") {
      renderCaseUI();
      renderWaitlistState();
    } else if (pageType === "pilot") {
      renderPilotState();
    }
  }

  // ============================================================
  // INTERACTIVE CASE STUDY (index.html)
  // ============================================================
  var screenCards = Array.prototype.slice.call(document.querySelectorAll(".case-screen-card"));
  var mobTabs = Array.prototype.slice.call(document.querySelectorAll("[data-mob-tab]"));
  var mobTabXDot = document.getElementById("mob-tab-x-dot");
  var mobGuessBtn = document.getElementById("case-mob-guess-btn");
  var mobPrevBtn = document.getElementById("case-mob-prev");
  var mobNextBtn = document.getElementById("case-mob-next");
  var mobCounterEl = document.getElementById("case-mob-counter");
  var skipBtn = document.getElementById("case-skip-btn");
  var guessFeedbackEl = document.getElementById("guess-feedback");
  var guessTagEl = document.getElementById("guess-screen-tag");
  var guessTextEl = document.getElementById("guess-feedback-text");
  var layersPanelEl = document.getElementById("layers-panel");
  var s3XMark = document.getElementById("s3-x-mark");
  var s3ReassuranceSlot = document.getElementById("s3-reassurance-slot");
  var s4DoneNote = document.getElementById("s4-done-note");
  var pathSeg12 = document.getElementById("path-seg-12");
  var pathSeg23 = document.getElementById("path-seg-23");
  var pathSeg34 = document.getElementById("path-seg-34");
  var pathNode1 = document.getElementById("path-node-1");
  var pathNode2 = document.getElementById("path-node-2");
  var pathNode3 = document.getElementById("path-node-3");
  var pathNode4 = document.getElementById("path-node-4");
  var pathXGroup = document.getElementById("path-x-group");
  var mismatchBtns = Array.prototype.slice.call(document.querySelectorAll(".mismatch-btn"));
  var verdictTabs = Array.prototype.slice.call(document.querySelectorAll(".verdict-tab"));
  var verdictPanel = document.getElementById("verdict-panel");
  var verdictEvidenceEl = document.getElementById("verdict-evidence");
  var verdictReportEl = document.getElementById("verdict-report");

  function setSegClass(el, mode) {
    if (!el) return;
    el.classList.remove("is-muted", "is-dashed", "is-broken");
    if (mode) el.classList.add(mode);
  }

  function setNodeMuted(el, muted) {
    if (!el) return;
    el.classList.toggle("is-muted", !!muted);
  }

  function renderMismatchHighlight() {
    var activeFinding = caseState.hoverFinding || caseState.pinnedFinding;
    document.querySelectorAll("[data-mismatch]").forEach(function (target) {
      var list = (target.getAttribute("data-mismatch") || "").split(/\s+/);
      var hit = activeFinding ? list.indexOf(activeFinding) !== -1 : false;
      target.classList.toggle("is-mismatch-hit", hit);
    });

    mismatchBtns.forEach(function (btn) {
      var id = btn.getAttribute("data-finding");
      var isPinned = caseState.pinnedFinding === id;
      var isActive = activeFinding === id;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isPinned ? "true" : "false");
    });
  }

  function renderCaseUI() {
    if (!screenCards.length) return;
    var dict = COPY[currentLang];

    // Update screen cards selected / X / mobile-active state
    screenCards.forEach(function (card) {
      var num = card.getAttribute("data-screen");
      var isSelected = caseState.guessedScreen === num;
      var isMobActive = caseState.mobileScreen === num;
      card.classList.toggle("is-selected", isSelected);
      card.classList.toggle("is-mobile-active", isMobActive);
      card.classList.toggle("is-x-screen", caseState.revealed && num === "3");
      card.setAttribute("aria-pressed", isSelected ? "true" : "false");
    });

    // Update mobile 4-step tabs & controls
    var mobIdx = parseInt(caseState.mobileScreen, 10) || 1;
    mobTabs.forEach(function (tab) {
      var num = tab.getAttribute("data-mob-tab");
      var active = caseState.mobileScreen === num;
      tab.classList.toggle("is-active", active);
      tab.classList.toggle("is-guessed", caseState.guessedScreen === num);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (mobTabXDot) {
      mobTabXDot.classList.toggle("is-visible", caseState.revealed && caseState.verdict === "intervene");
    }
    if (mobCounterEl) {
      mobCounterEl.textContent = "0" + mobIdx + " / 04";
    }
    if (mobPrevBtn) {
      mobPrevBtn.disabled = mobIdx <= 1;
    }
    if (mobNextBtn) {
      mobNextBtn.disabled = mobIdx >= 4;
    }
    if (mobGuessBtn) {
      if (caseState.revealed && caseState.mobileScreen === "3") {
        mobGuessBtn.textContent = dict.mobFoundX;
        mobGuessBtn.classList.add("is-found");
      } else if (caseState.guessedScreen === caseState.mobileScreen && caseState.mobileScreen !== "3") {
        mobGuessBtn.textContent = dict.mobGuessedWrong(caseState.mobileScreen);
        mobGuessBtn.classList.remove("is-found");
      } else {
        mobGuessBtn.textContent = dict.mobGuessPrompt(caseState.mobileScreen);
        mobGuessBtn.classList.remove("is-found");
      }
    }

    // Update skip / reset button label
    if (skipBtn) {
      skipBtn.textContent = caseState.revealed ? dict.caseReset : dict.caseSkip;
    }

    // Update guess feedback bar
    if (guessFeedbackEl && guessTagEl && guessTextEl) {
      if (caseState.guessedScreen) {
        guessTagEl.textContent = dict.guessTags[caseState.guessedScreen] || "";
        guessTextEl.textContent = dict.guessFeedback[caseState.guessedScreen] || "";
        guessFeedbackEl.hidden = false;
      } else {
        guessFeedbackEl.hidden = true;
      }
    }

    // Update layers visibility
    if (layersPanelEl) {
      layersPanelEl.hidden = !caseState.revealed;
    }

    // Update path bar, Screen 3 X mark, and Screen 4 -> Screen 3 moved reassurance line
    if (!caseState.revealed) {
      setSegClass(pathSeg12, "is-muted");
      setSegClass(pathSeg23, "is-muted");
      setSegClass(pathSeg34, "is-muted");
      setNodeMuted(pathNode1, true);
      setNodeMuted(pathNode2, true);
      setNodeMuted(pathNode3, true);
      setNodeMuted(pathNode4, true);
      if (pathXGroup) pathXGroup.classList.remove("is-visible");
      if (s3XMark) s3XMark.classList.remove("is-visible");
      if (s3ReassuranceSlot) s3ReassuranceSlot.classList.remove("is-moved");
      if (s4DoneNote) s4DoneNote.classList.remove("is-relocated");
    } else {
      var v = caseState.verdict;
      setNodeMuted(pathNode1, false);
      setNodeMuted(pathNode2, false);
      setNodeMuted(pathNode3, false);

      if (v === "intervene") {
        // Warm X marks where users stop on Screen 3; reassurance line moves from Screen 4 onto Screen 3 above card field; path reconnects!
        setSegClass(pathSeg12, null);
        setSegClass(pathSeg23, null);
        setSegClass(pathSeg34, null);
        setNodeMuted(pathNode4, false);
        if (pathXGroup) pathXGroup.classList.add("is-visible");
        if (s3XMark) s3XMark.classList.add("is-visible");
        if (s3ReassuranceSlot) s3ReassuranceSlot.classList.add("is-moved");
        if (s4DoneNote) s4DoneNote.classList.add("is-relocated");
      } else if (v === "leave") {
        // Continuous turquoise line straight through; no warm X; line stays on Screen 4
        setSegClass(pathSeg12, null);
        setSegClass(pathSeg23, null);
        setSegClass(pathSeg34, null);
        setNodeMuted(pathNode4, false);
        if (pathXGroup) pathXGroup.classList.remove("is-visible");
        if (s3XMark) s3XMark.classList.remove("is-visible");
        if (s3ReassuranceSlot) s3ReassuranceSlot.classList.remove("is-moved");
        if (s4DoneNote) s4DoneNote.classList.remove("is-relocated");
      } else {
        // Not enough evidence: dashed turquoise line from 3 -> 4; no warm X; line stays on Screen 4
        setSegClass(pathSeg12, null);
        setSegClass(pathSeg23, null);
        setSegClass(pathSeg34, "is-dashed");
        setNodeMuted(pathNode4, true);
        if (pathXGroup) pathXGroup.classList.remove("is-visible");
        if (s3XMark) s3XMark.classList.remove("is-visible");
        if (s3ReassuranceSlot) s3ReassuranceSlot.classList.remove("is-moved");
        if (s4DoneNote) s4DoneNote.classList.remove("is-relocated");
      }
    }

    // Update Verdict Tabs & Panel
    verdictTabs.forEach(function (tab) {
      var id = tab.getAttribute("data-verdict");
      var selected = caseState.verdict === id;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.setAttribute("tabindex", selected ? "0" : "-1");
      if (selected && verdictPanel) {
        verdictPanel.setAttribute("aria-labelledby", tab.id);
      }
    });

    if (verdictEvidenceEl && verdictReportEl && dict.verdicts[caseState.verdict]) {
      verdictEvidenceEl.textContent = dict.verdicts[caseState.verdict].evidence;
      verdictReportEl.innerHTML = dict.verdicts[caseState.verdict].reportHtml;
    }

    renderMismatchHighlight();
  }

  function initCaseStudy() {
    if (!screenCards.length) return;

    screenCards.forEach(function (card, idx) {
      card.addEventListener("click", function () {
        var num = card.getAttribute("data-screen");
        caseState.mobileScreen = num;
        caseState.guessedScreen = num;
        if (num === "3") {
          caseState.revealed = true;
        }
        renderCaseUI();
      });

      card.addEventListener("keydown", function (ev) {
        var isRtl = document.documentElement.dir === "rtl";
        var nextIdx = null;
        if (ev.key === "ArrowRight") {
          nextIdx = isRtl ? idx - 1 : idx + 1;
        } else if (ev.key === "ArrowLeft") {
          nextIdx = isRtl ? idx + 1 : idx - 1;
        } else if (ev.key === "Home") {
          nextIdx = 0;
        } else if (ev.key === "End") {
          nextIdx = screenCards.length - 1;
        }
        if (nextIdx !== null && nextIdx >= 0 && nextIdx < screenCards.length) {
          ev.preventDefault();
          screenCards[nextIdx].focus();
        }
      });
    });

    if (skipBtn) {
      skipBtn.addEventListener("click", function () {
        if (caseState.revealed) {
          caseState.mobileScreen = "1";
          caseState.guessedScreen = null;
          caseState.revealed = false;
          caseState.pinnedFinding = null;
          caseState.hoverFinding = null;
          caseState.verdict = "intervene";
        } else {
          caseState.mobileScreen = "3";
          caseState.guessedScreen = "3";
          caseState.revealed = true;
          caseState.verdict = "intervene";
        }
        renderCaseUI();
      });
    }

    mismatchBtns.forEach(function (btn) {
      var id = btn.getAttribute("data-finding");
      btn.addEventListener("mouseenter", function () {
        caseState.hoverFinding = id;
        renderMismatchHighlight();
      });
      btn.addEventListener("mouseleave", function () {
        if (caseState.hoverFinding === id) {
          caseState.hoverFinding = null;
          renderMismatchHighlight();
        }
      });
      btn.addEventListener("focus", function () {
        caseState.hoverFinding = id;
        renderMismatchHighlight();
      });
      btn.addEventListener("blur", function () {
        if (caseState.hoverFinding === id) {
          caseState.hoverFinding = null;
          renderMismatchHighlight();
        }
      });
      btn.addEventListener("click", function () {
        caseState.pinnedFinding = caseState.pinnedFinding === id ? null : id;
        if (caseState.pinnedFinding) {
          var targetMap = { a: "1", b: "3", c: "3" };
          if (targetMap[id]) {
            caseState.mobileScreen = targetMap[id];
            renderCaseUI();
            return;
          }
        }
        renderMismatchHighlight();
      });
    });

    // Mobile 4-step tab bar + Guess + Prev/Next listeners
    mobTabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        caseState.mobileScreen = tab.getAttribute("data-mob-tab");
        renderCaseUI();
      });
      tab.addEventListener("keydown", function (ev) {
        var isRtl = document.documentElement.dir === "rtl";
        var nextIdx = null;
        if (ev.key === "ArrowRight") {
          nextIdx = isRtl ? idx - 1 : idx + 1;
        } else if (ev.key === "ArrowLeft") {
          nextIdx = isRtl ? idx + 1 : idx - 1;
        }
        if (nextIdx !== null && nextIdx >= 0 && nextIdx < mobTabs.length) {
          ev.preventDefault();
          mobTabs[nextIdx].focus();
          caseState.mobileScreen = mobTabs[nextIdx].getAttribute("data-mob-tab");
          renderCaseUI();
        }
      });
    });

    if (mobGuessBtn) {
      mobGuessBtn.addEventListener("click", function () {
        var num = caseState.mobileScreen;
        caseState.guessedScreen = num;
        if (num === "3") {
          caseState.revealed = true;
        }
        renderCaseUI();
      });
    }

    if (mobPrevBtn) {
      mobPrevBtn.addEventListener("click", function () {
        var n = parseInt(caseState.mobileScreen, 10) || 1;
        if (n > 1) {
          caseState.mobileScreen = String(n - 1);
          renderCaseUI();
        }
      });
    }

    if (mobNextBtn) {
      mobNextBtn.addEventListener("click", function () {
        var n = parseInt(caseState.mobileScreen, 10) || 1;
        if (n < 4) {
          caseState.mobileScreen = String(n + 1);
          renderCaseUI();
        }
      });
    }

    verdictTabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        caseState.verdict = tab.getAttribute("data-verdict");
        if (caseState.verdict === "intervene") {
          caseState.mobileScreen = "3";
        }
        renderCaseUI();
      });

      tab.addEventListener("keydown", function (ev) {
        var isRtl = document.documentElement.dir === "rtl";
        var nextIdx = null;
        if (ev.key === "ArrowRight") {
          nextIdx = isRtl ? idx - 1 : idx + 1;
        } else if (ev.key === "ArrowLeft") {
          nextIdx = isRtl ? idx + 1 : idx - 1;
        } else if (ev.key === "Home") {
          nextIdx = 0;
        } else if (ev.key === "End") {
          nextIdx = verdictTabs.length - 1;
        }
        if (nextIdx !== null) {
          ev.preventDefault();
          var wrapped = (nextIdx + verdictTabs.length) % verdictTabs.length;
          verdictTabs[wrapped].focus();
          caseState.verdict = verdictTabs[wrapped].getAttribute("data-verdict");
          renderCaseUI();
        }
      });
    });
  }

  // ============================================================
  // WAITLIST FORM (index.html fallback)
  // ============================================================
  var wlForm = document.getElementById("waitlist-form");
  var wlEmail = document.getElementById("wl-email");
  var wlNote = document.getElementById("wl-note");
  var wlHp = document.getElementById("wl-website");
  var wlError = document.getElementById("wl-error");
  var wlSubmit = document.getElementById("wl-submit");
  var wlConfirm = document.getElementById("wl-confirm");
  var wlConfirmTitle = document.getElementById("wl-confirm-title");
  var wlConfirmDetail = document.getElementById("wl-confirm-detail");
  var wlConfirmReset = document.getElementById("wl-confirm-reset");

  function renderWaitlistState() {
    if (!wlForm) return;
    var dict = COPY[currentLang];

    if (wlSubmit) {
      wlSubmit.disabled = wlState.isSubmitting;
      wlSubmit.textContent = wlState.isSubmitting ? dict.wlSubmitLoading : dict.wlSubmit;
    }

    if (wlError) {
      if (wlState.errorKey && dict[wlState.errorKey]) {
        wlError.textContent = dict[wlState.errorKey];
        wlError.hidden = false;
      } else {
        wlError.textContent = "";
        wlError.hidden = true;
      }
    }

    if (wlConfirm && wlConfirmTitle && wlConfirmDetail) {
      if (wlState.submission) {
        wlConfirmTitle.textContent =
          wlState.submission.status === "already_registered"
            ? dict.wlConfirmTitleExisting
            : dict.wlConfirmTitle;
        wlConfirmDetail.textContent = dict.wlConfirmDetail(
          wlState.submission.email,
          wlState.submission.note,
          wlState.submission.status
        );
        wlForm.hidden = true;
        wlConfirm.hidden = false;
      } else {
        wlForm.hidden = false;
        wlConfirm.hidden = true;
      }
    }
  }

  function initWaitlistForm() {
    if (!wlForm || !wlEmail) return;

    wlEmail.addEventListener("input", function () {
      if (wlState.errorKey) {
        wlState.errorKey = null;
        renderWaitlistState();
      }
    });

    wlForm.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      if (wlState.isSubmitting) return;

      var email = wlEmail.value.trim();
      var note = wlNote ? wlNote.value.trim() : "";

      if (!email || !isValidEmail(email)) {
        wlState.errorKey = "errEmail";
        renderWaitlistState();
        wlEmail.focus();
        return;
      }

      wlState.errorKey = null;
      wlState.isSubmitting = true;
      renderWaitlistState();

      try {
        var resp = await fetch(WAITLIST_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email,
            note: note,
            lang: currentLang,
            source: window.location.origin || "preview",
            website: wlHp ? wlHp.value : ""
          })
        });

        var data = await resp.json().catch(function () {
          return { ok: false };
        });

        if (!resp.ok || !data.ok) {
          wlState.errorKey = data.error === "invalid_email" ? "errEmail" : "errNetwork";
          return;
        }

        wlState.submission = {
          email: email,
          note: note,
          status: data.status || "registered"
        };
      } catch (_err) {
        wlState.errorKey = "errNetwork";
      } finally {
        wlState.isSubmitting = false;
        renderWaitlistState();
      }
    });

    if (wlConfirmReset) {
      wlConfirmReset.addEventListener("click", function () {
        wlState.submission = null;
        wlState.errorKey = null;
        wlForm.reset();
        renderWaitlistState();
        wlEmail.focus();
      });
    }
  }

  // ============================================================
  // PILOT FORM (pilot.html)
  // ============================================================
  var pilotForm = document.getElementById("pilot-form");
  var pilotEmail = document.getElementById("pilot-email");
  var pilotTask = document.getElementById("pilot-task");
  var pilotSignal = document.getElementById("pilot-signal");
  var pilotLink = document.getElementById("pilot-link");
  var pilotHp = document.getElementById("pilot-website");
  var pilotError = document.getElementById("pilot-error");
  var pilotSubmit = document.getElementById("pilot-submit");
  var pilotConfirm = document.getElementById("pilot-confirm");
  var pilotMailtoBtn = document.getElementById("pilot-mailto-btn");
  var pilotConfirmReset = document.getElementById("pilot-confirm-reset");

  function buildPilotNote(task, signal, link) {
    var parts = ["[Pilot] Task: " + task];
    if (signal) parts.push("Signal: " + signal);
    if (link) parts.push("Link: " + link);
    return parts.join(" | ");
  }

  function renderPilotState() {
    if (!pilotForm) return;
    var dict = COPY[currentLang];

    if (pilotSubmit) {
      pilotSubmit.disabled = pilotState.isSubmitting;
      pilotSubmit.textContent = pilotState.isSubmitting ? dict.pSubmitLoading : dict.pSubmitBtn;
    }

    if (pilotError) {
      if (pilotState.errorKey && dict[pilotState.errorKey]) {
        pilotError.textContent = dict[pilotState.errorKey];
        pilotError.hidden = false;
      } else {
        pilotError.textContent = "";
        pilotError.hidden = true;
      }
    }

    if (pilotConfirm) {
      if (pilotState.submission) {
        if (pilotMailtoBtn) {
          var sub = pilotState.submission;
          var subject = encodeURIComponent(dict.pMailtoSubject);
          var body = encodeURIComponent(dict.pMailtoBody(sub.email, sub.task, sub.signal, sub.link));
          pilotMailtoBtn.setAttribute("href", "mailto:hello@uoonlix.com?subject=" + subject + "&body=" + body);
        }
        pilotForm.hidden = true;
        pilotConfirm.hidden = false;
      } else {
        pilotForm.hidden = false;
        pilotConfirm.hidden = true;
      }
    }
  }

  function initPilotForm() {
    if (!pilotForm || !pilotEmail || !pilotTask) return;

    [pilotEmail, pilotTask].forEach(function (inp) {
      inp.addEventListener("input", function () {
        if (pilotState.errorKey) {
          pilotState.errorKey = null;
          renderPilotState();
        }
      });
    });

    pilotForm.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      if (pilotState.isSubmitting) return;

      var email = pilotEmail.value.trim();
      var task = pilotTask.value.trim();
      var signal = pilotSignal ? pilotSignal.value.trim() : "";
      var link = pilotLink ? pilotLink.value.trim() : "";

      if (!email || !isValidEmail(email)) {
        pilotState.errorKey = "errEmail";
        renderPilotState();
        pilotEmail.focus();
        return;
      }

      if (!task) {
        pilotState.errorKey = "errTask";
        renderPilotState();
        pilotTask.focus();
        return;
      }

      pilotState.errorKey = null;
      pilotState.isSubmitting = true;
      renderPilotState();

      var combinedNote = buildPilotNote(task, signal, link);

      try {
        var resp = await fetch(WAITLIST_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email,
            note: combinedNote,
            lang: currentLang,
            source: "pilot",
            website: pilotHp ? pilotHp.value : ""
          })
        });

        var data = await resp.json().catch(function () {
          return { ok: false };
        });

        if (!resp.ok || !data.ok) {
          pilotState.errorKey = data.error === "invalid_email" ? "errEmail" : "errNetwork";
          return;
        }

        pilotState.submission = {
          email: email,
          task: task,
          signal: signal,
          link: link,
          status: data.status || "registered"
        };
      } catch (_err) {
        pilotState.errorKey = "errNetwork";
      } finally {
        pilotState.isSubmitting = false;
        renderPilotState();
      }
    });

    if (pilotConfirmReset) {
      pilotConfirmReset.addEventListener("click", function () {
        pilotState.submission = null;
        pilotState.errorKey = null;
        pilotForm.reset();
        renderPilotState();
        pilotEmail.focus();
      });
    }
  }

  // ============================================================
  // BOOTSTRAP
  // ============================================================
  document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(currentLang === "he" ? "en" : "he");
    });
  });

  initCaseStudy();
  initWaitlistForm();
  initPilotForm();
  applyLanguage(getInitialLang());
})();
