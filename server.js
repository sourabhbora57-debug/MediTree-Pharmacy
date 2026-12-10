const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Render Environment Variables-ৰ পৰা ল'ব
const ID_INSTANCE = process.env.ID_INSTANCE;
const API_TOKEN_INSTANCE = process.env.API_TOKEN_INSTANCE;
const PHARMACY_WHATSAPP = process.env.PHARMACY_WHATSAPP || "916000219209@c.us";

const HTML_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MediTree Pharmacy - Online Medicine Order</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"><\/script>
    <style>
        :root {
            --medi-blue: #0056b3;
            --tree-green: #28a745;
            --bg-light: #f4f7f9;
            --alert-red: #d93025;
        }
        * { box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            background-color: var(--bg-light);
            color: #222;
        }
        header {
            background: #ffffff;
            padding: 14px 16px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.08);
            text-align: center;
            position: sticky;
            top: 0;
            z-index: 100;
        }
        .brand-logo { font-size: 26px; font-weight: 800; }
        .medi { color: var(--medi-blue); }
        .tree { color: var(--tree-green); }
        .tagline { font-size: 12px; color: #666; margin-top: 2px; }

        .delivery-banner {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: #e6f4ea;
            color: #137333;
            border: 1px solid #b7e1cd;
            padding: 5px 12px;
            border-radius: 999px;
            font-size: 12.5px;
            font-weight: 700;
            margin-top: 8px;
        }

        .top-contact-bar {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 10px;
            margin-top: 10px;
            flex-wrap: wrap;
        }
        .phone-text {
            font-size: 14px;
            font-weight: 700;
            color: #222;
        }
        .call-btn {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            background: var(--tree-green);
            color: #fff;
            text-decoration: none;
            padding: 7px 14px;
            border-radius: 6px;
            font-size: 13px;
            font-weight: 700;
        }
        .call-btn.emergency {
            background: var(--alert-red);
        }
        .call-btn.support {
            background: var(--medi-blue);
        }
        .call-btn.lab {
            background: #0f766e;
        }

        .helpline-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 10px;
            margin-bottom: 14px;
        }
        .helpline-card {
            background: #fff;
            border-radius: 8px;
            padding: 11px 13px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.06);
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
            border-left: 4px solid var(--medi-blue);
        }
        .helpline-card.emergency-card { border-left-color: var(--alert-red); }
        .helpline-card.lab-card { border-left-color: #0f766e; }
        .helpline-title { font-size: 12px; color: #555; font-weight: 600; }
        .helpline-num { font-size: 15px; font-weight: 800; color: #111; margin-top: 2px; }
        .mini-call-btn {
            background: var(--tree-green);
            color: #fff;
            text-decoration: none;
            padding: 6px 11px;
            border-radius: 6px;
            font-size: 12px;
            font-weight: 700;
            white-space: nowrap;
        }
        .mini-call-btn.red { background: var(--alert-red); }
        .mini-call-btn.blue { background: var(--medi-blue); }
        .mini-call-btn.teal { background: #0f766e; }

        .doctors-box {
            background: #ffffff;
            border-radius: 10px;
            padding: 14px 16px;
            margin-bottom: 16px;
            box-shadow: 0 1px 5px rgba(0,0,0,0.06);
            border-top: 3px solid var(--medi-blue);
        }
        .doctors-header {
            font-size: 15px;
            font-weight: 800;
            color: var(--medi-blue);
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .doctor-list {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 8px;
        }
        .doctor-item {
            background: #f8fbff;
            border: 1px solid #dce9fa;
            border-radius: 8px;
            padding: 9px 11px;
            font-size: 13.5px;
        }
        .doctor-name { font-weight: 700; color: #1b2430; }
        .doctor-dept-en { color: var(--medi-blue); font-size: 12.5px; font-weight: 600; margin-top: 2px; }
        .doctor-dept-as { color: #2e5b2e; font-size: 12.5px; font-weight: 600; margin-top: 1px; }

        .container {
            max-width: 820px;
            margin: 16px auto;
            padding: 0 14px 95px 14px;
        }
        .search-wrap {
            position: relative;
            margin-bottom: 14px;
        }
        .search-icon {
            position: absolute;
            left: 13px;
            top: 50%;
            transform: translateY(-50%);
            font-size: 18px;
            pointer-events: none;
        }
        .search-box {
            width: 100%;
            padding: 13px 40px 13px 42px;
            font-size: 16px;
            border: 2px solid var(--medi-blue);
            border-radius: 8px;
            outline: none;
            background: #fff;
        }
        .clear-btn {
            position: absolute;
            right: 10px;
            top: 50%;
            transform: translateY(-50%);
            background: #e2e6ea;
            border: none;
            border-radius: 50%;
            width: 24px;
            height: 24px;
            cursor: pointer;
            font-weight: 700;
            display: none;
        }
        .hint-box {
            background: #ffffff;
            border-left: 4px solid var(--medi-blue);
            padding: 12px 14px;
            border-radius: 6px;
            font-size: 14px;
            color: #444;
            margin-bottom: 14px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.04);
        }

        .custom-box {
            background: #eef6ff;
            border: 1px dashed var(--medi-blue);
            padding: 14px;
            border-radius: 8px;
            margin-bottom: 16px;
        }
        .custom-box h4 {
            margin: 0 0 8px 0;
            color: var(--medi-blue);
            font-size: 14px;
        }
        .custom-row { display: flex; gap: 8px; flex-wrap: wrap; }
        .custom-row input {
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 6px;
            font-size: 14px;
            background: #fff;
        }
        .custom-name { flex: 2; min-width: 150px; }
        .custom-qty { flex: 1; min-width: 100px; }

        .med-card {
            background: #fff;
            padding: 13px 15px;
            border-radius: 8px;
            margin-bottom: 8px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.05);
        }
        .med-title { margin: 0 0 4px 0; font-size: 15px; font-weight: 700; }
        .med-meta { font-size: 13px; color: #555; }
        .badge-avail {
            background: #e6f4ea;
            color: var(--tree-green);
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-weight: 700;
            margin-left: 6px;
        }
        .badge-out {
            background: #fce8e6;
            color: #d93025;
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-weight: 700;
            margin-left: 6px;
        }
        .btn-add {
            background: var(--medi-blue);
            color: #fff;
            border: none;
            padding: 8px 14px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 700;
            white-space: nowrap;
        }
        .btn-add:disabled { background: #ccc; cursor: not-allowed; }
        .qty-box { display: flex; align-items: center; gap: 8px; }
        .qty-btn {
            background: var(--medi-blue);
            color: #fff;
            border: none;
            width: 28px;
            height: 28px;
            border-radius: 4px;
            font-weight: 700;
            cursor: pointer;
        }

        .checkout-items-box {
            background: #f8fbff;
            border: 1px solid #d0e2ff;
            border-radius: 8px;
            padding: 12px 14px;
            margin-bottom: 18px;
        }
        .checkout-items-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
            font-weight: 700;
            color: var(--medi-blue);
            font-size: 15px;
        }
        .checkout-item-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
            padding: 8px 0;
            border-bottom: 1px solid #e3edf8;
            font-size: 14px;
        }
        .checkout-item-row:last-child { border-bottom: none; }
        .btn-remove-custom {
            background: #fce8e6;
            color: #d93025;
            border: none;
            padding: 5px 10px;
            border-radius: 4px;
            font-weight: 700;
            cursor: pointer;
            font-size: 12px;
        }
        .checkout-total-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 10px;
            padding-top: 10px;
            border-top: 2px solid #d0e2ff;
            font-size: 15px;
            font-weight: 700;
        }

        .bottom-bar {
            position: fixed;
            bottom: 0; left: 0; right: 0;
            background: #fff;
            padding: 13px 18px;
            box-shadow: 0 -2px 10px rgba(0,0,0,0.12);
            display: flex;
            justify-content: space-between;
            align-items: center;
            z-index: 99;
        }
        .btn-order {
            background: var(--tree-green);
            color: #fff;
            border: none;
            padding: 11px 20px;
            border-radius: 6px;
            font-size: 15px;
            font-weight: 700;
            cursor: pointer;
        }
        .card-box {
            background: #fff;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }
        .form-group { margin-bottom: 14px; }
        .form-group label { display: block; margin-bottom: 5px; font-weight: 600; }
        .form-group input, .form-group select {
            width: 100%;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 6px;
            font-size: 15px;
            background: #fff;
        }
        #receipt-area {
            border: 2px dashed #bbb;
            padding: 16px;
            background: #fff;
            margin-top: 12px;
        }
        table { width: 100%; border-collapse: collapse; margin: 12px 0; }
        th, td { border-bottom: 1px solid #eee; padding: 8px; text-align: left; font-size: 14px; }
        .hidden { display: none !important; }
    </style>
</head>
<body>

<header>
    <div class="brand-logo"><span class="medi">Medi</span><span class="tree">Tree</span> <span style="color:#333;">Pharmacy</span></div>
    <div class="tagline">MediTree Clinic and Diagnostic centre LLP • Golaghat</div>
    <div>
        <span class="delivery-banner">🚚 Medicine Home Delivery Available</span>
    </div>
    <div class="top-contact-bar">
        <span class="phone-text">📞 Pharmacy: 6000219209</span>
        <a href="tel:6000219209" class="call-btn">📞 Call Pharmacy</a>
        <a href="tel:108" class="call-btn emergency">🚑 108 Emergency</a>
        <a href="tel:6000476108" class="call-btn support">🎧 Support</a>
        <a href="tel:9101464141" class="call-btn lab">🧪 Lab Desk</a>
    </div>
</header>

<div id="page-search" class="container">
    <div class="helpline-grid">
        <div class="helpline-card emergency-card">
            <div>
                <div class="helpline-title">🚑 Emergency Helpline</div>
                <div class="helpline-num">108</div>
            </div>
            <a href="tel:108" class="mini-call-btn red">📞 Call Now</a>
        </div>
        <div class="helpline-card">
            <div>
                <div class="helpline-title">🎧 Customer Support</div>
                <div class="helpline-num">6000476108</div>
            </div>
            <a href="tel:6000476108" class="mini-call-btn blue">📞 Call Now</a>
        </div>
        <div class="helpline-card lab-card">
            <div>
                <div class="helpline-title">🧪 Laboratory Diagnostics Helpline</div>
                <div class="helpline-num">9101464141</div>
            </div>
            <a href="tel:9101464141" class="mini-call-btn teal">📞 Call Now</a>
        </div>
    </div>

    <div class="doctors-box">
        <div class="doctors-header">🩺 আমাৰ বিশেষজ্ঞ চিকিৎসকসকল (Specialist Doctors)</div>
        <div class="doctor-list">
            <div class="doctor-item">
                <div class="doctor-name">1. Dr. Anup Dutta Baruah</div>
                <div class="doctor-dept-en">Urology</div>
                <div class="doctor-dept-as">ইউৰ’লজী (মূত্ৰ আৰু বৃক্ক ৰোগ বিভাগ)</div>
            </div>
            <div class="doctor-item">
                <div class="doctor-name">2. Dr. Madhob Jyoti Boruah</div>
                <div class="doctor-dept-en">Cardiology Medicine</div>
                <div class="doctor-dept-as">কাৰ্ডিঅ’লজী মেডিচিন (হৃদৰোগ চিকিৎসা বিভাগ)</div>
            </div>
            <div class="doctor-item">
                <div class="doctor-name">3. Dr. Arindom Boruah</div>
                <div class="doctor-dept-en">Pediatric</div>
                <div class="doctor-dept-as">পিডিয়াট্ৰিক (শিশু ৰোগ চিকিৎসা বিভাগ)</div>
            </div>
            <div class="doctor-item">
                <div class="doctor-name">4. Dr. Sukayana Borthakur</div>
                <div class="doctor-dept-en">Pulmonary Medicine</div>
                <div class="doctor-dept-as">পালম’নাৰী মেডিচিন (হাওঁফাওঁ আৰু শ্বাস-প্ৰশ্বাস ৰোগ বিভাগ)</div>
            </div>
            <div class="doctor-item">
                <div class="doctor-name">5. Dr. Rajiv Pegu</div>
                <div class="doctor-dept-en">Orthopedic</div>
                <div class="doctor-dept-as">অৰ্থ’পেডিক (হাড়, গাঁঠি আৰু মাংসপেশী চিকিৎসা বিভাগ)</div>
            </div>
            <div class="doctor-item">
                <div class="doctor-name">6. Dr. Jeniffer Jafrin Hussain</div>
                <div class="doctor-dept-en">Dentist</div>
                <div class="doctor-dept-as">দাঁত আৰু মুখৰ ৰোগ চিকিৎসা বিভাগ (দন্ত চিকিৎসক)</div>
            </div>
        </div>
    </div>

    <div class="search-wrap">
        <span class="search-icon" aria-hidden="true">🔍</span>
        <input type="text" id="searchInput" class="search-box" placeholder="ঔষধৰ নাম লিখি Search কৰক (যেনে: Dolo, Pan, Azithral)..." oninput="onSearchInput()">
        <button id="clearBtn" class="clear-btn" onclick="clearSearch()">×</button>
    </div>

    <div id="initialHint" class="hint-box">
        🚚 <strong>Medicine Home Delivery Available</strong> — ওপৰৰ Search বক্সত ঔষধৰ নাম লিখক—থাকিলে MRP আৰু Available দেখুৱাব। তালিকাত নাথাকিলে তলৰ বক্সত নিজেই নাম আৰু Quantity লিখি যোগ কৰিব পাৰে।
    </div>

    <div class="custom-box">
        <h4>ঔষধ তালিকাত নাই বা Out of Stock নেকি? নিজেই নাম আৰু Quantity লিখি যোগ কৰক:</h4>
        <div class="custom-row">
            <input type="text" id="customName" class="custom-name" placeholder="Medicine Name">
            <input type="text" id="customQty" class="custom-qty" placeholder="Quantity (e.g., 2 Strips)">
            <button class="btn-add" style="background: var(--tree-green);" onclick="addCustomItem()">+ Add</button>
        </div>
        <div id="customList" style="margin-top:8px; font-size:13px;"></div>
    </div>

    <div id="medicineList"></div>
</div>

<div id="bottomBar" class="bottom-bar hidden">
    <div><strong id="cartCount">0</strong> Items | Total: <strong>₹<span id="cartTotal">0</span></strong></div>
    <button class="btn-order" onclick="openCheckout()">Order Now →</button>
</div>

<div id="page-checkout" class="container hidden">
    <div class="card-box">
        <button onclick="backToSearch()" style="background:none;border:none;color:var(--medi-blue);font-weight:700;cursor:pointer;margin-bottom:10px;">← Back to Search</button>

        <div class="checkout-items-box">
            <div class="checkout-items-header">
                <span>Selected Medicines (<span id="chkItemCount">0</span>)</span>
                <button onclick="backToSearch()" style="background:none;border:none;color:var(--medi-blue);font-weight:700;cursor:pointer;font-size:13px;">+ Add More</button>
            </div>
            <div id="checkoutItemsList"></div>
            <div class="checkout-total-row">
                <span>Listed Total:</span>
                <span>₹<span id="chkTotal">0.00</span></span>
            </div>
        </div>

        <h3>Patient / Customer Details</h3>
        <div class="form-group">
            <label>Customer Name *</label>
            <input type="text" id="custName" placeholder="Enter customer name" required>
        </div>
        <div class="form-group">
            <label>Phone Number *</label>
            <input type="tel" id="custPhone" placeholder="Enter phone number" required>
        </div>
        <div class="form-group">
            <label>Doctor Name (Select or type custom / Self)</label>
            <input type="text" id="docName" list="doctorsDatalist" placeholder="Choose or enter doctor name (optional)">
            <datalist id="doctorsDatalist">
                <option value="Self"></option>
                <option value="Dr. Anup Dutta Baruah (Urology / ইউৰ'লজী)"></option>
                <option value="Dr. Madhob Jyoti Boruah (Cardiology Medicine / কাৰ্ডিঅ'লজী মেডিচিন)"></option>
                <option value="Dr. Arindom Boruah (Pediatric / পিডিয়াট্ৰিক)"></option>
                <option value="Dr. Sukayana Borthakur (Pulmonary Medicine / পালম'নাৰী মেডিচিন)"></option>
                <option value="Dr. Rajiv Pegu (Orthopedic / অৰ্থ'পেডিক)"></option>
                <option value="Dr. Jeniffer Jafrin Hussain (Dentist / দাঁত আৰু মুখৰ ৰোগ চিকিৎসা বিভাগ)"></option>
            </datalist>
        </div>
        <button id="confirmBtn" class="btn-order" style="width:100%;" onclick="submitOrder()">Confirm Order</button>
    </div>
</div>

<div id="page-receipt" class="container hidden">
    <div class="card-box">
        <div style="text-align:center;color:var(--tree-green);font-weight:700;margin-bottom:8px;">✔ Order Confirmed & Sent to WhatsApp!</div>
        <div id="receipt-area">
            <div style="text-align:center;border-bottom:2px solid #eee;padding-bottom:10px;">
                <div class="brand-logo" style="font-size:22px;"><span class="medi">Medi</span><span class="tree">Tree</span> Pharmacy</div>
                <small>🚚 Medicine Home Delivery Available • Phone: 6000219209</small><br>
                <small>ID: <span id="recId"></span> • <span id="recDate"></span></small>
            </div>
            <p style="font-size:14px;line-height:1.6;">
                <strong>Customer:</strong> <span id="recName"></span><br>
                <strong>Phone:</strong> <span id="recPhone"></span><br>
                <strong>Doctor:</strong> <span id="recDoctor"></span>
            </p>
            <table>
                <thead><tr><th>Item</th><th>Qty</th><th>MRP</th></tr></thead>
                <tbody id="recBody"></tbody>
            </table>
            <div style="text-align:right;font-size:16px;font-weight:700;">Listed Total: ₹<span id="recTotal"></span></div>
            <small style="color:#666;display:block;margin-top:6px;">আপুনি এই Receipt-খন Screenshot ল’ব পাৰে বা তলৰ বুটামৰ পৰা Download কৰিব পাৰে।</small>
        </div>
        <button id="downloadBtn" class="btn-add" style="width:100%;margin-top:14px;padding:12px;" onclick="downloadReceipt()">Download Receipt</button>
        <button class="btn-order" style="width:100%;margin-top:10px;padding:12px;" onclick="goToHome()">← Back to Home</button>
    </div>
</div>

<script>
    const rawMedicines = [
        ["A TO Z DROP",133.45,1],["A TO Z NS TAB {ANTIOXIDENT} (15 TAB)",231,6.67],["AB FLO N TAB",378,11],["ABFLO E TAB",370,3],["ABHAYRAB-INJ",404.57,1],
        ["ABROCLAV 625MG TAB",208.54,5.4],["ABROCLAV-LB",255,1.4],["ABSOLUT-3G CAP",205,2],["ABZORB POWDER 100GM",175,1],["ACCU CHEK ACTIVE GLUCOMETER",999,1],
        ["ACCU CHEK ACTIVE 50STRIP",1190,2],["ACCU CHEK ACTIVE (100 STRIPS)",2098,2],["ACENAC SP (10 Pcs)",149,1],["ACENE-SP TAB",132.5,0.1],["ACILOC-150MG (30 Pcs)",50.44,6.3],
        ["ACILOC-300MG (20 Pcs)",60,3.6],["ACIVIR CREAM 10 GM",161.05,2],["ACIVIR DT-400MG-ACICLOVIR TAB",155.68,8],["ACIVIR DT-800MG TAB",421.78,2],["ACIZYME SYRUP 200ML",134.89,1],
        ["ACOGUT-100MG TAB",328.35,7],["ACTAPRO OD TAB",454.69,3],["ACTIHEAL-D TAB (10 Pcs)",309.5,4.2],["ACTIVE MF LOTION",595,1],["ADIZYME SYP",68,1],
        ["ADULT DIAPER M-2 (WETEX)",110,2],["ADULT DIAPER XL (FRANDS)",40,6],["ADULT DIAPPER-L*2-(WETEX)",35,3],["AGLOZYME CAP",103.23,6],["AGLOZYME JUNIOR",96.42,2],
        ["AGLOZYME SYRUP",149.88,2],["AGNITUNDI BATI",112,2],["ALAMIN-SN INJ",714.35,4],["ALASPAN SYRUP",167.06,4],["ALASPAN-AM TAB",118.12,3.6],
        ["ALBERZEN TAB 10",21.05,9.5],["ALDIGESIC-SP TAB (10 PCS)",127.85,4],["ALEX-100ML SYR",158.43,5],["ALFAKIT TAB (10 Pcs)",373,3],["ALFAKIT-DS",739,2],
        ["ALFIL 5MG",219.25,3],["ALKALI-B6 SYR",234.38,1],["ALKASOL SYRUP",143,2],["ALLEGRA 120MG (10 Pcs)",272.99,3.5],["ALLEGRA-180MG TAB (10 PCS)",332.84,7],
        ["ALLEGRA-M TAB",301.3,6.8],["ALLERBIO SACHET",38,5],["ALMITY PLUS TAB",421,11],["ALZOLAM-0.5MG TAB (10 TAB)",48,4],["AMANTREL 100MG CAP",277.33,5],
        ["AMBROSOL SYP",143.88,2],["AMINEZ P TAB",385,2],["AMITAX-500MG INJ",115.73,18],["AMIXIDE-H TAB",61,1],["AMLODAC 2.5MG (30 TAB)",60.14,9],
        ["AMLODAC 5MG 30'S TAB",80.52,2.47],["AMLODAC-AT TAB",256.4,2],["AMLOKIND-AT TAB (15 Pcs)",61.18,2],["AMLOKIND-L TAB",84.09,3],["AMLOPRESS 5MG TAB (30 PCS)",80.62,8],
        ["AMLYCURE-DS CAP",180,2],["AMOXYCLAV 625MG (10 Pcs)",208.5,3],["AMOXYCLAV DS SYP",64.67,2],["AMRUTAN MINT (CHOCO) (200 Pcs)",1,119],["AMRUTANJAN BALM G 4GM",15,9],
        ["AMYCORDIAL SYP-200ML",200,1],["AMYRON-SYRUP",218,4],["ANCOOL SYRUP",198.25,1],["ANOBLISS CREAM",153.62,2],["ANO-METROGYL CREAM",146.77,2],
        ["APIGEST SYRUP",129.8,1],["APOTAB 3 TAB",563.96,4],["APTIVATE SYRUP 200 ML",185.99,1],["AQUASOFT -50GM CREAM",493,2],["AQUASOFT LOTION",366,2],
        ["AQUASOFT MAX 100GM CREAM",497,1],["AQUASOFT MAX LOTION",641,2],["AQUASOFT-100GM CREAM",375,1],["ARACHITOL-6LA INJ(VITA-D3)",84.78,12],["ARBITEL-40MG TAB",108.3,7],
        ["ARISTOZYME CAP (15 Pcs)",104,6.4],["ARISTOZYME SYP (ENZYMES)",166.25,3],["ARKAMIN TAB {10}",90.35,5],["ARNISAC 50 MG TAB",387.72,2],["AROGYAVARDHANI RAS",95,2],
        ["AROGYAVARDHINI BATI",96,1],["AROGYAVARDHINI GUTIKA (AVS)",194,6],["ARSHKUTHAR RAS",110,2],["ASCORIL + EXP 120 ML",168.5,1],["ASCORIL LS DROP",96,2],
        ["ASCORIL LS JUNIOR",133,7],["ASCORIL-D JUNIOR SYP",109.68,4],["ASCORIL-D+ SYRUP",158.43,2],["ASCORIL-LS EXPECTORANT",154.5,3],["ASHOKARISHTA",145,1],
        ["ASPOLINE",41,1],["ASTHALIN-100ML SYP",19.22,3],["ASTHALIN-RESPULES",17.47,2],["ASTYMIN-200ML SYRUP",235.5,3],["ASTYMIN-3 200ML INJ 200 ML",695,1],
        ["ASTYMIN-C DROPS",96.99,2],["ATOCARE 20MG (10 Pcs)",131.72,5],["ATOGLA CREAM",389,1],["ATOGLA RESYL CREAM",945,1],["ATOREC 20MG TAB",131.85,19],
        ["ATORVA-40MG (10 Pcs)",219.92,2],["ATORVA-10MG TAB",79.63,2],["AUGMENTIN 625MG DUO (10 TAB)",195.39,11.2],["AUGMENTIN DUO SYRUP",64.42,1],["AUGPEN-DS SYP",186.2,4],
        ["AUGPEN-LB-625MG TAB 10",247.25,4],["AVIL 25MG-PHENIRAMINE TAB",13.66,2.86],["AVIL INJ-PHENIRAMINE MALEATE",6.26,11],["AVOMINE-25MG TAB (10 Pcs)",69.83,8.7],["AXEPTA-18MG TAB",220.78,1],
        ["AXEPTA-25MG TAB",304.69,2],["AZIKIND 500",131.94,3],["AZITHRAL-250MG TAB",125,12.2],["AZITHRAL-500MG TAB (5 Pcs)",134.28,19.8],["AZITHRAL-100MG SYRUP",56.95,4],
        ["AZITHRAL-XL-100MG SYP",111.25,1],["B.P. MERCURY DIAMOND",3580,3],["B.P.BLADDER (DIAMOND)",200,1],["BABY CARE GIFT 240",280,3],["BABY LOTION",115,1],
        ["BABY POWDER GENT",120,2],["BABY SHAMPOO",115,1],["BABY SOAP GENT [HIMALAYA] 125G",65,2],["BACILON TAB",340,1],["BACT M 10GM",262.5,1],
        ["BACTRIM-DS TAB (10 Pcs)",24.56,7],["BANDY-PLUS SYRUP",45.1,2],["BANDY-PLUS TAB",33.85,4],["BANGSHIL-TAB",150,2],["BAYER'S TONIC SYRUP",205,2],
        ["B-BACT OINT",115.58,2],["BECLOT TAB",207,3],["BECOSULES CAP (20 pcs)",68.6,7.1],["BECOSULES Z CAP (20 pcs)",69.23,14],["BELLADONA PLASTER",22,34],
        ["BENADON-40MG TAB",41.85,5],["BEPLEX FORTE TAB",58.55,6],["BESTONE-L SYRUP",203.91,1],["BETACAP PLUS-5MG CAP",133,4],["BETADINE 15GM OINT",147.62,12],
        ["BETADINE 10% SOLUTION-100ML",103.95,4],["BETADINE GARGLE 50ML",190.31,3],["BETADINE GARGLE-100ML",329,3],["BETAMIL-GM CREAM",59.51,10],["BETHERAN 25MG TAB",195,3],
        ["BETNESOL (20 Pcs)",17.53,3.75],["BETNESOL ORAL DROP",30.95,2],["BETNOVATE-C CREAM",73.03,2],["BETONIN AST SYRUP",248.15,3],["BEVON CAP",178.15,9],
        ["BEVON SYP-200ML",198.25,8],["BEVON-DROP",58.9,1],["BIFILAC-CAP (10 Pcs)",150,9.3],["BIFILAC-HP CAP",230,9.6],["BILAGRA M TAB (10 Pcs)",238.05,9],
        ["BILANIX 20 MG",147,2],["BILASHINE 20 MG",166,2],["BILASURE 20 MG",155.63,4],["BILASURE M",212.81,4.6],["BILAZEP 20 TAB",149,1],
        ["BILAZEP M TAB",182,2],["BILYPSA 4MG (45)TAB",455.58,6],["BIO D3 MAX (15 PCS)",442.4,5],["BIO D3 XT",391.6,3],["BIO-D3 FEM CAP",432.09,5],
        ["BIO-D3-STRONG CAP",280.73,2],["BIPLEX CZS TAB",130.8,2],["BLADMIR S 25",507.2,13.1],["BLADMIR S 50",676.35,2.7],["BLADMIR-25MG TAB",300.6,3.5],
        ["BLADMIR-50MG TAB (10 pcs)",429.28,2],["BLEACHING POWDER CARE",70,6],["B-LONG TAB",184.6,2.97],["BLUPRAZ D CAP",75,11],["BODYRICH CAP",175,2],
        ["BONESTAT TAB (15TAB)",503,3],["BONNISAN SYRUP 200ML",160,1],["BOROLINE CREAM",45,4],["BORO-PLUS CREAM",45,1],["BOTROCLOT SOLUTION",278.44,2],
        ["BOTROPASE INJ-HAEMOCOAGULASE",192.6,5],["BOTROSTAT TAB 10 (10 Pcs)",180,9.8],["BROCEN MR 4 TAB",250,4],["BROCEN-SP TAB",134.05,19.3],["BRODASE TAB (10 Pcs)",280,4.1],
        ["BRUFEN-200MG TAB 15",11.3,3.8],["BRUFEN-400MG (15 PCS)",26.85,2.33],["B-TEX OINT",30,3],["BUDAMATE-100 TRANSHALER",271.7,3],["BUDAMATE-200 TRANSHALER",375.75,2],
        ["BUDECORT 0.5MG RESPULES",26.65,5],["BUDECORT RESPULES CAP",27.12,15],["BUDETROL 200 INHALER",376.35,2],["BUDETROL-400MCG INHALER",432,5],["BURNOL-10GM CREAM",98.44,3],
        ["BUSCOGAST TAB (10 Pcs)",44.4,1],["CABGOLIN-0.25MG TAB (4TAB)",252.19,2],["CABGOLIN-0.5MG TAB 4",549,1],["CALAMINE-LOTION",201,1],["CALBONE-K2",334.6,3],
        ["CALCIMAX + SYRUP",176,1],["CALCIMAX 500MG TAB-30",405,1],["CALCIMORIX-D3 TAB",119.06,3],["CALDIKIND PLUS CAP (10 Pcs)",169.9,4],["CALDOX K2 CAP",248,2],
        ["CALPOL 250MG SYRUP",45.7,1],["CALPOL 500 15 TAB",14.95,1.73],["CALPOL 650MG {15TAB}",34.18,3.73],["CALZAC-CT SOFT 10CAP",379,3],["CANDID POWDER 120 GM",174,4],
        ["CANDID POWDER 50GM",104,2],["CANDIFORCE 200MG CAP",237.78,2],["CANDITRAL SB 130 TAB",299.5,5],["CANDYCOP PAST",171.74,7],["CARNOSIP SYRUP",850,5],
        ["CARTIGEN FORTE TAB",470,6],["CARTIGEN PRO TAB",820,1],["CATHETER FOLEYS 16FR",167,1],["CATHETER MOUNT 14 (RMS) 1 PCS",259.5,3],["CATHY (18)",234.8,2],
        ["CATHY (20)",258,8],["CATHY (22)",177,2],["CATHY (24)",223.5,2],["CEFTAS-O (10 TAB)",200,1],["CELFAST MR 4 TAB (10 Pcs)",259,2],
        ["CELFAST MR 8 TAB (10 Pcs)",444,2],["CELFAST TAB",88,1],["CERIZ 10MG (10 Pcs)",21.06,52.9],["CERIZ SYRUP",45.02,1],["CERNOS DEPOT INJ",820.31,2],
        ["CERUKLIN E/DROP",139.39,1],["CETIL CV 500 10TAB",1240.55,3],["CETIL-500MG TAB (10 pcs)",549.35,5],["CETIL-CV-250MG TAB {10}",1240.55,4],["CETSIG M SYRUP",92.81,3],
        ["CHANDANASAVA LIQ",190,2],["CHANDRAPRABHA BATI",135,3],["CHANDRAPRABHA VATIKA",27.5,3],["CHARGE UP SYR",209.6,2],["CHERICOF LS JUNIOR",120,3],
        ["CHERICOF SYP-100ML",131.25,1],["CHERI-SYRUP",210,3],["CHERI-XT TAB",267,3],["CHOICE TAB",35,9],["CHYAWANPRASH DABUR 500 GM",240,3],
        ["CHYMORAL FORTE TAB (20 TAB)",514.12,3.95],["CHYMORAL FORTE-DS TAB 10",510,2],["CHYMORAL PLUS TAB 15",246.35,1],["CIDAZOLE 400MG TAB",7.88,2],["CIDAZOLE SUSP",20.38,2],
        ["CILACAR-10MG TAB (15 pcs)",219.45,6],["CILACAR-20 TAB (10 Pcs)",365.74,10],["CILACAR-T TAB",292.31,4],["CINTODAC CAP",432.35,3.3],["CIPCAL-500MG TAB CAL.VIT-D3",98.11,2],
        ["CIPLAR 10MG TAB",22,3],["CIPLAR LA 20MG (15TAB)",62.41,1],["CIPLAR LA-40MG TAB {15}",131,3],["CIPLOX 500MG TAB (10 Pcs)",47.6,2],["CIPRODAC-500 TAB (10 Pcs)",48.32,6],
        ["CITINIL PLUS",698.44,7],["CLAFOXY CV 625 TAB",538,5],["CLARIBID 500MG TAB",428.29,1],["CLAVAM-375MG TAB",247.5,9],["CLAVAM-625MG TAB",195.47,1.8],
        ["CLAVAM-BID SYRUP",68.99,4],["CLINGEN FORTE VAGINAL",215,5],["CLINSODENT-60GM",55,5],["CLOBETAMIL-G CREAM",50.77,5],["CLONATE LOT",195,2],
        ["CLONATE OINT 20GM",190,1],["CLONATE-F CREAM",219,1],["CLONIL-25MG TAB",106.34,10],["CLOPITAB-A-75MG CAP 15",125,2],["CLOVE OIL",40,2],
        ["CLOVE OIL [DABUR]",55,2],["CLOVE OIL DABUR",50,3],["COBA-Q10 TAB",550,4],["CODESOFT CAP",396.85,3],["COGNITRUST SYRUP",769.81,1],
        ["COLIZA D SUSP",72,1],["COLIZA DROP",103.12,2],["COLOSPA X TAB",460.54,4],["COMBIFLAM TAB {15}",55.71,3],["COMBINORM PLUS CAP",787.9,7.67],
        ["COMFULL PLUS CAP",299,3],["CONFIDO TAB",243,2],["CONTRAMAL-50MG DT TAB",108.64,3.4],["CONTRAMAL-100MG INJ",26.38,65],["CONTRAMAL-SR 100-TRAMADOL TAB",338.93,2],
        ["CORALIUM-D3 TAB (10 Pcs)",184.45,4],["CORCIUM D3 TAB 15",339.5,2],["COTTON 500GM",650,6],["COTTON-15",25,8],["CPZ-100MG TAB [SUN]",13,16],
        ["CRACK HEAL CREAM",90.75,1],["CREMA L CREAM",311.95,1],["CREMAFFIN PINK 200ML",280.86,1],["CREMAFFIN PLUS SYP.",371.58,3],["CREPE 10CM BANDAGE 1 *PCS",200,3],
        ["CREPE BANDAGE 4\\"",100,3],["CREPE-6\\" BANDAGE {visco}",130,2],["CRINA NCR TAB",202.12,1],["CROSS CITRA",80,1],["CTD-6.25MG (15TAB)",124.35,2],
        ["CTD-12.5MG (15TAB)",145.1,2],["CTD-T 6.25/40MG (15TAB)",260.5,4],["CWIN CREAM",261,1],["CYCLOPAM AC SYRUP",111.3,5],["CYCLOPAM INJ",7.09,5],
        ["CYCLOPAM TAB (10 Pcs)",63.4,8.8],["CYCLOPAM-DROP",79.5,1],["CYCLOPAM-SUSP",71.8,3],["CYNOCAL-LC TAB",180,5],["CYPON DROP",61,1],
        ["CYPON SYRUP",153.52,1],["CYSTONE FORTE TAB",170,2],["CYSTONE SYRUP 200ML",290,1],["CYSTONE TAB 60 TAB",243,3],["DAPANORM 10MG (10 Pcs)",211,1],
        ["DAPANORM TRIO 500",237.5,1],["DARIF 7.5MG TAB",444.35,7],["DART TAB (15 Pcs)",67,4.53],["DASAMULARISHTAM (AVM)",110,2],["DASHMULARISHTA PET",175,4],
        ["DEEMOL 500 10 TAB (10 Pcs)",30,3.6],["DEFCORT-12MG TAB (6 TAB)",253.12,4],["DEFCORT-6MG TAB (10 PCS)",150,2.5],["DEFZA-12MG (6 Pcs)",325,2.5],["DELTONE CAP 30MG",163.25,1],
        ["DENTOGEL OINT",137,1],["DERIPHYLINE INJ",11.22,8],["DERIPHYLLIN-RTD-300(30TAB)",68.72,2],["DERMADEW SOAP",174,1],["DEROBIN OINT",132.8,2],
        ["DETTOL 75GM SOAP",37,4],["DETTOL HAND WASH",99,3],["DETTOL LIQUID 125ML",73.2,1],["DETTOL SANITISER",35,1],["DETTOL-LIQ 60ML",45.63,2],
        ["DEXODERM NF OINTMENT",100.95,1],["DEXONA INJ-DEXAMETHASONE",10.87,10],["DEXONA TAB",7.39,0.67],["DEXORANGE PED SYRUP",97.25,2],["DEXORANGE SYRUP",211,3],
        ["DFO GEL 50GM",148.2,1],["DFO RED GEL",211.75,6],["DIAMOX 250MG (15 TAB)",64.88,1],["DIGENE GEL-MINT",180.74,1],["DIGENE TAB (15 Pcs)",30.1,20.6],
        ["DIGITAL BP MACHINE ACC",2342.81,1],["DIOVOL LA SYRUP",174,1],["DIOVOL MINT SYRUP",266,1],["DISPERZYME TAB",655,2],["DISPERZYME-CD TAB",299,2],
        ["DISPOSABLE BED SHEET",50,40],["DISPOVAN 10ML SYRINGE",21,195],["DISPOVAN 1ML 40IU INSULIN SYR (10 Pcs)",10.4,40.2],["DISPOVAN 20ML SYRINGE",30.69,22],["DISPOVAN NEEDLE 24*** (100 PCS)",2.66,174.86],
        ["DISPRIN TAB",14.06,2.8],["DIZITAC TAB",154,9],["DNS 500 ML",42.75,3],["DOBESIL-500MG CAP",283,6],["DOLO DROP",30.07,2],
        ["DOLO-120 SYP",40.99,2],["DOLO-250MG SYR",42.84,4],["DOLO-500MG TAB",15.12,2.27],["DOLO-650MG TAB",34.27,87.66],["DOLONEX 40MG INJ",72.58,17],
        ["DOLONEX DT 20MG TAB (15 pcs)",260.67,1],["DONAMEM 10MG TAB",277,4],["DONEP M 15TAB",379.95,4],["DORA HOLLOW FIBER DIALYZER - B-13PF PACK OF 24",1300,48],["DOSIN 4 MG TAB",327.8,6],
        ["DOSIN 8 MG TAB",498.19,3],["DOSIN D8 MG TAB",557.81,9],["DOUBLE ACTION POWDER",130,2],["DOXCEF 200MG TAB (10 Pcs)",220.6,18.1],["DOXCEF-50MG SYRUP",135.75,3],
        ["DOXCEF-100MG DRY SYRUP",256.4,2],["DOXCEF-CV-200MG TAB",420.75,7.4],["DOXCEF-DT 100MG",171.25,1],["DOXIFLO M TAB (10 Pcs)",247.25,2],["DOXT-SL TAB",226.09,28],
        ["DR.ORTHO OIL",148,1],["DR.X 100 (4 Pcs)",175.65,2],["DREP EAR DROP",99,5],["DROTIN DS (15 Pcs)",279.73,4],["DROTIN INJ",38,2],
        ["DROTIN TAB",139.96,2],["DULCOFLEX TAB",13.21,4],["DUOLIN RESPULES 3ML",28.28,15],["DUOLIN-INHALER",468.21,1],["DUPHALAC SYP 150ML",198.14,3],
        ["DUREX CONDOM 3PCS",60,25],["DUTALOSIN TAB",644,9],["DUZELA 20MG-DULOXETINE-CAP (10 PCS)",155,5],["DV-60K (8 Pcs)",420.86,0.83],["DYTOR 5MG-TORSEMIDE (15 TAB)",81.35,9],
        ["DYTOR 10MG TAB (15)",112.99,12.13],["DYTOR 20MG-TAB",230.05,21],["DYTOR PLUS 5MG",95.64,1],["DYTOR PLUS-10MG",118.85,1],["DYTOR-100MG TAB",508.4,1],
        ["EAR BUDS",46,7],["ECOSPRIN-75MG TAB (14 pcs)",5.49,8],["ECOSPRIN-AV 75/20MG CAP",66.8,2],["ECOSPRIN-AV 75/40MG CAP",220.5,1],["ECOSPRIN-AV-20/150MG CAP",73.45,2],
        ["ECOSPRIN-GOLD 20MG CAP",194.6,2],["EKANGVIR RAS",120,2],["ELASTIC SHOULDER IMMOBILIZER",845,1],["ELASTOMULL BANDAGE",93,29],["ELECTRAL POWDER 21.80GM",23.2,34],
        ["ELIXIR-NEDGADINE SYRUP",233.5,4],["EMBEFLO S 25MG TAB",458.91,3],["EMBEFLO S 50MG TAB",557.81,4],["EMFOZEN DROP",206.62,2],["ENO",9,37],
        ["ENTEROQUINOL TAB",61,3.65],["ENZAR-HS TAB",841.85,2],["ENZOMAC FORTE TAB",528,4],["ENZOMAC TAB",408.9,3],["EPISOFT AC",639,2],
        ["EPOFIT-10000IU/ML INJ",2205.28,4],["EPTOIN 100MG (120)",236.54,1],["EPTOIN-300MG ER TAB",210.4,1],["ERDOZET-AB TAB",350,2],["ESIZEP PLUS",120,2],
        ["ESLO-2.5 MG",103.35,3],["ESLO-5 (15TAB)",155.85,4],["ESLO-AT TAB",253.7,1],["ETHILON-2-0 NW3336 RC",331,6],["ETILAAM PRO 40 TAB",180,2],
        ["ETIZOLA 0.5 TAB",117.3,2],["ETIZOLA-0.25MG TAB (15 Pcs)",76.4,2],["ETOSHINE-60MG TAB",328,2],["ETOVA-MR 400/4MG TAB",364.15,5],["ETRIK MR TAB",303.75,4],
        ["EVALON CREAM (ESTRIOL)",575.95,6],["EVION 400MG",98.52,11],["EVION CREAM 60GM",275,3],["EVION-LC TAB",70.98,3],["EVITO CAP",299,5],
        ["FACE MASK BLUE",10,23],["FARONEM-200MG TAB",1387,3],["FARONEM-ER TAB",1434,4],["FE DAILY TAB",329,1],["FEBURIC 20MG 15TAB",169.68,6],
        ["FEBURIC 40 15TAB",254,11.33],["FEBUTAZ 40MG TAB",253,1],["FEEDING BOTTLE",130,2],["FELICITA OD CAP (10 CAP)",298.4,5],["FENCETA PLUS SYP",48.95,15],
        ["FERISOME TAB (10 Pcs)",348,8],["FERONIA-XT DROP",141.05,2],["FERONIA-XT SYRUP",247.85,1],["FERONIA-XT TAB",306.35,7],["FEROSIG D-3 TAB",146.25,1],
        ["FEVASTIN INJ (PARACETAMOL)",19.55,13],["FIXON POWDER",60,2],["FLAGYL ER 600 (10 Pcs)",73.27,6],["FLAGYL GEL",95.29,6],["FLAGYL-400MG TAB",321.47,4],
        ["FLANAC TAB",20.15,5],["FLANZEN 5MG TAB",104.65,2],["FLEXON SYP 100ML",63.28,1],["FLEXOPRIN 15",223,14],["FLOTRAL T TAB 10 TAB",385,8],
        ["FLOTRAL-10MG-ALFUZOSIN (30 TAB)",633,7.6],["FLUCOLD SYRUP",96.5,4],["FLUHAP TAB",83,4],["FLUKA 150MG TAB (FLUCONAZOLE)",14.72,1],["FOLEYS CATHETER 14",280,6],
        ["FOLEYS CATHETER SILICON-16F RMS",190,4],["FOLITRAX-10MG TAB",70.98,2],["FOLITRAX-15MG TAB (10 Pcs)",515.55,12],["FOLITRAX-7.5MG TAB",179.5,4],["FOLVITE TAB 45 TAB (45 PCS)",77.42,10.78],
        ["FORACORT 100 INHALER",273.42,5],["FORACORT 200 INHALER",379.25,1],["FORACORT 400 INHALER",460.98,3],["FORCEF 250MG TAB (10 Pcs)",328,2],["FORGLYN INHALER",747.29,3],
        ["FORGLYN PLUS INHALER",1028.02,3],["FORMOFLO-250MG INHALER",949.7,1],["FOSIGRAN SACHET",510.94,2],["FUSIWAL-10GM OINT",98,2],["GABABETA-NT 400 TAB",276.56,6],
        ["GABABETA-NT TAB",206.25,13],["GABANEURON-100MG TAB",181.5,2],["GABAPIN 100MG TAB (15 pcs)",149.5,1],["GABAPIN-NT100 (15 PCS)",211.75,2],["GANDHAK RASAYAN",105,6],
        ["GANDHAKRASAYANM 200MG (AVS)",70,2],["GAS-O-FAST POW JEERA 5 GM",10,21],["GASPAZ DS (15 Pcs)",69.11,18.54],["GAUZE SWAB 7.5*7.5CM",61,27],["GEMCAL PLUS CAP",445.3,1],
        ["GEMINOR-M1 (15TAB)",162,1],["GERBISA TAB",13.1,3.8],["GERIFLO D TAB",1073.77,4],["GERIPOD-4 MG",269.34,11],["GERIPOD-8 MG CAP",390.1,16],
        ["GERIPOD-D CAP",515.95,9],["GERIPOD-M 50 MG TAB",566.67,10],["GERISTART-0.4MG TAB",188.25,20],["GILLETTE BLADE",15,7],["GILLETTE RAZOR (5 PCS)",28,12],
        ["GLIZID M XR 60",147.72,1],["GLOSPAR SB CAP",232.06,2],["GLOSPOR 100 TAB",176.43,3],["GLOSPOR-DS 200 TAB (10 Pcs)",252,12.1],["GLOVES 6.5",97,17],
        ["GLOVES 7.5",82.5,9],["GLOVES SURGICALS (S-7)",80,4],["GLUCONORM-G 1MG TAB (1*15)",255.3,2],["GLUCONORM-G 2MG TAB",348.9,2],["GLUCONORM-SR 500MG TAB (15 TAB)",34.45,6],
        ["GLUCOSE-D INSTANT",35,5],["GLUCOSE-D ORANGE",50,1],["GLUCRETA 10 MG",150.3,9],["GLYCERIN 100GM VINAYAK",110,1],["GLYCERIN 50ML",90,4],
        ["GLYCIPHAGE-500MG TAB",41.65,2],["GLYCIPHAGE-G2 FORTE TAB",132.95,6],["GLYCIPHAGE-SR 500MG TAB",26.62,4],["GLYCOMET 250MG TAB",17.25,4],["GLYCOMET 500MG-METFORMIN TAB",20.4,1],
        ["GLYCOMET GP 1 15 STRIP (15 PCS)",123.28,5],["GLYCOMET-GP 1MG TAB",131.5,4],["GLYCOMET-GP 2MG (15 TAB)",191,1],["GLYCOMET-GP-1MG FORTE TAB",95,5],["GLYCOMET-GP-2MG FORTE TAB",114.5,2],
        ["GLYCOMET-SR-500MG TAB",44,6],["GLYCOSEPTOL GARGLE",92.81,7],["GMR 1 TAB",36.6,2],["GMR M 2 TAB",98.3,3],["GP-0.5MG TAB",73.15,2],
        ["GRAHNI KAPAT RAS",141,6],["GRILINCTUS L SYP",160.7,4],["GRILINCTUS LS SYRUP",136.8,1],["GRILINCTUS SYRUP",146.2,1],["GRILINCTUS-BM-100ML SYRUP",128,1],
        ["GRIPE WATER DABUR",63,1],["GULABARI ROSE WATER-30ML",16,2],["GULABARI ROSE WATER-60ML",30,1],["HAEMADAY PLUS CAP",338.56,2],["HALOBET-ES OINTMENT",372,1],
        ["HALOBET-F CREAM",217,1],["HALOBET-S OINT",329.06,2],["HAPILAC SYR",332,4],["HAPPIBIOTIC CAP",150.7,5],["HAPPIBIOTIC DS CAP",498.09,13],
        ["HARIDRAKHAND",101,2],["HCQS-200MG TAB (15 Pcs)",106.68,1],["HEAD & SHOULDERS POUCH",2,68],["HEELMATE CREAM",110,3],["HEMFER SYRUP",214,1],
        ["HEMFER-XT TAB",283.5,2],["HEMSYL 500 MG (10 Pcs)",380,1.3],["HEPAMERZ OA SYRUP",503.43,3],["HEPTAGON SYP",334,2],["HEPTAGON TAB",289,2],
        ["HERMIN INJ",876,1],["HEXIDINE-160ML MOUTHWASH",149.96,2],["HEXIDINE-80ML MOUTHWASH",74.05,1],["HEXIGEL-CHLORHEXIDINE",70.9,1],["HHMITE-SOAP-PERMETHRIN",155,1],
        ["HICKS DIGITAL THERMOMETER",198,2],["HIMALAYA NEEM FACE WASH- 15ML",15,6],["HIMALAYA NEEM FACE WASH-50ML",90,4],["HIORA K T/PASTE 50G",95,2],["HIORA-GA GEL",110,1],
        ["HIORA-K MOUTH WASH 215 ML",140,5],["HIORA-K T/P 100 GM",120,1],["HIORA-SG GEL 10 GM",120,1],["HISTAFREE SYP",112.29,1],["HISTAFREE-M TAB",153.89,7],
        ["HM.BABY MASSAGE OIL",150,2],["HM-SHAMPOO",115,1],["HONITUS SYP 100ML",130,1],["HOPENTA SYRUP",1990,8],["HOT WATER BAG (HICKS)",410,2],
        ["HUENA TAB",300,8.5],["HUGGIES S",10,8],["HUGGIES XL 10+",36,5],["HUGGIES CARE MEDIUM (2PCS)",24,8],["HUGGIES L",28,5],
        ["HYDENT PRO",334.58,1],["HYDENT PRO TOOTHPASTE",368.03,1],["HYDENT-K 100GM",197.94,3],["HYDROGEN PEROXIDE 100ML (ARROW)",30,6],["HYDROHEAL NOVA CREAM",174.5,2],
        ["HYDROHEAL SOFT CREAM",174.74,2],["IBFIX 400",392,2],["IBFIX 550",530,2],["IBUGESIC PLUS SYRUP",62.27,12],["IBUGESIC SYRUP",25.06,3],
        ["ICHAVEDI RAS",85,6],["IMODIUM CAP",16.9,2],["INHEX M/W",128,1],["INSTARAFT SYRUP",231,2],["INSTARYL-D SYRUP",130.57,1],
        ["INSTARYL-LS SYR 100ML",136.4,2],["INTACOB KIT INJ",58,8],["INTAPAN DSR (15 Pcs)",225,1],["IPILL 1 TAB",76.66,21],["IROSOME CAP",261,2],
        ["ISTAMET 50/500 MG TAB",171,1],["ITCH GUARD-25GM CREAM",119.64,1],["ITONE EYE DROPS",72,3],["ITRATUF SB 130 MG",311,4],["ITRAZOLE 200",247.5,1],
        ["IV SET RMS",190,1],["IV SET SAFETY",260,15],["JALIM LOTION 10ML",35,3],["JALRA-M 50/500MG TAB",338,3],["JOINTACE-DN TAB (15 PCS)",431,2],
        ["JUFEX SYR",160,1],["JUNIOR LANZOL-15MG TAB (15 PCS)",202.95,4.53],["JUNIOR LANZOL-30MG TAB (10 PCS)",217.36,1],["KAISORA GUGULU VATIKA (AVS)",34.5,3],["KAMASUTRA DOTTED 3PCS",30,2],
        ["KAMDUDHA RAS",130,3],["KANCHNAR GUGGULU",66,5],["KENACORT 0.1% ORAL OINTMENT",170.34,1],["KENACORT-40MG INJ-TRIAMCINOLONE",205.64,1],["KERENDIA 10MG",1401.5,3],
        ["KETOALFA DS",710,3],["KETOALFA TAB",370,6],["KETOFLAM-P TAB",203.95,2],["KETOPLAST PATCHES",460,3],["KETOROL-DT TAB 15 TAB",182.78,9.8],
        ["KEVON-KETOCONAZOLE LOTION",312,1],["KHUSHI TAB",40,3],["KIDODENT MOUTH WASH",133.69,3],["KIDODENT T/P",148.8,4],["KITKAT 100MG 6 TAB (6 Pcs)",19.49,1],
        ["KMAC SYRUP",201.01,3],["K-MAC UTI SUS",375,1],["KNEE CAP FLAMINGO",429,1],["KNEE STOCKINGS",446,1],["KOFLET-H ORANGE LOZENGES",30,8.33],
        ["KT 5 DERM OINT",126.5,5],["KUMARYASAVA",185,5],["KUTJARISHTA",180,5],["KZ-LOTION-KETOCONAZOLE",305,1],["KZ-SOAP-KETOCONAZOLE",225,3],
        ["L MONTUS",345,5.8],["LACTIHEP PLUS 250ML SYRUP",312,1],["LACTIHEP SYP-450ML",595,1],["LANCET (ACCU-CHEK) (100 PCS)",350,4],["LANCET FLAT EASYLIFE",500,3],
        ["LANUM TAB (CALCIUM-ACETATE)",80.5,2],["LASILACTONE 50MG TAB 10 TAB",64.82,2],["LASIX 40MG TAB-FRUSEMIDE",15.12,2],["LASIX INJ 4 ML",15.12,12.27],["L-CIN-500MG TAB 10",102.4,7.8],
        ["LETROZ 2.5MG TAB",164.13,2],["LEUKOPLAST-5M* 5CM",236,1],["LEUKOPLAST-5M*10CM",376,2],["LEVERA 250MG TAB",101.59,5],["LEVERA 500MG TAB (15 Pcs)",218.06,4],
        ["LEVIPIL 500MG TAB",206.48,1],["LEVIPIL SYRUP",426.75,3],["LEVOLIN PLUS SYP",139.3,1],["LEVOLIN-0.31 RESPULES",7.18,11],["LEVOLIN-0.63 RESPULES",7.87,5],
        ["LEVOLIN-SYRUP",33.23,4],["LEXANOX PLUS 5GM",185.61,6],["L-HIST TAB (15 Pcs)",250,9.53],["L-HISTMONT TAB (10 pcs)",257.85,11.2],["LIBRIUM 10 MG TAB 15",171.76,9],
        ["LIFECARE SYRINGES 10ML (50 Pcs)",1050,4.2],["LIFECARE SYRINGES 20ML",1000,2],["LIFECARE SYRINGES 2ML (100 Pcs)",850,9.38],["LIFECARE SYRINGES 3ML",1050,7],["LIFECARE SYRINGES 5ML (100 Pcs)",1400,9.42],
        ["LIMCEE (vit-c) (15 Pcs)",26.32,4.47],["LIMCEE-500MG TAB {15} VITA-C",24.84,14.27],["LINICAL LOTION",250,2],["LINID 600MG TAB 10",381.04,2],["LINTIDE 145 MCG CAP",526.03,1],
        ["LINVAS 4MG",501,8],["LIOFEN-10MG TAB-BACLOFEN",124.84,3],["LIPAGLYN-4MG TAB",455.58,7],["LIV 52 SF 200ML SYRUP",260,2],["LIV-52 100ML SYRUP",125,2],
        ["LIV-52 200ML SYRUP",234,7],["LIV-52 TAB (bottle)",215,12],["LIV-52-DS 200 SYP",350,1],["LIV-52-DS SYRUP",225,2],["LIV-52-DS TAB",281,5],
        ["LIVSAV 365 DS SYR",175,2],["LIVSAV SYP",150,2],["LIVSAV-DS SYR",200.5,2],["LIZERTAL SYP",272.8,9],["LIZERTON SYP",339.71,4],
        ["LIZOMED-600MG TAB",399.39,2.5],["L-MONTUS KID TAB",126,3],["LNZ 600MG TAB",399.5,4],["LOBATE-GM NEO CREAM",191.65,3],["LOHASAVAM (AVS)",100,2],
        ["LOMOFEN PLUS 20 TAB (20 Pcs)",48.76,8.95],["LOOZ FIBER 180GM",599.53,3],["LOSACAR H TAB",251.4,2],["LOX 2% JELLY",34.58,26],["LOX-2% INJ {LIGNOCAINE}",34.93,1],
        ["LOZIVATE-MF CREAM",174,2],["LULIFIN CREAM",157.5,4],["LULIFIN MAX CREAM",385,4],["LUMENAC 600MG CAP",344.55,1],["LUMENAC-C TAB",351,2],
        ["LUMIA 60K (8TAB)",262.95,3.75],["LUPI-HCG 5000",448.7,6],["LUPIHEME TAB (10 pcs)",276,12],["LUPITUSS CPM SYP",211.1,2],["LUPITUSS SYRUP",179.45,3],
        ["LUPIVON 20 TAB",174.25,3],["LYCOPPER SYR SF 200 ML",224.53,1],["LYNX-1ML INJ",15.3,5],["LYSOBION SYR 200 ML",175,3],["LYSOFLAM TAB (10 Pcs)",156.5,4],
        ["MACBERY SYP",123.46,4],["MACPEE 25MG-BETHANECHOL-TAB",270.94,8],["MACSART-20MG TAB",26.57,3],["MACSART-AM TAB",76.4,2],["MAGLADENSE TAB",249,3],
        ["MAHANAC MR TAB (10 Pcs)",143.3,1.8],["MAMYPOKO L1",14,4],["MAMYPOKO L2 (2 PCS)",35,5],["MAMYPOKO M2 2 PCS",30,1],["MAMYPOKO S1",10,9],
        ["MAMYPOKO S2",25,16],["MAMYPOKO XL2 (2PCS)",36,12],["MANFORCE-50MG TAB",300,9.22],["MANFORCE CONDOM 10PCS",99,4],["MANFORCE CONDOM 3PCS",30,20],
        ["MANFORCE HIGH3 CONDOM",50,2],["MANFORCE KING DOTS CONDOM 10PS",150,9],["MANFORCE-100MG TAB",265,5.75],["MARILIV DS",423,1],["MARILIV SYP",370,1],
        ["MASK N95",120,3],["MATILDA-AF CAP",351.3,4],["MAXTRA COLD TAB",67.15,3.2],["MAXTRA GARGLE",160.4,3],["MAXTRA-P ORAL DROP",129.2,2],
        ["MEAXON PLUS INJ",149,6],["MEAXON PLUS TAB (10 Pcs)",246,8.5],["MED-SP TAB",112.5,0.6],["MEGAHEAL GEL",135,1],["MEGALIS 20MG-TADALAFIL TAB",536.54,5.75],
        ["MEGANEURON-NT 50MG TAB",131.25,1],["MEGANEURON-NT 75MG TAB",215,2],["MEGATAS 25 MG TAB",309.38,6],["MEGATAS 50MG TAB",482.11,12],["MEGATAS S 25 MG TAB",442.5,7],
        ["MEGATAS S 50MG TAB",590.16,5],["MENTHO PLUS 4G",15,8],["MENTHO PLUS 9G",42,2],["MET XL 12.5MG 20TAB",117,1],["MET XL 25MG 20TAB",95.2,7.9],
        ["MET XL 50MG 20TAB",133.05,6],["METADEC-50MG INJ",398.76,3],["METHYCOBAL 500MCG INJ.",143.3,5],["METROGYL 400MG TAB (15 pcs)",34.72,3.27],["METROGYL-P GEL",190.42,6],
        ["METRONIDAZOLE IV (VISION)",23.52,17],["MIFTY KIT",455.93,1],["MINIRIN MELT 60MCG TAB",484.67,4],["MIRAGO 25MG TAB (10 pcs)",262,7],["MIRAGO 50 TAB 10 (10 PCS)",409,4],
        ["MIRAGO S 25 (10 TAB)",450,5],["MIRAGO S 50",601,12],["MITO Q 7 TAB",475,5],["MODULA TAB",271.88,6],["MOIZ CLEANSING LOTION",460,1],
        ["MOIZ MM CREAM",430,2],["MOMATE 15GM OINT",325,1],["MONOLOSIN CAP",132,5],["MONOLOSIN DFT TAB",730.65,8],["MONSOON-L TAB",121.88,1.3],
        ["MONTAIR LC KID SYP",158.66,2],["MONTAIR LC TAB",407.08,2],["MONTEK-LC TAB",368.44,6.07],["MONTEMAC-FX TAB",217.78,5.6],["MOOV 12GM",66,1],
        ["MOOV 25GM",110,3],["MOOV GEL",175,3],["MOOV SPRAY 15GM",90,1],["MOOV SPRAY 50GM",186,2],["MOOV-35GM SPRAY",186,2],
        ["MOSIBA TAB",56,4],["MOZA-MPS TAB",121,3],["MUCAINE GEL",243.07,1],["MUCINAC 600MG TAB",366.19,2],["MVI INJ",31.17,9],
        ["MYCOCLEAR SB 130MG",275,2],["MYORIL 4MG CAP (10 Pcs)",319.25,1],["MYORIL-4MG INJ",73.85,10],["MYOSPAZ FORTE TAB (10 pcs)",401,3],["MYOSPAZ TAB",180,4],
        ["MYOTOP-450MG SR TAB",335.3,7],["MYOTOP-P TAB",203.15,5.5],["NAM COLD N/S PEAD DROP",44.71,1],["NAMCOLD (10 Pcs)",65.53,7.8],["NAM-COLD FX TAB (10 Pcs)",149.72,3.6],
        ["NANOFAST GEL",160,1],["NAPROSYN 500MG TAB 15",157.62,2.33],["NASIVION CLASSIC N/S ADULT",119.91,2],["NASIVION PAED DROP 0.25% CHILD",100.38,2],["NASIVION-S NASAL DROP",65.9,4],
        ["NATRILIX-SR TAB (10 TAB)",164.58,3],["NAXDOM-500MG TAB (10 Pcs)",193,3],["NC-9 SOFT CAP",225,2],["NEBULIZER MASK {VINJOH}",584,6],["NEEDLE 24*1 DISPOVAN",2.2,95],
        ["NEEDLE HOLDER-6\\"",600,1],["NEERI KFT 200 ML",625,1],["NEERI SYRUP-100ML",183,2],["NEERI SYRUP-200ML",317,3],["NEFITA CAP (10 pcs)",131.25,20.6],
        ["NEFROSAVE {15 TAB} 15 TAB",396,8],["NEL-CATH 12F RMS",63,4],["NEL-CATH 14F RMS",63,4],["NEOPEPTINE DROP",117.5,2],["NEOPRIDE TOTAL CAP (15 PCS)",538.25,3],
        ["NEOSPORIN OINT-20GM",131.6,2],["NEOSPORIN-POWDER",107.15,3],["NEUROBION FORTE 30 TAB",47.53,6],["NEUROBION-PLUS TAB",214.55,9.53],["NEUROLOC M TAB",233,7],
        ["NEXITO-10MG TAB",153.83,2],["NEXITO-PLUS TAB",140,4],["NEXODEC-L",233,3],["NEXPRO-40MG-ESOMPRAZOLE TAB 15",200,8.27],["NEXPRO-80MG-ESOMPRAZOLE TAB 15",344,2],
        ["NEXPRO-HP KIT 6 TAB",254,6],["NEXPRO-L CAP",336.3,5.9],["NEXPRO-RD-40MG CAP (10 Pcs)",182.8,6.5],["NICARDIA-RETARD-10MG (15 TAB)",56.48,5.27],["NICARDIA-RETARD-20MG (15 TAB)",159.64,17.27],
        ["NICIP PLUS TAB (10 PCS)",65.1,10.4],["NICIP-100MG TAB NIMESULIDE (10 Pcs)",43.45,11.7],["NICIP-COLD-N-FLU TAB (10 Pcs)",72.36,4],["NIFTAS 100MG TAB-NITROFURANTOIN",122.01,3],["NIFTRAN 100MG CAP (10 CAP)",96.76,2],
        ["NIFTRAN-100MG CAP (30)",295.34,7],["NIPPLE SHIELD MORISON",30,2],["NISE 100MG TAB (15 Pcs)",147.98,16.01],["NITROCONTIN-2.6MG TAB {30}",410,2],["NITROFUR-SR TAB",129.35,2],
        ["NMF-E LOTION 200ML",380,2],["NMF-E SKIN LOTION",499,1],["NOCULI-B6 SYRUP",219.1,10],["NORFLOX-400MG TAB",97.38,6.6],["NORFLOX-TZ TAB 10",134.1,10.1],
        ["NORMAXIN TAB (20 PCS)",60,4],["NOVALE BAR",181.5,3],["NOVALE CT SCALP LOTION/SHAMPOO 75 ML",425,1],["NOVELON TAB",316,1],["NOWORM SUS",20.38,3],
        ["NOWORM-400MG TAB",8.74,5],["NOXA GEL",87.2,2],["NS 100ML",22.03,6],["NS 500ML",39,4],["NUCOXIA 60MG TAB",294.63,1],
        ["NUCOXIA MR TAB",345.26,2],["NUROKIND-OD TAB",205.7,2],["NUROKIND-PLUS RF CAP",121.77,2],["NUTRI-FAST SYR 450 ML",206.25,6],["O2 (10 Pcs)",213.95,6.4],
        ["O2 SUSP",83,2],["OB KIDS 3S MICKEY",120,1],["ODICEF-S-1.5GM",214.2,4],["ODOMOS-25GM CREAM",34,2],["OJAY-15MG TAB",110,3],
        ["OLAY CREAM",99,1],["OLIMELT-10MG TAB {OLANZAPINE}",111.5,16],["OLMESAR A TAB (15T)",290.32,3],["OLMESAR-20MG TAB",228,1],["OLMY 20 TAB (10 Pcs)",206.52,6],
        ["OLMY-40MG TAB (10 TAB)",339.4,2],["OMEE-20MG CAP (20 PCS)",64.29,39.6],["OMEZ 20 MG CAP (20 CAP)",92.42,48.9],["OMNACORTIL 10-PREDNISOLONE TAB",13.43,2],["OMNACORTIL-DROP",50,2],
        ["OMNIGEL 20GM GEL",114.5,1],["OMNIGEL OINT 10GM",114.5,2],["OMNITAN-H TAB 15",210.1,1],["OMNIVAN SYRINGE 2ML",14.52,125],["OMNIVAN SYRINGE 5ML",20.58,150],
        ["ONDEM 2ML",13.35,11],["ONDEM-4MG TAB",58.51,2.1],["ONDEM-MD 4MG TAB",57.51,8.4],["ONDEM-SYRUP",42.92,1],["ONECAN DUSTING POWDER",205,1],
        ["OPTHACARE-EYE DROPS",103,2],["OPTINEURON-INJ",13.9,10],["ORADIN MOUTH WASH",117.19,10],["ORAHEX PRO M/WASH",434,3],["ORAL B KIDS",25,1],
        ["ORAL B TOOTH-BRUSH-PLAIN",55,1],["ORAL-B KIDS T/B",22,12],["ORAL-B RS 20",20,6],["ORAL-B RS 22",22,3],["ORAL-B RS 30",30,3],
        ["ORAL-B RS 35",35,2],["ORAL-B RS 40",40,3],["ORAL-B T/B RS 25",25,2],["ORAL-B TOOTH BRUSH",50,6],["ORNI 500MG TAB (10 Pcs)",121,2],
        ["ORO-T ORAL RINSE 200ML",168,1],["ORS ORANGE 4.2GM POWDER",22.2,2],["OTRIVIN NASAL SPRAY",117.13,2],["OTRIVIN NASAL SPRAY (ADULT)",132.86,2],["OWAM FORCEF 10",900,1],
        ["OXERUTE-CD CAP (10 PCS)",355,2],["OXIPOD CV TAB",364,12],["OXIPOD SYRUP 100",219,5],["OXIPOD SYRUP 50",110.63,2],["OYSTER SYRINGE 3ML",6.5,100],
        ["P-120 SYR 60 ML",39.06,2],["P-250MG SUSP",42.84,1],["P-650MG TAB",22.85,4],["PACIMOL ACTIVE TAB (15 Pcs)",69.65,3.6],["PACIMOL MF SYP 125 60 ML",56.4,1],
        ["PACIMOL MF TAB (10 Pcs)",48.8,2],["PACIMOL MF-125",56.4,1],["PACIMOL MF-250",77.39,4],["PACIMOL-DS SYP",42.84,1],["PAIN LOCK TAB",47,1.4],
        ["PAMPERS [L] 2PCS",36,22],["PAMPERS [L] 6PCS",105,4],["PAMPERS [M] 2PCS",27,13],["PAMPERS [M] 6PCS",105,2],["PAMPERS [S] 1PCS",100,1],
        ["PAMPERS [S] 2PC",20,12],["PAMPERS ACTIVE BABY LARGE",99,1],["PAMPERS NEW BABY",93,21],["PAMPERS XL",38,9],["PAMPERS XL 2pcs",36,18],
        ["PAN 20MG (15TAB)",129.35,3],["PAN-40 TAB (15 pcs)",192.8,6.67],["PAN-40MG-PANTOPRAZOLE INJ",54.24,3],["PANCEF-1GM INJ",68.84,6],["PANCEF-O-200MG TAB 10",109.42,3],
        ["PANCEF-S 1.5 GM",193.05,9],["PAN-D (15 Pcs)",261.9,12.13],["PANKREDFLAT-TAB 10 TAB",327.76,1],["PANTIUM DSR (10 CAP)",177,7],["PANTOCID 40MG TAB",194,12.33],
        ["PANTOCID-DSR CAP (15 PCS)",252.19,26.93],["PANTODAC 40 TAB (15 Pcs)",239.9,12.4],["PANTODAC 40MG INJ",56.5,7],["PANTODAC DSR CAP",314.37,20.73],["PANTOP-40MG INJ 1 INJ",57.48,10],
        ["PANTOP-40MG TAB 15",170,1.6],["PANTOP-DSR CAP (15 Pcs)",226.4,3.07],["PANTOPRAZOLE-DSR TAB",110,2.6],["PAPER TAPE 50MM",74,1],["PARASAFE 650MG (10 Pcs)",33.76,4.7],
        ["PARODONTAX M/W",120,6],["PAURUSHJIVAN (10 Pcs)",37,26],["PEGCLEAR SYP",369.25,6],["PENEGRA-50MG-SILDENAFIL TAB",211.3,6.75],["PENEGRA-100MG TAB",442.41,3.25],
        ["PENTASURE DM VANILLA",1325,1],["PENTASURE HEPATIC POWDER",1254,1],["PENTASURE RENAL POW",1350,2],["PENTASURE-HP POWDER",1550,2],["PET-SAFA POWDER",130,3],
        ["PEURON-CD3 TAB",290.62,15],["PFILEPTOR TAB",99,5],["PHENYLE",80,1],["PHLOGAM 250 TAB (10 PCS)",291,10],["PIKER D (10 Pcs)",271,14.73],
        ["PILEX TAB (60 PCS)",230,1],["PIOZ-MF 15MG TAB",145.92,4],["POLYBION ACTIVE 150 ML",185.65,3],["POLYCROL FORTE GEL 200ML",162.19,2],["POTRATE-MB6 SYRUP",483.75,17],
        ["PREDMET 8MG TAB",106.88,3],["PREDMET-16MG TAB",124.69,4],["PREGA NEWS STRIP",60,45],["PREGABA M-75MG CAP (15 PCS)",382.45,4],["PREGABA MNT TAB",273.65,4],
        ["PREGALIN-50MG (10 CAP)",130,0.9],["PREGEB M-75MG TAB",370.26,7.6],["PRELIN MNT TAB (10 Pcs)",290.16,5],["PREMARIN-VAGINAL CREAM",571.54,1],["PRIMACORT-100MG INJ",47.83,2],
        ["PRIMOLUT-N (NORETHISTERONE) TAB 10 TAB",61.37,1.4],["PROCTOSEDYL-20GM OINT",118.16,3],["PROPAN-D TAB",135,9],["PROPYSALIC-NF",199,2],["PROSIG ORAL SYP",46,6],
        ["PROVIDAC (14 CAP)",546.08,5],["PRUVICT 1MG (TAB)",251,2],["PRUVICT 2MG",421,2],["PUDINA CAP",30,2],["PUDIN-HARA CAP",30,2.7],
        ["PULMOCLEAR TAB",288,11],["PUNARNAVADI MANDOOR",110,2],["PYDINAC CAP",258.5,1],["PYLOFLUSH CAP",592,12],["PYRIDIUM 200MG TAB",162.1,8],
        ["PZ 4DSR (10 Pcs)",125,25.3],["QUADRIDERM-NF CREAM",166,5],["RABALKEM DSR (10 TAB)",155,27.5],["RABEMAC-DSR CAP (15 PCS)",262.55,2],["RABIUM-DSR {15CAP}",232,4],
        ["RABLET 20MG {15}",208.8,3],["RABLET-40MG TAB",383.9,2],["RABLET-D 40 CAP (10 Pcs)",255.9,4],["RABLET-D CAP (15 Pcs)",312,9.07],["RABLET-IT CAP",320.95,8],
        ["RABLET-IV INJ",174.2,1],["RABLET-L CAP (10 pcs)",345.85,7.8],["RABSIG DSR CAP (10 PCS)",226.5,14.13],["RABSIG-40 DSR",268.5,0.67],["RAJAHPRAVARTINI VATI",140,2],
        ["RANOZEX 500MG TAB",199,2],["RANTAC SYRUP 100 ML",183.23,3],["RAPICLAV 625",195.5,3],["RAPIDUR-2.7M*10CM (2676)",213,5],["RAPIDUR-2.7M*15CM (2677)",270,3],
        ["RAPITUS PLUS SYP-100ML",124.78,2],["RAPITUS SYRUP 100ML",112.26,5],["RAS SINDOOR",92,3],["RASOCAL-AQ TAB",240,2],["RAYZOLED -CAP",210,8.5],
        ["RB TONE INJ",305.67,5],["RCIFAX-400MG TAB (10 PCS)",469.55,2.7],["R-COMPOUND TAB",226,2],["REBAGEN TAB-100MG TAB",151,9],["REDOTIL 15'S CAP",484.42,2],
        ["REFRESH TEARS E/D",132.12,2],["REJUNURON INJ",99,2],["REJUNURON-FORT INJ",138,2],["REKOOL 40-D (10 Pcs)",237.6,5.8],["REKOOL-D CAP (15 TAB)",296.16,5.33],
        ["RENICOL E/D",96.02,2],["RENOLOG TAB (10 PCS)",615,18.9],["RENOSAVE FORTE",290.4,3],["RESNER PLUS TAB (10 TAB)",239.3,3.8],["REVELOL-T AM 50/40",161,2],
        ["REVELOL-XL-25MG TAB",72.58,2],["REVITAL (30 CAP)",315,1],["REVITAL-H (30CAP)",330,1],["REVITAL-H WOMAN 30'S TAB",400,1],["REXIDIN-M FORTE GEL",101.75,6],
        ["RIFADOX 400MG TAB (10 Pcs)",340,4],["RIFAGUT-400MG TAB",450,9.8],["RIFAGUT-550MG TAB",566,2],["RING GUARD 12GM",90.03,1],["RISDONE MT 0.5 TAB (10 Pcs)",37.8,3],
        ["RISDONE MT 1MG",32.55,7],["RISDONE SUSP",141.58,4],["RL (RINGER LACTATE) 500 ML",63.27,4],["ROCALTROL-0.25MG TAB",389.84,17.5],["ROCALTROL-0.5MG TAB",562.5,3],
        ["ROHITAKARISHTAM (AVS)",85,2],["ROLL-BANDAGE",160,1.67],["ROLL-BANDAGE 5CM (6 Pcs)",80,0.33],["ROSUMAC-5MG TAB",165.94,4],["ROSUMAC-20MG TAB",536.25,6],
        ["ROSUVAS 10MG TAB {10}",369,1],["ROSUVAS 20MG TAB {10}",480,2],["ROSUVAS F 10MG (15TAB) (15 PCS)",419.06,3],["RUMALAYA-LINIMENT",170,2],["SAAZ 500MG (10 Pcs)",53.76,6],
        ["SAFEONE SYRINGE 10ML",14,97],["SAFEONE SYRINGE 2ML",6,98],["SAFEONE SYRINGE 5ML",10,92],["SAFI 200ML SYRUP",110,2],["SALBAIR-I INHALER",473.85,1],
        ["SALICAL",23.4,2],["SAMERAL",796,1],["SANITIZER 100 ML",60,1],["SARIDON TAB (10 Pcs)",55,6.5],["SCROTAL SUPPORT",495,1],
        ["SEBIFIN CRM 30GM",168.24,2],["SEBIFIN-PLUS CREAM 15 GM",340,6],["SENOLIN ORTHO BRUSH",95,2],["SENSODENT ACIPRO 40 GM",148,3],["SENSODENT K PLUS",249,4],
        ["SENSODENT-K 100GM PASTE",170,4],["SENSODYNE FRESH GEL 75G",85,2],["SENSODYNE FRESH MINT",85,2],["SENSODYNE RAPID 80GM PASTE",200,1],["SENSODYNE T/BRUSH",70,14],
        ["SENSOFORM T/P",198.75,2],["SEPTILIN SYRUP",190,2],["SETOLAC MR TAB",320,2],["SHELCAL 500MG (15 TAB)",163.45,4.93],["SHELCAL CT (15 TAB)",401.95,8],
        ["SHELCAL HD TAB",165.9,3],["SHELCAL-XT TAB (15 TAB.)",429,5],["SIBELIUM 10MG TAB {30}",151.69,3],["SIGCET M LIQ",121.5,3],["SIGCET-M TAB (10 pcs)",110.63,1],
        ["SIGNOFLAM (10 Pcs)",158.55,19.7],["SIGNOFLAM-TH4 (10 Pcs)",222.05,2],["SILODAL 4MG CAP",211,3.5],["SILODAL 8MG (10 TAB)",299.06,4.8],["SILODAL M 25",470,7],
        ["SILODAL M 50 (10 Pcs)",570,5],["SILODAL-D 4 TAB",271.88,6],["SILODAL-D 8",470,7.8],["SILOSAM 8MG",575.52,17],["SILOSAM D 8MG",673.82,33],
        ["SILOSAM M 25 TAB",590.62,10],["SILOSAM M 50 TAB",731.23,14],["SILOTIME-4MG CAP",300,6],["SILOTIME-8MG CAP",529.69,8],["SILOTIME-D CAP",737.34,14],
        ["SILOTIME-M 25 MG TAB",495,6],["SILOTIME-T CAP",475,6],["SILVEREX CREAM 20",112,1],["SILYBON SYRUP",388.1,3],["SINAREST DROP",114.48,1],
        ["SINAREST TAB (15Pcs) (15 PCS)",123.64,12.34],["SINAREST VAPOCAPS",193.8,7.1],["SINAREST-NASAL DROP",128.08,2],["SITCOM FORTE TAB (14 PCS)",991.49,6],["SITCOM LD CREAM",279.37,5],
        ["SM-FIBRO CAP 20 CAP",333.75,5],["SMUTH CREAM",166.4,2],["SNOWDENT PASTE 100GM",204,1],["SOBISIS TAB 30",146.87,15],["SODIC TAB (10 Pcs)",36,1],
        ["SOF-ROL 10CM*3M",265,6],["SOF-ROL 15CM*3M",325,5],["SOFTOVAC POWDER",225,3],["SOFTOVAC-SF POWDER",245,3],["SOFY XL NAPKIN",70,4],
        ["SOLITEN-5MG (10 TAB)",399,5.5],["SOLSPRE N/SPRAY",506.93,1],["SOLVIN COLD TAB",74.5,6.6],["SOLVIN DX SYP",118.55,4],["SOMPRAZ-40MG TAB",183,2],
        ["SOMPRAZ-D-40MG CAP",262.5,5.87],["SOMPRAZ-L CAP",320,1],["SORBILINE SYRUP-200ML",190.3,2],["SORBITRATE- 5MG TAB (50 PCS)",46.48,2],["SORBOLINE LIQD",185.15,2],
        ["SORLIV-SYRUP",162.33,2],["SP FORT INJ",31.6,3.9],["SPASMODART TAB (10 pcs)",105.47,2.33],["SPONGE HOLDING FORCEPS",837.5,1],["SPOO SHAMPOO",355,1],
        ["SPORIDEX CV 750 TAB",450,2],["SPORIDEX-CV 375MG (10 Pcs)",260,3],["STAFCURE-250MG TAB (10 PCS)",249.7,1],["STAFCURE-500MG TAB",532.59,3],["STAMLO 2.5MG TAB (30 pcs)",61.14,5],
        ["STAMLO-5MG TAB",83.9,7.73],["STARCLAV - BID DRY SYRUP",65.1,15],["STARCLAV 625 (10 Pcs)",204.93,4.4],["STAYFREE DRY XL",42,2],["STAYFREE SECURE EXL",48,1],
        ["STEMETIL INJ-PROCHLORPERAZINE",24.78,9],["STEMETIL MD (15 Pcs)",195.91,4.93],["STERILE GAUZE 10CM*10",74,30],["STERILE GAUZE 7.5CM*7",62,53],["STERILE WATER 5ML (NIRLIFE)",3.2,26],
        ["STETHOSCOPE (PIONEER)",550,1],["STIMULIV SYRUP 100ML",108,1],["STIMULIV SYRUP 200ML",174.7,2],["STON-1B6 SYP",291.29,2],["STERILIZER 16",5500,1],
        ["SUCRAL KID 100 ML",155,1],["SUCRAL-O SYP",312.19,4],["SUCRAL-ANO CREAM",198,3],["SUGAR FREE 100 SPOONFULS",154,1],["SUGAR FREE-50GM POWDER",165,5],
        ["SUGAR FREE GOLD 300",199,3],["SUMO HOT GEL",125,2],["SUMO SPRAY",135,1],["SUMO TAB (15 Pcs)",184.55,13.2],["SUMO-ASP TAB",133,9.3],
        ["SUMOCOLD TAB",54,2.5],["SUMO-GEL 30 GM",154.69,4],["SURFAZ-SN CREAM",108.9,1],["SURGICAL TRAY 12X",0,1],["SURGICAL-BLADE 11NO",0,3],
        ["SURGICARE GLOVES",88,5],["SUTHOL LIQ",47,2],["SUTSEKHAR RAS",177,6],["SUTSHEKHAR RAS GOL",740,5],["SWADISHTA VIRECHAN",100,3],
        ["SWICH-CV-325MG TAB",439.25,6.5],["SWITGLIM-M 1/500",70.34,5],["SYNERTAB TAB",365,1],["T3-LC CAP",297,1],["TAXIM-O CV 200MG TAB",297,4],
        ["TAXIM-O DRY SYRUP",101.85,2],["TAXIM-O FORTE DRY SYRUP",76.53,2],["TAXIM-O-200MG TAB",109.49,9.5],["TAZLOC TRIO-40MG TAB",165.47,5],["TAZLOC TRIO-80MG TAB",267.7,5],
        ["TAZLOC-40MG TAB",103.06,9],["TAZLOC-80MG TAB",105.75,4],["TAZLOC-AM 80MG TAB",238.85,2],["TAZLOC-CT 40MG TAB",166.45,3],["TAZLOC-CT 80MG TAB",280.5,6],
        ["TAZOL DSR",112.5,2.4],["T-BACT OINT-15 GM",109.04,4],["TECZINE 5MG TAB",90.94,4.5],["TECZINE SYRUP",135,3],["TECZINE-M TAB (10 Pcs)",184,2],
        ["TEGCISE 50 TAB",250,4],["TEL REVELOL 40/25MG TAB",214.5,2],["TELEKAST L TAB (15 Pcs)",368.15,1],["TELISTA MT 25MG TAB",329,1],["TELISTA-40MG TAB",108.25,4],
        ["TELISTA-CH 40MG TAB",194,5],["TELLZY-20MG TAB",66.31,11],["TELLZY-40MG (15TAB)",108.99,7],["TELLZY-80MG TAB",166.63,5],["TELLZY-CH 40MG (15TAB)",331.4,2],
        ["TELMA 20MG TAB (15 pcs)",64.79,5],["TELMA 40MG (15 TAB)",227.14,9.03],["TELMA 40MG 30 TAB (30 PCS)",227.14,1],["TELMA-ACT 40/5/12.5MG TAB 10 TABS",198,1],["TELMIKIND AM 80 TAB",124.5,4],
        ["TELMIKIND AM TAB (10 TAB)",86.08,2],["TELMIKIND-40 (10)",44.01,9],["TELMIKIND-40MG (30TAB)",62.27,5],["TELMIKIND-CT-40+12.50 MG TAB",104.05,2],["TELSIG AM (15 Pcs)",184,2],
        ["TELVAS 40MG TAB (15 PCS)",100.9,4],["TELVAS BETA 25 MG TAB",124,2],["TELVAS-20MG TAB (15 Pcs)",59.48,14.87],["TELVAS-80MG TAB",177.74,3],["TELVAS-AM TAB (10)",145,3],
        ["TELVAS-CT-40MG TAB",100,2],["TELVAS-CT-80MG TAB",155,6],["TENDOCARE FORTE (15) TAB",622.88,2],["TENDOCARE TAB (15 PCS)",500,1],["TENDOSAN 3 TAB",310,3],
        ["TENLIMAC M 500MG TAB 15TABS",190.5,2],["TENNIS ELBOW SUPP L ORTHO",333,1],["TEZCORT 3 S OINT",139,1],["TEZCORT CREAM",129,3],["THERMOSEAL FLOSS",132.5,3],
        ["THERMOSEAL T/BRUSH",44,42],["THERMOSEAL ULTRASOF",47.5,18],["THERMOSEAL-PROXA NS",150,6],["THROMBOPHOB OINT",240.57,1],["THYROLOC 12.5",198.91,1],
        ["THYRONORM 12.5MG 120'S TAB",190.95,4],["THYRONORM 37.5 MG TAB",200.38,1],["THYRONORM 50MCG 120'S TAB",132.87,1],["THYRONORM-50MCG TAB",132.02,1],["THYRONORM-75MCG TAB",196.24,1],
        ["THYROX 25MCG TAB 100",186.6,1],["THYROX 50MCG TAB 100",140.83,1],["THYROX 75MCG TAB 100",183.97,1],["THYROX 100MCG TAB 100",169.92,1],["TIDE",10,4],
        ["TONSILINA",65.86,6],["TOOTHMIN 70 GM",315,6],["TOOTHMIN AF M/W",215,8],["TORFIX 400MG (RIFAXIMIN) TAB",466,3],["TOURNIQUET",50,9],
        ["TOURNIQUET BELT",54,19],["TOXIPHAGE CAP (10 Pcs)",375,10.9],["TOXIPHAGE XP CAP",928,5],["TRAMAZAC-50MG CAP",53.98,14],["TRAMAZAC-50MG INJ",13.19,7],
        ["TRANLOK-E TAB 10",276.56,3],["TRANSPACER G",1133.25,1],["TRENAXA INJ-TRANEXAMIC",73.22,9],["TRENAXA MF TAB",532.4,1],["TRENAXA-500 TAB (10 Pcs)",199.29,6.8],
        ["TRIODERM CREAM 5 MG",40,4],["TRISOLIV SYRUP",176,2],["TRIXON-S 1.5",194.4,6],["TRYCHOSIN DP TAB",120,3],["TRYPTOMER-10MG 30 TAB (30 Pcs)",76.88,4],
        ["TT (ABHAY TOX INJ) 0.5 ML",13.31,9],["TULSI PED 60ML",85,4],["TULSI PLUS 100ML",110,1],["TUMMY SOFT DRY SYR 50 ML",299,1],["TURMICURE PLUS TAB",525,4],
        ["TURMICURE TAB 10 (10 Pcs)",304.69,2],["UBICAR TAB",399,2],["UDILIV-150MG TAB (15 Pcs)",479.12,2],["UDILIV-300MG TAB (15 pcs)",1016.34,4],["ULOPEN TAB",769.91,11],
        ["ULTRACET TAB 15 TAB (15 Pcs)",325.1,6.4],["UNWANTED 72 TAB",76,14],["UPRISE-D3 60K (8)",397.15,4],["URIMAX Z CAP",786.5,5],["URIMAX-0.4MG CAP 20",314.6,6.5],
        ["URIMAX-D TAB-TAMSULOSIN+DUTASTERIDE",667.94,6],["URINE BAG REGULAR",316,4],["URISPAS TAB (15TAB)",552.16,2],["UROBAG RMS",361,5],["UROTONE DS TAB",295.31,8],
        ["UROTONE SR TAB",602.25,8.5],["URSOCOL 150MG-URSODEOXYCHOLIC TAB",403,2],["URSOCOL-300MG TAB",760,1],["URSODOX 300 MG (10 Pcs)",410,14.8],["VALPROL CR 200MG TAB (15 Pcs)",60.28,5],
        ["VALPROL-CR-300MG (15 TAB)",98.44,4],["VASANTAKUSUMAKARA RASAM (AVS)",425,1],["VASELINE 12GM",10,8],["VASELINE 8GM JELLY",5,28],["VAULT 20MG",170,11],
        ["VEHYLE XT TAB",314,3],["VELFU T TAB",350,12],["VELFU-10MG TAB",173.5,15],["VELTAM 0.4MG TAB (15 Pcs)",206,5],["VENUS SIMPLY",99,11],
        ["VERTIN 8MG TAB (15 PCS)",213.69,1.87],["VERTIN 16MG (15 *TAB)",393.65,0.6],["VERTIN 24MG 15'S TAB (15 pcs)",565.33,1],["VICKS BABYRUB 10g/25ml",125,5],["VICKS INHALER",64,5],
        ["VICKS VAPORUB 5G",25,17],["VICKS VAPORUB XTRSTRONG 10ML",59,4],["VICKS VAPORUB XTRSTRONG 25ML",128,2],["VICKS-VAPORUB 10GM",45,5],["VICKS-VAPORUB 25GM",109,4],
        ["VICRYL-3-0 NW2437 RB",663,4],["VILFURO-G MDI",1400,2],["VILOR FG 200 DPI 15S",750,1],["VILOR FG 50MG INH",842.81,1],["VILOR-FG 100MG",615,1],
        ["VIOBACT-4.5G INJ",389.06,6],["VIS CAST PADDING",132,1],["VITANOVA D3 DROPS",125.1,4],["VITANOVA D3 GRANULES",132.36,27],["VITAP-L SYR",196.85,1],
        ["VIVIAN PLUS INJ",33.3,33],["VOLINI 10G GEL",55,6],["VOLINI SPRAY 15 GM",77,3],["VOLINI-30GM GEL",160,4],["VOLINI-SPRAY 40GM",192,2],
        ["VOLKEN MAX TAB",370,1],["VOLSELIUM FORCEPS 10",850,1],["VONZAI 20 MG",150.6,1],["VOVERAN AQ INJ",40.21,9],["VOVERAN SR-100MG-DICLOFENAC TAB",245.15,4.8],
        ["VSL#3 CAP",451.88,9],["VYMADA 50MG (14)",711,1],["WALYTE P 4.2GM SACHET",25.41,60],["WALYTE POW",4.57,45],["WEIGHT MACHINE DIGITAL {VENUS}",2785,1],
        ["WELLSURE HEALTHCARE STAINLESS STEEL BLOOD COLLECTION DEVICE",7460,1],["WHISPER CHOICE WINGS",32,1],["WHISPER CHOICE ON XXL 6S",50,17],["WHISPER CHOICE ON XXL -6S",55,3],["WHISPER CHOICE ULTRA 6S",52,16],
        ["WHISPER CHOICE WINGS 6S",37,4],["WHISPER CHOICE XL 6S",42,19],["WHISPER CHOICE XL-6S",45,15],["WHISPER MAXI 7S",99,5],["WHISPER ON KOALA XXXL 4S",150,6],
        ["WHISPER SOFT XL + 15S",190,1],["WHISPER SOFT XL +6S",95,1],["WHISPER SOFT XL+ 6S",70,4],["WHISPER ULTRA ON XL NIGHT 7S",99,4],["WHISPER ULTRA XL +15S",190,1],
        ["WHISPER ULTRA XL 6S",65,9],["WHISPER ULTRA XL+ 7S",95,7],["WIPES SMART",99,6],["WYSOLONE 5MG-PREDNISOLONE-TAB 15",11.54,5],["WYSOLONE 10MG-PREDNISOLONE-TAB 15",20.29,12],
        ["XONIFT TABLET",121.14,4],["XYMTRIP TAB",165,6],["YOGRAJ GUGGULU",150,8],["YOUNIFLOSS",125,2],["ZANOCIN OZ (10 Pcs)",205,12],
        ["ZANOCIN-100MG SYRUP",155,1],["ZANOCIN-200MG TAB (10 pcs)",109,17.6],["ZAPIZ-0.5MG TAB",77.28,7.95],["ZEDEX-SF SYRUP",203,2],["ZEDOCEF CV 200 10TAB",350.61,9.2],
        ["ZENTEL 400MG TAB",8.67,10],["ZENTEL-400MG SUSP. (single dose pack)",19.11,1],["ZENTEL-SYRUP",20.38,1],["ZERODOL 100MG TAB (10 Pcs)",71.7,7.7],["ZERODOL MR (10 TAB)",128,8.7],
        ["ZERODOL SP TAB (10 PCS)",139.69,14.2],["ZERODOL TH-4 (10 PCS)",275,5],["ZERODOL TH-8MG TAB",412.2,3],["ZERODOL-P TAB (10 Pcs)",77,17],["ZERODOL-TH MAX 4 (10 Pcs)",229.75,1],
        ["ZEROSCAB BAR",190,2],["ZEROSCAB-LOTION 30ML",248.64,1],["ZEROSCAB-LOTION 100ML",236.88,1],["ZINCODERM CREAM",101.9,3],["ZINCONIA 50MG TAB (10 Pcs)",68.4,3],
        ["ZINCONIA SYP 100ML",140.4,1],["ZINCOVIT SF SYP",164.62,1],["ZINCOVIT DROP",118,5],["ZINCOVIT SYRUP",168.1,6],["ZINCOVIT TAB (15 PCS)",115,9.2],
        ["ZN-20 SYRUP",148,2],["ZOFER SYRUP",40.06,1],["ZYKT 75 GM",175.45,2],["ZYLORIC 100MG-ALLOPURINOL TAB",20.16,1],["ZYTEE GEL {oint}",119,2],
        ["ZZZQUIL 10S",199,1]
    ];

    const medicines = rawMedicines.map((row, idx) => ({
        id: idx + 1,
        name: row[0],
        mrp: Number(row[1]),
        stock: Number(row[2]),
        cleanName: row[0].toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
    }));

    let cart = [];

    function getMatchScore(med, qLower, words) {
        let score = 0;
        if (med.cleanName.startsWith(qLower)) {
            score += 1000;
        }
        const firstWord = med.cleanName.split(' ')[0] || '';
        if (words.length > 0 && firstWord.startsWith(words[0])) {
            score += 500;
        }
        if (words.length > 0 && firstWord === words[0]) {
            score += 300;
        }
        const idx = med.cleanName.indexOf(qLower);
        if (idx !== -1) {
            score += Math.max(0, 200 - idx);
        }
        words.forEach(w => {
            if (firstWord.startsWith(w)) score += 120;
            else if (med.cleanName.includes(w)) score += 40;
        });
        return score;
    }

    function onSearchInput() {
        const input = document.getElementById('searchInput');
        const q = input.value.trim();
        document.getElementById('clearBtn').style.display = q.length > 0 ? 'block' : 'none';

        if (!q) {
            document.getElementById('initialHint').classList.remove('hidden');
            document.getElementById('medicineList').innerHTML = '';
            return;
        }

        document.getElementById('initialHint').classList.add('hidden');
        const qLower = q.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        const words = qLower.split(' ').filter(Boolean);

        const matches = medicines
            .filter(med => words.every(w => med.cleanName.includes(w)))
            .sort((a, b) => {
                const diff = getMatchScore(b, qLower, words) - getMatchScore(a, qLower, words);
                return diff !== 0 ? diff : a.name.localeCompare(b.name);
            })
            .slice(0, 50);

        renderSearchResults(matches);
    }

    function clearSearch() {
        document.getElementById('searchInput').value = '';
        document.getElementById('clearBtn').style.display = 'none';
        document.getElementById('initialHint').classList.remove('hidden');
        document.getElementById('medicineList').innerHTML = '';
    }

    function renderSearchResults(list) {
        const box = document.getElementById('medicineList');
        if (!list.length) {
            box.innerHTML = \`<div class="med-card"><div>কোনো ঔষধ পোৱা নগ’ল। ওপৰৰ বক্সত নিজেই নাম আৰু Quantity লিখি যোগ কৰিব পাৰে।</div></div>\`;
            return;
        }

        let out = '';
        for (let i = 0; i < list.length; i++) {
            const med = list[i];
            const avail = med.stock > 0;
            const inCart = cart.find(c => c.id === med.id && !c.isCustom);

            let btnHtml = '';
            if (!avail) {
                btnHtml = \`<button class="btn-add" disabled>Out of Stock</button>\`;
            } else if (inCart) {
                btnHtml = \`
                    <div class="qty-box">
                        <button class="qty-btn" onclick="changeQty(\${med.id}, -1)">-</button>
                        <strong>\${inCart.qty}</strong>
                        <button class="qty-btn" onclick="changeQty(\${med.id}, 1)">+</button>
                    </div>
                \`;
            } else {
                btnHtml = \`<button class="btn-add" onclick="addMedicine(\${med.id})">+ Add</button>\`;
            }

            out += \`
                <div class="med-card">
                    <div>
                        <h4 class="med-title">\${med.name}</h4>
                        <div class="med-meta">
                            MRP: <strong>₹\${med.mrp.toFixed(2)}</strong>
                            \${avail ? '<span class="badge-avail">Available</span>' : '<span class="badge-out">Out of Stock</span>'}
                        </div>
                    </div>
                    \${btnHtml}
                </div>
            \`;
        }
        box.innerHTML = out;
    }

    function addMedicine(id) {
        const med = medicines.find(m => m.id === id);
        if (!med || med.stock <= 0) return;
        const existing = cart.find(c => c.id === id && !c.isCustom);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ id: med.id, name: med.name, mrp: med.mrp, qty: 1, isCustom: false });
        }
        updateBar();
        onSearchInput();
    }

    function changeQty(id, diff) {
        const idx = cart.findIndex(c => c.id === id && !c.isCustom);
        if (idx === -1) return;
        cart[idx].qty += diff;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        updateBar();
        onSearchInput();
        if (!document.getElementById('page-checkout').classList.contains('hidden')) {
            if (!cart.length) {
                backToSearch();
            } else {
                renderCheckoutItems();
            }
        }
    }

    function addCustomItem() {
        const nameEl = document.getElementById('customName');
        const qtyEl = document.getElementById('customQty');
        const name = nameEl.value.trim();
        const qty = qtyEl.value.trim() || "1 Unit";
        if (!name) {
            alert("অনুগ্ৰহ কৰি ঔষধৰ নাম লিখক।");
            return;
        }
        cart.push({ id: "CUST_" + Date.now(), name, mrp: 0, qty, isCustom: true });
        nameEl.value = '';
        qtyEl.value = '';
        renderCustom();
        updateBar();
    }

    function removeCustom(id) {
        cart = cart.filter(c => c.id !== id);
        renderCustom();
        updateBar();
        if (!document.getElementById('page-checkout').classList.contains('hidden')) {
            if (!cart.length) {
                backToSearch();
            } else {
                renderCheckoutItems();
            }
        }
    }

    function renderCustom() {
        const customs = cart.filter(c => c.isCustom);
        const el = document.getElementById('customList');
        if (!customs.length) { el.innerHTML = ''; return; }
        el.innerHTML = customs.map(c => \`
            <span style="display:inline-block;background:#fff;border:1px solid #b6d4fe;padding:4px 8px;border-radius:4px;margin:3px 4px 0 0;">
                \${c.name} (\${c.qty}) <b style="color:#d93025;cursor:pointer;margin-left:4px;" onclick="removeCustom('\${c.id}')">×</b>
            </span>
        \`).join('');
    }

    function updateBar() {
        const bar = document.getElementById('bottomBar');
        if (!cart.length) { bar.classList.add('hidden'); return; }
        bar.classList.remove('hidden');
        const count = cart.reduce((s, i) => s + (i.isCustom ? 1 : i.qty), 0);
        const total = cart.reduce((s, i) => s + (i.isCustom ? 0 : i.mrp * i.qty), 0);
        document.getElementById('cartCount').innerText = count;
        document.getElementById('cartTotal').innerText = total.toFixed(2);
    }

    function renderCheckoutItems() {
        const listEl = document.getElementById('checkoutItemsList');
        const count = cart.reduce((s, i) => s + (i.isCustom ? 1 : i.qty), 0);
        const total = cart.reduce((s, i) => s + (i.isCustom ? 0 : i.mrp * i.qty), 0);

        document.getElementById('chkItemCount').innerText = count;
        document.getElementById('chkTotal').innerText = total.toFixed(2);

        listEl.innerHTML = cart.map(item => {
            if (item.isCustom) {
                return \`
                    <div class="checkout-item-row">
                        <div>
                            <strong>\${item.name}</strong> <i>(Custom)</i><br>
                            <small style="color:#555;">Qty: \${item.qty} • Price: <i>On Confirm</i></small>
                        </div>
                        <button class="btn-remove-custom" onclick="removeCustom('\${item.id}')">Remove</button>
                    </div>
                \`;
            }
            const lineTotal = (item.mrp * item.qty).toFixed(2);
            return \`
                <div class="checkout-item-row">
                    <div>
                        <strong>\${item.name}</strong><br>
                        <small style="color:#555;">₹\${item.mrp.toFixed(2)} × \${item.qty} = <strong>₹\${lineTotal}</strong></small>
                    </div>
                    <div class="qty-box">
                        <button class="qty-btn" onclick="changeQty(\${item.id}, -1)">-</button>
                        <strong>\${item.qty}</strong>
                        <button class="qty-btn" onclick="changeQty(\${item.id}, 1)">+</button>
                    </div>
                </div>
            \`;
        }).join('');
    }

    function openCheckout() {
        if (!cart.length) return;
        renderCheckoutItems();
        document.getElementById('page-search').classList.add('hidden');
        document.getElementById('bottomBar').classList.add('hidden');
        document.getElementById('page-checkout').classList.remove('hidden');
    }

    function backToSearch() {
        document.getElementById('page-checkout').classList.add('hidden');
        document.getElementById('page-search').classList.remove('hidden');
        renderCustom();
        updateBar();
        if (document.getElementById('searchInput').value.trim()) {
            onSearchInput();
        }
    }

    async function submitOrder() {
        if (!cart.length) {
            alert("অনুগ্ৰহ কৰি অন্ততঃ এটা ঔষধ বাছনি কৰক।");
            backToSearch();
            return;
        }

        const name = document.getElementById('custName').value.trim();
        const phone = document.getElementById('custPhone').value.trim();
        let doctor = document.getElementById('docName').value.trim();

        if (!name || !phone) {
            alert("অনুগ্ৰহ কৰি Customer Name আৰু Phone Number দিয়ক।");
            return;
        }
        if (!doctor) doctor = "Self";

        const orderId = "MT" + Math.floor(100000 + Math.random() * 900000);
        const total = cart.reduce((s, i) => s + (i.isCustom ? 0 : i.mrp * i.qty), 0);

        const lines = cart.map((i, idx) =>
            i.isCustom
                ? \`\${idx + 1}. [Custom] \${i.name} — Qty: \${i.qty}\`
                : \`\${idx + 1}. \${i.name} × \${i.qty} — ₹\${(i.mrp * i.qty).toFixed(2)}\`
        ).join('\\n');

        const whatsappMessage =
            \`*নতুন অৰ্ডাৰ - MediTree Pharmacy*\\n\` +
            \`🚚 _Medicine Home Delivery Available_\\n\` +
            \`🆔 Order ID: \${orderId}\\n\` +
            \`👤 Customer: \${name}\\n\` +
            \`📞 Phone: \${phone}\\n\` +
            \`🩺 Doctor: \${doctor}\\n\\n\` +
            \`*Items:*\\n\${lines}\\n\\n\` +
            \`💰 *Listed Total: ₹\${total.toFixed(2)}*\`;

        const btn = document.getElementById('confirmBtn');
        btn.disabled = true;
        btn.innerText = "Sending Order...";

        try {
            const response = await fetch("/send-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    orderId,
                    customerName: name,
                    customerPhone: phone,
                    doctorName: doctor,
                    itemsText: lines,
                    total: total.toFixed(2),
                    message: whatsappMessage
                })
            });
            const data = await response.json();
            if (!response.ok || !data.success) {
                throw new Error(data.error || "Order failed");
            }
        } catch (err) {
            console.error("Order Send Error:", err);
            alert("WhatsApp মেছেজ পঠোৱাত সমস্যা হৈছে। ৩০–৫০ ছেকেণ্ড অপেক্ষা কৰি আকৌ চেষ্টা কৰক।");
            btn.disabled = false;
            btn.innerText = "Confirm Order";
            return;
        }

        document.getElementById('recId').innerText = orderId;
        document.getElementById('recDate').innerText = new Date().toLocaleString();
        document.getElementById('recName').innerText = name;
        document.getElementById('recPhone').innerText = phone;
        document.getElementById('recDoctor').innerText = doctor;
        document.getElementById('recTotal').innerText = total.toFixed(2);

        const tbody = document.getElementById('recBody');
        tbody.innerHTML = '';
        cart.forEach(i => {
            tbody.innerHTML += \`
                <tr>
                    <td>\${i.name}\${i.isCustom ? ' <i>(Custom)</i>' : ''}</td>
                    <td>\${i.qty}</td>
                    <td>\${i.isCustom ? '<i>On Confirm</i>' : '₹' + (i.mrp * i.qty).toFixed(2)}</td>
                </tr>
            \`;
        });

        document.getElementById('page-checkout').classList.add('hidden');
        document.getElementById('page-receipt').classList.remove('hidden');
    }

    function goToHome() {
        cart = [];
        document.getElementById('custName').value = '';
        document.getElementById('custPhone').value = '';
        document.getElementById('docName').value = '';
        document.getElementById('confirmBtn').disabled = false;
        document.getElementById('confirmBtn').innerText = "Confirm Order";
        clearSearch();
        renderCustom();
        updateBar();
        document.getElementById('page-receipt').classList.add('hidden');
        document.getElementById('page-checkout').classList.add('hidden');
        document.getElementById('page-search').classList.remove('hidden');
    }

    function downloadReceipt() {
        const btn = document.getElementById('downloadBtn');
        if (btn) btn.disabled = true;
        html2canvas(document.getElementById('receipt-area')).then(canvas => {
            const a = document.createElement('a');
            a.download = 'MediTree_Pharmacy_Receipt.png';
            a.href = canvas.toDataURL();
            a.click();
            if (btn) btn.disabled = false;
        }).catch(() => {
            if (btn) btn.disabled = false;
        });
    }
<\/script>
</body>
</html>`;

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

// ৱেবছাইটটো দেখুৱাবলৈ
app.get("/", (req, res) => {
  res.status(200).send(HTML_PAGE);
});

// WhatsApp-লৈ অৰ্ডাৰ মেছেজ পঠাবলৈ
app.post("/send-order", async (req, res) => {
  try {
    if (!ID_INSTANCE || !API_TOKEN_INSTANCE) {
      return res.status(500).json({
        success: false,
        error: "Missing ID_INSTANCE or API_TOKEN_INSTANCE in Render Environment Variables"
      });
    }

    const { orderId, customerName, customerPhone, doctorName, itemsText, total, message } = req.body;

    let rawPhone = String(PHARMACY_WHATSAPP || "").replace(/\D/g, "");
    if (rawPhone.length === 10) {
      rawPhone = "91" + rawPhone;
    }
    const chatId = PHARMACY_WHATSAPP && PHARMACY_WHATSAPP.includes("@c.us")
      ? PHARMACY_WHATSAPP
      : `${rawPhone}@c.us`;

    const finalMessage =
      message ||
      `*নতুন অৰ্ডাৰ - MediTree Pharmacy*\n` +
        `🚚 _Medicine Home Delivery Available_\n` +
        `🆔 Order ID: ${orderId || "N/A"}\n` +
        `👤 Customer: ${customerName || "N/A"}\n` +
        `📞 Phone: ${customerPhone || "N/A"}\n` +
        `🩺 Doctor: ${doctorName || "Self"}\n\n` +
        `*Items:*\n${itemsText || "N/A"}\n\n` +
        `💰 *Listed Total: ₹${total || "0.00"}*`;

    const cleanInstance = String(ID_INSTANCE).trim();
    const prefix = cleanInstance.slice(0, 4) || "7107";
    const apiUrl = `https://${prefix}.api.green-api.com/waInstance${cleanInstance}/sendMessage/${String(API_TOKEN_INSTANCE).trim()}`;

    const response = await axios.post(
      apiUrl,
      {
        chatId,
        message: finalMessage
      },
      {
        headers: { "Content-Type": "application/json" }
      }
    );

    return res.status(200).json({ success: true, data: response.data });
  } catch (err) {
    console.error("Green API Error:", err.response?.data || err.message);
    return res.status(500).json({
      success: false,
      error: err.response?.data || err.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`MediTree Pharmacy server running on port ${PORT}`);
});
