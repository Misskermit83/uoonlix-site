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
      homeTitle: "UoonLiX | איפה המשתמשים נתקעים, למה, ומה כדאי לבדוק",
      pilotTitleDoc: "UoonLiX | בקשת אבחון",
      demoTitleDoc: "UoonLiX | דוח לדוגמה",

      // Shared Nav & Footer
      navHome: "דף הבית",
      backHome: "חזרה לדף הבית",
      navSampleReport: "דוח לדוגמה",
      navRequestDiag: "בקשת אבחון",
      footerAria: "קישורי תחתית",

      // Homepage Hero
      heroTitle: "איפה המשתמשים נתקעים, למה, ומה הדבר האחד ששווה לבדוק.",
      heroSubtitleLine1: "לקוחות מתחילים הרשמה, הזמנה או קביעת תור ולא מסיימים?",
      heroSubtitleLine2: "לפני שאתם משקיעים זמן וכסף בשינויים, גלו מה כדאי לבדוק ואם בכלל צריך לשנות משהו.",
      heroSubtitleLine3: "שלחו 3-5 צילומי מסך וקבלו דוח קצר עם המלצה ממוקדת.",
      heroCta: "שלחו צילומי מסך לבדיקה",
      heroSecondary: "לצפייה בדוח לדוגמה",
      heroCaption: "ללא צורך בגישה למערכת או לקוד.",
      videoEyebrow: "איך זה עובד ב-30 שניות",
      videoTitle: "צפו בדוגמה אמיתית לרגע אחד של עצירה.",
      videoPlayLabel: "לצפייה בהדגמה (0:32)",
      videoPlayAria: "ניגון הסרטון",
      videoAria: "סרטון הדגמה קצר של UoonLiX",
      videoCaption: "32 שניות · קריינות בעברית · דוגמה להמחשה",

      // Homepage Example Section
      exampleEyebrow: "דוגמה להמחשה · מערכת לקביעת תורים",
      exampleScreensAria: "שלושה מסכים לדוגמה",
      exScreen1: "בחירת שירות",
      exScreen2: "בחירת מועד",
      exScreen3: "פרטי תשלום",
      exFocusBadge: "נקודת העצירה",
      exWhereTitle: "איפה?",
      exWhereBody: "במסך שבו מתבקש כרטיס אשראי.",
      exWhyTitle: "למה?",
      exWhyBody: "ייתכן שהלקוחה לא יודעת אם תחויב עכשיו.",
      exCheckTitle: "מה כדאי לבדוק?",
      exCheckBody: "האם הבהרת תנאי החיוב לפני הזנת הכרטיס מפחיתה את הנטישה.",
      exFullReportLink: "לצפייה בדוח המלא לדוגמה",

      // Homepage Differentiator
      diffHeadline: "לא כל בעיה דורשת תיקון. לפעמים הדבר הנכון ביותר הוא לא לשנות דבר.",
      out1Title: "יש שינוי שכדאי לבדוק.",
      out1Desc: "זיהינו נקודת עצירה ברורה ויש שינוי אחד ממוקד שאפשר לבחון מיד.",
      out2Title: "עדיף להשאיר את המצב כפי שהוא.",
      out2Desc: "גם כשיש פער על המסך, אנשים עוברים אותו בהצלחה ולא כדאי לגעת סתם.",
      out3Title: "חסר מידע כדי לקבל החלטה.",
      out3Desc: "אנחנו אומרים בדיוק מה חסר כדי להכריע בביטחון, ולא מנחשים.",

      // Closing CTA
      closingTitle: "רוצים לראות איפה המשתמשים שלכם נעצרים?",
      closingCta: "שלחו צילומי מסך לבדיקה",
      closingCaption: "3-5 צילומי מסך ותיאור קצר. ללא גישה למערכת.",

      // Pilot Page
      pilotTitle: "בואו נבדוק איפה המשתמשים שלכם נתקעים.",
      pilotSubtitle: "כמה צילומי מסך ותיאור קצר. זה כל מה שאנחנו צריכים.",
      fGoalLabel: "מה המשתמש מנסה לעשות?",
      fGoalPlaceholder: "לדוגמה: לקבוע תור באתר",
      fSignalLabel: "מה גורם לכם לחשוב שיש בעיה?",
      fSignalPlaceholder: "לדוגמה: לקוחות מתחילים להזמין ולא מסיימים",
      fFilesLabel: "צרפו 3-5 צילומי מסך לפי הסדר",
      fFilesHint: "צלמו את השלבים לפי הסדר, מתחילת הפעולה ועד לסיומה או לעצירה.",
      fDropAction: "בחירת קבצים או גרירה לכאן",
      fDropCaption: "ללא פרטים אישיים של לקוחות · PNG, JPG או WebP · עד 5 קבצים (עד 8MB לקובץ)",
      fEmailLabel: "לאיזו כתובת מייל לשלוח את האבחון?",
      pilotInfoLine: "במסגרת הפיילוט: ללא עלות · האבחון מגיע תוך 48 שעות · הצילומים משמשים לאבחון בלבד.",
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
      qa2A: "הצילומים נשמרים לצורך הכנת האבחון בלבד ואינם נמסרים לצד שלישי. מומלץ להסתיר שמות או פרטים אישיים של לקוחות.",
      qa3Q: "מה מקבלים בתשובה?",
      qa3A: "דוח קצר וברור למייל תוך 48 שעות: איפה המשתמשים נעצרים, למה זה קורה, ומה הדבר האחד ששווה לבדוק.",

      // Demo Page
      demoEyebrow: "דוח לדוגמה · מערכת לקביעת תורים",
      demoTitleHtml: 'איך נראה אבחון מלא של <span dir="ltr" class="brand-inline">UoonLiX</span>',
      demoSubtitle: "לקוחה רוצה לקבוע פגישת ייעוץ. ארבעה מסכים, ובאחד מהם היא נעצרת. זו דוגמה להמחשה עם נתונים מומצאים.",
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

      dL1Title: "מה זיהינו",
      dL1Intro: "רק עובדות שרואים במסכים עצמם. לחצו על ממצא כדי לסמן אותו למעלה.",
      dF1Loc: "מסכים 1 ו-3",
      dF1Text: "כרטיס אשראי נדרש במסך 3. במסכים 1 ו-2 אין לו שום אזכור.",
      dF2Loc: "מסך 3",
      dF2Text: "ליד שדה הכרטיס לא כתוב אם מחייבים עכשיו, וכמה.",
      dF3Loc: "מסכים 3 ו-4",
      dF3Text: 'תנאי הביטול מופיעים רק במסך 4, אחרי הלחיצה על "אישור".',

      dL2Title: "למה זה קורה",
      dL2K1: "איפה המשתמש נעצר",
      dL2V1: "הלקוחה נעצרת ליד שדה כרטיס האשראי.",
      dL2K2: "ההסבר המפתה",
      dL2V2: '"הטופס ארוך מדי". אבל יש בו רק שלושה שדות.',
      dL2K3: "ההשערה",
      dL2V3: "מבקשים ממנה להתחייב לפני שהיא יודעת אם תחויב עכשיו. התשובה כבר קיימת, אבל מופיעה מסך אחד מאוחר מדי.",
      dL2K4: "איך נדע אם טעינו",
      dL2V4: "אם גם כשהתנאים כתובים ליד השדה אנשים ממשיכים להיעצר באותו מקום, ההשערה שגויה.",

      dL3Title: "במה זה תלוי",
      dL3K1: "מה עובד לטובת התהליך",
      dL3V1: "השירות והמועד כבר נבחרו. הביטול באמת ללא עלות.",
      dL3K2: "מה חוסם",
      dL3V2: 'אין תשובה לשאלה "מחייבים אותי עכשיו?" ברגע שבו היא עולה.',
      dL3K3: "מה עדיין לא ידוע",
      dL3V3: "כמה לקוחות נעצרות כאן בפועל, וכמה מהן קובעות בטלפון במקום.",

      dL4Title: "מה כדאי לעשות",
      dL4Intro: "אותם ארבעה מסכים. ההמלצה משתנה לפי מה שקורה אצלכם בפועל:",
      dVerdictTabsAria: "בחירת תוצאה אפשרית",
      dTabChange: "יש שינוי שכדאי לבדוק",
      dTabLeave: "עדיף להשאיר את המצב כפי שהוא",
      dTabMissing: "חסר מידע כדי לקבל החלטה",
      dEvidenceLabel: "מה רואים בנתונים",
      dRecommendLabel: "ההמלצה שלנו",
      verdicts: {
        change: {
          evidence: "חמש לקוחות קיבלו את המשימה. ארבע נעצרו בשדה כרטיס האשראי ושאלו אם מחייבים עכשיו.",
          reportHtml: '<strong>שינוי אחד לבדיקה:</strong> להקדים את השורה ממסך 4 אל מעל שדה הכרטיס: "לא מחייבים עכשיו. ביטול ללא עלות עד 24 שעות לפני הפגישה". לא נוגעים בשום דבר אחר. <strong>איך נדע שעבד:</strong> בודקים עם חמש לקוחות נוספות אם השאלה והעצירה נעלמו.'
        },
        leave: {
          evidence: "מתוך 40 לקוחות שהגיעו למסך 3, 37 השלימו את ההזמנה. אף אחת לא פנתה לשאול על חיוב.",
          reportHtml: "<strong>משאירים כמו שזה.</strong> הפער קיים על המסך, אבל אין סימן שהוא עוצר לקוחות בפועל. <strong>מתי לחזור לבדוק:</strong> אם יתחילו להגיע שאלות או נטישה סביב החיוב."
        },
        missing: {
          evidence: "קיבלנו רק את ארבעת צילומי המסך, בלי נתוני השלמה או תצפית על לקוחות.",
          reportHtml: "<strong>לא מנחשים.</strong> יש פער ויש השערה, אבל עדיין אין סימן שמישהי באמת נעצרה כאן. <strong>מה חסר כדי להכריע:</strong> כמה מגיעות למסך 3 וכמה מסיימות, או שלוש לקוחות שינסו לקבוע תור מולכם."
        }
      },
      demoClosingTitle: "רוצים אבחון ממוקד כזה גם לתהליך שלכם?"
    },

    en: {
      dir: "ltr",
      lang: "en",
      toggleLabel: "עב",
      toggleAria: "החלפת שפה לעברית",

      // Titles
      homeTitle: "UoonLiX | Where users get stuck, why, and what to test",
      pilotTitleDoc: "UoonLiX | Request a Diagnosis",
      demoTitleDoc: "UoonLiX | Sample Report",

      // Shared Nav & Footer
      navHome: "Home",
      backHome: "Back to home",
      navSampleReport: "Sample report",
      navRequestDiag: "Request diagnosis",
      footerAria: "Footer links",

      // Homepage Hero
      heroTitle: "Where users get stuck, why, and the one thing worth testing.",
      heroSubtitleLine1: "Customers starting a signup, checkout, or booking and dropping off?",
      heroSubtitleLine2: "Before investing time and money in changes, find out what is worth testing and whether anything needs to change at all.",
      heroSubtitleLine3: "Send 3-5 screenshots and get a short report with one focused recommendation.",
      heroCta: "Send screens for review",
      heroSecondary: "View sample report",
      heroCaption: "No access to your system or code required.",
      videoEyebrow: "How it works in 30 seconds",
      videoTitle: "Watch one real drop-off moment in 30 seconds.",
      videoPlayLabel: "Watch walkthrough (0:32)",
      videoPlayAria: "Play walkthrough video",
      videoAria: "UoonLiX 30-second product walkthrough",
      videoCaption: "32 seconds · Hebrew narration · Illustrative example",

      // Homepage Example Section
      exampleEyebrow: "Illustrative example · Appointment booking flow",
      exampleScreensAria: "Three sample screens",
      exScreen1: "Choose service",
      exScreen2: "Pick a time",
      exScreen3: "Payment",
      exFocusBadge: "Sticking point",
      exWhereTitle: "Where?",
      exWhereBody: "On the screen asking for a credit card.",
      exWhyTitle: "Why?",
      exWhyBody: "The customer may not know whether she will be charged right now.",
      exCheckTitle: "What is worth testing?",
      exCheckBody: "Whether clarifying billing terms before the card field reduces drop-off.",
      exFullReportLink: "View the full sample report",

      // Homepage Differentiator
      diffHeadline: "Not every issue needs a fix. Sometimes the smartest move is to change nothing at all.",
      out1Title: "There is one change worth testing.",
      out1Desc: "We found a clear sticking point and one focused adjustment you can test right away.",
      out2Title: "Better to leave it as is.",
      out2Desc: "Even if a screen looks imperfect, users move past it smoothly and touching it adds risk.",
      out3Title: "More information is needed to decide.",
      out3Desc: "We tell you exactly what is missing so you can decide with confidence instead of guessing.",

      // Closing CTA
      closingTitle: "Want to see where your users pause?",
      closingCta: "Send screens for review",
      closingCaption: "3-5 screenshots and a short note. No system access needed.",

      // Pilot Page
      pilotTitle: "Let's find where your users get stuck.",
      pilotSubtitle: "A few screenshots and a short note. That is all we need.",
      fGoalLabel: "What is the user trying to do?",
      fGoalPlaceholder: "Example: Book an appointment on our website",
      fSignalLabel: "What makes you think there is a problem?",
      fSignalPlaceholder: "Example: Customers start booking and drop off before confirming",
      fFilesLabel: "Attach 3-5 screenshots in order",
      fFilesHint: "Capture the steps in order, from the start of the action until it finishes or stops.",
      fDropAction: "Choose files or drag them here",
      fDropCaption: "No personal customer details · PNG, JPG or WebP · up to 5 files (max 8MB each)",
      fEmailLabel: "Where should we send your diagnosis?",
      pilotInfoLine: "During the pilot: free of charge · Delivered within 48 hours · Screenshots are used strictly for your diagnosis.",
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
      qa2A: "They are used exclusively to prepare your diagnosis and are never shared with third parties. Please blur or use dummy data for any personal details.",
      qa3Q: "What will we receive back?",
      qa3A: "A short, clear report by email within 48 hours: where users pause, why it happens, and the one thing worth testing.",

      // Demo Page
      demoEyebrow: "Sample report · Appointment booking flow",
      demoTitleHtml: 'What a full <span class="brand-inline">UoonLiX</span> diagnosis looks like',
      demoSubtitle: "A customer wants to book a consultation. Four screens, and on one of them she hesitates. This is an illustrative example with sample numbers.",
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

      dL1Title: "What we noticed",
      dL1Intro: "Only facts visible on the screens themselves. Select a finding to highlight it above.",
      dF1Loc: "Screens 1 & 3",
      dF1Text: "A credit card is requested on screen 3, with no mention of it on screens 1 or 2.",
      dF2Loc: "Screen 3",
      dF2Text: "Next to the card field, it does not say whether you are charged immediately or how much.",
      dF3Loc: "Screens 3 & 4",
      dF3Text: 'Cancellation and billing terms only appear on screen 4, after clicking "Confirm".',

      dL2Title: "Why this happens",
      dL2K1: "Where the user pauses",
      dL2V1: "The customer stops at the credit card field.",
      dL2K2: "The tempting explanation",
      dL2V2: '"The form is too long." Yet it only has three fields.',
      dL2K3: "The hypothesis",
      dL2V3: "She is asked to commit before knowing whether she will be charged now. The answer already exists, just one screen too late.",
      dL2K4: "How we would know we are wrong",
      dL2V4: "If users still pause at the exact same spot after the terms appear beside the field, the hypothesis is wrong.",

      dL3Title: "What it depends on",
      dL3K1: "Working in its favor",
      dL3V1: "The service and time slot are already chosen. Cancellation truly is free.",
      dL3K2: "What gets in the way",
      dL3V2: 'No answer to "Am I being charged right now?" at the moment the question arises.',
      dL3K3: "Still unknown",
      dL3V3: "How many customers actually stop here, and how many call by phone instead.",

      dL4Title: "What to do next",
      dL4Intro: "The exact same four screens. The recommendation changes depending on what happens in practice:",
      dVerdictTabsAria: "Choose a possible outcome",
      dTabChange: "One change worth testing",
      dTabLeave: "Better to leave as is",
      dTabMissing: "Not enough information yet",
      dEvidenceLabel: "What the data shows",
      dRecommendLabel: "Our recommendation",
      verdicts: {
        change: {
          evidence: "Five customers tried the task. Four paused at the card field and asked if they would be charged immediately.",
          reportHtml: '<strong>One change to test:</strong> Move the reassurance line from screen 4 directly above the card field: "No charge today. Free cancellation up to 24 hours before the session." Change nothing else. <strong>How to check:</strong> Run five more customers through and see if the hesitation disappears.'
        },
        leave: {
          evidence: "Out of 40 customers who reached screen 3, 37 completed booking. None contacted support about billing.",
          reportHtml: "<strong>Leave it as is.</strong> The gap exists on screen, but there is no sign it actually stops customers. <strong>When to revisit:</strong> If billing questions or drop-offs start showing up."
        },
        missing: {
          evidence: "We only received the four screenshots, with no completion numbers or user observations.",
          reportHtml: "<strong>Do not guess.</strong> There is a gap and a hypothesis, but no proof anyone is stopping here yet. <strong>What is missing:</strong> How many reach screen 3 versus finish, or watching three customers try to book."
        }
      },
      demoClosingTitle: "Want a focused diagnosis like this for your own flow?"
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

        lastUploadedCount = typeof data.uploaded_count === "number" ? data.uploaded_count : selectedFiles.length;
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
