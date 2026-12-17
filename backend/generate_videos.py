#!/usr/bin/env python3
"""
Generate Realistic MP4 Awareness Videos for Digital Suraksha (English, Telugu, Hindi)
Generates 1280x720 16:9 MP4 video files with 8 complete scenes covering UPI fraud awareness.
Renders Telugu, Hindi, and English text using Windows Nirmala UI fonts with complete glyph support.
"""

import os
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import imageio

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTPUT_DIR = os.path.join(BASE_DIR, 'videos', 'upi-awareness')
os.makedirs(OUTPUT_DIR, exist_ok=True)

WIDTH = 1280
HEIGHT = 720
FPS = 15
SCENE_SECONDS = 8
TOTAL_SCENES = 8
TOTAL_FRAMES_PER_SCENE = FPS * SCENE_SECONDS  # 120 frames per scene (64s total)

# Available fonts with full Indian language glyph support (Nirmala UI)
def get_font(size=28, bold=False, lang='english'):
    if lang in ['telugu', 'hindi']:
        nirmala_path = "C:\\Windows\\Fonts\\Nirmala.ttc"
        if os.path.exists(nirmala_path):
            try:
                # index=1 is Bold, index=0 is Regular
                idx = 1 if bold else 0
                return ImageFont.truetype(nirmala_path, size, index=idx)
            except Exception as e:
                print(f"[FONT] Nirmala load error: {e}")
    
    font_paths = [
        "C:\\Windows\\Fonts\\segoeuib.ttf" if bold else "C:\\Windows\\Fonts\\segoeui.ttf",
        "C:\\Windows\\Fonts\\arialbd.ttf" if bold else "C:\\Windows\\Fonts\\arial.ttf",
        "C:\\Windows\\Fonts\\Nirmala.ttc",
    ]
    for p in font_paths:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()

def get_emoji_font(size=44):
    path = "C:\\Windows\\Fonts\\seguiemj.ttf"
    if os.path.exists(path):
        try:
            return ImageFont.truetype(path, size)
        except Exception:
            pass
    return get_font(size, bold=True)

# 8 Scenes Data for English, Telugu, Hindi
SCENES_DATA = {
    'english': [
        {
            'badge': "SCENE 1: EVERYDAY UPI PAYMENTS",
            'title': "Local Shop Payment - Fast & Convenient",
            'visual': "🛒  💳  🏪",
            'desc': "Ravi buys groceries at his neighborhood Kirana store.\nHe scans the shop's UPI QR code and pays instantly.\nDigital payments empower millions across India every day!",
            'tip': "💡 Fast, secure, and available 24/7 through official UPI apps.",
            'color': "#0284c7"
        },
        {
            'badge': "SCENE 2: FAKE QR CODE SCAM",
            'title': "Beware: QR Code is ONLY to Send Money!",
            'visual': "⚠️  📱  🛑",
            'desc': "A scammer messages: 'Scan this QR code to claim ₹15,000 lottery!'\nRavi remembers: Scanning a QR code & entering PIN DEBITS money.\nReceiving money NEVER requires scanning a QR code or entering a PIN!",
            'tip': "🛑 NEVER scan a QR code or enter your PIN to receive money!",
            'color': "#dc2626"
        },
        {
            'badge': "SCENE 3: FAKE PAYMENT SCREENSHOT",
            'title': "Shopkeepers: Verify Actual Bank Balance!",
            'visual': "🧾  📲  🔍",
            'desc': "A customer shows a screenshot showing 'Payment Successful - ₹3,000'.\nThe shopkeeper checks his merchant app and soundbox - no money arrived!\nFraudsters use simulator apps to create realistic fake payment screens.",
            'tip': "💡 Always verify incoming funds inside your bank app or official Soundbox.",
            'color': "#d97706"
        },
        {
            'badge': "SCENE 4: FRAUDULENT COLLECT REQUESTS",
            'title': "Decline Unknown Payment Requests!",
            'visual': "📩  ❌  💸",
            'desc': "You receive an unexpected collect request on PhonePe or GPay.\nThe remark says 'Cashback Refund of ₹5,000 - Click to Approve'.\nIf you click approve and enter your PIN, money will be DEDUCTED!",
            'tip': "🛑 Always tap DECLINE on unexpected collect requests.",
            'color': "#9333ea"
        },
        {
            'badge': "SCENE 5: OTP & UPI PIN PHONE SCAMS",
            'title': "Your OTP is Your Bank Locker Key - Never Share!",
            'visual': "📞  📵  🔐",
            'desc': "A caller claims: 'I am Bank Manager Sharma. Your KYC will expire today.\nTell me the 6-digit OTP sent to your phone to keep your account active!'\nBanks NEVER ask for OTPs, UPI PINs, or passwords over the phone.",
            'tip': "🛑 Never share OTP or PIN with anyone, even if caller claims to be police or bank manager.",
            'color': "#e11d48"
        },
        {
            'badge': "SCENE 6: SAFE UPI PAYMENT HABITS",
            'title': "Golden Rules for Digital Safety",
            'visual': "🛡️  ✅  🔒",
            'desc': "1. Always verify the recipient's real name shown in green on screen.\n2. Keep your daily UPI limit low (e.g. ₹5,000) inside your bank app.\n3. Never install remote screen-sharing apps like AnyDesk or TeamViewer.\n4. Download apps only from the official Google Play Store.",
            'tip': "✅ Verify Green Name • Low Daily Limit • No Screen-Share Apps",
            'color': "#059669"
        },
        {
            'badge': "SCENE 7: REPORTING FINANCIAL FRAUD",
            'title': "Act Fast in the Golden Hour - Dial 1930!",
            'visual': "🚨  📞 1930  🌐",
            'desc': "If money was mistakenly or fraudulently debited, do not panic!\n1. Immediately call Toll-Free Helpline 1930 (available 24/7).\n2. Officials will freeze the scammer's accounts across banking nodes.\n3. File an official complaint on https://cybercrime.gov.in.",
            'tip': "🚨 National Cyber Crime Helpline: 1930 • Portal: cybercrime.gov.in",
            'color': "#ea580c"
        },
        {
            'badge': "SCENE 8: DIGITAL SURAKSHA INITIATIVE",
            'title': "Stay Alert – Stay Safe – Secure Digital India",
            'visual': "🇮🇳  🛡️  ✨",
            'desc': "Digital Suraksha - Community Cyber Awareness Initiative.\nTogether, we protect our farmers, merchants, families, and villages.\nKnowledge and vigilance are your strongest defense!",
            'tip': "🌟 Digital Suraksha: Empowering Secure Digital Payments Across India",
            'color': "#2563eb"
        }
    ],
    'telugu': [
        {
            'badge': "దృశ్యం 1: దైనందిన UPI చెల్లింపులు",
            'title': "స్థానిక దుకాణంలో చెల్లింపు - వేగవంతం & సులభం",
            'visual': "🛒  💳  🏪",
            'desc': "రవి తన దగ్గర్లోని కిరాణా దుకాణంలో సరుకులు కొంటున్నారు.\nషాపులోని క్యూఆర్ కోడ్ స్కాన్ చేసి క్షణాల్లో చెల్లింపు పూర్తి చేశారు.\nయూపీఐ చెల్లింపులు ప్రతిరోజూ లక్షలాది మంది ప్రజలకు ఉపయోగపడుతున్నాయి!",
            'tip': "💡 అధికారిక యూపీఐ యాప్‌ల ద్వారా 24/7 వేగవంతమైన, సురక్షితమైన చెల్లింపులు.",
            'color': "#0284c7"
        },
        {
            'badge': "దృశ్యం 2: నకిలీ QR కోడ్ మోసం",
            'title': "గుర్తుంచుకోండి: QR కోడ్ కేవలం డబ్బు పంపడానికి మాత్రమే!",
            'visual': "⚠️  📱  🛑",
            'desc': "స్కామర్ వాట్సాప్‌లో '₹15,000 లాటరీ కోసం ఈ QR స్కాన్ చేయండి' అని పంపాడు.\nరవికి తెలుసు: QR స్కాన్ చేసి PIN కొడితే డబ్బు ఖాతా నుండి కట్ అవుతుంది.\nడబ్బు అందుకోవడానికి ఎప్పుడూ QR స్కాన్ లేదా PIN అవసరం లేదు!",
            'tip': "🛑 డబ్బు అందుకోవడానికి ఎప్పుడూ QR కోడ్ స్కాన్ చేయవద్దు, PIN కొట్టవద్దు!",
            'color': "#dc2626"
        },
        {
            'badge': "దృశ్యం 3: నకిలీ పేమెంట్ స్క్రీన్‌షాట్",
            'title': "వ్యాపారులు: మీ బ్యాంక్ ఖాతా లేదా సౌండ్‌బాక్స్ సరిచూసుకోండి!",
            'visual': "🧾  📲  🔍",
            'desc': "కస్టమర్ 'Payment Successful - ₹3,000' అని ఫోన్‌లో స్క్రీన్‌షాట్ చూపించాడు.\nవ్యాపారి తన బిజినెస్ యాప్ మరియు సౌండ్‌బాక్స్ చూస్తే డబ్బు జమ కాలేదు!\nమోసగాళ్ళు నకిలీ యాప్‌ల ద్వారా తప్పుడు స్క్రీన్‌షాట్లు సృష్టిస్తారు.",
            'tip': "💡 ఎల్లప్పుడూ మీ సొంత బ్యాంక్ యాప్ లేదా సౌండ్‌బాక్స్ ద్వారానే ధృవీకరించుకోండి.",
            'color': "#d97706"
        },
        {
            'badge': "దృశ్యం 4: మోసపూరిత కలెక్ట్ రిక్వెస్ట్‌లు",
            'title': "తెలియని పేమెంట్ రిక్వెస్ట్‌లను తిరస్కరించండి (Decline)!",
            'visual': "📩  ❌  💸",
            'desc': "మీ ఫోన్‌పే లేదా గూగుల్ పే లో ఊహించని కలెక్ట్ రిక్వెస్ట్ వచ్చింది.\n'₹5,000 క్యాష్‌బ్యాక్ రిఫండ్ - ఆమోదించండి' అని రాసి ఉంది.\nమీరు 'Approve' చేసి PIN కొట్టిన వెంటనే మీ ఖాతా నుండి డబ్బు కట్ అవుతుంది!",
            'tip': "🛑 తెలియని కలెక్ట్ రిక్వెస్ట్‌లను వెంటనే DECLINE చేయండి.",
            'color': "#9333ea"
        },
        {
            'badge': "దృశ్యం 5: OTP మరియు PIN ఫోన్ మోసాలు",
            'title': "OTP మీ బ్యాంక్ తాళంచెవి - ఎవరితోనూ పంచుకోవద్దు!",
            'visual': "📞  📵  🔐",
            'desc': "'నేను బ్యాంక్ మేనేజర్‌ని, మీ కేవైసీ ఆగిపోకుండా ఉండాలంటే ఓటీపీ చెప్పండి' అని ఫోన్ వచ్చింది.\nబ్యాంకులు ఎప్పుడూ ఫోన్ కాల్స్ లేదా మెసేజ్‌లలో రహస్య పాస్‌వర్డ్‌లు అడగవు.\nOTP లేదా PIN చెబితే ఖాతాలోని మొత్తం ఖాళీ అవుతుంది!",
            'tip': "🛑 బ్యాంక్ అధికారులు లేదా పోలీస్ అని చెప్పినా సరే ఎవరికీ OTP లేదా PIN చెప్పవద్దు.",
            'color': "#e11d48"
        },
        {
            'badge': "దృశ్యం 6: రక్షణ యొక్క సువర్ణ నియమాలు",
            'title': "డిజిటల్ భద్రతా నియమాలు పాటించండి",
            'visual': "🛡️  ✅  🔒",
            'desc': "1. డబ్బు పంపే ముందు స్క్రీన్‌పై ఆకుపచ్చ రంగులో కనిపించే అసలు పేరు చదవండి.\n2. బ్యాంక్ యాప్‌లో రోజువారీ లావాదేవీ పరిమితిని ₹5,000 మాత్రమే పెట్టుకోండి.\n3. AnyDesk లేదా TeamViewer వంటి స్క్రీన్ షేర్ యాప్‌లు డౌన్‌లోడ్ చేయవద్దు.\n4. అధికారిక Google Play Store నుండి మాత్రమే యాప్‌లను వాడండి.",
            'tip': "✅ ఆకుపచ్చ పేరు సరిచూసుకోండి • పరిమితి తక్కువగా ఉంచండి • యాప్‌లు డౌన్‌లోడ్ చేయవద్దు",
            'color': "#059669"
        },
        {
            'badge': "దృశ్యం 7: సైబర్ మోసాలపై ఫిర్యాదు",
            'title': "గోల్డెన్ అవర్‌లో వెంటనే స్పందించండి - 1930 కి కాల్ చేయండి!",
            'visual': "🚨  📞 1930  🌐",
            'desc': "మీ ఖాతా నుండి పొరపాటున లేదా మోసపూరితంగా డబ్బు కట్ అయితే కంగారు పడవద్దు!\n1. వెంటనే ఉచిత టోల్‌ఫ్రీ నంబర్ 1930 కి కాల్ చేయండి (24 గంటలు అందుబాటులో ఉంటుంది).\n2. అధికారులు మోసగాడి బ్యాంక్ ఖాతాలను వెంటనే స్తంభింపజేస్తారు.\n3. cybercrime.gov.in పోర్టల్‌లో అధికారిక ఫిర్యాదు నమోదు చేయండి.",
            'tip': "🚨 జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్: 1930 • అధికారిక పోర్టల్: cybercrime.gov.in",
            'color': "#ea580c"
        },
        {
            'badge': "దృశ్యం 8: డిజిటల్ సురక్ష చొరవ",
            'title': "అప్రమత్తంగా ఉండండి – సురక్షితంగా ఉండండి – భద్రమైన భారత్",
            'visual': "🇮🇳  🛡️  ✨",
            'desc': "డిజిటల్ సురక్ష - కమ్యూనిటీ సైబర్ అవేర్‌నెస్ ప్రాజెక్ట్.\nరైతులు, వ్యాపారులు, మహిళలు మరియు గ్రామస్తులను కాపాడటమే మన లక్ష్యం.\nఅవగాహన మరియు అప్రమత్తతే నిజమైన రక్షణ!",
            'tip': "🌟 డిజిటల్ సురక్ష: సురక్షితమైన డిజిటల్ చెల్లింపుల సమాజం",
            'color': "#2563eb"
        }
    ],
    'hindi': [
        {
            'badge': "दृश्य 1: दैनिक यूपीआई भुगतान",
            'title': "स्थानीय दुकान पर भुगतान - आसान और तेज़",
            'visual': "🛒  💳  🏪",
            'desc': "रवि अपनी नजदीकी किराना दुकान पर खरीदारी कर रहे हैं।\nउन्होंने दुकान का क्यूआर कोड स्कैन किया और तुरंत भुगतान कर दिया।\nयूपीआई डिजिटल भुगतान ने देश के करोड़ों नागरिकों का जीवन आसान बनाया है!",
            'tip': "💡 आधिकारिक यूपीआई ऐप्स के जरिए 24 घंटे सुरक्षित भुगतान।",
            'color': "#0284c7"
        },
        {
            'badge': "दृश्य 2: फर्जी QR कोड घोटाला",
            'title': "याद रखें: QR कोड केवल पैसे भेजने के लिए होता है!",
            'visual': "⚠️  📱  🛑",
            'desc': "स्कैमर मैसेज भेजता है: '₹15,000 लॉटरी पाने के लिए यह क्यूआर कोड स्कैन करें!'\nरवि को पता है: क्यूआर स्कैन करके पिन डालने से पैसे कटते हैं, मिलते नहीं।\nपैसे प्राप्त करने के लिए कभी भी क्यूआर कोड स्कैन या पिन की जरूरत नहीं होती!",
            'tip': "🛑 पैसे प्राप्त करने के लिए कभी भी क्यूआर कोड स्कैन न करें, पिन न डालें!",
            'color': "#dc2626"
        },
        {
            'badge': "दृश्य 3: फर्जी पेमेंट स्क्रीनशॉट",
            'title': "दुकानदार भाइयों: अपने बैंक ऐप या साउंडबॉक्स में चेक करें!",
            'visual': "🧾  📲  🔍",
            'desc': "ग्राहक ने मोबाइल पर 'Payment Successful - ₹3,000' का स्क्रीनशॉट दिखाया।\nदुकानदार ने अपनी मर्चेंट ऐप और साउंडबॉक्स चेक किया - कोई पैसा नहीं आया था!\nधोखेबाज नकली ऐप्स से जाली स्क्रीनशॉट बनाकर चूना लगाते हैं।",
            'tip': "💡 हमेशा अपनी आधिकारिक बैंक ऐप या ओरिजिनल साउंडबॉक्स अलर्ट से पुष्टि करें।",
            'color': "#d97706"
        },
        {
            'badge': "दृश्य 4: फर्जी कलेक्ट रिक्वेस्ट",
            'title': "अनजान पेमेंट रिक्वेस्ट को तुरंत DECLINE करें!",
            'visual': "📩  ❌  💸",
            'desc': "आपके PhonePe या Google Pay पर अनजान कलेक्ट रिक्वेस्ट आती है।\nउसमें लिखा होता है '₹5,000 कैशबैक रिफंड - स्वीकार करें'।\nयदि आप 'Approve' दबाकर अपना पिन डालते हैं, तो आपके खाते से पैसे कट जाएंगे!",
            'tip': "🛑 अनजान कलेक्ट रिक्वेस्ट को हमेशा DECLINE (अस्वीकार) करें।",
            'color': "#9333ea"
        },
        {
            'badge': "दृश्य 5: OTP और पिन फ्रॉड",
            'title': "ओटीपी आपके बैंक लॉकर की चाबी है - कभी न बताएं!",
            'visual': "📞  📵  🔐",
            'desc': "कॉल आती है: 'मैं बैंक मैनेजर बोल रहा हूँ, आपकी केवाईसी बंद होने वाली है। ओटीपी बताएं।'\nअसली बैंक अधिकारी कभी भी फोन पर पासवर्ड या ओटीपी नहीं मांगते।\nओटीपी या पिन बताने का मतलब है पूरा बैंक खाता खाली होना!",
            'tip': "🛑 बैंक मैनेजर या पुलिस बनकर कॉल करने पर भी किसी को ओटीपी या पिन न बताएं।",
            'color': "#e11d48"
        },
        {
            'badge': "दृश्य 6: सुरक्षा के स्वर्णिम नियम",
            'title': "डिजिटल भुगतान के सुरक्षित नियम",
            'visual': "🛡️  ✅  🔒",
            'desc': "1. पैसे भेजने से पहले स्क्रीन पर हरे रंग में दिखने वाले असली नाम की जांच करें।\n2. बैंक ऐप में रोजाना की लेनदेन सीमा कम (जैसे ₹5,000) निर्धारित करें।\n3. AnyDesk या TeamViewer जैसे स्क्रीन शेयरिंग ऐप कभी डाउनलोड न करें।\n4. हमेशा केवल आधिकारिक Google Play Store से ही ऐप डाउनलोड करें।",
            'tip': "✅ हरा नाम देखें • दैनिक सीमा कम रखें • स्क्रीन शेयरिंग ऐप कभी न लगाएं",
            'color': "#059669"
        },
        {
            'badge': "दृश्य 7: साइबर अपराध की रिपोर्ट",
            'title': "गोल्डन ऑवर में तुरंत कार्रवाई करें - 1930 डायल करें!",
            'visual': "🚨  📞 1930  🌐",
            'desc': "यदि धोखे से आपके बैंक खाते से पैसे कट जाएं, तो घबराएं नहीं!\n1. तुरंत टोल-फ्री हेल्पलाइन 1930 पर कॉल करें (24 घंटे उपलब्ध)।\n2. पुलिस अधिकारी तुरंत ठगों के बैंक खातों को फ्रीज कर देते हैं।\n3. आधिकारिक पोर्टल https://cybercrime.gov.in पर शिकायत दर्ज करें।",
            'tip': "🚨 राष्ट्रीय साइबर अपराध हेल्पलाइन: 1930 • पोर्टल: cybercrime.gov.in",
            'color': "#ea580c"
        },
        {
            'badge': "दृश्य 8: डिजिटल सुरक्षा पहल",
            'title': "सतर्क रहें – सुरक्षित रहें – सुरक्षित डिजिटल भारत",
            'visual': "🇮🇳  🛡️  ✨",
            'desc': "डिजिटल सुरक्षा - सामुदायिक साइबर जागरूकता अभियान।\nहमारे किसानों, दुकानदारों, माताओं-बहनों और ग्रामीण परिवारों की सुरक्षा ही हमारा संकल्प है।\nजागरूकता ही साइबर अपराध से सबसे बड़ा बचाव है!",
            'tip': "🌟 डिजिटल सुरक्षा: सुरक्षित डिजिटल भारत के निर्माण में समर्पित",
            'color': "#2563eb"
        }
    ]
}

def hex_to_rgb(hex_str):
    hex_str = hex_str.lstrip('#')
    return tuple(int(hex_str[i:i+2], 16) for i in (0, 2, 4))

def render_scene_frame(scene_data, frame_idx, scene_idx, lang):
    # Deep navy professional background
    img = Image.new('RGB', (WIDTH, HEIGHT), color=(10, 18, 38))
    draw = ImageDraw.Draw(img)

    accent_rgb = hex_to_rgb(scene_data['color'])

    # Top brand bar
    draw.rectangle([(0, 0), (WIDTH, 90)], fill=(15, 28, 60))
    draw.line([(0, 90), (WIDTH, 90)], fill=accent_rgb, width=3)

    # Fonts with Nirmala UI for Telugu & Hindi
    font_brand = get_font(24, bold=True, lang=lang)
    font_badge = get_font(18, bold=True, lang=lang)
    font_title = get_font(32, bold=True, lang=lang)
    font_desc = get_font(24, bold=False, lang=lang)
    font_tip = get_font(20, bold=True, lang=lang)
    font_visual = get_emoji_font(44)
    font_prog = get_font(16, bold=True, lang='english')

    # Brand Title in Top Bar
    brand_titles = {
        'english': "🛡️ DIGITAL SURAKSHA - UPI FRAUD AWARENESS",
        'telugu': "🛡️ డిజిటల్ సురక్ష - UPI మోసాల నివారణ & అవగాహన",
        'hindi': "🛡️ डिजिटल सुरक्षा - यूपीआई धोखाधड़ी रोकथाम"
    }
    brand_text = brand_titles.get(lang, brand_titles['english'])
    draw.text((40, 28), brand_text, fill=(0, 210, 255), font=font_brand)

    # Language Pill in Top Bar
    lang_labels = {
        'english': "🌐 ENGLISH",
        'telugu': "🌐 తెలుగు (TELUGU)",
        'hindi': "🌐 हिन्दी (HINDI)"
    }
    lang_badge = lang_labels.get(lang, "🌐 VIDEO")
    draw.rounded_rectangle([(WIDTH - 210, 24), (WIDTH - 40, 66)], radius=8, fill=(30, 50, 95), outline=(0, 210, 255), width=1)
    draw.text((WIDTH - 195, 33), lang_badge, fill=(255, 255, 255), font=font_prog)

    # Scene Badge (Pill) with exact dynamic text bounding box
    badge_text = scene_data['badge']
    bbox = font_badge.getbbox(badge_text)
    badge_w = (bbox[2] - bbox[0]) + 30
    draw.rounded_rectangle([(60, 115), (60 + badge_w, 155)], radius=6, fill=accent_rgb)
    draw.text((75, 122), badge_text, fill=(255, 255, 255), font=font_badge)

    # Scene Title
    draw.text((60, 168), scene_data['title'], fill=(245, 158, 11), font=font_title)

    # Central Card
    draw.rounded_rectangle([(60, 220), (WIDTH - 60, 580)], radius=16, fill=(16, 28, 58), outline=(35, 55, 105), width=2)

    # Visual icon row
    visual_text = scene_data['visual']
    draw.text((100, 245), visual_text, fill=(255, 255, 255), font=font_visual)

    # Scene Description lines
    desc_lines = scene_data['desc'].split('\n')
    y_pos = 325
    for line in desc_lines:
        draw.text((100, y_pos), line, fill=(240, 245, 255), font=font_desc)
        y_pos += 46

    # Bottom Tip Callout Box
    draw.rounded_rectangle([(60, 595), (WIDTH - 60, 665)], radius=10, fill=(12, 22, 45), outline=accent_rgb, width=2)
    draw.text((90, 618), scene_data['tip'], fill=(255, 255, 255), font=font_tip)

    # Bottom progress bar
    progress = (scene_idx * TOTAL_FRAMES_PER_SCENE + frame_idx) / (TOTAL_SCENES * TOTAL_FRAMES_PER_SCENE)
    draw.rectangle([(0, HEIGHT - 10), (WIDTH, HEIGHT)], fill=(20, 30, 55))
    draw.rectangle([(0, HEIGHT - 10), (int(WIDTH * progress), HEIGHT)], fill=(0, 229, 255))

    # Time label
    total_sec = int((scene_idx * TOTAL_FRAMES_PER_SCENE + frame_idx) / FPS)
    time_str = f"{total_sec//60:02d}:{total_sec%60:02d} / 01:04"
    draw.text((WIDTH - 150, 122), time_str, fill=(148, 163, 184), font=font_prog)

    return np.array(img)

def generate_video(lang):
    out_file = os.path.join(OUTPUT_DIR, f"{lang}.mp4")
    print(f"\n[VIDEO] Generating {out_file} ({TOTAL_SCENES} scenes, 64s @ {FPS} fps)...", flush=True)
    scenes = SCENES_DATA[lang]

    writer = imageio.get_writer(out_file, fps=FPS, codec='libx264', pixelformat='yuv420p', quality=8)
    
    total_frames = TOTAL_SCENES * TOTAL_FRAMES_PER_SCENE
    count = 0
    for scene_idx, scene in enumerate(scenes):
        for f in range(TOTAL_FRAMES_PER_SCENE):
            frame = render_scene_frame(scene, f, scene_idx, lang)
            writer.append_data(frame)
            count += 1
            if count % 150 == 0:
                print(f"  [{lang.upper()}] Rendered {count}/{total_frames} frames ({int(count/total_frames*100)}%)...", flush=True)

    writer.close()
    file_size_mb = os.path.getsize(out_file) / (1024 * 1024)
    print(f"[VIDEO] Finished {out_file}! Size: {file_size_mb:.2f} MB", flush=True)

def main():
    for lang in ['telugu', 'hindi', 'english']:
        generate_video(lang)
    print("\n[SUCCESS] All 3 awareness videos regenerated successfully with full font rendering!", flush=True)

if __name__ == '__main__':
    main()
