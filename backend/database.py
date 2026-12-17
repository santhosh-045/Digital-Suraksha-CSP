"""
Digital Suraksha - SQLite Database Management Module
Handles persistent storage for user accounts, scam reports,
the community blacklist registry, and issued safety certificates.
"""

import os
import sqlite3
import hashlib
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, 'database.db')

def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode('utf-8')).hexdigest()

def init_db():
    conn = get_connection()
    cursor = conn.cursor()

    # 1. Users Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # 2. Scam Reports Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS scam_reports (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_name TEXT,
        fraud_upi TEXT,
        fraud_phone TEXT,
        description TEXT NOT NULL,
        location TEXT NOT NULL,
        reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # 3. Blacklisted Entities Table (UPIs and Phone Numbers)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS blacklist (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        identifier TEXT UNIQUE NOT NULL,
        type TEXT NOT NULL,
        scam_name TEXT NOT NULL,
        details TEXT NOT NULL,
        reports_count INTEGER DEFAULT 1,
        added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # 4. Quiz Safety Certificates Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS certificates (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cert_id TEXT UNIQUE NOT NULL,
        recipient_name TEXT NOT NULL,
        score INTEGER NOT NULL,
        total_questions INTEGER NOT NULL,
        issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # Seed initial demo fraud accounts if empty
    cursor.execute("SELECT COUNT(*) FROM blacklist")
    if cursor.fetchone()[0] == 0:
        seed_data = [
            ('scamdemo001@demo', 'upi', 'PrizeWinner_LuckyDraw', 'Fake lottery processing fee scam. Demands UPI PIN to receive ₹25,000 prize.', 42),
            ('fakepayment123@example', 'upi', 'FakePaymentScreenshot', 'Deceptive payment screenshot scam. Forges success banner without credit.', 19),
            ('fraudtest456@sample', 'upi', 'ElectricityBillFraud', 'Electricity bill suspension scam. Asks user to pay ₹10 via unknown link.', 27),
            ('demoscam789@testing', 'upi', 'PartTimeJobTrap', 'Telegram part-time task scam requiring daily deposit to release earnings.', 15),
            ('fakeupi001@invalid', 'upi', 'CashbackRefundScam', 'Fake customer care refund trap tricking victims into scanning QR codes.', 31),
            ('0000000000', 'phone', 'BankKYCImpersonation', 'Caller poses as SBI/HDFC bank manager asking for OTP and 6-digit UPI PIN.', 53),
            ('1111111111', 'phone', 'WhatsAppLotteryCall', 'Fraudulent audio call claiming user won KBC lottery on WhatsApp.', 38),
            ('2222222222', 'phone', 'ScreenShareTrap', 'Caller demands user install AnyDesk or QuickSupport to fix bank transfer.', 29),
            ('3333333333', 'phone', 'LoanAppExtortion', 'Fake instant loan application harassment and contact scraping scam.', 22),
            ('4444444444', 'phone', 'SIMSwapFraud', 'Scammer asks to send SMS to upgrade SIM to 5G, hijacking bank OTPs.', 18),
            ('5555555555', 'phone', 'CourierPackageScam', 'Fake FedEx/Customs parcel delivery trap claiming contraband detected.', 34)
        ]
        cursor.executemany("""
        INSERT INTO blacklist (identifier, type, scam_name, details, reports_count)
        VALUES (?, ?, ?, ?, ?)
        """, seed_data)

    # Seed demo users if empty
    cursor.execute("SELECT COUNT(*) FROM users")
    if cursor.fetchone()[0] == 0:
        demo_users = [
            ('Santhosh Kumar', '9876543210', hash_password('DemoPass123')),
            ('Community Volunteer', '9123456780', hash_password('VolunteerPass'))
        ]
        cursor.executemany("INSERT INTO users (name, phone, password_hash) VALUES (?, ?, ?)", demo_users)

    # Seed initial scam reports if empty
    cursor.execute("SELECT COUNT(*) FROM scam_reports")
    if cursor.fetchone()[0] == 0:
        demo_reports = [
            ('Ramesh V.', 'scamdemo001@demo', '', 'Scammer called claiming I won ₹10,000 lucky draw and sent QR to claim.', 'Ramapuram, Anantapur'),
            ('Sita Devi', '', '0000000000', 'Got call asking for Aadhaar OTP to update bank passbook.', 'Kalyandurg, Anantapur')
        ]
        cursor.executemany("INSERT INTO scam_reports (user_name, fraud_upi, fraud_phone, description, location) VALUES (?, ?, ?, ?, ?)", demo_reports)

    conn.commit()
    conn.close()

# ----------------- Database Operations -----------------

def get_stats():
    conn = get_connection()
    c = conn.cursor()
    c.execute("SELECT COUNT(*) FROM users")
    users = c.fetchone()[0]
    c.execute("SELECT COUNT(*) FROM scam_reports")
    scams = c.fetchone()[0]
    c.execute("SELECT COUNT(*) FROM blacklist")
    blacklist_count = c.fetchone()[0]
    conn.close()
    return {
        "users": users,
        "scams": scams,
        "blacklist": blacklist_count
    }

def register_user(name: str, phone: str, password: str):
    conn = get_connection()
    c = conn.cursor()
    try:
        pw_hash = hash_password(password)
        c.execute("INSERT INTO users (name, phone, password_hash) VALUES (?, ?, ?)", (name.strip(), phone.strip(), pw_hash))
        conn.commit()
        return {"success": True, "name": name.strip(), "phone": phone.strip()}
    except sqlite3.IntegrityError:
        return {"success": False, "error": "Phone number is already registered. Please login."}
    finally:
        conn.close()

def login_user(phone: str, password: str):
    conn = get_connection()
    c = conn.cursor()
    pw_hash = hash_password(password)
    c.execute("SELECT name, phone FROM users WHERE phone = ? AND password_hash = ?", (phone.strip(), pw_hash))
    user = c.fetchone()
    conn.close()
    if user:
        return {"success": True, "name": user['name'], "phone": user['phone']}
    return {"success": False, "error": "Invalid phone number or password."}

def add_scam_report(user_name: str, upi: str, phone: str, desc: str, location: str):
    conn = get_connection()
    c = conn.cursor()
    upi_clean = upi.strip().lower() if upi else ""
    phone_clean = phone.strip() if phone else ""

    # Insert scam report
    c.execute("""
    INSERT INTO scam_reports (user_name, fraud_upi, fraud_phone, description, location)
    VALUES (?, ?, ?, ?, ?)
    """, (user_name or 'Anonymous Citizen', upi_clean, phone_clean, desc.strip(), location.strip()))

    # Update or insert into blacklist
    if upi_clean:
        c.execute("SELECT id, reports_count FROM blacklist WHERE identifier = ?", (upi_clean,))
        row = c.fetchone()
        if row:
            c.execute("UPDATE blacklist SET reports_count = reports_count + 1 WHERE id = ?", (row['id'],))
        else:
            c.execute("INSERT INTO blacklist (identifier, type, scam_name, details, reports_count) VALUES (?, ?, ?, ?, ?)",
                      (upi_clean, 'upi', 'Community Reported Scam', desc[:80], 1))

    if phone_clean:
        c.execute("SELECT id, reports_count FROM blacklist WHERE identifier = ?", (phone_clean,))
        row = c.fetchone()
        if row:
            c.execute("UPDATE blacklist SET reports_count = reports_count + 1 WHERE id = ?", (row['id'],))
        else:
            c.execute("INSERT INTO blacklist (identifier, type, scam_name, details, reports_count) VALUES (?, ?, ?, ?, ?)",
                      (phone_clean, 'phone', 'Community Reported Scam', desc[:80], 1))

    conn.commit()
    conn.close()
    return get_stats()

def verify_identifier(identifier: str):
    conn = get_connection()
    c = conn.cursor()
    clean_id = identifier.strip().lower()
    c.execute("SELECT * FROM blacklist WHERE identifier = ?", (clean_id,))
    match = c.fetchone()
    conn.close()
    if match:
        return {
            "isFraud": True,
            "identifier": match['identifier'],
            "type": match['type'],
            "scamName": match['scam_name'],
            "details": match['details'],
            "reportsCount": match['reports_count']
        }
    return {"isFraud": False, "identifier": clean_id}

def save_certificate(recipient_name: str, score: int, total: int = 3):
    conn = get_connection()
    c = conn.cursor()
    import random
    cert_id = f"DS-{random.randint(100000, 999999)}"
    c.execute("""
    INSERT INTO certificates (cert_id, recipient_name, score, total_questions)
    VALUES (?, ?, ?, ?)
    """, (cert_id, recipient_name.strip(), score, total))
    conn.commit()
    conn.close()
    return {
        "certId": cert_id,
        "name": recipient_name.strip(),
        "score": score,
        "total": total,
        "issuedAt": datetime.now().strftime("%d/%m/%Y")
    }

# Initialize on module load
init_db()
