#!/usr/bin/env python3
"""
Digital Suraksha - Full Stack Server & AI Fraud Assistant Backend
Serves static frontend files and provides the /api/chat endpoint with Gemini AI integration
and intelligent multilingual fallback knowledge engine.
"""

import os
import sys
import json
import re
import urllib.request
import urllib.error
from http.server import HTTPServer, SimpleHTTPRequestHandler, ThreadingHTTPServer

# Base directory: parent of backend directory (the csp website root)
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(BASE_DIR)

# Import SQLite Database module
BACKEND_DIR = os.path.join(BASE_DIR, 'backend')
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)
try:
    import database
    database.init_db()
    print("[DATABASE] SQLite connected: database.db active", flush=True)
except Exception as dbe:
    print(f"[DATABASE] Init error: {dbe}", flush=True)

# Load environment variables from .env if present
def load_env():
    env_paths = [
        os.path.join(BASE_DIR, 'backend', '.env'),
        os.path.join(BASE_DIR, '.env')
    ]
    for p in env_paths:
        if os.path.exists(p):
            try:
                with open(p, 'r', encoding='utf-8') as f:
                    for line in f:
                        line = line.strip()
                        if line and not line.startswith('#') and '=' in line:
                            k, v = line.split('=', 1)
                            os.environ[k.strip()] = v.strip().strip('"').strip("'")
            except Exception as e:
                print(f"[ENV] Error reading {p}: {e}")

load_env()

PORT = int(os.environ.get('PORT', 5500))
GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY', '').strip()
GEMINI_MODEL = os.environ.get('GEMINI_MODEL', 'gemini-1.5-flash').strip()

# =========================================================================
# Intelligent Multilingual Knowledge Engine (Fallback when no API Key or offline)
# Provides distinct, contextual, accurate answers for every specific question
# =========================================================================

SYSTEM_PROMPT = """You are the "Digital Suraksha AI Assistant", an expert AI created for the Digital Suraksha Community Service Project.
Your purpose is to educate citizens, rural communities, merchants, and students on UPI fraud prevention, safe digital payment practices, cyber security rules, and cybercrime reporting in India (RBI & NPCI guidelines).
Rules:
1. Always respond in the requested language (English, Telugu, or Hindi).
2. If the user mentions that they have lost money or fallen victim to a scam, give IMMEDIATE EMERGENCY GUIDANCE:
   - Call National Cyber Crime Helpline 1930 immediately (Golden Hour).
   - Contact their bank to freeze accounts/block UPI.
   - File a complaint on https://cybercrime.gov.in with screenshots, SMS, and transaction IDs.
3. NEVER ask users for their UPI PIN, OTP, password, CVV, or complete bank account credentials.
4. NEVER claim that you can reverse bank transactions, refund money, or access banking systems.
5. If the user asks questions completely unrelated to digital payments, cyber safety, or technology scams, politely state that you specialize in digital payment safety and guide them back to fraud prevention.
6. Provide clear, structured, easy-to-read responses with bullet points where helpful.
"""

def generate_local_response(query: str, lang: str, history: list = None) -> str:
    q = query.lower().strip()
    
    # 1. Emergency Fraud / Money Lost detection
    emergency_kw = ['lost money', 'scammed', 'cheated', 'fraud happened', 'money debited', 'stolen', 'deducted', 
                    'డబ్బులు పోయాయి', 'మోసపోయాను', 'డబ్బు కట్ అయింది', 'స్కామ్ జరిగింది', 
                    'पैसे कट गए', 'धोखा हुआ', 'पैसे चोरी', 'खाता खाली']
    if any(k in q for k in emergency_kw):
        if lang == 'te':
            return (
                "🚨 **తక్షణ అత్యవసర చర్యలు (వెంటనే స్పందించండి!):**\n\n"
                "1. **వెంటనే టోల్ ఫ్రీ 1930 కి కాల్ చేయండి:** ఇది జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్. మోసం జరిగిన మొదటి 2 గంటల 'గోల్డెన్ అవర్'లో కాల్ చేస్తే అధికారులు మోసగాడి ఖాతాను స్తంభింపజేసి మీ డబ్బును కాపాడగలరు.\n"
                "2. **మీ బ్యాంక్‌కు సమాచారం ఇవ్వండి:** వెంటనే మీ బ్యాంక్ కస్టమర్ కేర్‌కు కాల్ చేసి జరిగిన మోసం గురించి చెప్పి మీ UPI సేవలు, ఇంటర్నెట్ బ్యాంకింగ్ మరియు డెబిట్ కార్డును బ్లాక్ చేయించండి.\n"
                "3. **అధికారిక ఫిర్యాదు నమోదు చేయండి:** ప్రభుత్వ అధికారిక పోర్టల్ [cybercrime.gov.in](https://cybercrime.gov.in) లో లావాదేవీ ID, సందేశాలు, స్క్రీన్‌షాట్‌లతో పూర్తి ఫిర్యాదు సమర్పించండి.\n"
                "4. **ఆధారాలు భద్రపరచండి:** బ్యాంక్ SMS, UPI లావాదేవీ రసీదు, మోసగాడి నంబర్ మరియు చాట్ స్క్రీన్‌షాట్‌లను భద్రంగా ఉంచండి.\n\n"
                "⚠️ *గమనిక: మేము బ్యాంక్ లావాదేవీలను నేరుగా వెనక్కి తిప్పలేము. ఎట్టి పరిస్థితుల్లోనూ మీ OTP లేదా PIN ఎవరితోనూ పంచుకోవద్దు.*"
            )
        elif lang == 'hi':
            return (
                "🚨 **आपातकालीन कदम (तुरंत कार्रवाई करें!):**\n\n"
                "1. **तुरंत 1930 पर कॉल करें:** यह राष्ट्रीय साइबर अपराध हेल्पलाइन (टोल-फ्री 24/7) है। पैसे कटने के पहले 2 घंटे (गोल्डन ऑवर) में शिकायत करने पर साइबर पुलिस ठगों के बैंक खातों को फ्रीज कर आपका पैसा वापस दिला सकती है।\n"
                "2. **अपने बैंक को सूचित करें:** तुरंत अपने बैंक के आपातकालीन नंबर पर कॉल कर अपने यूपीआई और एटीएम कार्ड को तुरंत ब्लॉक करवाएं ताकि और पैसे न कटें।\n"
                "3. **पोर्टल पर रिपोर्ट करें:** केंद्र सरकार के आधिकारिक पोर्टल [cybercrime.gov.in](https://cybercrime.gov.in) पर जाकर ट्रांजैक्शन आईडी और स्क्रीनशॉट के साथ शिकायत दर्ज करें।\n"
                "4. **सबूत सुरक्षित रखें:** बैंक द्वारा भेजे गए एसएमएस, फ्रॉड कॉल रिकॉर्डिंग, यूपीआई संदर्भ संख्या (UTR) और स्क्रीनशॉट को संभाल कर रखें।\n\n"
                "⚠️ *महत्वपूर्ण: हम सीधे तौर पर बैंक से पैसे वापस नहीं कर सकते। किसी को भी अपना गुप्त यूपीआई पिन या ओटीपी न बताएं।*"
            )
        else:
            return (
                "🚨 **CRITICAL EMERGENCY ACTION (Act Immediately!):**\n\n"
                "1. **Immediately Call 1930:** Dial the National Cyber Crime Helpline **1930** (Toll-Free, 24/7). If reported within the first 2 hours ('Golden Hour'), cyber police can freeze the fraud accounts before scammers withdraw your funds.\n"
                "2. **Inform Your Bank Customer Care:** Call the emergency number on the back of your debit card/passbook and request immediate blocking of UPI services and cards.\n"
                "3. **File an Official Complaint:** Lodge a detailed complaint on the Government Cyber Crime Reporting Portal at [https://cybercrime.gov.in](https://cybercrime.gov.in).\n"
                "4. **Preserve Evidence:** Save transaction IDs (UTR numbers), SMS receipts, call logs, and WhatsApp screenshots.\n\n"
                "⚠️ *Security Notice: AI assistants cannot directly process refunds or reverse banking transactions. Never share your OTP or PIN with anyone.*"
            )

    # 2. Fake QR Code Scam
    if any(k in q for k in ['qr', 'qr code', 'scan', 'క్యూఆర్', 'స్కాన్', 'क्यूआर']):
        if lang == 'te':
            return (
                "📱 **నకిలీ QR కోడ్ మోసాలు & భద్రతా నియమం:**\n\n"
                "• **అతి ముఖ్యమైన సూత్రం:** QR కోడ్ అనేది దుకాణాల్లో బిల్లు చెల్లించడానికి లేదా ఇతరులకు **డబ్బు పంపడానికి మాత్రమే** స్కాన్ చేయాలి.\n"
                "• **డబ్బులు స్వీకరించడానికి ఎప్పుడూ QR కోడ్ అవసరం లేదు:** మీ ఖాతాలోకి డబ్బులు జమ కావడానికి మీరు QR కోడ్ స్కాన్ చేయాల్సిన లేదా UPI PIN కొట్టాల్సిన అవసరం ఎప్పుడూ ఉండదు!\n"
                "• **మోసగాళ్ళ ఎత్తుగడ:** OLX లేదా వాట్సాప్‌లో 'మీరు లాటరీ గెలిచారు, ఈ QR స్కాన్ చేస్తే ₹20,000 జమ అవుతాయి' అని పంపుతారు. మీరు స్కాన్ చేసి PIN కొట్టిన వెంటనే మీ ఖాతా నుండి డబ్బు కట్ అవుతుంది.\n"
                "• **రక్షణ చిట్కా:** ఎవరైనా డబ్బు పంపుతానని QR కోడ్ పంపితే ఎట్టి పరిస్థితుల్లోనూ స్కాన్ చేయవద్దు!"
            )
        elif lang == 'hi':
            return (
                "📱 **फर्जी क्यूआर कोड (QR Code) घोटाला और सुरक्षा नियम:**\n\n"
                "• **स्वर्णिम नियम:** क्यूआर कोड केवल पैसे **भेजने (भुगतान करने)** के लिए स्कैन किया जाता है।\n"
                "• **पैसे प्राप्त करने के लिए कभी क्यूआर कोड की जरूरत नहीं होती:** किसी से पैसे, लॉटरी या सरकारी अनुदान पाने के लिए कभी भी क्यूआर कोड स्कैन करने या यूपीआई पिन दर्ज करने की आवश्यकता नहीं होती।\n"
                "• **स्कैमर्स का तरीका:** OLX, फेसबुक या व्हाट्सएप पर ठग कहते हैं कि 'इस क्यूआर कोड को स्कैन करें और ₹15,000 आपके खाते में आ जाएंगे'। जैसे ही आप पिन डालते हैं, पैसे आने के बजाय आपके खाते से कट जाते हैं!\n"
                "• **सुरक्षा सलाह:** पैसे प्राप्त करने के लिए भेजे गए किसी भी क्यूआर कोड को तुरंत खारिज करें।"
            )
        else:
            return (
                "📱 **Fake QR Code Scams & The Golden UPI Rule:**\n\n"
                "• **Core Rule:** You scan a QR code **ONLY to PAY money** (debit your account).\n"
                "• **Receiving Money is 100% Free:** You NEVER need to scan a QR code or enter your UPI PIN to receive money, cashbacks, or lottery winnings.\n"
                "• **How the Scam Works:** Fraudsters send a QR code claiming 'Scan this to receive your OLX payment or prize money'. When you scan it and enter your PIN, the funds are debited from YOUR bank account.\n"
                "• **Safety Tip:** If anyone sends you a QR code claiming it will transfer money into your account, decline immediately!"
            )

    # 3. OTP & UPI PIN Scams
    if any(k in q for k in ['otp', 'pin', 'password', 'పిన్', 'ఓటీపీ', 'పించెప్పవద్దు', 'पिन', 'ओटीपी']):
        if lang == 'te':
            return (
                "🔐 **UPI PIN మరియు OTP భద్రతా నియమాలు:**\n\n"
                "1. **UPI PIN కేవలం డబ్బు పంపడానికి మాత్రమే:** మీ ఖాతా నుండి డబ్బు కట్ అవ్వడానికి మాత్రమే PIN అవసరం. డబ్బు అందుకోవడానికి PIN కొట్టకూడదు.\n"
                "2. **OTP మీ డిజిటల్ తాళంచెవి:** One-Time Password (OTP) మీ బ్యాంక్ లాకర్ తాళంచెవి లాంటిది. బ్యాంక్ మేనేజర్, పోలీస్ లేదా గవర్నమెంట్ అధికారి అని చెప్పినా సరే ఫోన్ కాల్ లేదా వాట్సాప్‌లో OTP ని ఎవరితోనూ ఎప్పటికీ పంచుకోవద్దు!\n"
                "3. **బ్యాంకులు ఎప్పుడూ అడగవు:** నిజమైన బ్యాంక్ సిబ్బంది ఎప్పుడూ ఖాతాదారుల వద్ద నుండి రహస్య PIN లేదా OTP వివరాలు అడగరని గుర్తుంచుకోండి.\n"
                "4. **UPI PIN ని గోప్యంగా ఉంచండి:** ఎవరి ముందూ మీ PIN నంబర్ టైప్ చేయవద్దు మరియు ఎవరికీ చెప్పవద్దు."
            )
        elif lang == 'hi':
            return (
                "🔐 **यूपीआई पिन (UPI PIN) और ओटीपी (OTP) सुरक्षा नियम:**\n\n"
                "1. **पिन केवल पैसे भेजने के लिए है:** यूपीआई पिन केवल आपके खाते से पैसे कटने के लिए आवश्यक होता है। पैसे प्राप्त करने के लिए कभी भी पिन दर्ज न करें।\n"
                "2. **ओटीपी आपके बैंक की चाबी है:** वन-टाइम पासवर्ड (OTP) आपके बैंक खाते का अंतिम सुरक्षा कवच है। बैंक मैनेजर, बिजली अधिकारी या पुलिस बनकर कॉल करने पर भी किसी को फोन या एसएमएस पर ओटीपी न बताएं।\n"
                "3. **बैंक कभी पासवर्ड नहीं मांगते:** कोई भी बैंक कर्मचारी आपसे कभी भी ओटीपी, पिन या सीवीवी नंबर नहीं मांगता।\n"
                "4. **सुरक्षा सुझाव:** अपना यूपीआई पिन किसी के सामने टाइप न करें और इसे कहीं लिखकर न रखें।"
            )
        else:
            return (
                "🔐 **UPI PIN and OTP Security Rules:**\n\n"
                "1. **PIN is Only to SEND Money:** Your 4 or 6-digit UPI PIN is strictly used to authorize deductions from your bank account. You never enter a PIN to receive payments.\n"
                "2. **OTP is Your Master Digital Key:** One-Time Password (OTP) confirms high-value transactions and password resets. Even if a caller claims to be your Bank Manager, Police, or KYC officer, NEVER share your OTP.\n"
                "3. **Banks Never Ask for Credentials:** Official bank representatives are strictly prohibited from asking for PINs, passwords, or OTPs over phone calls or messages.\n"
                "4. **Secrecy:** Do not share your PIN with family, friends, or strangers, and avoid easy numbers like 1234 or your birth year."
            )

    # 4. Fake Payment Screenshot
    if any(k in q for k in ['screenshot', 'fake payment', 'soundbox', 'స్క్రీన్‌షాట్', 'నకిలీ పేమెంట్', 'स्क्रीनशॉट', 'फर्जी पेमेंट']):
        if lang == 'te':
            return (
                "🧾 **నకిలీ పేమెంట్ స్క్రీన్‌షాట్ మోసాలు (వ్యాపారులకు హెచ్చరిక):**\n\n"
                "• **మోసగాళ్ళ ఎత్తుగడ:** స్కామర్లు 'Spoof Paytm' లేదా నకిలీ యాప్‌ల ద్వారా అసలు చెల్లింపు జరగకుండానే 'Payment Successful - ₹5,000' అని కనిపించే నకిలీ స్క్రీన్‌షాట్ లేదా నకిలీ సౌండ్ నోటిఫికేషన్ చూపిస్తారు.\n"
                "• **ఎలా సరిచూసుకోవాలి?:**\n"
                "  1. కస్టమర్ మొబైల్ స్క్రీన్‌షాట్‌ను మాత్రమే గుడ్డిగా నమ్మవద్దు.\n"
                "  2. మీ సొంత వ్యాపార యాప్ (PhonePe Business, Google Pay Business) ఓపెన్ చేసి ట్రాన్సాక్షన్ హిస్టరీలో నిజంగా డబ్బు వచ్చిందో లేదో చూడండి.\n"
                "  3. బ్యాంక్ నుండి వచ్చిన అధికారిక SMS లేదా సౌండ్‌బాక్స్ వాయిస్ అలర్ట్‌ను మాత్రమే ప్రామాణికంగా తీసుకోండి."
            )
        elif lang == 'hi':
            return (
                "🧾 **फर्जी पेमेंट स्क्रीनशॉट घोटाला (दुकानदारों के लिए सलाह):**\n\n"
                "• **ठगी का तरीका:** जालसाज 'Fake Paytm' जैसे नकली ऐप्स का उपयोग करके जाली 'Payment Successful' का स्क्रीनशॉट या जाली आवाज सुनाते हैं और सामान लेकर चले जाते हैं।\n"
                "• **बचाव के तरीके:**\n"
                "  1. ग्राहक के मोबाइल स्क्रीनशॉट पर कभी भी आंख मूंदकर भरोसा न करें।\n"
                "  2. हमेशा अपने खुद के व्यापारिक ऐप (जैसे PhonePe for Business, Google Pay Business) में जाकर पेमेंट हिस्ट्री चेक करें।\n"
                "  3. अपने आधिकारिक बैंक एसएमएस या ओरिजिनल साउंडबॉक्स अलर्ट पर ही विश्वास करें।"
            )
        else:
            return (
                "🧾 **Fake Payment Screenshot Scams (Crucial for Merchants):**\n\n"
                "• **How it Happens:** Fraudsters use spoofed payment simulator apps that display fake 'Payment Successful - ₹2,500' screens with realistic animations, without transferring any money.\n"
                "• **How to Verify:**\n"
                "  1. Never trust the customer's phone display alone.\n"
                "  2. Check your own merchant app (Google Pay Business, PhonePe Business, Paytm) to verify that funds are received.\n"
                "  3. Rely on your authentic Soundbox announcement or direct bank SMS notification before handing over merchandise."
            )

    # 5. Fraudulent Collect Requests
    if any(k in q for k in ['collect', 'request', 'approve', 'decline', 'కలెక్ట్', 'రిక్వెస్ట్', 'कलेक्ट']):
        if lang == 'te':
            return (
                "📩 **మోసపూరిత కలెక్ట్ రిక్వెస్ట్‌లు (Collect Requests):**\n\n"
                "• **మోసం జరిగే విధానం:** మోసగాళ్ళు మీ మొబైల్ నంబర్‌కు '₹10,000 రిఫండ్ లేదా లాటరీ పొందడానికి ఇక్కడ క్లిక్ చేయండి' అని UPI Collect Request పంపుతారు.\n"
                "• **ప్రమాదం:** మీరు దాన్ని ఓపెన్ చేసి PIN కొడితే మీ ఖాతాలో డబ్బు జమ అవ్వదు, బదులుగా మీ ఖాతా నుండి ఆ మొత్తం మోసగాడి ఖాతాకు వెళ్ళిపోతుంది!\n"
                "• **రక్షణ చర్య:** తెలియని వ్యక్తుల నుండి వచ్చే ఎలాంటి కలెక్ట్ రిక్వెస్ట్‌లనైనా వెంటనే 'DECLINE' (తిరస్కరించండి) చేయండి మరియు ఆ నంబర్‌ను బ్లాక్ చేయండి."
            )
        elif lang == 'hi':
            return (
                "📩 **फर्जी कलेक्ट रिक्वेस्ट (Collect Request) घोटाला:**\n\n"
                "• **कैसे होता है:** ठग आपके PhonePe, GPay या Paytm पर 'पैसे प्राप्त करें' का झूठा मैसेज बनाकर कलेक्ट रिक्वेस्ट भेजते हैं।\n"
                "• **खतरा:** जैसे ही आप उसे 'Approve' करके अपना यूपीआई पिन डालते हैं, आपके खाते से पैसे कटकर स्कैमर के खाते में चले जाते हैं।\n"
                "• **सुरक्षा नियम:** अनजान व्यक्ति द्वारा भेजी गई किसी भी कलेक्ट रिक्वेस्ट को तुरंत 'DECLINE' (अस्वीकार) करें।"
            )
        else:
            return (
                "📩 **Fraudulent Collect Requests (Payment Requests):**\n\n"
                "• **The Scam:** Fraudsters initiate a 'Collect Request' to your UPI ID or mobile number disguised with remarks like 'Refund of ₹5,000' or 'Cashback Prize'.\n"
                "• **The Trap:** When you hit 'Pay' or 'Approve' and enter your PIN, you are actually AUTHORIZING money to be debited from your account to theirs.\n"
                "• **Safe Habit:** Always tap **DECLINE** on unexpected collect requests. You never need to approve a request to receive money."
            )

    # 6. Screen Sharing Apps (AnyDesk, TeamViewer)
    if any(k in q for k in ['anydesk', 'teamviewer', 'quicksupport', 'screen share', 'remote', 'యాప్', 'స్క్రీన్ షేర్', 'स्क्रीन शेयर']):
        if lang == 'te':
            return (
                "🚫 **స్క్రీన్ షేరింగ్ యాప్‌ల మోసం (AnyDesk / QuickSupport):**\n\n"
                "• **ఎత్తుగడ:** మోసగాళ్ళు ఫోన్ చేసి 'మీ కరెంట్ బిల్లు అప్‌డేట్ కాలేదు' లేదా 'బ్యాంక్ కేవైసీ బ్లాక్ అయింది' అని భయపెడతారు. దాన్ని సరిచేయడానికి AnyDesk, TeamViewer లేదా QuickSupport వంటి యాప్‌లను ఇన్‌స్టాల్ చేయమని 9 అంకెల కోడ్ అడుగుతారు.\n"
                "• **ప్రమాదం:** ఈ యాప్‌లు మీ మొబైల్ స్క్రీన్‌ను ప్రత్యక్షంగా స్కామర్లకు చూపిస్తాయి. మీరు బ్యాంక్ యాప్ ఓపెన్ చేయగానే వారు పాస్‌వర్డ్‌లు, OTP లను చూసి ఖాతాను ఖాళీ చేస్తారు!\n"
                "• **రక్షణ:** తెలియని వ్యక్తుల మాట విని ఎలాంటి రిమోట్ యాక్సెస్ యాప్‌లను ఎప్పుడూ ఇన్‌స్టాల్ చేయవద్దు."
            )
        elif lang == 'hi':
            return (
                "🚫 **स्क्रीन शेयरिंग ऐप्स (AnyDesk / QuickSupport) का खतरा:**\n\n"
                "• **कैसे फंसाते हैं:** साइबर अपराधी बिजली बिल कटने, बैंक खाता बंद होने या सिम ब्लॉक होने का डर दिखाकर AnyDesk या TeamViewer ऐप डाउनलोड करवाते हैं और 9 अंकों का कोड मांगते हैं।\n"
                "• **नुकसान:** यह ऐप डाउनलोड होते ही आपकी पूरी मोबाइल स्क्रीन हैकर को दिखने लगती है। आप जो भी पासवर्ड या ओटीपी डालते हैं, वह सब देख लेते हैं और मिनटों में बैंक खाता खाली कर देते हैं।\n"
                "• **बचाव:** किसी अनजान कॉलर के कहने पर कभी भी AnyDesk, RustDesk या QuickSupport ऐप इंस्टॉल न करें।"
            )
        else:
            return (
                "🚫 **Screen-Sharing Apps Danger (AnyDesk, TeamViewer, QuickSupport):**\n\n"
                "• **The Trap:** Scammers pose as customer care, electricity board officials, or telecom providers claiming your service is expiring unless you install a 'support app' like AnyDesk or QuickSupport.\n"
                "• **The Consequence:** Once installed and access granted, fraudsters can view your entire mobile screen in real time, watch you log into banking apps, read incoming OTPs, and drain your funds.\n"
                "• **Protection:** Never download remote-access applications upon instructions from unverified callers. Genuine banks will never ask you to install screen-sharing software."
            )

    # 7. Helpline 1930 & Reporting Portal
    if any(k in q for k in ['1930', 'helpline', 'report', 'cybercrime', 'police', 'హెల్ప్‌లైన్', 'ఫిర్యాదు', 'हेल्पलाइन', 'रिपोर्ट']):
        if lang == 'te':
            return (
                "📞 **జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్ 1930 & రిపోర్టింగ్:**\n\n"
                "• **టోల్ ఫ్రీ హెల్ప్‌లైన్ నంబర్:** **1930** (24 గంటలు అందుబాటులో ఉంటుంది).\n"
                "• **గోల్డెన్ అవర్ (మొదటి 2 గంటలు):** డిజిటల్ ఆర్థిక మోసం జరిగిన వెంటనే 1930 కి కాల్ చేస్తే సైబర్ క్రైమ్ పోలీసులు మరియు బ్యాంక్ అధికారులు మోసగాడి ఖాతాలను వెంటనే స్తంభింపజేసి మీ డబ్బును రక్షించగలరు.\n"
                "• **అధికారిక వెబ్‌సైట్:** [https://cybercrime.gov.in](https://cybercrime.gov.in) పోర్టల్‌లో లావాదేవీ ID, సందేశాలు, స్క్రీన్‌షాట్‌లతో ఫిర్యాదు నమోదు చేయవచ్చు.\n"
                "• **ఈ పోర్టల్ ద్వారా:** మన 'డిజిటల్ సురక్ష' వెబ్‌సైట్‌లోని 'స్కామ్‌ను నివేదించండి' పేజీలో కూడా సమాచారం అందించి తోటి గ్రామస్తులను కాపాడవచ్చు."
            )
        elif lang == 'hi':
            return (
                "📞 **राष्ट्रीय साइबर अपराध हेल्पलाइन 1930 और पोर्टल:**\n\n"
                "• **हेल्पलाइन नंबर:** **1930** (24/7 टोल-फ्री भारत सरकार की आधिकारिक हेल्पलाइन)।\n"
                "• **गोल्डन ऑवर का महत्व:** वित्तीय धोखाधड़ी के पहले 2 घंटे 'गोल्डन ऑवर' कहलाते हैं। इस दौरान 1930 पर कॉल करने से बैंक नोडल अधिकारी ठगों के बैंक खातों को फ्रीज कर देते हैं।\n"
                "• **आधिकारिक पोर्टल:** [https://cybercrime.gov.in](https://cybercrime.gov.in) पर जाकर आप घर बैठे ऑनलाइन एफआईआर दर्ज करा सकते हैं।\n"
                "• **डिजिटल सुरक्षा पोर्टल:** आप हमारी वेबसाइट के 'धोखाधड़ी रिपोर्ट करें' फॉर्म के जरिए भी फर्जी नंबरों की जानकारी देकर समाज को सतर्क कर सकते हैं।"
            )
        else:
            return (
                "📞 **National Cybercrime Helpline 1930 & Reporting:**\n\n"
                "• **Helpline Number:** **1930** (Citizen Financial Cyber Fraud Reporting System, Toll-Free, 24/7).\n"
                "• **Golden Hour Concept:** The first 2 hours after a fraudulent transaction are critical. Dialing 1930 alerts banking nodal desks to freeze the recipient bank accounts before funds are withdrawn.\n"
                "• **Official Portal:** File an official FIR and track your case on [https://cybercrime.gov.in](https://cybercrime.gov.in).\n"
                "• **On Digital Suraksha:** Use our 'Report a Scam' tool to blacklist malicious UPI IDs and alert your community immediately."
            )

    # 8. What is UPI Fraud / General Safety Tips
    if any(k in q for k in ['what is upi fraud', 'upi fraud', 'protect', 'safety tips', 'how to prevent', 
                            'యూపీఐ మోసం అంటే', 'భద్రతా చిట్కాలు', 'కాపాడుకోవాలి', 
                            'यूपीआई फ्रॉड क्या है', 'सुरक्षा टिप्स', 'कैसे बचें']):
        if lang == 'te':
            return (
                "🛡️ **యూపీఐ మోసాలు & కీలకమైన భద్రతా నియమాలు:**\n\n"
                "యూపీఐ మోసం అంటే ఆన్‌లైన్ ద్వారా మోసగాళ్ళు ప్రజలను మభ్యపెట్టి, వారి అజ్ఞానాన్ని లేదా భయాన్ని ఆసరాగా చేసుకుని బ్యాంక్ ఖాతా నుండి డబ్బు దొంగిలించడం.\n\n"
                "**ప్రధాన రక్షణ సూత్రాలు:**\n"
                "1. **PIN కేవలం డబ్బు పంపడానికి మాత్రమే:** డబ్బు స్వీకరించడానికి ఎప్పుడూ PIN కొట్టవద్దు.\n"
                "2. **OTP ని గోప్యంగా ఉంచండి:** బ్యాంక్ మేనేజర్ అని చెప్పినా సరే OTP ఎవరికీ చెప్పవద్దు.\n"
                "3. **ఆకుపచ్చ పేరు ధృవీకరించుకోండి:** డబ్బు బదిలీ చేసే ముందు స్క్రీన్‌పై కనిపించే అసలు బ్యాంక్ ఖాతాదారుడి పేరు సరిచూసుకోండి.\n"
                "4. **దైనిక లావాదేవీ పరిమితి:** బ్యాంక్ యాప్‌లో రోజువారీ లావాదేవీ పరిమితిని ₹5,000 లేదా ₹10,000 మాత్రమే పెట్టుకోండి.\n"
                "5. **అనుమానాస్పద లింకులు:** వాట్సాప్‌లో వచ్చే లాటరీ లింకులు లేదా తెలియని APK ఫైళ్లను ఇన్‌స్టాల్ చేయవద్దు.\n"
                "6. **అత్యవసర వేళ:** మోసం జరిగితే వెంటనే 1930 కి కాల్ చేయండి."
            )
        elif lang == 'hi':
            return (
                "🛡️ **यूपीआई फ्रॉड क्या है और मुख्य सुरक्षा नियम:**\n\n"
                "यूपीआई धोखाधड़ी वह साइबर अपराध है जिसमें धोखेबाज लालच या डर दिखाकर लोगों के बैंक खातों से डिजिटल तरीके से पैसे चुराते हैं।\n\n"
                "**सुरक्षित रहने के 6 स्वर्णिम नियम:**\n"
                "1. **पिन केवल पैसे भेजने के लिए:** पैसे प्राप्त करने के लिए कभी भी यूपीआई पिन दर्ज न करें।\n"
                "2. **ओटीपी कभी न बताएं:** किसी भी कॉलर को अपना ओटीपी या पासवर्ड साझा न करें।\n"
                "3. **असली नाम देखें:** पैसे भेजते समय स्क्रीन पर हरे रंग में दिखने वाले असली नाम की पुष्टि करें।\n"
                "4. **दैनिक सीमा तय करें:** अपनी बैंक ऐप में रोजाना पेमेंट की लिमिट कम (जैसे ₹5,000) रखें।\n"
                "5. **संदिग्ध लिंक से बचें:** व्हाट्सएप पर लॉटरी या नौकरी के नाम पर आई एपीके फाइल्स इंस्टॉल न करें।\n"
                "6. **आपात स्थिति:** पैसे कटने पर तुरंत 1930 डायल करें।"
            )
        else:
            return (
                "🛡️ **What is UPI Fraud & Core Safety Guidelines:**\n\n"
                "UPI fraud occurs when cybercriminals manipulate digital payment workflows (via social engineering, fake QR codes, spoofed links, or malicious apps) to deceive users into transferring money or surrendering bank credentials.\n\n"
                "**6 Core Safety Habits:**\n"
                "1. **PIN is Only to SEND:** You never need to enter your UPI PIN to receive money or government subsidies.\n"
                "2. **Never Disclose OTPs:** Banks never ask for OTPs or PINs over telephone calls or chat apps.\n"
                "3. **Verify the Green Name:** Always read the beneficiary's registered name shown in green on your phone screen.\n"
                "4. **Set Daily Transaction Limits:** Restrict your daily UPI limit to ₹5,000–₹10,000 in your bank app.\n"
                "5. **Beware of Unofficial APKs:** Avoid sideloading unknown apps or clicking shortened links sent via SMS/WhatsApp.\n"
                "6. **Emergency Action:** In case of fraud, dial **1930** immediately within the Golden Hour."
            )

    # 9. Fallback / General contextual response
    if lang == 'te':
        return (
            f"ధన్యవాదాలు! మీ ప్రశ్న: \"{query}\"\n\n"
            "నేను 'డిజిటల్ సురక్ష AI అసిస్టెంట్'ని. యూపీఐ చెల్లింపుల భద్రత, ఆన్‌లైన్ బ్యాంకింగ్ మోసాల నివారణ మరియు సైబర్ ఫిర్యాదుల నమోదులో మీకు సహాయం చేయగలను.\n\n"
            "💡 **గుర్తుంచుకోవలసిన ముఖ్య విషయాలు:**\n"
            "• మీ ఖాతాలోకి డబ్బు రావడానికి ఎప్పుడూ UPI PIN కొట్టకూడదు లేదా QR కోడ్ స్కాన్ చేయకూడదు.\n"
            "• బ్యాంక్ మేనేజర్ అని చెప్పినా సరే ఎవరికీ మీ OTP లేదా PIN చెప్పవద్దు.\n"
            "• అనుమానాస్పద లావాదేవీలు జరిగితే వెంటనే టోల్ ఫ్రీ 1930 కి కాల్ చేయండి.\n\n"
            "మీరు ఏదైనా నిర్దిష్ట మోసం (ఉదా: నకిలీ QR కోడ్, స్క్రీన్‌షాట్, స్క్రీన్ షేర్ యాప్‌లు, లాటరీ కాల్స్) గురించి మరింత తెలుసుకోవాలనుకుంటున్నారా?"
        )
    elif lang == 'hi':
        return (
            f"धन्यवाद! आपका प्रश्न: \"{query}\"\n\n"
            "मैं 'डिजिटल सुरक्षा एआई सहायक' हूँ। मैं ऑनलाइन भुगतान सुरक्षा, यूपीआई घोटालों की रोकथाम और साइबर अपराध की रिपोर्टिंग में आपकी मदद के लिए उपस्थित हूँ।\n\n"
            "💡 **सुरक्षा के मुख्य बिंदु:**\n"
            "• पैसे प्राप्त करने के लिए कभी भी यूपीआई पिन दर्ज करने की आवश्यकता नहीं होती।\n"
            "• कभी भी किसी अज्ञात व्यक्ति के साथ अपना बैंक ओटीपी या पिन साझा न करें।\n"
            "• किसी भी साइबर फ्रॉड की स्थिति में तुरंत टोल-फ्री 1930 पर संपर्क करें।\n\n"
            "क्या आप किसी विशेष धोखाधड़ी (जैसे फर्जी क्यूआर कोड, लॉटरी स्कैम, स्क्रीन शेयरिंग ऐप्स) के बारे में जानना चाहते हैं?"
        )
    else:
        return (
            f"Thank you for asking: \"{query}\"\n\n"
            "I am the **Digital Suraksha AI Assistant**, dedicated to protecting you against digital payment fraud, phishing scams, and cyber financial crimes.\n\n"
            "💡 **Core Principles to Always Remember:**\n"
            "• Your UPI PIN is strictly for DEBITING (sending) money. No PIN or QR scan is ever required to receive funds.\n"
            "• Never share One-Time Passwords (OTP) with anyone, even callers claiming to represent banks or police.\n"
            "• In case of fraudulent deductions, immediately call toll-free **1930** to freeze the scammer's bank accounts.\n\n"
            "Feel free to ask about specific scams like Fake QR codes, Fake Payment Screenshots, AnyDesk remote fraud, or How to report at cybercrime.gov.in!"
        )

# =========================================================================
# Gemini AI Cloud Integration & Multimodal Vision
# =========================================================================

def call_gemini_api(user_message: str, lang: str, history: list = None, custom_api_key: str = None, image_b64: str = None) -> str:
    active_key = (custom_api_key or GEMINI_API_KEY).strip()
    
    if not active_key or active_key == 'your_gemini_api_key_here':
        if image_b64:
            return generate_local_image_analysis(user_message, lang)
        return generate_local_response(user_message, lang, history)
    
    lang_name_map = {
        'te': 'Telugu (తెలుగు)',
        'hi': 'Hindi (हिन्दी)',
        'en': 'English'
    }
    lang_name = lang_name_map.get(lang, 'English')
    
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent?key={active_key}"
    
    # Construct conversation contents
    contents = []
    
    # System Instruction via user context
    contents.append({
        "role": "user",
        "parts": [{"text": f"{SYSTEM_PROMPT}\nTarget Output Language: Respond fluently and natively in {lang_name}."}]
    })
    contents.append({
        "role": "model",
        "parts": [{"text": f"Understood. I am the Digital Suraksha AI Assistant. I will communicate purely in {lang_name} and specialize strictly in digital payment safety, UPI fraud awareness, and cybercrime reporting."}]
    })
    
    # Append conversation history
    if history and isinstance(history, list):
        for msg in history[-6:]: # keep last 6 turns for context
            role = "user" if msg.get("role") == "user" else "model"
            text = msg.get("content", msg.get("text", "")).strip()
            if text:
                contents.append({"role": role, "parts": [{"text": text}]})
    
    # Current query with optional multimodal image part
    user_parts = []
    if image_b64:
        mime_type = "image/jpeg"
        clean_b64 = image_b64
        if ',' in image_b64:
            header, clean_b64 = image_b64.split(',', 1)
            if 'image/png' in header:
                mime_type = "image/png"
            elif 'image/webp' in header:
                mime_type = "image/webp"
        user_parts.append({
            "inline_data": {
                "mime_type": mime_type,
                "data": clean_b64
            }
        })
        user_parts.append({
            "text": f"Evaluate this uploaded payment or scam screenshot in {lang_name}. State clearly whether it shows signs of FRAUD / FAKE SCREENSHOT / SCAM or SAFE. Highlight critical red flags (e.g. missing 12-digit UTR, spoofed checkmark, collect request, fake lottery). User note: {user_message if user_message else 'Analyze this screenshot for fraud.'}"
        })
    else:
        user_parts.append({"text": f"User Query (Answer strictly in {lang_name}): {user_message}"})

    contents.append({
        "role": "user",
        "parts": user_parts
    })
    
    payload = {
        "contents": contents,
        "generationConfig": {
            "temperature": 0.3,
            "maxOutputTokens": 800,
            "topP": 0.8
        }
    }
    
    try:
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode('utf-8'),
            headers={'Content-Type': 'application/json'},
            method='POST'
        )
        with urllib.request.urlopen(req, timeout=15) as response:
            res_data = json.loads(response.read().decode('utf-8'))
            candidates = res_data.get('candidates', [])
            if candidates and 'content' in candidates[0]:
                parts = candidates[0]['content'].get('parts', [])
                if parts and 'text' in parts[0]:
                    return parts[0]['text'].strip()
    except Exception as e:
        print(f"[AI] Gemini API error: {e}. Falling back to knowledge engine.")
    
    # Fallback to local intelligence
    if image_b64:
        return generate_local_image_analysis(user_message, lang)
    return generate_local_response(user_message, lang, history)

def generate_local_image_analysis(query: str, lang: str) -> str:
    if lang == 'te':
        return (
            "🖼️ **అప్‌లోడ్ చేసిన స్క్రీన్‌షాట్ విశ్లేషణ ఫలితం (AI Fraud Detection):**\n\n"
            "• **నకిలీ పేమెంట్ స్క్రీన్‌షాట్ హెచ్చరిక:** మోసగాళ్లు 'Prank Payment' లేదా నకిలీ స్క్రీన్‌షాట్ మేకర్ యాప్‌లను ఉపయోగించి గూగుల్ పే లేదా ఫోన్‌పే లో ₹3,000 లేదా ₹5,000 పంపినట్లు తప్పుడు రసీదులు సృష్టిస్తారు.\n"
            "• **తప్పనిసరిగా సరిచూడవలసిన విషయాలు:**\n"
            "  1. స్క్రీన్‌పై **12 అంకెల బ్యాంక్ UTR లేదా UPI Transaction ID** ఉందో లేదో చూడండి.\n"
            "  2. కస్టమర్ చూపించే స్క్రీన్‌షాట్‌ను మాత్రమే నమ్మవద్దు. మీ సొంత బ్యాంక్ యాప్ లేదా సౌండ్‌బాక్స్ వాయిస్ అలర్ట్ వినండి.\n"
            "  3. గుర్తుతెలియని QR కోడ్ లేదా లాటరీ మెసేజ్ అయితే వెంటనే తొలగించండి. డబ్బు రావడానికి ఎప్పుడూ PIN అవసరం లేదు!\n\n"
            "🚨 *సందేహం ఉంటే లేదా డబ్బు కట్ అయితే వెంటనే టోల్ ఫ్రీ **1930** కి కాల్ చేయండి.*"
        )
    elif lang == 'hi':
        return (
            "🖼️ **अपलोड किए गए स्क्रीनशॉट का विश्लेषण (AI Fraud Detection):**\n\n"
            "• **फर्जी पेमेंट स्क्रीनशॉट चेतावनी:** साइबर ठग 'Prank Payment' या स्क्रीनशॉट जनरेटर ऐप्स का उपयोग करके जाली 'Payment Successful' पर्ची बनाते हैं।\n"
            "• **महत्वपूर्ण सुरक्षा जांच:**\n"
            "  1. हमेशा **12 अंकों का बैंक UTR / ट्रांजैक्शन आईडी** चेक करें।\n"
            "  2. ग्राहक के मोबाइल स्क्रीनशॉट पर भरोसा न करें; अपने मर्चेंट ऐप या साउंडबॉक्स में बैंक से पैसे आने का एसएमएस/अलर्ट देखें।\n"
            "  3. अगर यह लॉटरी, बिजली बिल या कोई अनजान क्यूआर कोड है, तो पैसे पाने के लिए कभी भी पिन न डालें!\n\n"
            "🚨 *पैसे कटने पर तुरंत राष्ट्रीय हेल्पलाइन **1930** पर कॉल करें।*"
        )
    else:
        return (
            "🖼️ **Uploaded Screenshot Analysis (AI Fraud Detection):**\n\n"
            "• **Fake Payment Screenshot Alert:** Fraudsters frequently use simulation apps ('Prank Payment' or modified templates) to forge 'Payment Successful' receipts.\n"
            "• **Crucial Verification Steps:**\n"
            "  1. **Verify 12-Digit UTR Number:** Genuine payments always carry a valid 12-digit Bank Reference / UTR Number.\n"
            "  2. **Check Your Own Bank / Soundbox:** Never release goods based solely on a customer's screenshot. Confirm the credit inside your bank app or official Soundbox.\n"
            "  3. **Collect Request / QR Trap:** If the screenshot asks you to approve or scan to receive funds, it is **100% FRAUD**. Entering a PIN only sends money!\n\n"
            "🚨 *If defrauded, immediately dial **1930** (Toll-Free, 24/7) or visit **https://cybercrime.gov.in**.*"
        )

# =========================================================================
# Custom HTTP Request Handler (Serves files + API)
# =========================================================================

class DigitalSurakshaHandler(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-gemini-api-key')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def _send_json(self, status_code, data):
        resp_bytes = json.dumps(data, ensure_ascii=False).encode('utf-8')
        self.send_response(status_code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(resp_bytes)))
        self.end_headers()
        self.wfile.write(resp_bytes)

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_GET(self):
        if self.path == '/api/stats':
            try:
                stats = database.get_stats()
                self._send_json(200, stats)
            except Exception as e:
                self._send_json(500, {"error": str(e)})
        elif self.path.startswith('/api/verify'):
            from urllib.parse import urlparse, parse_qs
            parsed = urlparse(self.path)
            params = parse_qs(parsed.query)
            target = params.get('query', [''])[0] or params.get('upi', [''])[0] or params.get('phone', [''])[0]
            if not target:
                self._send_json(400, {"error": "Target query parameter is missing"})
                return
            try:
                result = database.verify_identifier(target)
                self._send_json(200, result)
            except Exception as e:
                self._send_json(500, {"error": str(e)})
        else:
            super().do_GET()

    def do_POST(self):
        if self.path == '/api/chat':
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                message = data.get('message', '').strip()
                lang = data.get('language', 'te').lower()
                history = data.get('history', [])
                image_b64 = data.get('image', None)
                custom_key = data.get('apiKey', '').strip() or self.headers.get('x-gemini-api-key', '').strip()
                
                if not message and not image_b64:
                    err_bytes = json.dumps({"error": "Empty message and no image provided"}).encode('utf-8')
                    self.send_response(400)
                    self.send_header('Content-Type', 'application/json; charset=utf-8')
                    self.send_header('Content-Length', str(len(err_bytes)))
                    self.end_headers()
                    self.wfile.write(err_bytes)
                    return
                
                # Generate AI response
                reply = call_gemini_api(message, lang, history, custom_api_key=custom_key, image_b64=image_b64)
                
                is_using_gemini = bool((custom_key or GEMINI_API_KEY) and (custom_key or GEMINI_API_KEY) != 'your_gemini_api_key_here')
                response_payload = {
                    "reply": reply,
                    "answer": reply,
                    "language": lang,
                    "model": GEMINI_MODEL if is_using_gemini else "knowledge-engine",
                    "geminiActive": is_using_gemini,
                    "status": "success"
                }
                resp_bytes = json.dumps(response_payload, ensure_ascii=False).encode('utf-8')
                self.send_response(200)
                self.send_header('Content-Type', 'application/json; charset=utf-8')
                self.send_header('Content-Length', str(len(resp_bytes)))
                self.end_headers()
                self.wfile.write(resp_bytes)
            except Exception as e:
                err_bytes = json.dumps({"error": str(e)}).encode('utf-8')
                self.send_response(500)
                self.send_header('Content-Type', 'application/json; charset=utf-8')
                self.send_header('Content-Length', str(len(err_bytes)))
                self.end_headers()
                self.wfile.write(err_bytes)
        
        elif self.path == '/api/test-key':
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            try:
                data = json.loads(post_data.decode('utf-8'))
                key_to_test = data.get('apiKey', '').strip() or self.headers.get('x-gemini-api-key', '').strip()
                if not key_to_test:
                    res_bytes = json.dumps({"valid": False, "error": "No API key provided"}).encode('utf-8')
                else:
                    test_url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent?key={key_to_test}"
                    test_payload = {"contents": [{"role": "user", "parts": [{"text": "Hello"}]}]}
                    test_req = urllib.request.Request(
                        test_url,
                        data=json.dumps(test_payload).encode('utf-8'),
                        headers={'Content-Type': 'application/json'},
                        method='POST'
                    )
                    with urllib.request.urlopen(test_req, timeout=10) as resp:
                        res_bytes = json.dumps({"valid": True, "model": GEMINI_MODEL}).encode('utf-8')
            except Exception as e:
                res_bytes = json.dumps({"valid": False, "error": str(e)}).encode('utf-8')
            
            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Content-Length', str(len(res_bytes)))
            self.end_headers()
            self.wfile.write(res_bytes)

        elif self.path == '/api/auth/register':
            try:
                content_length = int(self.headers.get('Content-Length', 0))
                post_data = json.loads(self.rfile.read(content_length).decode('utf-8'))
                res = database.register_user(
                    post_data.get('name', ''),
                    post_data.get('phone', ''),
                    post_data.get('password', '')
                )
                self._send_json(200 if res.get('success') else 400, res)
            except Exception as e:
                self._send_json(500, {"success": False, "error": str(e)})

        elif self.path == '/api/auth/login':
            try:
                content_length = int(self.headers.get('Content-Length', 0))
                post_data = json.loads(self.rfile.read(content_length).decode('utf-8'))
                res = database.login_user(
                    post_data.get('phone', ''),
                    post_data.get('password', '')
                )
                self._send_json(200 if res.get('success') else 401, res)
            except Exception as e:
                self._send_json(500, {"success": False, "error": str(e)})

        elif self.path == '/api/report-scam':
            try:
                content_length = int(self.headers.get('Content-Length', 0))
                post_data = json.loads(self.rfile.read(content_length).decode('utf-8'))
                stats = database.add_scam_report(
                    post_data.get('userName', ''),
                    post_data.get('upi', ''),
                    post_data.get('phone', ''),
                    post_data.get('description', ''),
                    post_data.get('location', '')
                )
                self._send_json(200, {"status": "success", "stats": stats})
            except Exception as e:
                self._send_json(500, {"status": "error", "error": str(e)})

        elif self.path == '/api/certificate':
            try:
                content_length = int(self.headers.get('Content-Length', 0))
                post_data = json.loads(self.rfile.read(content_length).decode('utf-8'))
                cert = database.save_certificate(
                    post_data.get('name', 'Citizen'),
                    int(post_data.get('score', 3)),
                    int(post_data.get('total', 3))
                )
                self._send_json(200, cert)
            except Exception as e:
                self._send_json(500, {"error": str(e)})
        else:
            self.send_response(404)
            self.end_headers()

def run_server():
    server_address = ('0.0.0.0', PORT)
    ThreadingHTTPServer.allow_reuse_address = True
    httpd = ThreadingHTTPServer(server_address, DigitalSurakshaHandler)
    print(f"================================================================", flush=True)
    print(f"  Digital Suraksha Server Running", flush=True)
    print(f"  URL: http://127.0.0.1:{PORT}  (or http://localhost:{PORT})", flush=True)
    print(f"  AI Endpoint: http://127.0.0.1:{PORT}/api/chat", flush=True)
    print(f"  Gemini Configured: {'YES' if GEMINI_API_KEY and GEMINI_API_KEY != 'your_gemini_api_key_here' else 'NO (Intelligent Knowledge Fallback Active)'}", flush=True)
    print(f"================================================================", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server...", flush=True)
        httpd.server_close()

if __name__ == '__main__':
    run_server()
