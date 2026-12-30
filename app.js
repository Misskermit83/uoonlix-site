(function () {
  "use strict";

  var PILOT_SUBMIT_ENDPOINT = "https://iiasaqvsindxswbhhfej.supabase.co/functions/v1/uoonlix-pilot-submit";
  var LANG_STORAGE_KEY = "uoonlix_lang";
  var MAX_FILES = 5;
  var MAX_FILE_BYTES = 8 * 1024 * 1024;
  var ALLOWED_MIME = {
    "image/png": true,
    "image/jpeg": true,
    "image/jpg": true,
    "image/webp": true
  };
  var ALLOWED_EXT = /\.(png|jpe?g|webp)$/i;

  var COPY = {
    he: {
      dir: "rtl",
      lang: "he",
      toggleLabel: "EN",
      toggleAria: "Switch language to English",

      // Titles
      homeTitle: "UoonLiX | איפה המשתמשים נעצרים, למה, ומה המהלך האחד ששווה לבדוק",
      pilotTitleDoc: "UoonLiX | בקשת אבחון",
      demoTitleDoc: "UoonLiX | דוח לדוגמה",
      notFoundTitleDoc: "UoonLiX | הדף לא נמצא (404)",

      // Shared Nav & Footer
      navHome: "דף הבית",
      backHome: "חזרה לדף הבית",
      navSampleReport: "דוח לדוגמה",
      navRequestDiag: "בקשת אבחון",
      footerAria: "קישורי תחתית",

      // Homepage Hero
      heroTitle: "איפה המשתמשים נעצרים, למה, ומה המהלך האחד ששווה לבדוק.",
      heroSubtitleLine1: "לקוחות מתחילים הרשמה, הזמנה או קביעת תור ולא מסיימים?",
      heroSubtitleLine2: "לפני שאתם משקיעים זמן וכסף בשינויים, גלו מה כדאי לבדוק ואם בכלל צריך לשנות משהו.",
      heroSubtitleLine3: "שלחו 3-5 צילומי מסך וקבלו דוח קצר ב-3 חלקים: איפה העצירה, למה זה קורה, ומה המהלך האחד ששווה לבדוק.",
      heroCta: "שלחו צילומי מסך לבדיקה",
      heroSecondary: "לצפייה בדוח לדוגמה",
      heroCaption: "ללא צורך בגישה למערכת או לקוד.",

      // Homepage How It Works (Text, 3 Steps)
      howEyebrow: "איך זה עובד",
      howTitle: "שלושה צעדים פשוטים, ללא גישה למערכת",
      howStep1Title: "שולחים 3-5 צילומי מסך ותיאור קצר",
      howStep1Desc: "מעלים את שלבי התהליך לפי הסדר וכותבים בקצרה מה הלקוח מנסה לעשות ואיפה נראה שיש בעיה.",
      howStep2Title: "מקבלים דוח ממוקד",
      howStep2Desc: "הדוח מגיע למייל ב-3 חלקים ברורים: איפה העצירה, למה זה קורה, ומה המהלך האחד ששווה לבדוק.",
      howStep3Title: "בודקים מהלך אחד לפני השקעה בשינוי גדול",
      howStep3Desc: "יוצאים עם כיוון אחד ברור לבדיקה, או עם המלצה להשאיר את המצב כפי שהוא ולא לשנות סתם.",

      // Homepage Video Band
      videoEyebrow: "איך זה עובד ב-30 שניות",
      videoTitle: "צפו בדוגמה להמחשה לרגע אחד של עצירה.",
      videoPlayLabel: "לצפייה בהדגמה (0:32)",
      videoPlayAria: "ניגון הסרטון",
      videoAria: "סרטון הדגמה קצר של UoonLiX",
      videoCaption: "32 שניות · קריינות בעברית · דוגמה להמחשה",

      // Homepage Example Section
      exampleEyebrow: "דוגמה למבנה הדוח בלבד, לא נתוני לקוח · מערכת לקביעת תורים",
      exampleScreensAria: "שלושה מסכים לדוגמה",
      exScreen1: "בחירת שירות",
      exScreen2: "בחירת מועד",
      exScreen3: "פרטי תשלום",
      exFocusBadge: "נקודת העצירה",
      exWhereTitle: "איפה העצירה",
      exWhereBody: "במסך שבו מתבקש כרטיס אשראי.",
      exWhyTitle: "למה זה קורה",
      exWhyBody: "ייתכן שהלקוחה לא יודעת אם תחויב עכשיו.",
      exCheckTitle: "מה המהלך האחד ששווה לבדוק",
      exCheckBody: "להבהיר את תנאי החיוב והביטול לפני הזנת הכרטיס, ולבדוק אם העצירה פוחתת.",
      exFullReportLink: "לצפייה בדוח המלא לדוגמה",

      // Homepage Differentiator
      diffHeadline: "לא כל בעיה דורשת תיקון. לפעמים הדבר הנכון ביותר הוא לא לשנות דבר.",
      out1Title: "יש שינוי שכדאי לבדוק.",
      out1Desc: "זיהינו נקודת עצירה ברורה ויש מהלך אחד ממוקד שאפשר לבחון מיד.",
      out2Title: "עדיף להשאיר את המצב כפי שהוא.",
      out2Desc: "גם כשיש פער על המסך, אנשים עוברים אותו בהצלחה ולא כדאי לגעת סתם.",
      out3Title: "חסר מידע כדי לקבל החלטה.",
      out3Desc: "אנחנו אומרים בדיוק מה חסר כדי להכריע בביטחון, ולא מנחשים.",

      // Closing CTA
      closingTitle: "רוצים לראות איפה המשתמשים שלכם נעצרים?",
      closingCta: "שלחו צילומי מסך לבדיקה",
      closingCaption: "3-5 צילומי מסך ותיאור קצר. ללא גישה למערכת.",

      // Pilot Page
      pilotTitle: "בואו נבדוק איפה המשתמשים שלכם נעצרים.",
      pilotSubtitle: "כמה צילומי מסך ותיאור קצר. זה כל מה שאנחנו צריכים.",
      fGoalLabel: "מה המשתמש מנסה לעשות?",
      fGoalPlaceholder: "לדוגמה: לקבוע תור באתר",
      fSignalLabel: "מה גורם לכם לחשוב שיש בעיה?",
      fSignalPlaceholder: "לדוגמה: לקוחות מתחילים להזמין ולא מסיימים",
      fFilesLabel: "צרפו 3-5 צילומי מסך לפי הסדר",
      fFilesHint: "צלמו את השלבים לפי הסדר, מתחילת הפעולה ועד לסיומה או לעצירה (נדרש לפחות צילום מסך אחד).",
      fDropAction: "בחירת קבצים או גרירה לכאן",
      fDropCaption: "ללא פרטים מזהים של לקוחות, סיסמאות או פרטי אשראי · PNG, JPG או WebP · 1 עד 5 קבצים (עד 8MB לקובץ)",
      fEmailLabel: "לאיזו כתובת מייל לשלוח את האבחון?",
      pilotInfoLine: "במסגרת הפיילוט: ללא עלות · אבחון תוך 48 שעות בעזרת AI ובדיקה אנושית · הצילומים משמשים להכנת הדוח בלבד.",
      fSubmitBtn: "שלחו לבדיקה",
      fSubmitLoading: "שולחים את המסכים והפרטים...",
      fSubmitCaption: "אין צורך לתת לנו גישה למערכת שלכם.",
      confirmTitle: "הבקשה נשלחה.",
      confirmBody: "קיבלנו את המסכים והפרטים. האבחון יישלח אליכם למייל תוך 48 שעות.",
      confirmFilesText: function (n) {
        return n === 1 ? "צורף צילום מסך 1 בהצלחה." : "צורפו " + n + " צילומי מסך בהצלחה.";
      },
      confirmExtraHtml: 'אם תרצו להוסיף עוד צילומי מסך בהמשך, אפשר לשלוח לכתובת <a href="mailto:hello@uoonlix.com" class="text-link" dir="ltr">hello@uoonlix.com</a>.',
      confirmAnother: "שליחת בקשה נוספת",
      removeFileAria: "הסרת קובץ",

      // Pilot Validation & Errors
      errGoal: "אנא כתבו בקצרה מה המשתמש מנסה לעשות.",
      errSignal: "אנא תארו בקצרה מה גורם לכם לחשוב שיש בעיה.",
      errFilesRequired: "יש לצרף לפחות צילום מסך אחד לפני השליחה",
      errEmail: "אנא הזינו כתובת מייל תקינה.",
      errFileType: "אפשר לצרף רק קובצי תמונה מסוג PNG, JPG או WebP.",
      errFileSize: "כל קובץ יכול להיות עד 8MB. אנא בחרו תמונה קטנה יותר.",
      errFileMax: "אפשר לצרף עד 5 צילומי מסך. נשמרו 5 הקבצים הראשונים.",
      errNetwork: "השליחה לא הושלמה כרגע. נסו שוב בעוד רגע, או כתבו לנו ל-hello@uoonlix.com.",

      // Pilot Q&A
      qaAria: "שאלות קצרות",
      qa1Q: "צריך לתת גישה למערכת או לקוד?",
      qa1A: "לא. כמה צילומי מסך ותיאור קצר הם כל מה שנדרש כדי להתחיל.",
      qa2Q: "מה קורה עם צילומי המסך שנשלחים?",
      qa2A: "הצילומים, התיאור וכתובת המייל נשמרים באחסון ענן פרטי ומוצפן ומשמשים רק להכנת הדוח ולשליחתו אליכם. האבחון נעשה בעזרת AI, ולכן החומרים מעובדים גם אצל ספקי הענן וה-AI שאיתם אנחנו עובדים. אדם בודק כל דוח לפני השליחה. איננו מוכרים את החומרים ואיננו משתמשים בהם לפרסום. הצילומים נמחקים מהאחסון שלנו בתוך 8 ימים ממסירת הדוח (או בתוך 14 ימים מהקליטה אם לא נמסר דוח). אנא הסתירו שמות, טלפונים וכל פרט מזהה של לקוחות, וגם סיסמאות ופרטי אשראי.",
      qa3Q: "מה מקבלים בתשובה?",
      qa3A: "דוח קצר וברור למייל תוך 48 שעות ב-3 חלקים: (1) איפה העצירה, (2) למה זה קורה, (3) מה המהלך האחד ששווה לבדוק.",

      // Demo Page
      demoEyebrow: "דוח לדוגמה · מערכת לקביעת תורים",
      demoTitleHtml: 'איך נראה דוח האבחון של <span dir="ltr" class="brand-inline">UoonLiX</span>',
      demoSubtitle: "תרחיש להמחשת המבנה: לקוחה מנסה לקבוע פגישת ייעוץ בארבעה מסכים. הדוח מבוסס על מה שרואים במסכים בלבד, ב-3 חלקים ברורים.",
      demoSampleNotice: "דוגמה למבנה הדוח בלבד, לא נתוני לקוח",
      demoScreensAria: "ארבעת מסכי הדוגמה",
      demoFlowHint: "לחצו על אחד הממצאים למטה כדי להדגיש את המסכים הרלוונטיים.",
      dS1Head: "בחירת שירות",
      dS1Title: "פגישת ייעוץ",
      dS1Meta: "45 דקות",
      dS1Cue: "אין אזכור לכרטיס אשראי",
      dS1Btn: "בחירת מועד",
      dS2Head: "בחירת מועד",
      dS2Slot: "יום שלישי, 10:30",
      dS2Meta: "פנוי להזמנה",
      dS2Cue: "אין אזכור לכרטיס אשראי",
      dS2Btn: "המשך",
      dS3Head: "פרטים ותשלום",
      dS3NameLabel: "שם",
      dS3NameVal: "דנה כהן",
      dS3MovedTag: "+ תוספת מוצעת (הוקדם ממסך 4)",
      dViewOriginal: "לפני · המצב המקורי",
      dViewProposed: "אחרי · עם השינוי המוצע",
      dBadgeBefore: "לפני · נקודת העצירה",
      dBadgeAfter: "אחרי · שינוי מוצע",
      dS3MovedText: "לא מחייבים עכשיו. ביטול ללא עלות עד 24 שעות לפני הפגישה",
      dS3CardLabel: "מספר כרטיס אשראי",
      dS3CardNote: "נדרש כרטיס לשמירת התור",
      dS3Btn: "אישור",
      dS4Head: "סיום",
      dS4Title: "התור נקבע.",
      dS4Note: "לא חויבתם. ביטול ללא עלות עד 24 שעות לפני הפגישה",
      dS4Status: "אישור נשלח למייל",

      dL1Title: "איפה העצירה",
      dL1Intro: "רק עובדות שרואים במסכים עצמם. לחצו על ממצא כדי לסמן את המסכים הרלוונטיים למעלה.",
      dF1Loc: "מסכים 1 ו-3",
      dF1Text: "כרטיס אשראי נדרש במסך 3. במסכים 1 ו-2 אין לו שום אזכור.",
      dF2Loc: "מסך 3",
      dF2Text: "ליד שדה הכרטיס לא כתוב אם מחייבים עכשיו, וכמה.",
      dF3Loc: "מסכים 3 ו-4",
      dF3Text: 'תנאי הביטול והבהרת החיוב מופיעים רק במסך 4, אחרי הלחיצה על "אישור".',

      dL2Title: "למה זה קורה",
      dL2K1: "נקודת העצירה",
      dL2V1: "הלקוחה נעצרת ליד שדה כרטיס האשראי במסך 3.",
      dL2K2: "ההסבר המפתה",
      dL2V2: '"הטופס ארוך מדי". אבל יש בו רק שני שדות.',
      dL2K3: "ההשערה",
      dL2V3: 'מבקשים ממנה להתחייב לפני שהיא יודעת אם תחויב עכשיו. התשובה ("לא חויבתם") כבר קיימת, אבל מופיעה מסך אחד מאוחר מדי.',
      dL2K4: "מה עובד ומה עדיין לא ידוע",
      dL2V4: "השירות והמועד כבר נבחרו והביטול באמת ללא עלות. מצילומי המסך בלבד לא ידוע כמה לקוחות נעצרות כאן בפועל או פונות בטלפון במקום.",
      dL2K5: "איך נדע אם טעינו",
      dL2V5: "אם גם כשהתנאים כתובים ליד השדה אנשים ממשיכים להיעצר באותו מקום, ההשערה שגויה.",

      dL3Title: "מה המהלך האחד ששווה לבדוק",
      dL3Intro: "אותם ארבעה מסכים. ההמלצה משתנה לפי ההקשר שתיארתם לנו על מה שקורה אצלכם בפועל (דוגמה למבנה בלבד, לא נתוני לקוח):",
      dVerdictTabsAria: "בחירת תוצאה אפשרית",
      dTabChange: "יש שינוי שכדאי לבדוק",
      dTabLeave: "עדיף להשאיר את המצב כפי שהוא",
      dTabMissing: "חסר מידע כדי לקבל החלטה",
      dEvidenceLabel: "מתי תתקבל ההמלצה הזו",
      dRecommendLabel: "ההמלצה שלנו",
      verdicts: {
        change: {
          evidence: "כאשר בצילומי המסך מזוהה פער ברור (כאן: דרישת כרטיס אשראי בלי הסבר על חיוב), ובתיאור ששלחתם דיווחתם על עצירה או שאלות חוזרות בדיוק בשלב הזה.",
          reportHtml: '<strong>מהלך אחד לבדיקה:</strong> להקדים את השורה ממסך 4 אל מעל שדה הכרטיס: "לא מחייבים עכשיו. ביטול ללא עלות עד 24 שעות לפני הפגישה". לא נוגעים בשום דבר אחר. <strong>איך נדע שעבד:</strong> בודקים אם הפניות והעצירה בשלב הזה פוחתות אחרי השינוי.'
        },
        leave: {
          evidence: "כאשר יש פער על המסך, אבל לפי מה ששיתפתם רוב הלקוחות עוברות את השלב הזה בלי קושי ולא עולות שאלות על חיוב.",
          reportHtml: "<strong>משאירים כמו שזה.</strong> הפער קיים על המסך, אבל אין סימן שהוא עוצר לקוחות בפועל. <strong>מתי לחזור לבדוק:</strong> אם יתחילו להגיע שאלות או נטישה סביב החיוב."
        },
        missing: {
          evidence: "כאשר נשלחו רק צילומי המסך, בלי מידע מכם על מה קורה בפועל בשלב הזה. מצילומי מסך בלבד אי אפשר לדעת כמה לקוחות נעצרות.",
          reportHtml: "<strong>לא מנחשים.</strong> יש פער ברור ויש השערה, אבל מצילומי המסך לבדם אי אפשר לדעת אם לקוחות אכן נעצרות כאן. <strong>מה חסר כדי להכריע:</strong> לדעת אם יש נטישה מורגשת במסך 3, או תצפית קצרה על לקוחות שמנסות לקבוע תור."
        }
      },
      demoClosingTitle: "רוצים אבחון ממוקד כזה גם לתהליך שלכם?",

      // 404 Page
      nfTitle: "הדף שחיפשתם לא נמצא.",
      nfDesc: "ייתכן שהכתובת השתנתה או שנפלה טעות בקישור. אפשר לחזור לדף הבית, לצפות בדוח לדוגמה, או לשלוח צילומי מסך לאבחון."
    },

    en: {
      dir: "ltr",
      lang: "en",
      toggleLabel: "עב",
      toggleAria: "החלפת שפה לעברית",

      // Titles
      homeTitle: "UoonLiX | Where users pause, why it happens, and the one move worth testing",
      pilotTitleDoc: "UoonLiX | Request a Diagnosis",
      demoTitleDoc: "UoonLiX | Sample Report",
      notFoundTitleDoc: "UoonLiX | Page Not Found (404)",

      // Shared Nav & Footer
      navHome: "Home",
      backHome: "Back to home",
      navSampleReport: "Sample report",
      navRequestDiag: "Request diagnosis",
      footerAria: "Footer links",

      // Homepage Hero
      heroTitle: "Where users pause, why it happens, and the one move worth testing.",
      heroSubtitleLine1: "Customers starting a signup, checkout, or booking and dropping off?",
      heroSubtitleLine2: "Before investing time and money in changes, find out what is worth testing and whether anything needs to change at all.",
      heroSubtitleLine3: "Send 3-5 screenshots and receive a short 3-part report: where users pause, why it happens, and the one move worth testing.",
      heroCta: "Send screens for review",
      heroSecondary: "View sample report",
      heroCaption: "No access to your system or code required.",

      // Homepage How It Works (Text, 3 Steps)
      howEyebrow: "How it works",
      howTitle: "Three simple steps, no system access required",
      howStep1Title: "Send 3-5 screenshots and a short note",
      howStep1Desc: "Upload the flow steps in order and briefly explain what the user is trying to do and where friction seems to happen.",
      howStep2Title: "Receive a focused report",
      howStep2Desc: "Delivered to your email in one clear 3-part structure: where users pause, why it happens, and the one move worth testing.",
      howStep3Title: "Test one move before investing in a big redesign",
      howStep3Desc: "Walk away with one clear adjustment to test first, or a recommendation to leave things untouched.",

      // Homepage Video Band
      videoEyebrow: "How it works in 30 seconds",
      videoTitle: "Watch an illustrative walkthrough of one drop-off moment.",
      videoPlayLabel: "Watch walkthrough (0:32)",
      videoPlayAria: "Play walkthrough video",
      videoAria: "UoonLiX 30-second product walkthrough",
      videoCaption: "32 seconds · Hebrew narration · Illustrative example",

      // Homepage Example Section
      exampleEyebrow: "Structure sample only, not client data · Appointment booking flow",
      exampleScreensAria: "Three sample screens",
      exScreen1: "Choose service",
      exScreen2: "Pick a time",
      exScreen3: "Payment",
      exFocusBadge: "Sticking point",
      exWhereTitle: "Where users pause",
      exWhereBody: "On the screen asking for a credit card.",
      exWhyTitle: "Why it happens",
      exWhyBody: "The customer may not know whether she will be charged right now.",
      exCheckTitle: "The one move worth testing",
      exCheckBody: "Clarify billing and cancellation terms right before the card field, and check whether hesitation drops.",
      exFullReportLink: "View the full sample report",

      // Homepage Differentiator
      diffHeadline: "Not every issue needs a fix. Sometimes the smartest move is to change nothing at all.",
      out1Title: "There is one change worth testing.",
      out1Desc: "We found a clear sticking point and one focused move you can test right away.",
      out2Title: "Better to leave it as is.",
      out2Desc: "Even if a screen looks imperfect, users move past it smoothly and touching it adds risk.",
      out3Title: "More information is needed to decide.",
      out3Desc: "We tell you exactly what is missing so you can decide with confidence instead of guessing.",

      // Closing CTA
      closingTitle: "Want to see where your users pause?",
      closingCta: "Send screens for review",
      closingCaption: "3-5 screenshots and a short note. No system access needed.",

      // Pilot Page
      pilotTitle: "Let's find where your users pause.",
      pilotSubtitle: "A few screenshots and a short note. That is all we need.",
      fGoalLabel: "What is the user trying to do?",
      fGoalPlaceholder: "Example: Book an appointment on our website",
      fSignalLabel: "What makes you think there is a problem?",
      fSignalPlaceholder: "Example: Customers start booking and drop off before confirming",
      fFilesLabel: "Attach 3-5 screenshots in order",
      fFilesHint: "Capture the steps in order, from the start of the action until it finishes or stops (at least one screenshot is required).",
      fDropAction: "Choose files or drag them here",
      fDropCaption: "No customer identifying details, passwords, or payment info · PNG, JPG or WebP · 1 to 5 files (max 8MB each)",
      fEmailLabel: "Where should we send your diagnosis?",
      pilotInfoLine: "During the pilot: free of charge · Delivered within 48 hours with AI assistance and human review · Screenshots are used strictly to prepare your report.",
      fSubmitBtn: "Send for review",
      fSubmitLoading: "Uploading screens and details...",
      fSubmitCaption: "No need to give us access to your product or code.",
      confirmTitle: "Request received.",
      confirmBody: "We received your screens and details. Your diagnosis will arrive by email within 48 hours.",
      confirmFilesText: function (n) {
        return n === 1 ? "1 screenshot uploaded successfully." : n + " screenshots uploaded successfully.";
      },
      confirmExtraHtml: 'Need to add more screenshots later? You can always reach us at <a href="mailto:hello@uoonlix.com" class="text-link">hello@uoonlix.com</a>.',
      confirmAnother: "Submit another flow",
      removeFileAria: "Remove file",

      // Pilot Validation & Errors
      errGoal: "Please briefly describe what the user is trying to do.",
      errSignal: "Please briefly share what makes you think there is a problem.",
      errFilesRequired: "Please attach at least one screenshot before submitting.",
      errEmail: "Please enter a valid email address.",
      errFileType: "Only PNG, JPG, or WebP images are supported.",
      errFileSize: "Each file must be 8MB or smaller. Please choose a smaller image.",
      errFileMax: "You can attach up to 5 screenshots. Kept the first 5 files.",
      errNetwork: "We couldn't complete the upload right now. Please try again in a moment, or email hello@uoonlix.com.",

      // Pilot Q&A
      qaAria: "Quick questions",
      qa1Q: "Do you need access to our system or code?",
      qa1A: "No. A few screenshots and a brief description are everything we need to start.",
      qa2Q: "What happens to the screenshots we share?",
      qa2A: "Screenshots, your description, and your email address are stored in private encrypted cloud storage and used solely to prepare and deliver your report. Diagnosis is assisted by AI, so submitted materials are processed through the cloud and AI providers we work with. A human reviews every report before delivery. We never sell your materials or use them for advertising. Screenshots are automatically deleted from our storage within 8 days of report delivery (or within 14 days of submission if no report is delivered). Please hide customer names, phone numbers, and any identifying details, as well as passwords and payment details.",
      qa3Q: "What will we receive back?",
      qa3A: "A short, clear 3-part report by email within 48 hours: (1) where users pause, (2) why it happens, and (3) the one move worth testing.",

      // Demo Page
      demoEyebrow: "Sample report · Appointment booking flow",
      demoTitleHtml: 'What a <span class="brand-inline">UoonLiX</span> diagnosis report looks like',
      demoSubtitle: "An illustrative scenario showing the structure: a customer tries to book a consultation across four screens. Based strictly on what is visible on screen, in 3 clear parts.",
      demoSampleNotice: "Structure sample only, not client data",
      demoScreensAria: "Four sample screens",
      demoFlowHint: "Click any finding below to highlight the matching screens above.",
      dS1Head: "Choose service",
      dS1Title: "Consultation",
      dS1Meta: "45 minutes",
      dS1Cue: "No mention of a credit card",
      dS1Btn: "Pick a time",
      dS2Head: "Pick a time",
      dS2Slot: "Tuesday, 10:30",
      dS2Meta: "Available",
      dS2Cue: "No mention of a credit card",
      dS2Btn: "Continue",
      dS3Head: "Details & payment",
      dS3NameLabel: "Name",
      dS3NameVal: "Dana Cohen",
      dS3MovedTag: "+ Proposed addition (moved from screen 4)",
      dViewOriginal: "Before · Original screens",
      dViewProposed: "After · Proposed change",
      dBadgeBefore: "Before · Drop-off",
      dBadgeAfter: "After · Proposed",
      dS3MovedText: "No charge today. Free cancellation up to 24 hours before the session.",
      dS3CardLabel: "Credit card number",
      dS3CardNote: "Card required to hold the slot",
      dS3Btn: "Confirm",
      dS4Head: "Confirmation",
      dS4Title: "Appointment booked.",
      dS4Note: "You were not charged. Free cancellation up to 24 hours before the session.",
      dS4Status: "Confirmation sent by email",

      dL1Title: "Where users pause",
      dL1Intro: "Only facts visible on the screens themselves. Select a finding to highlight the matching screens above.",
      dF1Loc: "Screens 1 & 3",
      dF1Text: "A credit card is requested on screen 3, with no mention of it on screens 1 or 2.",
      dF2Loc: "Screen 3",
      dF2Text: "Next to the card field, it does not say whether you are charged immediately or how much.",
      dF3Loc: "Screens 3 & 4",
      dF3Text: 'Cancellation and billing terms only appear on screen 4, after clicking "Confirm".',

      dL2Title: "Why it happens",
      dL2K1: "Sticking point",
      dL2V1: "The customer stops at the credit card field on screen 3.",
      dL2K2: "The tempting explanation",
      dL2V2: '"The form is too long." Yet it only has two fields.',
      dL2K3: "The hypothesis",
      dL2V3: 'She is asked to commit before knowing whether she will be charged now. The answer ("You were not charged") already exists, just one screen too late.',
      dL2K4: "What works and what remains unknown",
      dL2V4: "The service and time slot are already chosen and cancellation truly is free. From screenshots alone, it is unknown how many customers actually drop off here or call by phone instead.",
      dL2K5: "How we would know we are wrong",
      dL2V5: "If users still pause at the exact same spot after the terms appear beside the field, the hypothesis is wrong.",

      dL3Title: "The one move worth testing",
      dL3Intro: "The exact same four screens. The recommendation changes depending on the context you share about what happens in practice (structure sample only, not client data):",
      dVerdictTabsAria: "Choose a possible outcome",
      dTabChange: "One change worth testing",
      dTabLeave: "Better to leave as is",
      dTabMissing: "Not enough information yet",
      dEvidenceLabel: "When this recommendation applies",
      dRecommendLabel: "Our recommendation",
      verdicts: {
        change: {
          evidence: "When the screenshots reveal a clear gap (here: requesting a card with no billing explanation) and your note reports drop-off or repeated questions at that exact step.",
          reportHtml: '<strong>One move to test:</strong> Move the reassurance line from screen 4 directly above the card field: "No charge today. Free cancellation up to 24 hours before the session." Change nothing else. <strong>How to check:</strong> See whether questions and drop-off at this step decrease after the change.'
        },
        leave: {
          evidence: "When a gap appears on screen, yet based on what you shared most customers move past this step smoothly with no billing questions.",
          reportHtml: "<strong>Leave it as is.</strong> The gap exists on screen, but there is no sign it actually stops customers. <strong>When to revisit:</strong> If billing questions or drop-offs start showing up."
        },
        missing: {
          evidence: "When only screenshots were shared, with no context on what happens in practice at this step. Screenshots alone cannot tell how many customers actually stop.",
          reportHtml: "<strong>Do not guess.</strong> There is a clear gap and a hypothesis, but screenshots alone cannot prove anyone is stopping here. <strong>What is missing to decide:</strong> Knowing whether drop-off actually clusters on screen 3, or observing customers trying to book."
        }
      },
      demoClosingTitle: "Want a focused diagnosis like this for your own flow?",

      // 404 Page
      nfTitle: "The page you were looking for could not be found.",
      nfDesc: "The link may have changed or there might be a typo in the address. You can head back home, view the sample report, or send screenshots for a diagnosis."
    }
  };

  function getInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get("lang");
      if (q === "en" || q === "he") return q;
      var saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "he") return saved;
    } catch (_e) {}
    return "he";
  }

  var currentLang = getInitialLang();
  var currentVerdict = "change";
  var currentDemoView = "original";
  var selectedFiles = [];
  var lastUploadedCount = 0;

  function applyTranslations() {
    var dict = COPY[currentLang];
    var page = document.body.getAttribute("data-page") || "home";

    document.documentElement.lang = dict.lang;
    document.documentElement.dir = dict.dir;

    if (page === "home") document.title = dict.homeTitle;
    else if (page === "pilot") document.title = dict.pilotTitleDoc;
    else if (page === "demo") document.title = dict.demoTitleDoc;
    else if (page === "404") document.title = dict.notFoundTitleDoc;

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

    renderDemoVerdict();
    renderFileList();
    updateConfirmFilesLine();
  }

  function initLangToggles() {
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentLang = currentLang === "he" ? "en" : "he";
        try {
          window.localStorage.setItem(LANG_STORAGE_KEY, currentLang);
        } catch (_e) {}
        applyTranslations();
      });
    });
  }

  // =========================================================================
  // DEMO PAGE INTERACTIONS (demo.html)
  // =========================================================================
  function renderDemoVerdict() {
    var evEl = document.getElementById("verdict-evidence");
    var repEl = document.getElementById("verdict-report");
    if (!evEl || !repEl) return;

    var dict = COPY[currentLang];
    var v = dict.verdicts[currentVerdict] || dict.verdicts.change;
    evEl.textContent = v.evidence;
    repEl.innerHTML = v.reportHtml;

    var isAfter = currentDemoView === "proposed";
    var proposed = document.getElementById("demo-proposed-line");
    if (proposed) {
      proposed.hidden = !isAfter;
    }
    var s3Card = document.querySelector('.demo-screen[data-screen="3"]');
    if (s3Card) {
      s3Card.classList.toggle("is-after-state", isAfter);
    }
    var s3Badge = document.getElementById("demo-s3-state-badge");
    if (s3Badge) {
      s3Badge.textContent = isAfter ? dict.dBadgeAfter : dict.dBadgeBefore;
      s3Badge.classList.toggle("is-after", isAfter);
      s3Badge.classList.toggle("is-before", !isAfter);
    }
    var viewBtns = document.querySelectorAll(".demo-view-btn");
    viewBtns.forEach(function (b) {
      var active = b.getAttribute("data-view") === currentDemoView;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function initDemoInteractions() {
    var viewBtns = document.querySelectorAll(".demo-view-btn");
    viewBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentDemoView = btn.getAttribute("data-view") || "original";
        viewBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderDemoVerdict();
      });
    });
    var tabs = document.querySelectorAll(".verdict-tab");
    if (tabs.length) {
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          currentVerdict = tab.getAttribute("data-verdict") || "change";
          currentDemoView = currentVerdict === "change" ? "proposed" : "original";
          tabs.forEach(function (t) {
            t.setAttribute("aria-selected", t === tab ? "true" : "false");
          });
          renderDemoVerdict();
        });
      });
    }

    var findingBtns = document.querySelectorAll(".finding-btn");
    var screens = document.querySelectorAll(".demo-screen[data-screen]");
    var activeBtn = null;

    if (findingBtns.length && screens.length) {
      findingBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (activeBtn === btn) {
            activeBtn.classList.remove("is-active");
            activeBtn = null;
            screens.forEach(function (s) {
              s.classList.remove("is-highlighted", "is-dimmed");
            });
            return;
          }

          findingBtns.forEach(function (b) { b.classList.remove("is-active"); });
          btn.classList.add("is-active");
          activeBtn = btn;

          var targets = (btn.getAttribute("data-highlight-screens") || "").split(",");
          screens.forEach(function (s) {
            var id = s.getAttribute("data-screen");
            if (targets.indexOf(id) !== -1) {
              s.classList.add("is-highlighted");
              s.classList.remove("is-dimmed");
            } else {
              s.classList.remove("is-highlighted");
              s.classList.add("is-dimmed");
            }
          });
        });
      });
    }
  }

  // =========================================================================
  // PILOT PAGE 1-STEP FORM & SCREENSHOT UPLOAD (pilot.html)
  // =========================================================================
  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  }

  function isAllowedImage(file) {
    if (file.type && ALLOWED_MIME[file.type.toLowerCase()]) return true;
    return ALLOWED_EXT.test(file.name || "");
  }

  function showFileNote(msg) {
    var note = document.getElementById("pilot-file-note");
    if (!note) return;
    if (msg) {
      note.textContent = msg;
      note.hidden = false;
    } else {
      note.textContent = "";
      note.hidden = true;
    }
  }

  function renderFileList() {
    var list = document.getElementById("pilot-file-list");
    if (!list) return;
    var dict = COPY[currentLang];
    list.innerHTML = "";

    selectedFiles.forEach(function (file, idx) {
      var li = document.createElement("li");
      li.className = "file-chip";

      var meta = document.createElement("div");
      meta.className = "file-chip-meta";

      var badge = document.createElement("span");
      badge.className = "file-chip-index";
      badge.textContent = String(idx + 1);

      var name = document.createElement("span");
      name.className = "file-chip-name";
      name.textContent = file.name;

      var size = document.createElement("span");
      size.className = "file-chip-size";
      size.setAttribute("dir", "ltr");
      size.textContent = formatBytes(file.size);

      meta.appendChild(badge);
      meta.appendChild(name);
      meta.appendChild(size);

      var rm = document.createElement("button");
      rm.type = "button";
      rm.className = "file-chip-remove";
      rm.setAttribute("aria-label", dict.removeFileAria + ": " + file.name);
      rm.textContent = "×";
      rm.addEventListener("click", function () {
        selectedFiles.splice(idx, 1);
        showFileNote("");
        renderFileList();
      });

      li.appendChild(meta);
      li.appendChild(rm);
      list.appendChild(li);
    });
  }

  function updateConfirmFilesLine() {
    var el = document.getElementById("pilot-confirm-files");
    if (!el) return;
    if (lastUploadedCount > 0) {
      el.textContent = COPY[currentLang].confirmFilesText(lastUploadedCount);
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  }

  function addFiles(fileListObj) {
    var dict = COPY[currentLang];
    var incoming = Array.prototype.slice.call(fileListObj || []);
    var warning = "";

    for (var i = 0; i < incoming.length; i++) {
      var f = incoming[i];
      if (!isAllowedImage(f)) {
        warning = dict.errFileType;
        continue;
      }
      if (f.size > MAX_FILE_BYTES) {
        warning = dict.errFileSize;
        continue;
      }
      if (selectedFiles.length >= MAX_FILES) {
        warning = dict.errFileMax;
        break;
      }
      selectedFiles.push(f);
    }

    if (selectedFiles.length > 0) {
      var errEl = document.getElementById("pilot-error");
      if (errEl) {
        errEl.textContent = "";
        errEl.hidden = true;
      }
      var dz = document.getElementById("pilot-dropzone");
      if (dz) dz.classList.remove("is-error");
    }

    showFileNote(warning);
    renderFileList();
  }

  function initPilotForm() {
    var form = document.getElementById("pilot-form");
    if (!form) return;

    var goalEl = document.getElementById("pilot-goal");
    var signalEl = document.getElementById("pilot-signal");
    var emailEl = document.getElementById("pilot-email");
    var hpEl = document.getElementById("pilot-website");
    var fileInput = document.getElementById("pilot-files");
    var dropzone = document.getElementById("pilot-dropzone");
    var errorEl = document.getElementById("pilot-error");
    var submitBtn = document.getElementById("pilot-submit");
    var confirmEl = document.getElementById("pilot-confirm");
    var resetBtn = document.getElementById("pilot-reset");

    var isSubmitting = false;

    function setError(msg) {
      if (!errorEl) return;
      if (msg) {
        errorEl.textContent = msg;
        errorEl.hidden = false;
      } else {
        errorEl.textContent = "";
        errorEl.hidden = true;
      }
    }

    [goalEl, signalEl, emailEl].forEach(function (inp) {
      if (!inp) return;
      inp.addEventListener("input", function () {
        setError("");
      });
    });

    if (dropzone && fileInput) {
      dropzone.addEventListener("click", function () {
        fileInput.click();
      });

      dropzone.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          fileInput.click();
        }
      });

      fileInput.addEventListener("change", function () {
        if (fileInput.files && fileInput.files.length) {
          addFiles(fileInput.files);
          fileInput.value = "";
        }
      });

      ["dragenter", "dragover"].forEach(function (evtName) {
        dropzone.addEventListener(evtName, function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          dropzone.classList.add("is-dragover");
        });
      });

      ["dragleave", "drop"].forEach(function (evtName) {
        dropzone.addEventListener(evtName, function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          dropzone.classList.remove("is-dragover");
        });
      });

      dropzone.addEventListener("drop", function (ev) {
        if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files.length) {
          addFiles(ev.dataTransfer.files);
        }
      });
    }

    form.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      if (isSubmitting) return;

      var dict = COPY[currentLang];
      var goal = goalEl ? goalEl.value.trim() : "";
      var signal = signalEl ? signalEl.value.trim() : "";
      var email = emailEl ? emailEl.value.trim() : "";

      if (!goal) {
        setError(dict.errGoal);
        if (goalEl) goalEl.focus();
        return;
      }

      if (!signal) {
        setError(dict.errSignal);
        if (signalEl) signalEl.focus();
        return;
      }

      if (selectedFiles.length === 0) {
        setError(dict.errFilesRequired);
        if (dropzone) {
          dropzone.classList.add("is-error");
          dropzone.focus();
        }
        return;
      }

      if (!email || !isValidEmail(email)) {
        setError(dict.errEmail);
        if (emailEl) emailEl.focus();
        return;
      }

      // Final safeguard check on files
      for (var i = 0; i < selectedFiles.length; i++) {
        if (!isAllowedImage(selectedFiles[i])) {
          setError(dict.errFileType);
          return;
        }
        if (selectedFiles[i].size > MAX_FILE_BYTES) {
          setError(dict.errFileSize);
          return;
        }
      }

      setError("");
      if (dropzone) dropzone.classList.remove("is-error");
      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = dict.fSubmitLoading;
      }

      try {
        var fd = new FormData();
        fd.append("email", email);
        fd.append("goal", goal);
        fd.append("stuck_signal", signal);
        fd.append("lang", currentLang);
        fd.append("source", "pilot_v3");
        fd.append("website", hpEl ? hpEl.value : "");

        selectedFiles.slice(0, MAX_FILES).forEach(function (file) {
          fd.append("screenshots", file, file.name);
        });

        var resp = await fetch(PILOT_SUBMIT_ENDPOINT, {
          method: "POST",
          body: fd
        });

        var data = await resp.json().catch(function () {
          return { ok: false };
        });

        if (!resp.ok || !data.ok) {
          setError(dict.errNetwork);
          return;
        }

        var serverCount =
          typeof data.uploaded_count === "number"
            ? data.uploaded_count
            : (Array.isArray(data.files) ? data.files.length : selectedFiles.length);

        if (serverCount <= 0) {
          setError(dict.errNetwork);
          return;
        }

        lastUploadedCount = serverCount;
        updateConfirmFilesLine();
        form.hidden = true;
        if (confirmEl) confirmEl.hidden = false;
      } catch (_err) {
        setError(dict.errNetwork);
      } finally {
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = COPY[currentLang].fSubmitBtn;
        }
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        selectedFiles = [];
        lastUploadedCount = 0;
        showFileNote("");
        setError("");
        if (dropzone) dropzone.classList.remove("is-error");
        renderFileList();
        form.hidden = false;
        if (confirmEl) confirmEl.hidden = true;
        if (goalEl) goalEl.focus();
      });
    }
  }

  // Init
  initLangToggles();
  initDemoInteractions();
  initPilotForm();
  applyTranslations();
})();


// Homepage V4 walkthrough player overlay
(function initHomepageVideo() {
  const frame = document.querySelector("[data-video-frame]");
  const video = document.getElementById("uoonlix-demo-video");
  const playBtn = document.querySelector("[data-video-play]");
  if (!frame || !video || !playBtn) return;

  playBtn.addEventListener("click", () => {
    video.controls = true;
    frame.classList.add("is-playing");
    const p = video.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  });

  video.addEventListener("play", () => {
    frame.classList.add("is-playing");
  });

  video.addEventListener("ended", () => {
    video.controls = false;
    frame.classList.remove("is-playing");
  });
})();
