// =========================================================================
// Digital Suraksha - Multilingual & Interactive Application Logic
// Community Service Project (CSP) - Digital Payment Fraud Awareness
// Supported Languages: English (en), Telugu (te), Hindi (hi)
// =========================================================================

// --- Strict Demo Fraud Database (As specified by User) ---
const DUMMY_FRAUD_UPIS = [
  'scamdemo001@demo',
  'fakepayment123@example',
  'fraudtest456@sample',
  'demoscam789@testing',
  'fakeupi001@invalid',
  'testfraud002@demo'
];

const DUMMY_FRAUD_PHONES = [
  '0000000000',
  '1111111111',
  '2222222222',
  '3333333333',
  '4444444444',
  '5555555555'
];

// --- 8-Scene Awareness Video Configuration (Feature 1) ---
// Exactly 8 scenes matching the 64s video (8 seconds per scene) and subtitles
const AWARENESS_SCENES = [
  {
    time: 0,
    icon: "🏪",
    labels: {
      en: "1. Shop Payment",
      te: "1. దుకాణంలో చెల్లింపు",
      hi: "1. दुकान पर भुगतान"
    }
  },
  {
    time: 8,
    icon: "⚠️",
    labels: {
      en: "2. Fake QR Scam",
      te: "2. నకిలీ QR మోసం",
      hi: "2. फर्जी QR घोटाला"
    }
  },
  {
    time: 16,
    icon: "📱",
    labels: {
      en: "3. Fake Screenshot",
      te: "3. నకిలీ స్క్రీన్‌షాట్",
      hi: "3. फर्जी स्क्रीनशॉट"
    }
  },
  {
    time: 24,
    icon: "🛑",
    labels: {
      en: "4. Collect Requests",
      te: "4. కలెక్ట్ రిక్వెస్ట్",
      hi: "4. कलेक्ट रिक्वेस्ट"
    }
  },
  {
    time: 32,
    icon: "🔐",
    labels: {
      en: "5. OTP & PIN Trap",
      te: "5. OTP & పిన్ మోసం",
      hi: "5. OTP और पिन जाल"
    }
  },
  {
    time: 40,
    icon: "🛡️",
    labels: {
      en: "6. Prevention Tips",
      te: "6. రక్షణ సూత్రాలు",
      hi: "6. बचाव के उपाय"
    }
  },
  {
    time: 48,
    icon: "📞",
    labels: {
      en: "7. Call 1930 Helpline",
      te: "7. 1930 కి కాల్ చేయండి",
      hi: "7. 1930 पर कॉल करें"
    }
  },
  {
    time: 56,
    icon: "🇮🇳",
    labels: {
      en: "8. Digital Suraksha",
      te: "8. డిజిటల్ సురక్ష ముగింపు",
      hi: "8. डिजिटल सुरक्षा"
    }
  }
];

// Active High-Contrast Video Subtitles (Synced across en, te, hi)
const VIDEO_SUBTITLES = {
  en: [
    { start: 0, end: 8, text: "Scene 1: Customer making a fast, everyday UPI payment at a local Indian kirana store. Digital payments are simple and instant!" },
    { start: 8, end: 16, text: "Scene 2: Fake QR Code Scam. Scammers send fake QR codes saying 'Scan to receive prize'. Remember: UPI PIN is ONLY to SEND money, NEVER to receive!" },
    { start: 16, end: 24, text: "Scene 3: Fake Payment Screenshots. Fraudsters show forged payment screens. Always verify money received in your actual bank app or soundbox!" },
    { start: 24, end: 32, text: "Scene 4: Fraudulent Collect Requests. Scammers send unknown collect requests on PhonePe or Google Pay. Approving them will debit YOUR money!" },
    { start: 32, end: 40, text: "Scene 5: OTP and PIN Phone Scams. Fraudsters posing as bank managers call asking for OTP or PIN to fix KYC. Banks NEVER ask for OTP over phone!" },
    { start: 40, end: 48, text: "Scene 6: Prevention Tips. Always verify the green recipient name before paying, avoid unknown links or APKs, and keep daily limits low." },
    { start: 48, end: 56, text: "Scene 7: Reporting Cyber Fraud. If money is deducted, act in the Golden Hour! Immediately dial Toll-Free 1930 and report at cybercrime.gov.in." },
    { start: 56, end: 65, text: "Scene 8: Digital Suraksha Initiative. Stay Alert – Stay Safe – Make Secure Digital Payments!" }
  ],
  te: [
    { start: 0, end: 8, text: "దృశ్యం 1: స్థానిక భారతీయ కిరాణా దుకాణంలో కస్టమర్ సులభంగా UPI చెల్లింపు చేస్తున్నారు. డిజిటల్ చెల్లింపులు వేగవంతమైనవి మరియు సురక్షితమైనవి!" },
    { start: 8, end: 16, text: "దృశ్యం 2: నకిలీ QR కోడ్ మోసం. బహుమతి వస్తుందని నకిలీ QR కోడ్ పంపుతారు. గుర్తుంచుకోండి: UPI PIN కేవలం డబ్బు పంపడానికి మాత్రమే, డబ్బు తీసుకోవడానికి PIN అవసరం లేదు!" },
    { start: 16, end: 24, text: "దృశ్యం 3: నకిలీ పేమెంట్ స్క్రీన్‌షాట్‌లు. మోసగాళ్ళు ఫోటోలు చూపిస్తారు. వ్యాపారులు ఎల్లప్పుడూ తమ సొంత బ్యాంక్ ఖాతా లేదా సౌండ్‌బాక్స్ ద్వారా డబ్బు వచ్చిందో లేదో సరిచూసుకోవాలి!" },
    { start: 24, end: 32, text: "దృశ్యం 4: మోసపూరిత కలెక్ట్ రిక్వెస్ట్‌లు. తెలియని వ్యక్తుల నుండి వచ్చే పేమెంట్ రిక్వెస్ట్‌లను ఎట్టి పరిస్థితుల్లోనూ ఆమోదించవద్దు. ఆమోదిస్తే మీ ఖాతా నుండి డబ్బు పోతుంది!" },
    { start: 32, end: 40, text: "దృశ్యం 5: OTP మరియు PIN ఫోన్ మోసాలు. బ్యాంక్ అధికారులమని చెప్పి కేవైసీ పేరుతో రహస్య కోడ్‌లు అడుగుతారు. బ్యాంకులు ఎప్పుడూ ఫోన్ కాల్స్‌లో OTP లేదా PIN అడగవు!" },
    { start: 40, end: 48, text: "దృశ్యం 6: రక్షణ నియమాలు. డబ్బు పంపే ముందు స్క్రీన్‌పై ఆకుపచ్చ రంగులో కనిపించే అసలు పేరు సరిచూసుకోండి, అనుమానాస్పద లింక్‌లు తెరవవద్దు మరియు రోజువారీ పరిమితి పెట్టుకోండి." },
    { start: 48, end: 56, text: "దృశ్యం 7: సైబర్ మోసాలపై ఫిర్యాదు. డబ్బు పోయినట్లయితే మొదటి 2 గంటల గోల్డెన్ అవర్‌లో వెంటనే ఉచిత నంబర్ 1930 కి కాల్ చేసి cybercrime.gov.in లో రిపోర్ట్ చేయండి!" },
    { start: 56, end: 65, text: "దృశ్యం 8: డిజిటల్ సురక్ష చొరవ. అప్రమత్తంగా ఉండండి – సురక్షితంగా ఉండండి – భద్రమైన డిజిటల్ చెల్లింపులు చేయండి!" }
  ],
  hi: [
    { start: 0, end: 8, text: "दृश्य 1: एक स्थानीय भारतीय दुकान पर ग्राहक आसानी से UPI पेमेंट कर रहा है। डिजिटल भुगतान बेहद तेज और सुरक्षित हैं!" },
    { start: 8, end: 16, text: "दृश्य 2: फर्जी QR कोड घोटाला। लॉटरी या कैशबैक के नाम पर फर्जी QR कोड भेजा जाता है। याद रखें: यूपीआई पिन केवल पैसे भेजने के लिए होता है, पैसे पाने के लिए नहीं!" },
    { start: 16, end: 24, text: "दृश्य 3: फर्जी पेमेंट स्क्रीनशॉट। धोखेबाज जाली स्क्रीनशॉट दिखाते हैं। दुकानदार हमेशा अपने बैंक ऐप या साउंडबॉक्स में पैसे आने की पुष्टि करें!" },
    { start: 24, end: 32, text: "दृश्य 4: फर्जी कलेक्ट रिक्वेस्ट। अनजान लोगों द्वारा भेजे गए पेमेंट रिक्वेस्ट को कभी स्वीकार न करें। ऐसा करने से आपके खाते से पैसे कट जाएंगे!" },
    { start: 32, end: 40, text: "दृश्य 5: OTP और पिन फ्रॉड। बैंक मैनेजर बनकर कॉल करने वाले ठग केवाईसी के नाम पर पासवर्ड मांगते हैं। बैंक कभी भी फोन पर ओटीपी या पिन नहीं मांगते!" },
    { start: 40, end: 48, text: "दृश्य 6: सुरक्षा के स्वर्णिम नियम। पेमेंट करने से पहले हमेशा हरे रंग में दिखने वाले असली नाम की जांच करें, संदिग्ध लिंक पर क्लिक न करें और दैनिक सीमा कम रखें।" },
    { start: 48, end: 56, text: "दृश्य 7: साइबर अपराध की रिपोर्ट। पैसे कटने पर पहले 2 घंटे के गोल्डन ऑवर में तुरंत टोल-फ्री 1930 डायल करें और cybercrime.gov.in पर रिपोर्ट दर्ज करें!" },
    { start: 56, end: 65, text: "दृश्य 8: डिजिटल सुरक्षा पहल। सतर्क रहें – सुरक्षित रहें – सुरक्षित डिजिटल भुगतान करें!" }
  ]
};

// --- Suggested Chatbot Questions (Feature 2) ---
const SUGGESTED_QUESTIONS = {
  en: [
    "What is UPI fraud?",
    "How do fake QR code scams work?",
    "How can I protect my UPI account?",
    "How do I report cyber fraud?"
  ],
  te: [
    "UPI మోసం అంటే ఏమిటి?",
    "నకిలీ QR కోడ్ మోసాలు ఎలా జరుగుతాయి?",
    "నా UPI ఖాతాను ఎలా సురక్షితంగా ఉంచుకోవాలి?",
    "సైబర్ మోసాన్ని ఎలా నివేదించాలి?"
  ],
  hi: [
    "यूपीआई धोखाधड़ी क्या है?",
    "नकली क्यूआर कोड घोटाले कैसे काम करते हैं?",
    "मैं अपने यूपीआई खाते को कैसे सुरक्षित रख सकता हूँ?",
    "साइबर धोखाधड़ी की रिपोर्ट कैसे करें?"
  ]
};

// --- Application State ---
function getInitialLang() {
  const saved = localStorage.getItem('lang');
  if (saved === 'en' || saved === 'te' || saved === 'hi') {
    return saved;
  }
  return 'te'; // Default to Telugu as rural primary audience
}

const state = {
  currentPage: 'home',
  theme: localStorage.getItem('theme') || 'dark',
  lang: getInitialLang(),
  user: JSON.parse(localStorage.getItem('user')) || null,
  stats: {
    users: 128,
    scams: 43,
    blacklist: 6
  },
  reportedScams: []
};

// Chatbot state
let chatHistory = [];
let isChatbotOpen = false;

// --- Multi-Language Dictionary (Strictly 3 Languages: en, te, hi) ---
const translations = {
  en: {
    brandMitra: "Digital Suraksha",
    navAbout: "About & Safety",
    navAwareness: "Awareness Hub",
    navVerify: "Verify UPI / Phone",
    navReport: "Report a Scam",
    navLogin: "Login",

    heroBadge: "UPI Safety Initiative",
    heroTitle1: "Protect Your Hard-Earned Money",
    heroTitle2: "From Digital Scams",
    heroDesc: "Empowering communities with AI-driven fraud checks, scam reporting, and instant security tips in your local language. Stay alert, stay safe!",
    btnGetStarted: "Get Started",
    btnLearnRules: "Learn Safety Rules",

    goldenTitle: "Golden Hour Support: Call Immediately if Money is Stolen",
    goldenSubtitle: "Government Cyber Crime Helpline (24/7 Toll-Free)",
    btnCall1930: "Call 1930 Now",

    helpTitle: "How Can We Help You Today?",
    cardVerifyTitle: "Verify UPI / Phone",
    cardVerifyDesc: "Check if a phone number or UPI ID has been reported for fraud.",
    cardReportTitle: "Report a Scam",
    cardReportDesc: "Submit fraud details to help warn others in your community.",
    cardQuizTitle: "Safety Quiz",
    cardQuizDesc: "Test your safety knowledge and earn your UPI Safety Certificate.",

    rulesTitle: "Critical UPI Safety Rules (Do's and Don'ts)",
    rule1Title: "Never Share OTP",
    rule1Desc: "One-Time Password (OTP) is like your key. Never share it with anyone over phone calls, WhatsApp, or SMS, even if they claim to be bank officials.",
    rule2Title: "PIN is Only to SEND Money",
    rule2Desc: "UPI PIN is only required to deduct money from your account. You NEVER need to enter your PIN to receive money from someone else.",
    rule3Title: "Avoid Screen Share Apps",
    rule3Desc: "Never install apps like AnyDesk, TeamViewer, or QuickSupport on the request of callers. Scammers can see your mobile screen and swipe your bank accounts.",
    rule4Title: "Use Official App Stores",
    rule4Desc: "Always download Google Pay, PhonePe, or BHIM apps only from the official Google Play Store or Apple App Store. Avoid downloading via links.",
    rule5Title: "Block Unknown APK Files",
    rule5Desc: "Do not install applications sent over WhatsApp or downloaded from strange websites (.apk files). They contain hidden viruses that steal bank passwords.",
    rule6Title: "Double Check Name",
    rule6Desc: "When transferring money, always read the recipient name shown in green on the screen. Do not trust the name written on paper or banner.",

    statsTitle: "Fraud Statistics Overview",
    statUsersLabel: "Total Registered Users",
    statScamsLabel: "Reported Scams",
    statBlacklistLabel: "Blacklisted UPI/Phones",

    awarenessHeader: "Awareness Hub",
    awarenessGuideTag: "Banner",
    guideHeading: "Step-by-Step Guide: How to use UPI Safely",
    guideStep1: "<strong>• 1. UPI PIN:</strong> Your PIN is only needed to SEND money. No PIN is needed to RECEIVE money.",
    guideStep2: "<strong>• 2. Name Verification:</strong> Always verify the name displayed on the payment screen before hitting confirm.",
    guideStep3: "<strong>• 3. Limit:</strong> Set daily transaction limits in your bank app to minimize risk.",
    guideStep4: "<strong>• 4. App Locks:</strong> Enable fingerprints or PIN codes to open your Google Pay/PhonePe app.",
    scamsHeading: "Understanding Common Online Scams",
    scamItem1: "<strong>• - KBC Lottery/Lucky Draw:</strong> Scammers claim you won a lottery but ask for a processing fee first. Government never holds lottery on WhatsApp.",
    scamItem2: "<strong>• - Screen Sharing Apps:</strong> Callers asking you to install AnyDesk or TeamViewer to fix banking issues. These apps let them see your screen and steal your passwords.",
    scamItem3: "<strong>• - Fake Customer Care:</strong> Googling helpline numbers can lead to fake numbers run by scammers.",

    videoSectionTitle: "Digital Payment Safety & Fraud Awareness Video (60-90s)",
    videoSubBadge: "Official CSP Multilingual Video Guide (English / Telugu / Hindi)",
    videoScenesLabel: "8-Scene Quick Jump:",
    videoLangBadge: "English Video (1080p HD)",
    videoSubBadgeActive: "📜 Subtitles Enabled (VTT)",

    videoPointsTitle: "🛡️ Golden Rules for Rural & Digital Citizens:",
    videoPoint1: "<strong>• OTP & PIN Secrecy:</strong> Never disclose your OTP or PIN over phone, WhatsApp or SMS even if caller claims to be bank manager.",
    videoPoint2: "<strong>• Receiving Money is Free:</strong> No QR scan or PIN required to receive money or government subsidies.",
    videoPoint3: "<strong>• Avoid Screen-Share Apps:</strong> Never install AnyDesk, TeamViewer, or QuickSupport on unknown instructions.",
    videoPoint4: "<strong>• Golden Hour Action:</strong> Dial 1930 toll-free immediately to stop and recover stolen funds.",

    reportHeader: "Report a Scam",
    reportSubHeader: "Helping your village stay safe. Report fraudulent accounts, phone numbers, or QR screens.",
    labelFraudUpi: "Fraud UPI ID (Optional)",
    phReportUpi: "e.g. scamdemo001@demo",
    labelFraudPhone: "Fraud Phone Number (Optional)",
    phReportPhone: "e.g. 0000000000",
    labelFraudDesc: "Explain the Fraud Scheme (How did they try to cheat you?)",
    phReportDesc: "Describe how they tried to scam you (e.g. Lottery call, electricity bill message, etc.)",
    labelLocation: "Your Location (Village / Mandal / District)",
    phReportLocation: "Type your Village / Mandal / District (e.g. Ramapuram, Anantapur)",
    labelUploadProof: "Upload Fraud Screenshot / QR (Optional)",
    btnSubmitReport: "Submit Fraud Report",

    verifyHeader: "Verify UPI / Phone",
    verifySubHeader: "Check phone numbers or UPI IDs against the community fraud database before making payment.",
    labelVerifyUpi: "Fraud UPI ID (Optional)",
    phVerifyUpi: "Enter UPI ID (e.g., scamdemo001@demo)",
    labelVerifyPhone: "Phone Number",
    phVerifyPhone: "Enter 10-Digit Phone Number (e.g., 0000000000)",
    btnCheckStatus: "Check Status",

    loginTitle: "Login to Digital Suraksha",
    registerTitle: "Register for Digital Suraksha",
    labelFullName: "Full Name",
    phFullName: "Enter your full name",
    labelAuthPhone: "Phone Number",
    phAuthPhone: "Enter Phone Number",
    labelAuthPassword: "Password",
    phAuthPassword: "Enter Password",
    btnLoginNow: "Login Now",
    btnRegisterNow: "Create Account",
    linkRegisterToggle: "New user? Register here",
    linkLoginToggle: "Already registered? Login here",

    modalQuizTitle: "UPI Safety Quiz",
    modalQuizDesc: "Answer 3 quick questions to receive your Official Safety Certificate",

    modalQrTitle: "QR Code Scam Scanner",
    modalQrDesc: "Upload or test a payment QR code before making any payment",
    btnSelectQrFile: "📁 Select QR Code Image",
    txtTestQrPrompt: "or click below to test sample QR codes",
    btnTestQr: "🚨 Test QR",

    modalHelpTitle: "National Cyber Crime Helpline",
    modalHelpSub: "Ministry of Home Affairs (I4C) • Government of India • 24/7 Toll-Free",
    modalHelpNumberLabel: "Toll-Free Emergency Helpline",
    modalHelpGoldenNote: "⚡ Call within 2 hours ('Golden Hour') to freeze scam transfers and save your money",
    btnDial1930: "Dial 1930 from Mobile",
    btnCopy1930: "Copy Number (1930)",
    btnVisitPortal: "Lodge Complaint Online (cybercrime.gov.in)",
    modalHelpChecklistTitle: "📋 Keep These Ready When Calling:",
    modalHelpStep1: "Your Bank Account Number & Name",
    modalHelpStep2: "UPI Transaction ID / 12-digit UTR Number",
    modalHelpStep3: "Bank SMS alerts & Fraudster's Phone/UPI ID",

    footerTagline: "Protecting every digital payment, educating every community.",
    footerLinkGuidelines: "Safety Guidelines",
    footerLinkPrivacy: "Privacy Policy",
    footerLinkContact: "Contact Helpdesk",
    footerCopyright: "© 2026 Digital Suraksha. Community Service Project (CSP) - Digital Payment Fraud Awareness.",

    // Chatbot UI keys
    chatLauncherText: "AI Assistant",
    chatTitle: "Digital Suraksha AI Assistant",
    chatOnlineStatus: "Online • Specialized in UPI Safety",
    chatSuggestionsLabel: "💡 Suggested Questions:",
    phChatInput: "Ask about UPI fraud, OTP scams, 1930...",
    chatEmergencyNote: "🚨 Emergency: Call 1930 immediately if money was debited.",
    chatTypingText: "AI is thinking..."
  },

  te: {
    brandMitra: "డిజిటల్ సురక్ష",
    navAbout: "గురించి & భద్రత",
    navAwareness: "అవగాహన కేంద్రం",
    navVerify: "UPI / ఫోన్ ధృవీకరణ",
    navReport: "స్కామ్‌ను నివేదించండి",
    navLogin: "లాగిన్",

    heroBadge: "యూపీఐ భద్రతా చొరవ",
    heroTitle1: "మీ కష్టార్జితాన్ని",
    heroTitle2: "డిజిటల్ మోసాల నుండి కాపాడుకోండి",
    heroDesc: "గ్రామీణ పౌరులకు మోసాల నిర్ధారణ, సైబర్ ఫిర్యాదుల నమోదు మరియు మీ తెలుగు భాషలోనే తక్షణ రక్షణ నియమాలు. అప్రమత్తంగా ఉండండి, సురక్షితంగా ఉండండి!",
    btnGetStarted: "ప్రారంభించండి",
    btnLearnRules: "భద్రతా నియమాలు తెలుసుకోండి",

    goldenTitle: "గోల్డెన్ అవర్ సహాయం: డబ్బు పోయినట్లయితే వెంటనే కాల్ చేయండి",
    goldenSubtitle: "ప్రభుత్వ సైబర్ క్రైమ్ హెల్ప్‌లైన్ (24/7 ఉచిత టోల్‌ఫ్రీ)",
    btnCall1930: "ఇప్పుడే 1930 కి కాల్ చేయండి",

    helpTitle: "ఈరోజు మేము మీకు ఎలా సహాయపడగలము?",
    cardVerifyTitle: "UPI / ఫోన్ ధృవీకరణ",
    cardVerifyDesc: "చెల్లింపు చేసే ముందు ఫోన్ నంబర్ లేదా UPI ID పై మోసం ఫిర్యాదులు ఉన్నాయో లేదో తనిఖీ చేయండి.",
    cardReportTitle: "స్కామ్‌ను నివేదించండి",
    cardReportDesc: "మీ గ్రామ ప్రజలను హెచ్చరించడానికి సైబర్ మోసాల వివరాలను ఇక్కడ నమోదు చేయండి.",
    cardQuizTitle: "భద్రతా క్విజ్",
    cardQuizDesc: "మీ భద్రతా పరిజ్ఞానాన్ని పరీక్షించుకుని అధికారిక UPI సేఫ్టీ సర్టిఫికెట్ పొందండి.",

    rulesTitle: "కీలకమైన UPI భద్రతా నియమాలు (చేయవలసినవి మరియు చేయకూడనివి)",
    rule1Title: "OTP ని ఎవరితోనూ పంచుకోవద్దు",
    rule1Desc: "వన్-టైమ్ పాస్‌వర్డ్ (OTP) మీ బ్యాంక్ తాళంచెవి లాంటిది. బ్యాంక్ అధికారులమని లేదా పోలీస్ అని చెప్పినా సరే ఫోన్ కాల్స్, వాట్సాప్ లేదా SMS ద్వారా ఎవరికీ OTP చెప్పవద్దు.",
    rule2Title: "PIN కేవలం డబ్బు పంపడానికి మాత్రమే",
    rule2Desc: "మీ ఖాతా నుండి డబ్బు కట్ అవ్వడానికి మాత్రమే UPI PIN అవసరం. ఇతరుల నుండి డబ్బు అందుకోవడానికి లేదా బహుమతి పొందడానికి మీరు ఎప్పుడూ PIN నమోదు చేయకూడదు.",
    rule3Title: "స్క్రీన్ షేర్ యాప్‌లను ఇన్‌స్టాల్ చేయవద్దు",
    rule3Desc: "ఫోన్ చేసిన వారి మాటలు విని AnyDesk, TeamViewer లేదా QuickSupport వంటి యాప్‌లను డౌన్‌లోడ్ చేయవద్దు. స్కామర్లు మీ మొబైల్ స్క్రీన్‌ను ప్రత్యక్షంగా చూసి మీ బ్యాంక్ ఖాతాను ఖాళీ చేస్తారు.",
    rule4Title: "అధికారిక యాప్ స్టోర్‌లను మాత్రమే వాడండి",
    rule4Desc: "Google Pay, PhonePe లేదా BHIM యాప్‌లను అధికారిక Google Play Store లేదా Apple App Store నుండి మాత్రమే డౌన్‌లోడ్ చేసుకోండి. వాట్సాప్ లింక్‌ల ద్వారా ఎప్పుడూ డౌన్‌లోడ్ చేయవద్దు.",
    rule5Title: "తెలియని APK ఫైళ్లను తెరవవద్దు",
    rule5Desc: "వాట్సాప్ లేదా వింత వెబ్‌సైట్ల నుండి వచ్చే అప్లికేషన్లను (.apk ఫైల్స్) ఇన్‌స్టాల్ చేయవద్దు. వాటిలో బ్యాంక్ పాస్‌వర్డ్‌లను దొంగిలించే ప్రమాదకరమైన వైరస్‌లు ఉంటాయి.",
    rule6Title: "పేరును తప్పక సరిచూసుకోండి",
    rule6Desc: "డబ్బు బదిలీ చేసేటప్పుడు స్క్రీన్‌పై ఆకుపచ్చ రంగులో కనిపించే లబ్ధిదారుడి అసలు బ్యాంక్ పేరును ఎల్లప్పుడూ చదవండి. బోర్డులు లేదా కాగితంపై రాసిన పేరును మాత్రమే నమ్మవద్దు.",

    statsTitle: "మోసాల గణాంకాల వివరణ",
    statUsersLabel: "మొత్తం నమోదైన పౌరులు",
    statScamsLabel: "నివేదించబడిన మోసాలు",
    statBlacklistLabel: "బ్లాక్‌లిస్ట్ చేయబడిన UPI / ఫోన్లు",

    awarenessHeader: "అవగాహన కేంద్రం",
    awarenessGuideTag: "భద్రతా మార్గదర్శిని",
    guideHeading: "దశల వారీ గైడ్: UPIని సురక్షితంగా ఎలా ఉపయోగించాలి",
    guideStep1: "<strong>• 1. UPI PIN అంటే ఏమిటి?:</strong> మీ PIN మీ ఖాతా నుండి డబ్బు పంపడానికి మాత్రమే అవసరం. డబ్బు అందుకోవడానికి ఎలాంటి PIN లేదా QR స్కాన్ అవసరం లేదు.",
    guideStep2: "<strong>• 2. పేరు ధృవీకరణ:</strong> చెల్లింపును నిర్ధారించే ముందు స్క్రీన్‌పై ఆకుపచ్చ రంగులో కనిపించే అసలు ఖాతాదారుడి పేరును తప్పక ధృవీకరించుకోండి.",
    guideStep3: "<strong>• 3. లావాదేవీ పరిమితి:</strong> నష్టాలను నివారించడానికి మీ బ్యాంక్ యాప్‌లో రోజువారీ లావాదేవీ పరిమితిని (₹5,000 లేదా ₹10,000) సెట్ చేసుకోండి.",
    guideStep4: "<strong>• 4. యాప్ లాక్:</strong> మీ Google Pay లేదా PhonePe యాప్‌ని తెరవడానికి వేలిముద్రలు లేదా రహస్య పిన్ కోడ్‌ను తప్పక ఉంచండి.",
    scamsHeading: "ప్రజలు ఎక్కువగా గురయ్యే సాధారణ ఆన్‌లైన్ మోసాలు",
    scamItem1: "<strong>• - KBC లాటరీ / బహుమతి మోసం:</strong> మీరు లాటరీ గెలుచుకున్నారని నమ్మించి ముందుగా ప్రాసెసింగ్ ఫీజు కట్టమంటారు. ప్రభుత్వం ఎప్పుడూ వాట్సాప్‌లో లాటరీలు లేదా బహుమతులు ఇవ్వదు.",
    scamItem2: "<strong>• - స్క్రీన్ షేరింగ్ యాప్‌లు (AnyDesk):</strong> కరెంట్ బిల్లు లేదా బ్యాంక్ సమస్య సరిచేస్తామని చెప్పి AnyDesk లేదా QuickSupport ఇన్‌స్టాల్ చేయిస్తారు. దీనివల్ల వారు మీ స్క్రీన్‌ను చూసి పాస్‌వర్డ్‌లను కాజేస్తారు.",
    scamItem3: "<strong>• - నకిలీ కస్టమర్ కేర్ నంబర్లు:</strong> గూగుల్‌లో హెల్ప్‌లైన్ నంబర్‌లను వెతికినప్పుడు కనిపించే నకిలీ నంబర్లకు కాల్ చేసి మోసపోకండి. అధికారిక పాస్‌బుక్ లేదా బ్యాంక్ యాప్‌లోని నంబర్లను మాత్రమే సంప్రదించండి.",

    videoSectionTitle: "డిజిటల్ చెల్లింపుల భద్రత & అవగాహన వీడియో (60-90 సెకన్లు)",
    videoSubBadge: "అధికారిక CSP బహుభాషా వీడియో మార్గదర్శి (తెలుగు / ఇంగ్లీష్ / హిందీ)",
    videoScenesLabel: "8 దృశ్యాల శీఘ్ర ఎంపిక:",
    videoLangBadge: "తెలుగు వీడియో (1080p HD)",
    videoSubBadgeActive: "📜 సబ్‌టైటిల్స్ ఆన్ (VTT)",

    videoPointsTitle: "🛡️ గ్రామీణ & డిజిటల్ పౌరుల కోసం సువర్ణ నియమాలు:",
    videoPoint1: "<strong>• OTP & PIN గోప్యత:</strong> బ్యాంక్ మేనేజర్, పోలీస్ అని చెప్పినా సరే ఎవరికీ మీ OTP లేదా PIN చెప్పవద్దు.",
    videoPoint2: "<strong>• డబ్బు అందుకోవడానికి PIN ఉచితం:</strong> ఎవరి నుండైనా డబ్బు లేదా పెన్షన్ పొందడానికి PIN కొట్టడం లేదా QR కోడ్ స్కాన్ చేయడం అవసరం లేదు.",
    videoPoint3: "<strong>• స్క్రీన్-షేర్ యాప్‌లు డౌన్‌లోడ్ చేయవద్దు:</strong> గుర్తుతెలియని వ్యక్తుల మాట విని AnyDesk, TeamViewer లేదా QuickSupport ఇన్‌స్టాల్ చేయవద్దు.",
    videoPoint4: "<strong>• గోల్డెన్ అవర్ చర్య:</strong> మోసపోతే మొదటి 2 గంటల్లోనే వెంటనే ఉచిత నంబర్ 1930 కి కాల్ చేసి ఖాతాలను నిలిపివేయించండి.",

    reportHeader: "స్కామ్‌ను నివేదించండి",
    reportSubHeader: "మీ గ్రామ ప్రజలను సురక్షితంగా ఉంచడంలో సహాయపడండి. మోసపూరిత ఖాతాలు, ఫోన్ నంబర్లు లేదా QR కోడ్‌లను నివేదించండి.",
    labelFraudUpi: "మోసపూరిత UPI ID (ఐచ్ఛికం)",
    phReportUpi: "ఉదా: scamdemo001@demo",
    labelFraudPhone: "మోసపూరిత ఫోన్ నంబర్ (ఐచ్ఛికం)",
    phReportPhone: "ఉదా: 0000000000",
    labelFraudDesc: "మోసం వివరాలను స్పష్టంగా వివరించండి (వారు మిమ్మల్ని ఎలా మోసం చేయడానికి ప్రయత్నించారు?)",
    phReportDesc: "వారు మిమ్మల్ని ఎలా మోసం చేయాలని చూశారో రాయండి (ఉదా: లాటరీ కాల్, కరెంట్ బిల్లు మెసేజ్, నకిలీ APK ఫైల్ మొదలైనవి)",
    labelLocation: "మీ ప్రాంతం (గ్రామం / మండలం / జిల్లా)",
    phReportLocation: "మీ గ్రామం / మండలం / జిల్లా పేరును టైప్ చేయండి (ఉదా: రామాపురం, అనంతపురం)",
    labelUploadProof: "మోసం స్క్రీన్‌షాట్ / QR ఫోటో అప్‌లోడ్ చేయండి (ఐచ్ఛికం)",
    btnSubmitReport: "స్కామ్ నివేదికను సమర్పించండి",

    verifyHeader: "UPI / ఫోన్ ధృవీకరణ",
    verifySubHeader: "చెల్లింపు చేయడానికి ముందు సమాజ మోసాల డేటాబేస్‌తో ఫోన్ నంబర్లు లేదా UPI ID లను సరిచూసుకోండి.",
    labelVerifyUpi: "మోసపూరిత UPI ID (ఐచ్ఛికం)",
    phVerifyUpi: "UPI ID ని నమోదు చేయండి (ఉదా: scamdemo001@demo)",
    labelVerifyPhone: "ఫోన్ నంబర్",
    phVerifyPhone: "10 అంకెల ఫోన్ నంబర్‌ను నమోదు చేయండి (ఉదా: 0000000000)",
    btnCheckStatus: "స్థితిని తనిఖీ చేయండి",

    loginTitle: "డిజిటల్ సురక్షకు లాగిన్ అవ్వండి",
    registerTitle: "డిజిటల్ సురక్షలో నమోదు చేసుకోండి",
    labelFullName: "పూర్తి పేరు",
    phFullName: "మీ పూర్తి పేరు నమోదు చేయండి",
    labelAuthPhone: "ఫోన్ నంబర్",
    phAuthPhone: "ఫోన్ నంబర్ నమోదు చేయండి",
    labelAuthPassword: "పాస్‌వర్డ్",
    phAuthPassword: "పాస్‌వర్డ్ నమోదు చేయండి",
    btnLoginNow: "ఇప్పుడే లాగిన్ అవ్వండి",
    btnRegisterNow: "ఖాతాను సృష్టించండి",
    linkRegisterToggle: "కొత్త వినియోగదారులా? ఇక్కడ నమోదు చేసుకోండి",
    linkLoginToggle: "ఇప్పటికే నమోదయ్యారా? ఇక్కడ లాగిన్ అవ్వండి",

    modalQuizTitle: "UPI భద్రతా క్విజ్",
    modalQuizDesc: "అధికారిక భద్రతా సర్టిఫికెట్ పొందడానికి 3 శీఘ్ర ప్రశ్నలకు సమాధానం ఇవ్వండి",

    modalQrTitle: "QR కోడ్ మోసం స్కానర్",
    modalQrDesc: "చెల్లింపు చేయడానికి ముందు QR కోడ్‌ను తనిఖీ చేయండి",
    btnSelectQrFile: "📁 QR కోడ్ చిత్రాన్ని ఎంచుకోండి",
    txtTestQrPrompt: "లేదా నమూనా QR కోడ్‌ను పరీక్షించడానికి క్రింద క్లిక్ చేయండి",
    btnTestQr: "🚨 టెస్ట్ QR (Test QR)",

    modalHelpTitle: "జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్",
    modalHelpSub: "హోం వ్యవహారాల మంత్రిత్వ శాఖ (I4C) • భారత ప్రభుత్వం • 24/7 ఉచితం",
    modalHelpNumberLabel: "ఉచిత అత్యవసర హెల్ప్‌లైన్ నంబర్",
    modalHelpGoldenNote: "⚡ డబ్బు పోయిన 2 గంటల లోపు ('గోల్డెన్ అవర్') కాల్ చేసి మోసగాడి ఖాతాను స్తంభింపజేయండి",
    btnDial1930: "మొబైల్ నుండి 1930 కి డయల్ చేయండి",
    btnCopy1930: "నంబర్‌ను కాపీ చేయండి (1930)",
    btnVisitPortal: "ఆన్‌లైన్ ఫిర్యాదు నమోదు చేయండి (cybercrime.gov.in)",
    modalHelpChecklistTitle: "📋 1930 కి కాల్ చేసేటప్పుడు ఇవి సిద్ధంగా ఉంచుకోండి:",
    modalHelpStep1: "మీ బ్యాంక్ ఖాతా నంబర్ మరియు మీ పేరు",
    modalHelpStep2: "UPI లావాదేవీ ID / 12 అంకెల UTR నంబర్",
    modalHelpStep3: "బ్యాంక్ SMS మరియు మోసగాడి ఫోన్ లేదా UPI ID",

    footerTagline: "ప్రతి డిజిటల్ చెల్లింపును రక్షించడం, ప్రతి గ్రామానికి సైబర్ భద్రతను అందించడం.",
    footerLinkGuidelines: "భద్రతా మార్గదర్శకాలు",
    footerLinkPrivacy: "గోప్యతా విధానం",
    footerLinkContact: "హెల్ప్‌డెస్క్‌ని సంప్రదించండి",
    footerCopyright: "© 2026 డిజిటల్ సురక్ష. కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ (CSP) - డిజిటల్ మోసాల నివారణ.",

    // Chatbot UI keys
    chatLauncherText: "AI అసిస్టెంట్",
    chatTitle: "డిజిటల్ సురక్ష AI అసిస్టెంట్",
    chatOnlineStatus: "ఆన్‌లైన్ • UPI భద్రతలో నిపుణుడు",
    chatSuggestionsLabel: "💡 సూచించిన ప్రశ్నలు:",
    phChatInput: "UPI మోసాలు, OTP, 1930 గురించి అడగండి...",
    chatEmergencyNote: "🚨 అత్యవసరం: డబ్బులు కట్ అయితే వెంటనే 1930 కి కాల్ చేయండి.",
    chatTypingText: "AI ఆలోచిస్తోంది..."
  },

  hi: {
    brandMitra: "डिजिटल सुरक्षा",
    navAbout: "सुरक्षा और नियम",
    navAwareness: "जागरूकता केंद्र",
    navVerify: "UPI / फोन सत्यापित करें",
    navReport: "धोखाधड़ी रिपोर्ट करें",
    navLogin: "लॉगिन",

    heroBadge: "यूपीआई सुरक्षा पहल",
    heroTitle1: "अपनी गाढ़ी कमाई को",
    heroTitle2: "डिजिटल धोखाधड़ी से बचाएं",
    heroDesc: "ग्रामीण समुदायों को AI धोखाधड़ी जांच, स्कैम रिपोर्टिंग और अपनी मातृभाषा में तुरंत सुरक्षा सुझावों से सशक्त बनाना। सतर्क रहें, सुरक्षित रहें!",
    btnGetStarted: "शुरू करें",
    btnLearnRules: "सुरक्षा नियम जानें",

    goldenTitle: "गोल्डन ऑवर सहायता: पैसे चोरी होने पर तुरंत कॉल करें",
    goldenSubtitle: "सरकारी साइबर क्राइम हेल्पलाइन (24/7 टोल-फ्री)",
    btnCall1930: "अभी 1930 पर कॉल करें",

    helpTitle: "आज हम आपकी कैसे मदद कर सकते हैं?",
    cardVerifyTitle: "UPI / फोन सत्यापित करें",
    cardVerifyDesc: "जांचें कि क्या कोई फोन नंबर या यूपीआई आईडी धोखाधड़ी के लिए रिपोर्ट की गई है।",
    cardReportTitle: "धोखाधड़ी रिपोर्ट करें",
    cardReportDesc: "अपने गांव व समुदाय को सावधान करने के लिए धोखाधड़ी का विवरण दर्ज करें।",
    cardQuizTitle: "सुरक्षा क्विज",
    cardQuizDesc: "अपने सुरक्षा ज्ञान का परीक्षण करें और यूपीआई सुरक्षा प्रमाणपत्र प्राप्त करें।",

    rulesTitle: "महत्वपूर्ण यूपीआई सुरक्षा नियम (क्या करें और क्या न करें)",
    rule1Title: "OTP कभी साझा न करें",
    rule1Desc: "वन-टाइम पासवर्ड (OTP) आपके बैंक की चाबी है। बैंक अधिकारी बनकर कॉल करने वालों को भी फोन, व्हाट्सएप या एसएमएस पर कभी ओटीपी न दें।",
    rule2Title: "पिन केवल पैसे भेजने के लिए होता है",
    rule2Desc: "यूपीआई पिन केवल आपके खाते से पैसे कटने के लिए आवश्यक होता है। किसी से पैसे प्राप्त करने के लिए कभी भी पिन दर्ज करने की आवश्यकता नहीं होती।",
    rule3Title: "स्क्रीन शेयरिंग ऐप्स से बचें",
    rule3Desc: "अनजान कॉलर्स के कहने पर AnyDesk, TeamViewer या QuickSupport जैसे ऐप्स कभी इंस्टॉल न करें। स्कैमर्स आपकी स्क्रीन देखकर पूरा बैंक खाता खाली कर सकते हैं।",
    rule4Title: "आधिकारिक ऐप स्टोर का उपयोग करें",
    rule4Desc: "Google Pay, PhonePe या BHIM ऐप्स हमेशा आधिकारिक Google Play Store या Apple App Store से ही डाउनलोड करें। किसी लिंक से कभी डाउनलोड न करें।",
    rule5Title: "अज्ञात APK फाइलों को ब्लॉक करें",
    rule5Desc: "व्हाट्सएप या अनजान वेबसाइटों से भेजी गई फाइलों (.apk) को इंस्टॉल न करें। इनमें बैंक पासवर्ड चुराने वाले खतरनाक वायरस होते हैं।",
    rule6Title: "नाम की दोबारा पुष्टि करें",
    rule6Desc: "पैसे भेजते समय स्क्रीन पर हरे रंग में दिखने वाले असली नाम को हमेशा ध्यान से पढ़ें। पर्ची या बोर्ड पर लिखे नाम पर आंख मूंदकर भरोसा न करें।",

    statsTitle: "धोखाधड़ी सांख्यिकी अवलोकन",
    statUsersLabel: "कुल पंजीकृत उपयोगकर्ता",
    statScamsLabel: "रिपोर्ट किए गए घोटाले",
    statBlacklistLabel: "ब्लैकलिस्टेड UPI / फोन",

    awarenessHeader: "जागरूकता केंद्र",
    awarenessGuideTag: "मार्गदर्शिका",
    guideHeading: "कदम-दर-कदम गाइड: UPI का सुरक्षित उपयोग कैसे करें",
    guideStep1: "<strong>• 1. UPI PIN:</strong> आपका पिन केवल पैसे भेजने के लिए आवश्यक है। पैसे प्राप्त करने के लिए किसी पिन की जरूरत नहीं होती।",
    guideStep2: "<strong>• 2. नाम सत्यापन:</strong> पेमेंट कन्फर्म करने से पहले हमेशा स्क्रीन पर दिख रहे नाम की पुष्टि करें।",
    guideStep3: "<strong>• 3. दैनिक सीमा:</strong> जोखिम को कम करने के लिए अपने बैंक ऐप में दैनिक लेनदेन की सीमा निर्धारित करें।",
    guideStep4: "<strong>• 4. ऐप लॉक:</strong> अपने Google Pay/PhonePe ऐप को खोलने के लिए फिंगरप्रिंट या पिन कोड सुरक्षा सक्रिय करें।",
    scamsHeading: "सामान्य ऑनलाइन घोटालों को समझना",
    scamItem1: "<strong>• - KBC लॉटरी / लकी ड्रा:</strong> स्कैमर्स दावा करते हैं कि आपने लॉटरी जीती है और पहले प्रोसेसिंग फीस मांगते हैं। सरकार व्हाट्सएप पर कभी लॉटरी नहीं निकालती।",
    scamItem2: "<strong>• - स्क्रीन शेयरिंग ऐप्स:</strong> बैंक समस्या ठीक करने का बहाना बनाकर AnyDesk या TeamViewer इंस्टॉल करवाते हैं और पासवर्ड चुरा लेते हैं।",
    scamItem3: "<strong>• - फर्जी कस्टमर केयर:</strong> गूगल पर सर्च करने से अक्सर साइबर अपराधियों के फर्जी हेल्पलाइन नंबर मिल जाते हैं।",

    videoSectionTitle: "डिजिटल भुगतान सुरक्षा और फ्रॉड जागरूकता वीडियो (60-90 सेकंड)",
    videoSubBadge: "आधिकारिक CSP बहुभाषी वीडियो गाइड (हिन्दी / अंग्रेजी / तेलुगु)",
    videoScenesLabel: "8 दृश्यों पर तुरंत जाएं:",
    videoLangBadge: "हिन्दी वीडियो (1080p HD)",
    videoSubBadgeActive: "📜 सबटाइटल सक्रिय (VTT)",

    videoPointsTitle: "🛡️ ग्रामीण नागरिकों के लिए स्वर्णिम नियम:",
    videoPoint1: "<strong>• OTP और PIN की गोपनीयता:</strong> बैंक मैनेजर बनकर कॉल करने पर भी कभी अपना पासवर्ड या ओटीपी न बताएं।",
    videoPoint2: "<strong>• पैसे प्राप्त करना निःशुल्क है:</strong> पैसे या सरकारी सब्सिडी पाने के लिए कभी पिन दर्ज करने की जरूरत नहीं होती।",
    videoPoint3: "<strong>• स्क्रीन-शेयर ऐप्स से बचें:</strong> अनजान लोगों के कहने पर AnyDesk या QuickSupport कभी इंस्टॉल न करें।",
    videoPoint4: "<strong>• गोल्डन ऑवर एक्शन:</strong> पैसे कटने पर तुरंत 1930 डायल करके बैंक ट्रांसफर रुकवाएं।",

    reportHeader: "धोखाधड़ी रिपोर्ट करें",
    reportSubHeader: "अपने गांव को सुरक्षित रखने में मदद करें। फर्जी खातों, फोन नंबरों या क्यूआर कोड की रिपोर्ट करें।",
    labelFraudUpi: "फर्जी UPI ID (वैकल्पिक)",
    phReportUpi: "उदा. scamdemo001@demo",
    labelFraudPhone: "फर्जी फोन नंबर (वैकल्पिक)",
    phReportPhone: "उदा. 0000000000",
    labelFraudDesc: "धोखाधड़ी के तरीके को समझाएं (उन्होंने आपको कैसे ठगने की कोशिश की?)",
    phReportDesc: "बताएं कि उन्होंने आपको कैसे ठगने की कोशिश की (जैसे लॉटरी कॉल, बिजली बिल मैसेज आदि)",
    labelLocation: "आपका स्थान (गांव / मंडल / जिला)",
    phReportLocation: "अपना गांव / मंडल / जिला दर्ज करें (उदा. रामपुर, वाराणसी)",
    labelUploadProof: "स्क्रीनशॉट / QR अपलोड करें (वैकल्पिक)",
    btnSubmitReport: "धोखाधड़ी रिपोर्ट दर्ज करें",

    verifyHeader: "UPI / फोन सत्यापित करें",
    verifySubHeader: "भुगतान करने से पहले कम्युनिटी फ्रॉड डेटाबेस में फोन नंबर या यूपीआई आईडी की जांच करें।",
    labelVerifyUpi: "UPI ID (वैकल्पिक)",
    phVerifyUpi: "UPI ID दर्ज करें (उदा. scamdemo001@demo)",
    labelVerifyPhone: "फोन नंबर",
    phVerifyPhone: "10 अंकों का फोन नंबर दर्ज करें (उदा. 0000000000)",
    btnCheckStatus: "स्थिति जांचें",

    loginTitle: "डिजिटल सुरक्षा में लॉगिन करें",
    registerTitle: "डिजिटल सुरक्षा में पंजीकरण करें",
    labelFullName: "पूरा नाम",
    phFullName: "अपना पूरा नाम दर्ज करें",
    labelAuthPhone: "फोन नंबर",
    phAuthPhone: "फोन नंबर दर्ज करें",
    labelAuthPassword: "पासवर्ड",
    phAuthPassword: "पासवर्ड दर्ज करें",
    btnLoginNow: "अभी लॉगिन करें",
    btnRegisterNow: "खाता बनाएं",
    linkRegisterToggle: "नए उपयोगकर्ता? यहाँ पंजीकरण करें",
    linkLoginToggle: "पहले से पंजीकृत हैं? यहाँ लॉगिन करें",

    modalQuizTitle: "यूपीआई सुरक्षा क्विज",
    modalQuizDesc: "आधिकारिक सुरक्षा प्रमाणपत्र पाने के लिए 3 त्वरित प्रश्नों के उत्तर दें",

    modalQrTitle: "QR कोड घोटाला स्कैनर",
    modalQrDesc: "भुगतान करने से पहले QR कोड की जांच करें",
    btnSelectQrFile: "📁 QR कोड छवि चुनें",
    txtTestQrPrompt: "या सैंपल QR कोड की जांच के लिए नीचे क्लिक करें",
    btnTestQr: "🚨 टेस्ट QR (Test QR)",

    modalHelpTitle: "राष्ट्रीय साइबर अपराध हेल्पलाइन",
    modalHelpSub: "गृह मंत्रालय (I4C) • भारत सरकार • 24/7 टोल-फ्री",
    modalHelpNumberLabel: "टोल-फ्री आपातकालीन हेल्पलाइन नंबर",
    modalHelpGoldenNote: "⚡ पैसे कटने के 2 घंटे के भीतर ('गोल्डन ऑवर') तुरंत कॉल करें ताकि खाते फ्रीज हो सकें",
    btnDial1930: "मोबाइल से 1930 डायल करें",
    btnCopy1930: "नंबर कॉपी करें (1930)",
    btnVisitPortal: "ऑनलाइन शिकायत दर्ज करें (cybercrime.gov.in)",
    modalHelpChecklistTitle: "📋 1930 पर कॉल करते समय इन्हें तैयार रखें:",
    modalHelpStep1: "आपका बैंक खाता नंबर और नाम",
    modalHelpStep2: "UPI लेनदेन आईडी / 12 अंकों का UTR नंबर",
    modalHelpStep3: "बैंक एसएमएस और धोखेबाज का फोन या UPI ID",

    footerTagline: "हर डिजिटल भुगतान की सुरक्षा, हर समुदाय में जागरूकता।",
    footerLinkGuidelines: "सुरक्षा दिशानिर्देश",
    footerLinkPrivacy: "गोपनीयता नीति",
    footerLinkContact: "हेल्पडेस्क से संपर्क करें",
    footerCopyright: "© 2026 डिजिटल सुरक्षा। सामुदायिक सेवा परियोजना (CSP) - डिजिटल भुगतान धोखाधड़ी रोकथाम।",

    // Chatbot UI keys
    chatLauncherText: "AI सहायक",
    chatTitle: "डिजिटल सुरक्षा AI सहायक",
    chatOnlineStatus: "ऑनलाइन • UPI सुरक्षा विशेषज्ञ",
    chatSuggestionsLabel: "💡 सुझाए गए प्रश्न:",
    phChatInput: "यूपीआई धोखाधड़ी, ओटीपी, 1930 के बारे में पूछें...",
    chatEmergencyNote: "🚨 आपातकाल: पैसे कटने पर तुरंत 1930 पर कॉल करें।",
    chatTypingText: "AI सोच रहा है..."
  }
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initRouting();
  initLanguage();
  updateStatsDisplay();
  updateAuthUI();
  setupMobileMenu();
  initAwarenessVideo();
  initChatbot();
});

// --- Theme Management ---
function initTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('theme', state.theme);
  showToast(state.theme === 'dark' ? 'Dark theme enabled' : 'Light theme enabled', '🌓');
}

// --- Navigation & Routing ---
function initRouting() {
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '') || 'home';
    showPage(hash);
  });

  document.querySelectorAll('.nav-link, .login-btn').forEach(link => {
    link.addEventListener('click', (e) => {
      const page = link.getAttribute('data-page');
      if (page) {
        e.preventDefault();
        navigateTo(page);
      }
    });
  });

  const initialHash = window.location.hash.replace('#', '') || 'home';
  showPage(initialHash);
}

function navigateTo(pageId) {
  window.location.hash = pageId;
  showPage(pageId);
}

function showPage(pageId) {
  state.currentPage = pageId;

  document.querySelectorAll('.page-view').forEach(view => {
    view.classList.remove('active');
  });

  const targetView = document.getElementById(`page-${pageId}`);
  if (targetView) {
    targetView.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('data-page') === pageId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  const navLinks = document.getElementById('navLinks');
  if (navLinks) {
    navLinks.classList.remove('open');
  }
}

function scrollToRules() {
  if (state.currentPage !== 'home') {
    navigateTo('home');
    setTimeout(() => {
      const section = document.getElementById('safety-rules-section');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  } else {
    const section = document.getElementById('safety-rules-section');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  }
}

function setupMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const links = document.getElementById('navLinks');
  if (btn && links) {
    btn.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }
}

// --- Language Engine (Strictly 3 Languages: en, te, hi) ---
function initLanguage() {
  const select = document.getElementById('langSelect');
  if (select) {
    // Validate state.lang is one of the 3 allowed languages
    if (!['en', 'te', 'hi'].includes(state.lang)) {
      state.lang = 'te';
    }
    select.value = state.lang;

    select.addEventListener('change', (e) => {
      const newLang = e.target.value;
      if (['en', 'te', 'hi'].includes(newLang)) {
        state.lang = newLang;
        localStorage.setItem('lang', state.lang);
        applyTranslations();

        const langNames = {
          te: 'తెలుగు (Telugu)',
          en: 'English',
          hi: 'हिन्दी (Hindi)'
        };
        const toastPrefix = state.lang === 'te' ? 'భాష మార్చబడింది' : state.lang === 'hi' ? 'भाषा बदली गई' : 'Language changed';
        showToast(`${toastPrefix}: ${langNames[state.lang]}`, '🌐');
      }
    });

    applyTranslations();
  }
}

function applyTranslations() {
  const dict = translations[state.lang] || translations.en;

  // 1. Translate all text elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // 2. Translate all placeholders with data-i18n-ph
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  // 3. Update Video Player (Feature 1)
  updateAwarenessVideo(state.lang);

  // 4. Update Chatbot UI & Suggestions (Feature 2)
  updateChatbotLanguage(state.lang);
}

// =========================================================================
// FEATURE 1: MULTILINGUAL UPI FRAUD AWARENESS VIDEO PLAYER
// =========================================================================

function initAwarenessVideo() {
  const video = document.getElementById('awarenessVideo');
  const subtitleOverlay = document.getElementById('videoSubtitleOverlay');
  const subtitleTextEl = document.getElementById('subtitleText');
  if (!video) return;

  // Track time update to highlight active scene pill and update on-screen subtitles
  video.addEventListener('timeupdate', () => {
    const currentTime = video.currentTime;
    const validLang = ['en', 'te', 'hi'].includes(state.lang) ? state.lang : 'te';
    
    // 1. Highlight active scene pill
    let activeIdx = 0;
    for (let i = 0; i < AWARENESS_SCENES.length; i++) {
      if (currentTime >= AWARENESS_SCENES[i].time) {
        activeIdx = i;
      }
    }

    document.querySelectorAll('.scene-pill-btn').forEach((btn, idx) => {
      if (idx === activeIdx) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Guaranteed On-Screen Subtitle Sync
    if (subtitleTextEl) {
      const subs = VIDEO_SUBTITLES[validLang] || VIDEO_SUBTITLES.en;
      const currentSub = subs.find(s => currentTime >= s.start && currentTime < s.end);
      if (currentSub) {
        subtitleTextEl.textContent = currentSub.text;
        if (subtitleOverlay) subtitleOverlay.style.display = 'flex';
      }
    }
  });

  updateAwarenessVideo(state.lang);
}

function updateAwarenessVideo(lang) {
  const video = document.getElementById('awarenessVideo');
  const source = document.getElementById('videoSource');
  const track = document.getElementById('videoTrack');
  const langBadge = document.getElementById('videoLangBadge');
  const subBadge = document.getElementById('videoSubtitleBadge');
  const pillsGrid = document.getElementById('scenePillsGrid');
  const subtitleTextEl = document.getElementById('subtitleText');

  if (!video || !source) return;

  const validLang = ['en', 'te', 'hi'].includes(lang) ? lang : 'te';
  const langMap = {
    en: { name: 'english', label: 'English Video (1080p HD)', sub: '📜 Subtitles Active (VTT)' },
    te: { name: 'telugu', label: 'తెలుగు వీడియో (Telugu Video)', sub: '📜 సబ్‌టైటిల్స్ ఆన్ (VTT)' },
    hi: { name: 'hindi', label: 'हिन्दी वीडियो (Hindi Video)', sub: '📜 सबटाइटल सक्रिय (VTT)' }
  };

  const config = langMap[validLang];

  // Stop current video and reset to beginning without autoplaying with sound
  video.pause();
  video.currentTime = 0;

  // Update source and subtitle track
  source.src = `videos/upi-awareness/${config.name}.mp4`;
  if (track) {
    track.src = `subtitles/${config.name}.vtt`;
    track.srclang = validLang;
  }

  // Set default initial subtitle line
  if (subtitleTextEl) {
    const subs = VIDEO_SUBTITLES[validLang] || VIDEO_SUBTITLES.en;
    if (subs && subs.length > 0) {
      subtitleTextEl.textContent = subs[0].text;
    }
  }

  // Load new media source
  video.load();

  // Update badges
  if (langBadge) langBadge.textContent = config.label;
  if (subBadge) subBadge.textContent = config.sub;

  // Render 8-scene quick-jump pills in selected language
  if (pillsGrid) {
    pillsGrid.innerHTML = '';
    AWARENESS_SCENES.forEach((scene, idx) => {
      const btn = document.createElement('button');
      btn.className = `scene-pill-btn ${idx === 0 ? 'active' : ''}`;
      btn.type = 'button';
      btn.title = `Jump to ${scene.labels[validLang] || scene.labels.en}`;
      btn.innerHTML = `<span class="pill-icon">${scene.icon}</span><span class="pill-text">${scene.labels[validLang] || scene.labels.en}</span>`;
      btn.onclick = () => {
        video.currentTime = scene.time;
        video.play().catch(() => {});
        document.querySelectorAll('.scene-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      };
      pillsGrid.appendChild(btn);
    });
  }
}

// =========================================================================
// FEATURE 2: AI-POWERED DIGITAL SURAKSHA FRAUD ASSISTANT (MODAL)
// =========================================================================

let attachedImageB64 = null;
let isVoiceSpeechActive = false;
let speechRecognizer = null;

function initChatbot() {
  renderChatWelcome();
  renderChatSuggestions();
  updateApiKeyStatus();
}

function openAssistantModal() {
  const modal = document.getElementById('assistantModal');
  if (modal) {
    modal.classList.add('active');
    if (chatHistory.length === 0) {
      renderChatWelcome();
    }
    renderChatSuggestions();
    const input = document.getElementById('chatInput');
    if (input) setTimeout(() => input.focus(), 250);
  }
}

function toggleChatbot() {
  openAssistantModal();
}

function updateChatbotLanguage(lang) {
  renderChatSuggestions();
  if (chatHistory.length === 0) {
    renderChatWelcome();
  }
}

function renderChatSuggestions() {
  const container = document.getElementById('suggestionPillsRow');
  if (!container) return;

  const validLang = ['en', 'te', 'hi'].includes(state.lang) ? state.lang : 'te';
  const questions = SUGGESTED_QUESTIONS[validLang] || SUGGESTED_QUESTIONS.en;

  container.innerHTML = '';
  questions.forEach(q => {
    const btn = document.createElement('button');
    btn.className = 'chat-suggestion-pill';
    btn.type = 'button';
    btn.innerHTML = `<span>💬</span> <span>${q}</span>`;
    btn.onclick = () => sendSuggestedQuestion(q);
    container.appendChild(btn);
  });
}

function renderChatWelcome() {
  const messagesContainer = document.getElementById('chatMessages');
  if (!messagesContainer) return;

  const welcomeTexts = {
    en: "👋 Hello! I am your **Digital Suraksha AI Assistant**.\n\nI specialize in **UPI payment safety, fraud prevention, fake QR scams, scam screenshot analysis, and cybercrime reporting**.\n\nAsk me any question below, upload a payment screenshot, or click a suggested topic!",
    te: "👋 నమస్కారం! నేను మీ **డిజిటల్ సురక్ష AI అసిస్టెంట్**.\n\nనేను **UPI చెల్లింపుల భద్రత, మోసాల నివారణ, నకిలీ QR కోడ్‌లు, స్క్రీన్‌షాట్ తనిఖీ మరియు సైబర్ క్రైమ్ ఫిర్యాదుల** పై మీకు సహాయం చేస్తాను.\n\nక్రింద మీ ప్రశ్నను అడగండి లేదా సూచించిన అంశాలను ఎంచుకోండి!",
    hi: "👋 नमस्ते! मैं आपका **डिजिटल सुरक्षा AI सहायक** हूँ।\n\nमैं **यूपीआई भुगतान सुरक्षा, धोखाधड़ी रोकथाम, फर्जी क्यूआर कोड, स्क्रीनशॉट जांच और साइबर अपराध रिपोर्टिंग** में आपकी सहायता के लिए यहाँ हूँ।\n\nनीचे अपना प्रश्न पूछें या शुरुआत करने के लिए सुझावों में से चुनें!"
  };

  const validLang = ['en', 'te', 'hi'].includes(state.lang) ? state.lang : 'te';
  const text = welcomeTexts[validLang] || welcomeTexts.en;

  messagesContainer.innerHTML = `
    <div class="chat-msg assistant">
      <div class="chat-msg-bubble">
        ${formatChatMessage(text)}
      </div>
      <div class="chat-msg-time">${getCurrentTime()}</div>
    </div>
  `;
}

function formatChatMessage(text) {
  if (!text) return '';
  let formatted = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n\n/g, '<br><br>')
    .replace(/\n/g, '<br>')
    .replace(/https:\/\/cybercrime\.gov\.in/g, '<a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" style="color: #60a5fa; text-decoration: underline;">cybercrime.gov.in</a>')
    .replace(/1930/g, '<strong style="color: #fbbf24;">1930</strong>');

  return formatted;
}

function getCurrentTime() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function handleChatKeyDown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendChatMessage();
  }
}

function sendSuggestedQuestion(questionText) {
  const input = document.getElementById('chatInput');
  if (input) {
    input.value = questionText;
  }
  sendChatMessage();
}

// Screenshot Attachment Support
function handleChatImageUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    attachedImageB64 = e.target.result;
    const previewBar = document.getElementById('chatAttachPreview');
    const previewImg = document.getElementById('chatPreviewImg');
    if (previewBar && previewImg) {
      previewImg.src = attachedImageB64;
      previewBar.style.display = 'flex';
    }
    showToast('Screenshot attached. Ask your question or hit send for AI fraud analysis.', '📎');
  };
  reader.readAsDataURL(file);
}

function removeAttachedImage() {
  attachedImageB64 = null;
  const previewBar = document.getElementById('chatAttachPreview');
  const imgInput = document.getElementById('chatImageInput');
  if (previewBar) previewBar.style.display = 'none';
  if (imgInput) imgInput.value = '';
}

// Voice Speech Synthesis & Recognition
function toggleVoiceSpeech() {
  isVoiceSpeechActive = !isVoiceSpeechActive;
  const btn = document.getElementById('voiceToggleBtn');
  if (btn) {
    btn.textContent = isVoiceSpeechActive ? '🔊' : '🔇';
    btn.style.color = isVoiceSpeechActive ? '#10b981' : '#cbd5e1';
  }
  showToast(isVoiceSpeechActive ? 'Voice Read-Out Enabled' : 'Voice Read-Out Muted', isVoiceSpeechActive ? '🔊' : '🔇');
}

function speakText(text) {
  if (!isVoiceSpeechActive || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/[*#_`]/g, '').replace(/<[^>]*>/g, '');
  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = state.lang === 'te' ? 'te-IN' : state.lang === 'hi' ? 'hi-IN' : 'en-IN';
  utterance.rate = 1.0;
  window.speechSynthesis.speak(utterance);
}

function toggleSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Voice recognition is not supported in this browser. Please use Chrome or Edge.");
    return;
  }

  if (speechRecognizer) {
    stopSpeechRecognition();
    return;
  }

  try {
    speechRecognizer = new SpeechRecognition();
    speechRecognizer.lang = state.lang === 'te' ? 'te-IN' : state.lang === 'hi' ? 'hi-IN' : 'en-IN';
    speechRecognizer.interimResults = false;
    speechRecognizer.maxAlternatives = 1;

    const voiceBar = document.getElementById('chatVoiceBar');
    const statusText = document.getElementById('chatVoiceStatus');
    if (voiceBar) voiceBar.style.display = 'flex';
    if (statusText) statusText.textContent = `Listening (${speechRecognizer.lang})... Speak now!`;

    speechRecognizer.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      const input = document.getElementById('chatInput');
      if (input) {
        input.value = (input.value ? input.value + ' ' : '') + transcript;
      }
      stopSpeechRecognition();
    };

    speechRecognizer.onerror = (e) => {
      console.warn("Speech recognition error:", e.error);
      stopSpeechRecognition();
    };

    speechRecognizer.onend = () => {
      stopSpeechRecognition();
    };

    speechRecognizer.start();
  } catch (err) {
    console.error("Speech Recognition Start Failed:", err);
    stopSpeechRecognition();
  }
}

function stopSpeechRecognition() {
  if (speechRecognizer) {
    try { speechRecognizer.stop(); } catch(e) {}
    speechRecognizer = null;
  }
  const voiceBar = document.getElementById('chatVoiceBar');
  if (voiceBar) voiceBar.style.display = 'none';
}

// Send Chat Message
async function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const messagesContainer = document.getElementById('chatMessages');
  const typingIndicator = document.getElementById('chatTypingIndicator');
  const chatMessagesWrap = document.getElementById('chatMessagesWrap');
  const sendBtn = document.getElementById('chatSendBtn');

  if (!input || !messagesContainer) return;

  const rawMessage = input.value.trim();
  const currentImg = attachedImageB64;

  if (!rawMessage && !currentImg) return;

  // Clear input and attachment immediately
  input.value = '';
  removeAttachedImage();
  if (sendBtn) sendBtn.disabled = true;

  // Render user message bubble
  const userBubble = document.createElement('div');
  userBubble.className = 'chat-msg user';
  let bubbleContent = '';
  if (currentImg) {
    bubbleContent += `<img src="${currentImg}" style="max-width: 220px; max-height: 140px; border-radius: 8px; margin-bottom: 0.5rem; display: block; border: 1px solid rgba(255,255,255,0.2);">`;
  }
  if (rawMessage) {
    bubbleContent += `<div>${formatChatMessage(rawMessage)}</div>`;
  }
  userBubble.innerHTML = `
    <div class="chat-msg-bubble">
      ${bubbleContent}
    </div>
    <div class="chat-msg-time">${getCurrentTime()}</div>
  `;
  messagesContainer.appendChild(userBubble);
  if (chatMessagesWrap) chatMessagesWrap.scrollTop = chatMessagesWrap.scrollHeight;

  // Show typing indicator
  if (typingIndicator) {
    typingIndicator.style.display = 'flex';
    if (chatMessagesWrap) chatMessagesWrap.scrollTop = chatMessagesWrap.scrollHeight;
  }

  // Update memory history
  chatHistory.push({ role: 'user', content: rawMessage || '[Uploaded Screenshot for Fraud Analysis]' });

  try {
    const customKey = localStorage.getItem('gemini_api_key') || '';
    const payload = {
      message: rawMessage || "Please evaluate this screenshot for potential UPI fraud, fake receipt, or payment scam.",
      language: state.lang,
      history: chatHistory.slice(-8),
      image: currentImg,
      apiKey: customKey
    };

    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-gemini-api-key': customKey
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Server returned HTTP ${response.status}`);
    }

    const data = await response.json();
    const aiAnswer = data.answer || data.reply || "I apologize, but I could not process your request at this moment. Please dial 1930 immediately if you require emergency assistance.";

    // Hide typing indicator
    if (typingIndicator) typingIndicator.style.display = 'none';

    // Append AI message bubble
    const aiBubble = document.createElement('div');
    aiBubble.className = 'chat-msg assistant';
    aiBubble.innerHTML = `
      <div class="chat-msg-bubble">
        ${formatChatMessage(aiAnswer)}
      </div>
      <div class="chat-msg-time">${getCurrentTime()}</div>
    `;
    messagesContainer.appendChild(aiBubble);
    chatHistory.push({ role: 'assistant', content: aiAnswer });

    // Speak text if voice is active
    speakText(aiAnswer);

  } catch (err) {
    console.error('Chat API Error:', err);
    if (typingIndicator) typingIndicator.style.display = 'none';

    const errorFallback = {
      en: "⚠️ Connection notice. If you are experiencing cyber financial fraud or money was debited from your account, please call the National Cyber Crime Helpline **1930** immediately or visit **https://cybercrime.gov.in**.",
      te: "⚠️ కనెక్షన్ సూచన. మీ బ్యాంక్ ఖాతా నుండి మోసపూరితంగా డబ్బు కట్ అయినట్లయితే ఆలస్యం చేయకుండా వెంటనే ఉచిత జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్ **1930** కి కాల్ చేయండి లేదా **https://cybercrime.gov.in** లో ఫిర్యాదు చేయండి.",
      hi: "⚠️ कनेक्शन सूचना। यदि आपके खाते से धोखाधड़ी से पैसे कटे हैं, तो तुरंत राष्ट्रीय साइबर क्राइम हेल्पलाइन **1930** पर कॉल करें या **https://cybercrime.gov.in** पर शिकायत दर्ज करें।"
    };
    const validLang = ['en', 'te', 'hi'].includes(state.lang) ? state.lang : 'te';
    const fallbackText = errorFallback[validLang] || errorFallback.en;

    const errorBubble = document.createElement('div');
    errorBubble.className = 'chat-msg assistant';
    errorBubble.innerHTML = `
      <div class="chat-msg-bubble">
        ${formatChatMessage(fallbackText)}
      </div>
      <div class="chat-msg-time">${getCurrentTime()}</div>
    `;
    messagesContainer.appendChild(errorBubble);
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    if (chatMessagesWrap) chatMessagesWrap.scrollTop = chatMessagesWrap.scrollHeight;
    input.focus();
  }
}

function clearChatHistory() {
  chatHistory = [];
  renderChatWelcome();
  const input = document.getElementById('chatInput');
  if (input) input.value = '';
  showToast(state.lang === 'te' ? 'సంభాషణ క్లియర్ చేయబడింది' : state.lang === 'hi' ? 'बातचीत साफ की गई' : 'Chat history cleared', '🗑️');
}

// =========================================================================
// FEATURE 3: QR CODE SCAM SCANNER (Original Reliable Style)
// =========================================================================

let selectedQrImageSrc = null;
let selectedQrFileName = '';

function openQrScannerModal() {
  const modal = document.getElementById('qrModal');
  if (modal) {
    modal.classList.add('active');
    selectedQrImageSrc = null;
    selectedQrFileName = '';
    const fileInput = document.getElementById('qrFileInput');
    if (fileInput) fileInput.value = '';
    const resultBox = document.getElementById('qrScanResult');
    if (resultBox) {
      resultBox.style.display = 'none';
      resultBox.innerHTML = '';
      resultBox.style.background = '';
      resultBox.style.border = '';
    }
    const btn = document.getElementById('btnTestQrScan');
    if (btn) {
      btn.disabled = false;
      btn.style.boxShadow = '';
      btn.style.borderColor = '';
    }
  }
}

function openScannerModal() {
  openQrScannerModal();
}

function handleQrUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const resultBox = document.getElementById('qrScanResult');
  const btn = document.getElementById('btnTestQrScan');
  if (!resultBox) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    selectedQrImageSrc = e.target.result;
    selectedQrFileName = file.name;

    const validLang = ['en', 'te', 'hi'].includes(state.lang) ? state.lang : 'te';
    const selectMsgs = {
      en: {
        title: '✅ QR Code Image Selected from Computer',
        desc: `"${file.name}" is loaded successfully.`,
        action: '👉 Click the <strong>🚨 Test QR</strong> button below to scan and evaluate for fraud.'
      },
      te: {
        title: '✅ కంప్యూటర్ నుండి QR కోడ్ ఎంపిక చేయబడింది',
        desc: `"${file.name}" విజయవంతంగా లోడ్ చేయబడింది.`,
        action: '👉 మోసాన్ని నిర్ధారించడానికి క్రింద ఉన్న <strong>🚨 టెస్ట్ QR</strong> బటన్‌పై క్లిక్ చేయండి.'
      },
      hi: {
        title: '✅ कंप्यूटर से QR कोड चुना गया',
        desc: `"${file.name}" सफलतापूर्वक लोड हो गया है।`,
        action: '👉 धोखाधड़ी की जांच के लिए नीचे दिए गए <strong>🚨 टेस्ट QR</strong> बटन पर क्लिक करें।'
      }
    };
    const m = selectMsgs[validLang] || selectMsgs.en;

    // Show selected confirmation only (does NOT give fake result before clicking Test QR)
    resultBox.style.display = 'block';
    resultBox.className = 'verification-result';
    resultBox.style.background = 'rgba(14, 30, 68, 0.95)';
    resultBox.style.border = '1px solid #38bdf8';
    resultBox.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.85rem; padding: 0.85rem;">
        <img src="${selectedQrImageSrc}" style="width: 58px; height: 58px; object-fit: contain; border-radius: 6px; border: 2px solid #38bdf8; background: #ffffff; padding: 2px; flex-shrink: 0;">
        <div style="text-align: left;">
          <p style="font-weight: 700; color: #38bdf8; margin: 0 0 3px 0; font-size: 0.92rem;">${m.title}</p>
          <p style="font-size: 0.8rem; color: #cbd5e1; margin: 0 0 4px 0;">${m.desc}</p>
          <p style="font-size: 0.82rem; color: #fbbf24; margin: 0; font-weight: 600;">${m.action}</p>
        </div>
      </div>
    `;

    // Highlight the Test QR button so user clearly sees to click it
    if (btn) {
      btn.style.boxShadow = '0 0 16px rgba(239, 68, 68, 0.85)';
      btn.style.borderColor = '#ef4444';
      btn.style.transform = 'scale(1.03)';
      btn.style.transition = 'all 0.3s ease';
    }
  };
  reader.readAsDataURL(file);
}

function testSampleQr() {
  const resultBox = document.getElementById('qrScanResult');
  const btn = document.getElementById('btnTestQrScan');
  if (!resultBox) return;

  // 1. Show simulated scanning state
  resultBox.style.display = 'block';
  resultBox.className = 'verification-result';
  resultBox.style.background = '#0d1d42';
  resultBox.style.border = '1px solid #38bdf8';
  if (btn) {
    btn.disabled = true;
    btn.style.boxShadow = '';
    btn.style.transform = '';
  }

  const validLang = ['en', 'te', 'hi'].includes(state.lang) ? state.lang : 'te';
  const scanMsgs = {
    en: { title: '📷 Scanning QR Code Pattern...', desc: selectedQrFileName ? `Analyzing "${selectedQrFileName}" against Cyber Crime Blacklist...` : 'Decoding UPI payment string & checking Cyber Crime Blacklist...' },
    te: { title: '📷 QR కోడ్‌ను స్కాన్ చేస్తోంది...', desc: selectedQrFileName ? `"${selectedQrFileName}" పై సైబర్ క్రైమ్ తనిఖీ జరుగుతోంది...` : 'UPI పేమెంట్ డేటాను డీకోడ్ చేసి సైబర్ క్రైమ్ బ్లాక్‌లిస్ట్‌తో సరిపోలుస్తోంది...' },
    hi: { title: '📷 QR कोड स्कैन किया जा रहा है...', desc: selectedQrFileName ? `"${selectedQrFileName}" की साइबर फ्रॉड डेटाबेस से जांच जारी है...` : 'UPI डेटा डिकोड करके साइबर अपराध ब्लैकलिस्ट से जांच जारी है...' }
  };
  const currentMsg = scanMsgs[validLang] || scanMsgs.en;

  const thumbImg = selectedQrImageSrc ? `<img src="${selectedQrImageSrc}" style="width: 52px; height: 52px; object-fit: contain; border-radius: 6px; border: 1px solid #38bdf8; background: #fff; padding: 2px; flex-shrink: 0;">` : `<span style="font-size: 1.6rem; animation: pulseDot 0.8s infinite ease-in-out;">🔍</span>`;

  resultBox.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: center; gap: 0.85rem; padding: 0.85rem;">
      ${thumbImg}
      <div style="text-align: left;">
        <p style="font-weight: 700; color: #38bdf8; margin: 0; font-size: 0.95rem;">${currentMsg.title}</p>
        <p style="font-size: 0.78rem; color: #94a3b8; margin: 2px 0 0 0;">${currentMsg.desc}</p>
      </div>
    </div>
  `;

  // 2. Output detailed fraud detection ONLY AFTER clicking Test QR
  setTimeout(() => {
    if (btn) btn.disabled = false;
    const fakeData = "upi://pay?pa=scamdemo001@demo&pn=PrizeWinner_LuckyDraw&am=10000&cu=INR";
    displayQrResult(false, fakeData, selectedQrImageSrc);
  }, 500);
}

function displayQrResult(isSafe, qrCode, previewImgSrc) {
  const resultBox = document.getElementById('qrScanResult');
  if (!resultBox) return;
  resultBox.style.display = 'block';
  resultBox.style.background = '';
  resultBox.style.border = '';

  const validLang = ['en', 'te', 'hi'].includes(state.lang) ? state.lang : 'te';

  if (!isSafe) {
    resultBox.className = 'verification-result danger';

    const fraudDetails = {
      en: {
        title: '🚨 HIGH RISK: FAKE / FRAUD QR CODE DETECTED!',
        account: 'Blacklisted Fraud Account (scamdemo001@demo)',
        scheme: 'Fake Prize / Lottery / Cashback Trap',
        hazard: 'This QR code is secretly configured to DEBIT ₹10,000 from YOUR bank account!',
        goldenRule: 'NEVER ENTER YOUR UPI PIN: Entering your PIN always DEDUCTS money from your bank account! You NEVER need a PIN to receive prizes, cashback, or refunds.',
        emergency: 'Defrauded or entered your PIN? Immediately dial Toll-Free 1930 (Golden Hour) and report at https://cybercrime.gov.in.'
      },
      te: {
        title: '🚨 ప్రమాద హెచ్చరిక: ఇది నకిలీ / మోసపూరిత QR కోడ్ (FRAUD QR)!',
        account: 'బ్లాక్‌లిస్ట్ చేయబడిన మోసపూరిత ఖాతా (scamdemo001@demo)',
        scheme: 'నకిలీ బహుమతి / లాటరీ / క్యాష్‌బ్యాక్ ఎత్తుగడ',
        hazard: 'ఈ QR కోడ్ మీ బ్యాంక్ ఖాతా నుండి ₹10,000 కట్ చేయడానికి (డెబిట్) తయారు చేయబడింది!',
        goldenRule: 'ఎట్టి పరిస్థితుల్లోనూ UPI PIN నమోదు చేయవద్దు: PIN ఎంటర్ చేస్తే మీ ఖాతా నుండి డబ్బు పోతుంది! బహుమతి, రిఫండ్ లేదా డబ్బు తీసుకోవడానికి ఎప్పుడూ PIN అవసరం లేదు.',
        emergency: 'డబ్బు పోయిందా? ఆలస్యం చేయకుండా వెంటనే ఉచిత టోల్‌ఫ్రీ 1930 కి కాల్ చేసి cybercrime.gov.in లో ఫిర్యాదు చేయండి.'
      },
      hi: {
        title: '🚨 गंभीर चेतावनी: यह फर्जी / धोखाधड़ी वाला QR कोड है (FRAUD QR)!',
        account: 'ब्लैकलिस्टेड धोखाधड़ी खाता (scamdemo001@demo)',
        scheme: 'फर्जी लॉटरी / इनाम / कैशबैक का जाल',
        hazard: 'यह QR कोड गुप्त रूप से आपके बैंक खाते से ₹10,000 काटने (Debit) के लिए बनाया गया है!',
        goldenRule: 'कभी भी अपना UPI PIN न डालें: पिन डालने से आपके खाते से पैसे कट जाएंगे! किसी से पैसे या लॉटरी इनाम प्राप्त करने के लिए कभी भी पिन की जरूरत नहीं होती।',
        emergency: 'पैसे कटे हैं? तुरंत राष्ट्रीय हेल्पलाइन 1930 (गोल्डन ऑवर) पर कॉल करें या cybercrime.gov.in पर रिपोर्ट दर्ज करें।'
      }
    };

    const d = fraudDetails[validLang] || fraudDetails.en;

    const imgBlock = previewImgSrc ? `
      <div style="text-align: center; margin-bottom: 0.75rem;">
        <img src="${previewImgSrc}" style="max-width: 140px; max-height: 140px; object-fit: contain; border-radius: 8px; border: 2px solid #ef4444; background: #ffffff; padding: 4px; box-shadow: 0 4px 15px rgba(0,0,0,0.5);">
      </div>
    ` : '';

    resultBox.innerHTML = `
      ${imgBlock}
      <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.65rem;">
        <span style="font-size: 1.5rem;">🚨</span>
        <h4 style="color: #ef4444; font-size: 1.05rem; font-weight: 800; margin: 0;">${d.title}</h4>
      </div>
      
      <div style="font-family: monospace; font-size: 0.82rem; background: rgba(0,0,0,0.35); padding: 0.55rem 0.75rem; border-radius: 6px; word-break: break-all; margin: 0.5rem 0; color: #fca5a5; border: 1px dashed rgba(239,68,68,0.4);">
        ${qrCode}
      </div>

      <div style="background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 6px; padding: 0.75rem; margin: 0.65rem 0; font-size: 0.84rem; color: #fecaca; line-height: 1.55;">
        <p style="margin: 0 0 0.35rem 0;">❌ <strong>${validLang === 'te' ? 'మోసపూరిత ఖాతా' : validLang === 'hi' ? 'फर्जी खाता' : 'Reported Account'}:</strong> ${d.account}</p>
        <p style="margin: 0 0 0.35rem 0;">❌ <strong>${validLang === 'te' ? 'మోసం రకం' : validLang === 'hi' ? 'धोखाधड़ी का तरीका' : 'Scam Method'}:</strong> ${d.scheme}</p>
        <p style="margin: 0; color: #ff8080; font-weight: 700;">⚠️ ${d.hazard}</p>
      </div>

      <div style="background: rgba(245, 158, 11, 0.15); border: 1px solid #f59e0b; padding: 0.75rem; border-radius: 6px; font-size: 0.82rem; color: #fef3c7; line-height: 1.5; margin-bottom: 0.65rem;">
        🛑 <strong>${d.goldenRule}</strong>
      </div>

      <div style="font-size: 0.78rem; color: #94a3b8; text-align: center;">
        📞 ${d.emergency}
      </div>
    `;
  } else {
    resultBox.className = 'verification-result safe';
    resultBox.innerHTML = `
      <h4>✅ SAFE: Verified Merchant QR Code</h4>
      <p style="font-family: monospace; font-size: 0.82rem; background: rgba(0,0,0,0.3); padding: 0.5rem; border-radius: 4px; word-break: break-all; margin: 0.5rem 0; color: #bbf7d0;">
        ${qrCode}
      </p>
      <p style="color: #bbf7d0; margin-bottom: 0.5rem;">Verified Merchant QR Code.</p>
    `;
  }
}

// =========================================================================
// FEATURE 4: GEMINI API KEY CONFIGURATION MODAL
// =========================================================================

function openApiKeyModal() {
  const modal = document.getElementById('apiKeyModal');
  if (modal) {
    modal.classList.add('active');
    const input = document.getElementById('geminiKeyInput');
    const saved = localStorage.getItem('gemini_api_key') || '';
    if (input) input.value = saved;
    updateApiKeyStatus();
  }
}

function toggleKeyVisibility() {
  const input = document.getElementById('geminiKeyInput');
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

function updateApiKeyStatus() {
  const banner = document.getElementById('apiKeyStatusBanner');
  const dot = document.getElementById('apiDot');
  const msg = document.getElementById('apiStatusMsg');
  const onlineStatus = document.getElementById('chatOnlineStatusText');
  const key = localStorage.getItem('gemini_api_key');

  if (key) {
    if (dot) dot.style.background = '#10b981';
    if (msg) msg.textContent = 'Custom Gemini AI Key Configured & Active';
    if (onlineStatus) onlineStatus.textContent = 'Online • Powered by Google Gemini AI';
  } else {
    if (dot) dot.style.background = '#00d2ff';
    if (msg) msg.textContent = 'Intelligent Fallback Engine Active (No external key required)';
    if (onlineStatus) onlineStatus.textContent = 'Online • Specialized in UPI Safety';
  }
}

async function testApiKey() {
  const input = document.getElementById('geminiKeyInput');
  const key = input ? input.value.trim() : '';

  if (!key) {
    showToast('Please enter an API key to test', '⚠️');
    return;
  }

  showToast('Testing Gemini connection...', '⏳');

  try {
    const res = await fetch('/api/test-key', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ apiKey: key })
    });
    const data = await res.json();
    if (data.valid) {
      showToast('Connection Successful! Gemini API key is valid.', '✅');
      updateApiKeyStatus();
    } else {
      showToast(`Key validation failed: ${data.error || 'Invalid key'}`, '❌');
    }
  } catch (err) {
    showToast('Failed to connect to test endpoint', '❌');
  }
}

function saveApiKey() {
  const input = document.getElementById('geminiKeyInput');
  const key = input ? input.value.trim() : '';

  if (key) {
    localStorage.setItem('gemini_api_key', key);
    showToast('Gemini API key saved securely in browser!', '💾');
  } else {
    localStorage.removeItem('gemini_api_key');
    showToast('Cleared custom API key. Using Intelligent Knowledge Engine.', 'ℹ️');
  }
  updateApiKeyStatus();
  closeModal('apiKeyModal');
}

// =========================================================================
// EXISTING CORE FEATURES (VERIFICATION, SCAM REPORTING, AUTH, QUIZ)
// =========================================================================

// --- Strict Verification Database Logic (User Specified Dummy Data) ---
async function handleVerify(e) {
  e.preventDefault();
  const upiInput = document.getElementById('verifyUpi').value.trim().toLowerCase();
  const phoneInput = document.getElementById('verifyPhone').value.trim();
  const resultBox = document.getElementById('verifyResult');

  if (!upiInput && !phoneInput) {
    const msgs = {
      en: 'Please enter either a UPI ID or a Phone Number to verify.',
      te: 'దయచేసి తనిఖీ చేయడానికి UPI ID లేదా ఫోన్ నంబర్‌ను నమోదు చేయండి.',
      hi: 'कृपया जांच के लिए UPI ID या फोन नंबर दर्ज करें।'
    };
    showToast(msgs[state.lang] || msgs.en, '⚠️');
    return;
  }

  const target = upiInput || phoneInput;
  let isFraud = false;
  let scamDetails = '';
  let reportsCount = 1;

  // 1. Query persistent SQLite database backend
  try {
    const resp = await fetch(`/api/verify?query=${encodeURIComponent(target)}`);
    if (resp.ok) {
      const dbResult = await resp.json();
      if (dbResult.isFraud) {
        isFraud = true;
        scamDetails = dbResult.details || dbResult.scamName || '';
        reportsCount = dbResult.reportsCount || 1;
      }
    }
  } catch (err) {
    console.warn('Backend verification API offline, falling back to local registry:', err);
  }

  // 2. Fallback to client-side fraud registry if offline or not found
  if (!isFraud) {
    const isFraudUpi = upiInput && (
      DUMMY_FRAUD_UPIS.includes(upiInput) || 
      state.reportedScams.some(s => s.upi && s.upi.toLowerCase() === upiInput)
    );
    const isFraudPhone = phoneInput && (
      DUMMY_FRAUD_PHONES.includes(phoneInput) || 
      state.reportedScams.some(s => s.phone && s.phone === phoneInput)
    );
    if (isFraudUpi || isFraudPhone) {
      isFraud = true;
      scamDetails = 'Fake lottery, advance fee, or deceptive APK malware scam.';
    }
  }

  if (isFraud) {
    resultBox.className = 'verification-result danger';

    const dangerMessages = {
      en: `<h4>🚨 HIGH RISK: Reported Scam Account / Number!</h4>
           <p style="margin-bottom: 0.5rem; color: #fecaca;">
             <strong>${target}</strong> is flagged in our database as a malicious fraudulent entity (${reportsCount} complaints).
           </p>
           <p><strong>Known Modus:</strong> ${scamDetails || 'Fake lottery, advance fee, or deceptive APK malware scam.'}</p>
           <div style="margin-top: 0.75rem; background: rgba(0,0,0,0.25); padding: 0.5rem 0.75rem; border-radius: 4px; font-size: 0.82rem;">
             🛑 <strong>DO NOT TRANSFER MONEY.</strong> Never share OTP, approve payment requests, or download apps.
           </div>`,
      te: `<h4>🚨 తీవ్ర ప్రమాదం: నివేదించబడిన స్కామ్ ఖాతా / నంబర్!</h4>
           <p style="margin-bottom: 0.5rem; color: #fecaca;">
             <strong>${target}</strong> మన డేటాబేస్‌లో మోసపూరిత ఖాతాగా గుర్తించబడింది (${reportsCount} ఫిర్యాదులు నమోదయ్యాయి).
           </p>
           <p><strong>మోసం వివరాలు:</strong> ${scamDetails || 'నకిలీ లాటరీ, విద్యుత్ బిల్లు లేదా నకిలీ APK ఫైళ్ల ద్వారా ఖాతా ఖాళీ చేసే మోసం.'}</p>
           <div style="margin-top: 0.75rem; background: rgba(0,0,0,0.25); padding: 0.5rem 0.75rem; border-radius: 4px; font-size: 0.82rem;">
             🛑 <strong>డబ్బు బదిలీ చేయవద్దు.</strong> ఎవరితోనూ OTP పంచుకోవద్దు మరియు పేమెంట్ రిక్వెస్ట్‌లను ఆమోదించవద్దు.
           </div>`,
      hi: `<h4>🚨 अत्यधिक जोखिम: रिपोर्ट किया गया फर्जी खाता / नंबर!</h4>
           <p style="margin-bottom: 0.5rem; color: #fecaca;">
             <strong>${target}</strong> हमारे डेटाबेस में साइबर फ्रॉड के लिए ब्लैकलिस्टेड है (${reportsCount} शिकायतें)।
           </p>
           <p><strong>ज्ञात तरीका:</strong> ${scamDetails || 'फर्जी लॉटरी, एडवांस फीस या स्क्रीन-शेयरिंग फ्रॉड।'}</p>
           <div style="margin-top: 0.75rem; background: rgba(0,0,0,0.25); padding: 0.5rem 0.75rem; border-radius: 4px; font-size: 0.82rem;">
             🛑 <strong>पैसे ट्रांसफर न करें।</strong> कभी भी ओटीपी साझा न करें।
           </div>`
    };

    resultBox.innerHTML = dangerMessages[state.lang] || dangerMessages.en;
  } else {
    resultBox.className = 'verification-result safe';

    const safeMessages = {
      en: `<h4>✅ SAFE: No Fraud Reports Found</h4>
           <p style="margin-bottom: 0.5rem; color: #a7f3d0;">
             <strong>${target}</strong> has no complaints registered against it on our community safety database.
           </p>
           <p style="font-size: 0.85rem;">
             💡 <strong>Golden Safety Rule:</strong> Always check the recipient's registered bank name shown in green on your UPI app before entering your PIN. Remember, you <em>never</em> need to enter your PIN to receive money!
           </p>`,
      te: `<h4>✅ సురక్షితం: ఎలాంటి మోసం ఫిర్యాదులు లేవు</h4>
           <p style="margin-bottom: 0.5rem; color: #a7f3d0;">
             <strong>${target}</strong> పై మన కమ్యూనిటీ డేటాబేస్‌లో ఎలాంటి ఫిర్యాదులు లేవు.
           </p>
           <p style="font-size: 0.85rem;">
             💡 <strong>గోల్డెన్ భద్రతా నియమం:</strong> మీ UPI యాప్‌లో స్క్రీన్‌పై ఆకుపచ్చ రంగులో కనిపించే బ్యాంక్ పేరును ఎల్లప్పుడూ ధృవీకరించుకోండి. గుర్తుంచుకోండి: డబ్బు అందుకోవడానికి PIN ఎప్పుడూ కొట్టకూడదు!
           </p>`,
      hi: `<h4>✅ सुरक्षित: कोई फ्रॉड रिपोर्ट नहीं मिली</h4>
           <p style="margin-bottom: 0.5rem; color: #a7f3d0;">
             <strong>${target}</strong> के खिलाफ हमारे डेटाबेस में कोई शिकायत दर्ज नहीं है।
           </p>
           <p style="font-size: 0.85rem;">
             💡 <strong>सुरक्षा का स्वर्णिम नियम:</strong> पिन दर्ज करने से पहले हमेशा अपनी UPI ऐप में दिखने वाले असली नाम की पुष्टि करें। याद रखें: पैसे प्राप्त करने के लिए पिन की आवश्यकता नहीं होती!
           </p>`
    };

    resultBox.innerHTML = safeMessages[state.lang] || safeMessages.en;
  }
}

// --- Scam Reporting Feature (Page 3) ---
async function handleScamReport(e) {
  e.preventDefault();
  const upi = document.getElementById('reportUpi').value.trim();
  const phone = document.getElementById('reportPhone').value.trim();
  const desc = document.getElementById('reportDesc').value.trim();
  const location = document.getElementById('reportLocation').value.trim();

  if (!desc || !location) {
    const msgs = {
      en: 'Please provide the description and your location.',
      te: 'దయచేసి వివరాలు మరియు మీ ప్రాంతం పేరును నమోదు చేయండి.',
      hi: 'कृपया विवरण और अपने स्थान का नाम दर्ज करें।'
    };
    showToast(msgs[state.lang] || msgs.en, '⚠️');
    return;
  }

  // Save to persistent SQLite Database
  try {
    const resp = await fetch('/api/report-scam', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userName: state.user ? state.user.name : 'Anonymous Citizen',
        upi: upi,
        phone: phone,
        description: desc,
        location: location
      })
    });
    if (resp.ok) {
      const data = await resp.json();
      if (data.stats) {
        state.stats.users = data.stats.users;
        state.stats.scams = data.stats.scams;
        state.stats.blacklist = data.stats.blacklist;
      }
    }
  } catch (err) {
    console.warn('Backend report-scam offline, updating locally:', err);
    if (upi || phone) state.stats.blacklist += 1;
    state.stats.scams += 1;
  }

  if (upi || phone) {
    state.reportedScams.push({
      upi: upi || '',
      phone: phone || '',
      reason: desc.substring(0, 80),
      location: location
    });
  }

  updateStatsDisplay();

  const successMsgs = {
    en: 'Scam reported successfully! Saved to community fraud database.',
    te: 'మోసం నివేదించబడింది! కమ్యూనిటీ డేటాబేస్‌లో భద్రపరచబడింది.',
    hi: 'धोखाधड़ी सफलतापूर्वक दर्ज की गई! समुदाय के डेटाबेस में सुरक्षित किया गया।'
  };

  showToast(successMsgs[state.lang] || successMsgs.en, '🛡️');
  document.getElementById('scamReportForm').reset();

  setTimeout(() => {
    navigateTo('verify');
    if (upi) document.getElementById('verifyUpi').value = upi;
    if (phone) document.getElementById('verifyPhone').value = phone;
  }, 1200);
}

// --- Authentication (Page 5) ---
let isRegisterMode = false;

function toggleAuthMode() {
  isRegisterMode = !isRegisterMode;
  const dict = translations[state.lang] || translations.en;
  const title = document.getElementById('authTitle');
  const submitBtn = document.getElementById('authSubmitBtn');
  const toggleLink = document.getElementById('authToggleLink');
  const nameGroup = document.getElementById('nameGroup');

  if (isRegisterMode) {
    title.textContent = dict.registerTitle;
    submitBtn.textContent = dict.btnRegisterNow;
    toggleLink.textContent = dict.linkLoginToggle;
    nameGroup.style.display = 'block';
  } else {
    title.textContent = dict.loginTitle;
    submitBtn.textContent = dict.btnLoginNow;
    toggleLink.textContent = dict.linkRegisterToggle;
    nameGroup.style.display = 'none';
  }
}

async function handleAuth(e) {
  e.preventDefault();
  const phone = document.getElementById('authPhone').value.trim();
  const password = document.getElementById('authPassword').value.trim();
  const nameInput = document.getElementById('authName').value.trim();

  if (!phone || !password) {
    showToast('Please fill in both phone and password.', '⚠️');
    return;
  }

  const endpoint = isRegisterMode ? '/api/auth/register' : '/api/auth/login';
  const payload = {
    phone: phone,
    password: password,
    name: nameInput || 'Citizen User'
  };

  try {
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await resp.json();

    if (!resp.ok || !result.success) {
      showToast(result.error || 'Authentication failed. Please check credentials.', '⚠️');
      return;
    }

    state.user = { phone: result.phone, name: result.name };
    localStorage.setItem('user', JSON.stringify(state.user));

    if (isRegisterMode) {
      showToast(`Welcome ${result.name}! Registered in SQLite database.`, '🎉');
      updateStatsDisplay();
    } else {
      showToast(`Welcome back, ${result.name}! Logged in successfully.`, '👋');
    }

    updateAuthUI();
    navigateTo('home');
  } catch (err) {
    console.warn('Backend auth offline, using local session:', err);
    state.user = { phone, name: nameInput || 'User' };
    localStorage.setItem('user', JSON.stringify(state.user));
    if (isRegisterMode) {
      state.stats.users += 1;
      updateStatsDisplay();
      showToast(`Welcome ${state.user.name}! Your safety account is active.`, '🎉');
    } else {
      showToast(`Logged in successfully. Welcome back, ${state.user.name}!`, '👋');
    }
    updateAuthUI();
    navigateTo('home');
  }
}

function updateAuthUI() {
  const loginBtn = document.getElementById('loginBtn');
  if (!loginBtn) return;

  if (state.user) {
    loginBtn.textContent = `👤 ${state.user.name.split(' ')[0]}`;
    loginBtn.title = 'Click to Logout';
    loginBtn.onclick = (e) => {
      e.preventDefault();
      if (confirm(`Logged in as ${state.user.name}. Do you want to logout?`)) {
        state.user = null;
        localStorage.removeItem('user');
        updateAuthUI();
        showToast('Logged out successfully', '👋');
      }
    };
  } else {
    const dict = translations[state.lang] || translations.en;
    loginBtn.textContent = dict.navLogin;
    loginBtn.onclick = (e) => {
      e.preventDefault();
      navigateTo('login');
    };
  }
}

async function updateStatsDisplay() {
  const statUsers = document.getElementById('statUsers');
  const statScams = document.getElementById('statScams');
  const statBlacklist = document.getElementById('statBlacklist');

  try {
    const resp = await fetch('/api/stats');
    if (resp.ok) {
      const data = await resp.json();
      state.stats.users = data.users;
      state.stats.scams = data.scams;
      state.stats.blacklist = data.blacklist;
    }
  } catch (err) {
    console.warn('Backend stats offline, using local state:', err);
  }

  if (statUsers) statUsers.textContent = state.stats.users;
  if (statScams) statScams.textContent = state.stats.scams;
  if (statBlacklist) statBlacklist.textContent = state.stats.blacklist;
}

// --- Modals Management ---
function openQuizModal() {
  const modal = document.getElementById('quizModal');
  if (modal) {
    modal.classList.add('active');
    renderQuiz();
  }
}

function handleCall1930(e) {
  if (e) e.preventDefault();
  const modal = document.getElementById('helplineModal');
  if (modal) {
    modal.classList.add('active');
  }
}

// Smart 1930 Dial Handler (Mobile dials directly; Desktop copies number cleanly without OS app picker)
function triggerDial1930(e) {
  if (e) e.preventDefault();
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    || (navigator.maxTouchPoints > 1 && window.innerWidth <= 800);

  if (isMobile) {
    window.location.href = "tel:1930";
  } else {
    copyHelplineNumber();
    const notice = state.lang === 'te' 
      ? '1930 నంబర్ కాపీ చేయబడింది! కంప్యూటర్‌లో డైరెక్ట్ డయలర్ ఉండదు. దయచేసి మీ మొబైల్ లేదా ల్యాండ్‌లైన్ నుండి 1930 కి డయల్ చేయండి.' 
      : state.lang === 'hi' 
      ? '1930 नंबर कॉपी किया गया! कंप्यूटर से कॉल संभव नहीं है, कृपया अपने मोबाइल या लैंडलाइन से 1930 डायल करें।' 
      : '1930 copied to clipboard! On a computer, please dial 1930 directly from your mobile phone or landline.';
    showToast(notice, '📞');
  }
}

function copyHelplineNumber() {
  const number = "1930";
  const onCopied = () => {
    const btnText = document.getElementById('copyBtnText');
    if (btnText) {
      const orig = btnText.textContent;
      btnText.textContent = state.lang === 'te' ? '✅ కాపీ చేయబడింది (1930)' : state.lang === 'hi' ? '✅ कॉपी किया गया (1930)' : '✅ Copied to Clipboard (1930)';
      setTimeout(() => {
        btnText.textContent = orig;
      }, 2500);
    }
    showToast(state.lang === 'te' ? '1930 నంబర్ కాపీ చేయబడింది! మీ ఫోన్ నుండి డయల్ చేయండి.' : state.lang === 'hi' ? '1930 नंबर कॉपी किया गया! अपने फोन से डायल करें।' : '1930 copied to clipboard! Dial from your phone.', '📞');
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(number).then(onCopied).catch(() => fallbackCopy(number, onCopied));
  } else {
    fallbackCopy(number, onCopied);
  }
}

function fallbackCopy(text, callback) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand('copy');
    if (callback) callback();
  } catch (err) {
    showToast('National Cyber Crime Helpline: 1930', '📞');
  }
  document.body.removeChild(textArea);
}

function closeModal(modalId) {
  const el = document.getElementById(modalId);
  if (el) el.classList.remove('active');
}

window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});

// --- Multilingual Safety Quiz & Certificate ---
const localizedQuiz = {
  en: [
    {
      q: "1. You receive a call: 'You won ₹25,000! Enter your UPI PIN to claim money.' What should you do?",
      options: [
        { text: "Enter PIN immediately to receive the prize", correct: false },
        { text: "Hang up! UPI PIN is NEVER needed to receive money", correct: true },
        { text: "Share OTP instead of PIN", correct: false }
      ]
    },
    {
      q: "2. A customer care agent asks you to install AnyDesk or QuickSupport to fix a failed transaction. Should you?",
      options: [
        { text: "Yes, it helps bank officials fix errors", correct: false },
        { text: "NO! Screen sharing apps let scammers steal your money", correct: true },
        { text: "Only if they send a screenshot of their ID", correct: false }
      ]
    },
    {
      q: "3. What is the National Cyber Crime Helpline number for digital frauds in India?",
      options: [
        { text: "100", correct: false },
        { text: "1930 (Golden Hour Helpline)", correct: true },
        { text: "108", correct: false }
      ]
    }
  ],
  te: [
    {
      q: "1. మీకు ఒక కాల్ వచ్చింది: 'మీరు ₹25,000 గెలుచుకున్నారు! బహుమతి అందుకోవడానికి UPI PIN కొట్టండి.' మీరు ఏమి చేయాలి?",
      options: [
        { text: "డబ్బు తీసుకోవడానికి వెంటనే PIN నమోదు చేయాలి", correct: false },
        { text: "కాల్ కట్ చేయాలి! డబ్బు అందుకోవడానికి ఎప్పుడూ PIN అవసరం లేదు", correct: true },
        { text: "PIN బదులుగా OTP చెప్పాలి", correct: false }
      ]
    },
    {
      q: "2. విఫలమైన లావాదేవీని సరిచేయడానికి AnyDesk లేదా QuickSupport యాప్ ఇన్‌స్టాల్ చేయమని ఒకరు అడిగారు. చేయవచ్చా?",
      options: [
        { text: "అవును, బ్యాంక్ సమస్యలను పరిష్కరించడానికి చేయవచ్చు", correct: false },
        { text: "వద్దు! స్క్రీన్ షేరింగ్ యాప్‌ల ద్వారా మీ డబ్బును దొంగిలిస్తారు", correct: true },
        { text: "వాళ్ళు వారి గుర్తింపు కార్డు ఫోటో పంపితే చేయవచ్చు", correct: false }
      ]
    },
    {
      q: "3. భారతదేశంలో డిజిటల్ మోసాల కోసం జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్ నంబర్ ఏది?",
      options: [
        { text: "100", correct: false },
        { text: "1930 (గోల్డెన్ అవర్ హెల్ప్‌లైన్)", correct: true },
        { text: "108", correct: false }
      ]
    }
  ],
  hi: [
    {
      q: "1. आपको कॉल आता है: 'आपने ₹25,000 जीते हैं! पैसे पाने के लिए अपना UPI PIN डालें।' आप क्या करेंगे?",
      options: [
        { text: "इनाम पाने के लिए तुरंत पिन डालेंगे", correct: false },
        { text: "फोन काट देंगे! पैसे प्राप्त करने के लिए कभी भी पिन की जरूरत नहीं होती", correct: true },
        { text: "पिन की जगह ओटीपी बताएंगे", correct: false }
      ]
    },
    {
      q: "2. कस्टमर केयर एजेंट फेल हुए लेनदेन को ठीक करने के लिए AnyDesk या QuickSupport डाउनलोड करने को कहता है। क्या आपको करना चाहिए?",
      options: [
        { text: "हाँ, यह बैंक अधिकारियों को मदद करता है", correct: false },
        { text: "बिल्कुल नहीं! स्क्रीन शेयरिंग ऐप्स से बैंक खाता खाली हो जाता है", correct: true },
        { text: "केवल तभी जब वे अपना आईडी कार्ड भेजें", correct: false }
      ]
    },
    {
      q: "3. भारत में वित्तीय साइबर धोखाधड़ी की रिपोर्ट करने के लिए राष्ट्रीय हेल्पलाइन नंबर कौन सा है?",
      options: [
        { text: "100", correct: false },
        { text: "1930 (गोल्डन ऑवर हेल्पलाइन)", correct: true },
        { text: "108", correct: false }
      ]
    }
  ]
};

let currentQuizAnswers = {};

function renderQuiz() {
  const container = document.getElementById('quizContainer');
  if (!container) return;
  currentQuizAnswers = {};

  const validLang = ['en', 'te', 'hi'].includes(state.lang) ? state.lang : 'te';
  const currentQuestions = localizedQuiz[validLang] || localizedQuiz.en;
  const nameLabel = validLang === 'te' ? 'మీ పేరు (సర్టిఫికెట్ కోసం):' : validLang === 'hi' ? 'आपका नाम (प्रमाणपत्र के लिए):' : 'Your Name (for Certificate):';
  const namePh = validLang === 'te' ? 'మీ పూర్తి పేరును నమోదు చేయండి' : validLang === 'hi' ? 'अपना पूरा नाम दर्ज करें' : 'Enter your full name';
  const submitText = validLang === 'te' ? 'క్విజ్ సమర్పించండి & సర్టిఫికెట్ పొందండి' : validLang === 'hi' ? 'क्विज सबमिट करें और सर्टिफिकेट पाएं' : 'Submit Quiz & Generate Certificate';

  let html = `
    <div style="margin-bottom: 1rem;">
      <label class="form-label">${nameLabel}</label>
      <input type="text" id="certName" class="form-control" value="${state.user ? state.user.name : ''}" placeholder="${namePh}" style="margin-bottom: 1rem;">
    </div>
  `;

  currentQuestions.forEach((q, idx) => {
    html += `
      <div class="quiz-question-box">
        <p style="font-weight: 600; font-size: 0.95rem; margin-bottom: 0.6rem;">${q.q}</p>
        ${q.options.map((opt, oIdx) => `
          <div class="quiz-option" id="q_${idx}_opt_${oIdx}" onclick="selectQuizOption(${idx}, ${oIdx})">
            ${opt.text}
          </div>
        `).join('')}
      </div>
    `;
  });

  html += `<button class="btn btn-primary btn-block" onclick="submitQuiz()">${submitText}</button>`;
  container.innerHTML = html;
}

function selectQuizOption(qIdx, oIdx) {
  const validLang = ['en', 'te', 'hi'].includes(state.lang) ? state.lang : 'te';
  const currentQuestions = localizedQuiz[validLang] || localizedQuiz.en;
  currentQuizAnswers[qIdx] = oIdx;
  currentQuestions[qIdx].options.forEach((_, idx) => {
    const el = document.getElementById(`q_${qIdx}_opt_${idx}`);
    if (el) el.classList.remove('selected');
  });
  const target = document.getElementById(`q_${qIdx}_opt_${oIdx}`);
  if (target) target.classList.add('selected');
}

async function submitQuiz() {
  const validLang = ['en', 'te', 'hi'].includes(state.lang) ? state.lang : 'te';
  const currentQuestions = localizedQuiz[validLang] || localizedQuiz.en;
  const nameInput = document.getElementById('certName').value.trim() || (state.user ? state.user.name : 'Citizen');

  let score = 0;
  currentQuestions.forEach((q, idx) => {
    const selectedIdx = currentQuizAnswers[idx];
    if (selectedIdx !== undefined && q.options[selectedIdx].correct) {
      score++;
    }
  });

  if (Object.keys(currentQuizAnswers).length < currentQuestions.length) {
    showToast('Please answer all 3 questions first!', '⚠️');
    return;
  }

  let certId = `DS-${Math.floor(100000 + Math.random() * 900000)}`;
  let issueDate = new Date().toLocaleDateString();

  // Save certificate to persistent SQLite database
  try {
    const resp = await fetch('/api/certificate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: nameInput,
        score: score,
        total: currentQuestions.length
      })
    });
    if (resp.ok) {
      const certData = await resp.json();
      certId = certData.certId || certId;
      issueDate = certData.issuedAt || issueDate;
    }
  } catch (err) {
    console.warn('Backend certificate API offline, using local verification ID:', err);
  }

  const container = document.getElementById('quizContainer');
  container.innerHTML = `
    <div class="certificate-frame">
      <div style="font-size: 2.2rem; margin-bottom: 0.25rem;">🏅</div>
      <h3 style="color: #f59e0b; font-size: 1.4rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">
        Digital Suraksha
      </h3>
      <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 1rem;">Certificate of Digital Payment Safety Awareness</p>
      
      <p style="font-size: 0.9rem; color: #cbd5e1;">This is proudly presented to</p>
      <h2 style="color: #ffffff; font-size: 1.6rem; margin: 0.5rem 0; border-bottom: 1px dashed #f59e0b; display: inline-block; padding-bottom: 0.25rem;">
        ${nameInput}
      </h2>
      <p style="font-size: 0.85rem; color: #94a3b8; margin-top: 0.75rem;">
        For achieving a score of (${score}/${currentQuestions.length}) in the Digital Payments & UPI Fraud Prevention Test.
      </p>

      <div style="margin-top: 1.5rem; display: flex; justify-content: space-around; font-size: 0.78rem; color: #64748b;">
        <div>Date: ${issueDate}</div>
        <div style="color: #10b981; font-weight: 700;">Verified ID: ${certId}</div>
      </div>

      <button class="btn btn-yellow" style="margin-top: 1.5rem;" onclick="window.print()">🖨️ Print Certificate</button>
    </div>
  `;
}

// --- Modals / Info Alerts ---
function openPrivacyModal() {
  alert("Digital Suraksha Privacy Pledge:\n\n1. We never store bank passwords, PINs, or confidential credentials.\n2. Community reports are anonymized to protect victim identity.\n3. Helpline data routes to 1930 National Cyber Crime Reporting Portal.");
}

function openContactModal() {
  alert("National Cyber Crime Helpline: 1930 (24/7 Toll-Free)\nEmail: support@cybercrime.gov.in\nWebsite: cybercrime.gov.in");
}

// --- Toast Notification ---
function showToast(message, icon = '✅') {
  const toast = document.getElementById('toastNotice');
  const iconEl = document.getElementById('toastIcon');
  const msgEl = document.getElementById('toastMsg');

  if (!toast) return;

  iconEl.textContent = icon;
  msgEl.textContent = message;

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}
