import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home, CreditCard, ArrowLeftRight, MessageCircle, Bell, TrendingUp,
  TrendingDown, Send, Eye, EyeOff, Lock, Unlock, X, Check, Shield,
  Download, LogOut, Menu, RefreshCw, AlertCircle, Globe, MapPin,
  Copy, CheckCircle, Languages
} from "lucide-react";

/* ── translations ─────────────────────────────────────────── */
const T = {
  de: {
    premium:"Girokonto Premium", greeting:"Guten Tag,",
    nav:["Übersicht","Meine Karte","Überweisung","Kundenservice"],
    staff:"Mitarbeiter-Zugang", signout:"Abmelden",
    balance:"Gesamtguthaben", income:"Einnahmen", expenses:"Ausgaben", savings:"Ersparnisse",
    recentTx:"Letzte Transaktionen", viewAll:"Alle anzeigen",
    myCard:"Meine Karte", cardDetails:"Kartendetails",
    cardType:"Kartenart", cardHolder:"Karteninhaber", cardNum:"Kartennummer",
    expires:"Gültig bis", status:"Status", active:"Aktiv", tapFlip:"Tippen zum Umdrehen",
    transfer:"Überweisung", available:"Verfügbar",
    sepa:"SEPA-Inland", intl:"Ausland",
    recipientLbl:"Empfänger *", ibanLbl:"IBAN *", ibanIntlLbl:"IBAN / Kontonummer *",
    bankLbl:"Bankname *", swiftLbl:"SWIFT / BIC *", countryLbl:"Land *",
    amountLbl:"Betrag (EUR) *", refLbl:"Verwendungszweck", optionalPh:"Optional",
    continueLbl:"Weiter zur Bestätigung", reviewTitle:"Details prüfen",
    rowAmt:"Betrag", rowRec:"Empfänger", rowIban:"IBAN / Konto", rowBank:"Bank",
    rowSwift:"SWIFT", rowCountry:"Land", rowType:"Art", rowRef:"Zweck",
    back:"Zurück", sendNow:"Jetzt senden", sending:"Wird gesendet…",
    newTransfer:"Neue Überweisung",
    successTitle:"Überweisung ausgeführt", successSub:"Beleg wurde heruntergeladen.",
    sepaLabel:"SEPA-Überweisung", intlLabel:"Auslandsüberweisung",
    errName:"Bitte Empfängername eingeben.", errIban:"Bitte IBAN / Kontonummer eingeben.",
    errAmt:"Bitte gültigen Betrag eingeben.", errFunds:"Deckung unzureichend.",
    errIntl:"Bitte alle Felder für Auslandsüberweisung ausfüllen.",
    support:"Kundenservice", online:"Online · 24/7", typeMsg:"Nachricht eingeben…",
    presets:["Karte verloren","Überweisung fehlgeschlagen","Konto gesperrt","Gebührenfrage"],
    botWelcome:"Willkommen bei Deutsche Bank. Wie kann ich Ihnen heute helfen?",
    staffTitle:"Mitarbeiter-Zugang", staffInternal:"Intern",
    staffLabel:"Sicherheitspin erforderlich", staffSub:"4-stelligen Mitarbeiterpin eingeben",
    unlock:"Entsperren", wrongPin:"Falscher PIN", granted:"Mitarbeiterzugang gewährt",
    nameField:"Kontoinhaber-Name", balField:"Kontostand (EUR)", replyField:"Chatbot-Antwort",
    replyHint:"Diese Antwort erhalten Kunden vom Bot.",
    cancel:"Abbrechen", save:"Speichern",
    rSuccess:"Überweisung erfolgreich", rNo:"Beleg-Nr.", rTx:"Transaktions-ID",
    rFrom:"Von Konto", rTo:"Empfänger", rAcc:"Konto / IBAN", rBank:"Bank",
    rSwift:"SWIFT/BIC", rCountry:"Land", rType:"Art", rRef:"Verwendungszweck",
    rStatus:"Status", rDone:"✓ Ausgeführt", close:"Schließen", download:"Herunterladen",
    toastPay:"Überweisung erfolgreich ausgeführt.", toastStaff:"Änderungen gespeichert.",
    switchLang:"Switch to English",
    waTooltip:"WhatsApp Kundenservice",
    waLine1:"Nicht erreichbar?",
    waLine2:"Schreiben Sie uns auf WhatsApp",
    waOnline:"Antwortet in der Regel innerhalb weniger Minuten",
    loginTitle:"Willkommen zurück",
    loginSub:"Melden Sie sich bei Ihrem Konto an",
    loginUser:"Benutzername",
    loginPass:"Passwort",
    loginBtn:"Anmelden",
    loginErr:"Ungültiger Benutzername oder falsches Passwort.",
    loginFooter:"Sicher verschlüsselt · Deutsche Bank AG",
    pinTitle:"Transaktions-PIN eingeben",
    pinSub:"Bitte geben Sie Ihren 6-stelligen Transaktions-PIN ein",
    pinConfirm:"Bestätigen",
    pinErr:"Falscher PIN. Bitte erneut versuchen.",
    pinCancel:"Abbrechen",
  },
  en: {
    premium:"Premium Current Account", greeting:"Good day,",
    nav:["Overview","My Card","Transfer","Customer Service"],
    staff:"Staff Access", signout:"Sign Out",
    balance:"Total Balance", income:"Income", expenses:"Expenses", savings:"Savings",
    recentTx:"Recent Transactions", viewAll:"View all",
    myCard:"My Card", cardDetails:"Card Details",
    cardType:"Card Type", cardHolder:"Card Holder", cardNum:"Card Number",
    expires:"Expires", status:"Status", active:"Active", tapFlip:"Tap to flip",
    transfer:"Transfer", available:"Available",
    sepa:"Local SEPA", intl:"International",
    recipientLbl:"Recipient *", ibanLbl:"IBAN *", ibanIntlLbl:"IBAN / Account No. *",
    bankLbl:"Bank Name *", swiftLbl:"SWIFT / BIC *", countryLbl:"Country *",
    amountLbl:"Amount (EUR) *", refLbl:"Reference / Note", optionalPh:"Optional",
    continueLbl:"Continue to Review", reviewTitle:"Review Details",
    rowAmt:"Amount", rowRec:"Recipient", rowIban:"IBAN / Account", rowBank:"Bank",
    rowSwift:"SWIFT", rowCountry:"Country", rowType:"Type", rowRef:"Reference",
    back:"Back", sendNow:"Send Now", sending:"Sending…",
    newTransfer:"New Transfer",
    successTitle:"Transfer Completed", successSub:"Your receipt has been downloaded.",
    sepaLabel:"SEPA Transfer", intlLabel:"International Wire",
    errName:"Please enter the recipient name.", errIban:"Please enter the IBAN / account number.",
    errAmt:"Please enter a valid amount.", errFunds:"Insufficient funds.",
    errIntl:"Please fill in all international transfer fields.",
    support:"Customer Service", online:"Online · 24/7", typeMsg:"Type a message…",
    presets:["Lost Card","Transfer Failed","Account Locked","Billing Question"],
    botWelcome:"Welcome to Deutsche Bank. How can I help you today?",
    staffTitle:"Staff Access", staffInternal:"Internal",
    staffLabel:"Security PIN Required", staffSub:"Enter your 4-digit staff PIN",
    unlock:"Unlock", wrongPin:"Incorrect PIN", granted:"Staff access granted",
    nameField:"Account Holder Name", balField:"Account Balance (EUR)", replyField:"Chatbot Agent Reply",
    replyHint:"This is the response customers receive from the bot.",
    cancel:"Cancel", save:"Save Changes",
    rSuccess:"Transfer Successful", rNo:"Receipt No.", rTx:"Transaction ID",
    rFrom:"From Account", rTo:"Recipient", rAcc:"Account / IBAN", rBank:"Bank",
    rSwift:"SWIFT/BIC", rCountry:"Country", rType:"Type", rRef:"Reference",
    rStatus:"Status", rDone:"✓ Completed", close:"Close", download:"Download",
    toastPay:"Transfer successfully completed.", toastStaff:"Changes saved.",
    switchLang:"Auf Deutsch wechseln",
    waTooltip:"WhatsApp Customer Service",
    waLine1:"Can't reach us?",
    waLine2:"Chat with us on WhatsApp",
    waOnline:"Usually replies within minutes",
    loginTitle:"Welcome back",
    loginSub:"Sign in to your account",
    loginUser:"Username",
    loginPass:"Password",
    loginBtn:"Sign In",
    loginErr:"Invalid username or password.",
    loginFooter:"Secure & Encrypted · Deutsche Bank AG",
    pinTitle:"Enter Transaction PIN",
    pinSub:"Please enter your 6-digit transaction PIN to authorise this transfer",
    pinConfirm:"Confirm",
    pinErr:"Incorrect PIN. Please try again.",
    pinCancel:"Cancel",
  }
};

/* ── helpers ──────────────────────────────────────────────── */
const fmt = n => new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"}).format(n);
const genId = p => p+Math.random().toString(36).substr(2,9).toUpperCase();
const todayStr = () => new Date().toLocaleDateString("de-DE",{day:"2-digit",month:"short",year:"numeric"});
const nowStr = () => new Date().toLocaleString("de-DE");

const INIT_TXN = [
  {id:genId("T"),name:{de:"Gehaltseingang",en:"Salary Deposit"},date:"12. Apr 2026",amount:4850,type:"credit",cat:{de:"Gehalt",en:"Salary"}},
  {id:genId("T"),name:{de:"REWE Supermarkt",en:"REWE Supermarket"},date:"11. Apr 2026",amount:-93.40,type:"debit",cat:{de:"Lebensmittel",en:"Groceries"}},
  {id:genId("T"),name:{de:"Amazon.de",en:"Amazon.de"},date:"10. Apr 2026",amount:-129.99,type:"debit",cat:{de:"Shopping",en:"Shopping"}},
  {id:genId("T"),name:{de:"Spotify Premium",en:"Spotify Premium"},date:"09. Apr 2026",amount:-9.99,type:"debit",cat:{de:"Unterhaltung",en:"Entertainment"}},
  {id:genId("T"),name:{de:"Freelance – Design",en:"Freelance – Design"},date:"07. Apr 2026",amount:750,type:"credit",cat:{de:"Honorar",en:"Freelance"}},
  {id:genId("T"),name:{de:"Deutsche Bahn",en:"Deutsche Bahn"},date:"05. Apr 2026",amount:-49.90,type:"debit",cat:{de:"Reise",en:"Travel"}},
  {id:genId("T"),name:{de:"Miete April",en:"April Rent"},date:"01. Apr 2026",amount:-1200,type:"debit",cat:{de:"Wohnen",en:"Housing"}},
];

/* ── Download receipt ───────────────────────────────────────── */
function downloadReceipt(r, lang) {
  const t = T[lang];
  const html = `<!DOCTYPE html><html lang="${lang}"><head><meta charset="UTF-8">
<title>${t.rNo} ${r.receiptId}</title>
<style>*{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Helvetica Neue',Arial,sans-serif;background:#1c2640;color:#d8e8ff;padding:48px 24px;}
.wrap{max-width:520px;margin:auto;background:#1e2d50;border:1px solid #2a4070;border-radius:16px;overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,.4);}
.head{background:linear-gradient(135deg,#003087,#0052CC);padding:32px;text-align:center;}
.icon{width:56px;height:56px;border-radius:50%;border:2px solid rgba(74,222,128,.5);background:rgba(74,222,128,.1);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;}
.head h1{font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#93c5fd;margin-bottom:8px;}
.amt{font-size:40px;font-weight:800;color:#fff;}.sub{font-size:12px;color:#93c5fd;margin-top:6px;}
.body{padding:28px 32px;}.row{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid #2a4070;}.row:last-child{border:none;}
.lbl{color:#6688aa;font-size:12px;}.val{color:#c8ddf8;font-size:12px;font-weight:600;text-align:right;}.mono{font-family:monospace;font-size:11px;}.green{color:#4ade80;}
.footer{background:#162035;padding:16px 32px;text-align:center;font-size:11px;color:#334466;border-top:1px solid #2a4070;}</style></head>
<body><div class="wrap">
  <div class="head">
    <div class="icon"><svg width="26" height="26" fill="none" stroke="#4ade80" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>
    <h1>Deutsche Bank · ${t.rSuccess}</h1>
    <div class="amt">${fmt(r.amount)}</div><div class="sub">${r.date}</div>
  </div>
  <div class="body">
    <div class="row"><span class="lbl">${t.rNo}</span><span class="val mono">${r.receiptId}</span></div>
    <div class="row"><span class="lbl">${t.rTx}</span><span class="val mono">${r.txId}</span></div>
    <div class="row"><span class="lbl">${t.rFrom}</span><span class="val mono">${r.fromAccount}</span></div>
    <div class="row"><span class="lbl">${t.rTo}</span><span class="val">${r.toName}</span></div>
    <div class="row"><span class="lbl">${t.rAcc}</span><span class="val mono">${r.accountNumber}</span></div>
    ${r.transferType==="international"?`
    <div class="row"><span class="lbl">${t.rBank}</span><span class="val">${r.bankName}</span></div>
    <div class="row"><span class="lbl">${t.rSwift}</span><span class="val mono">${r.swiftCode}</span></div>
    <div class="row"><span class="lbl">${t.rCountry}</span><span class="val">${r.country}</span></div>`:""}
    <div class="row"><span class="lbl">${t.rType}</span><span class="val">${r.transferType==="international"?t.intlLabel:t.sepaLabel}</span></div>
    <div class="row"><span class="lbl">${t.rRef}</span><span class="val">${r.reference||"–"}</span></div>
    <div class="row"><span class="lbl">${t.rStatus}</span><span class="val green">${t.rDone}</span></div>
  </div>
  <div class="footer">Deutsche Bank AG · Taunusanlage 12, 60325 Frankfurt am Main · BIC: DEUTDEDB</div>
</div></body></html>`;
  const blob=new Blob([html],{type:"text/html"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url; a.download=`DB_Receipt_${r.receiptId}.html`; a.click();
  URL.revokeObjectURL(url);
}

/* ── COLORS ─────────────────────────────────────────────────── */
const C = {
  bg:        "#14203a",
  sidebar:   "#0f1a2e",
  card:      "#1a2840",
  cardHover: "#1e2f4a",
  border:    "#243255",
  borderHi:  "#2e4070",
  blue:      "#0052CC",
  blueHi:    "#0063e5",
  textPri:   "#dce8ff",
  textSec:   "#7a9cc8",
  textDim:   "#3a5a80",
  inputBg:   "#162035",
};

/* ── INPUT FIELD ─────────────────────────────────────────────── */
function Field({label,value,onChange,placeholder,type="text",mono}) {
  const [focused,setFocused]=useState(false);
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[2px] font-semibold mb-1.5" style={{color:C.textDim}}>{label}</label>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
        className={`w-full rounded-xl px-4 py-3 text-sm outline-none transition-all placeholder-[#2d4060] ${mono?"font-mono":""}`}
        style={{background:C.inputBg,border:`1.5px solid ${focused?C.blue:C.border}`,color:C.textPri,
          boxShadow:focused?"0 0 0 3px rgba(0,82,204,.2)":"none"}}/>
    </div>
  );
}

/* ── RECEIPT MODAL ───────────────────────────────────────────── */
function ReceiptModal({r,onClose,lang}) {
  const t=T[lang];
  const [copied,setCopied]=useState(false);
  const copy=()=>{navigator.clipboard.writeText(r.txId);setCopied(true);setTimeout(()=>setCopied(false),2000);};
  const rows=[
    [t.rNo,r.receiptId,true],[t.rTx,r.txId,true,copy,copied],
    [t.rFrom,r.fromAccount,true],[t.rTo,r.toName],[t.rAcc,r.accountNumber,true],
    ...(r.transferType==="international"?[[t.rBank,r.bankName],[t.rSwift,r.swiftCode,true],[t.rCountry,r.country]]:[]),
    [t.rType,r.transferType==="international"?t.intlLabel:t.sepaLabel],
    [t.rRef,r.reference||"–"],[t.rStatus,t.rDone,false,null,false,true],
  ];
  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md"
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
      <motion.div className="w-full max-w-sm mx-4 rounded-2xl overflow-hidden shadow-2xl"
        style={{background:C.card,border:`1px solid ${C.borderHi}`}}
        initial={{scale:.88,y:32}} animate={{scale:1,y:0}} exit={{scale:.88,y:32}}
        onClick={e=>e.stopPropagation()}>
        <div className="relative px-6 py-6 text-center" style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>
          <button onClick={onClose} className="absolute top-3 right-3 text-white/40 hover:text-white transition-colors"><X size={16}/></button>
          <div className="w-14 h-14 rounded-full border-2 border-green-400/50 bg-green-400/10 flex items-center justify-center mx-auto mb-3">
            <CheckCircle size={26} className="text-green-400"/>
          </div>
          <p className="text-[11px] uppercase tracking-[3px] text-blue-200 mb-1">{t.rSuccess}</p>
          <p className="text-3xl font-bold text-white">{fmt(r.amount)}</p>
          <p className="text-blue-200 text-xs mt-1">{r.date}</p>
        </div>
        <div className="px-6 py-2">
          {rows.map(([lbl,val,mono,onCopy,wasCopied,green],i)=>(
            <div key={i} className="flex items-center justify-between py-2.5 border-b" style={{borderColor:C.border}}>
              <span className="text-xs" style={{color:C.textDim}}>{lbl}</span>
              <div className="flex items-center gap-1.5">
                <span className={`text-xs font-medium text-right ${mono?"font-mono":""} ${green?"text-green-400":""}`}
                  style={!green?{color:C.textSec}:{}}>{val}</span>
                {onCopy&&<button onClick={onCopy} style={{color:C.textDim}} className="hover:opacity-80 transition-opacity">
                  {wasCopied?<Check size={11} className="text-green-400"/>:<Copy size={11}/>}
                </button>}
              </div>
            </div>
          ))}
        </div>
        <div className="px-6 pb-6 pt-4 flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2"
            style={{border:`1px solid ${C.border}`,color:C.textDim,background:"transparent"}}>
            <X size={14}/>{t.close}
          </button>
          <button onClick={()=>downloadReceipt(r,lang)} className="flex-1 py-3 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 hover:opacity-90 transition-all"
            style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>
            <Download size={14}/>{t.download}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── VIRTUAL CARD ────────────────────────────────────────────── */
function VirtualCard({name,balance,visible,lang}) {
  const t=T[lang];
  const [flipped,setFlipped]=useState(false);
  return (
    <div style={{perspective:"1100px"}} className="w-full max-w-[340px]">
      <motion.div className="relative cursor-pointer" style={{transformStyle:"preserve-3d",height:"195px"}}
        animate={{rotateY:flipped?180:0}} transition={{duration:.65,type:"spring",stiffness:70,damping:14}}
        onClick={()=>setFlipped(f=>!f)}>
        {/* Front */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{backfaceVisibility:"hidden"}}>
          <div className="absolute inset-0" style={{background:"linear-gradient(135deg,#162035 0%,#1e3055 55%,#162840 100%)"}}/>
          <div className="absolute inset-0" style={{background:"radial-gradient(ellipse at 80% 5%,rgba(0,100,220,.5) 0%,transparent 60%)"}}/>
          <div className="absolute top-0 left-0 right-0 h-[3px]" style={{background:"linear-gradient(90deg,#003087,#0077ff,#003087)"}}/>
          <div className="relative h-full flex flex-col justify-between p-5 text-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] tracking-[3px] font-semibold uppercase" style={{color:"#5599ee"}}>Deutsche Bank</p>
                <p className="text-lg font-bold mt-0.5" style={{color:"#e8f0ff"}}>{visible?fmt(balance):"€ •••••"}</p>
              </div>
              <div className="w-9 h-9 rounded-full border flex items-center justify-center font-black text-xs" style={{background:"rgba(0,82,204,.35)",borderColor:"rgba(0,120,255,.4)",color:"#88bbff"}}>DB</div>
            </div>
            <div className="w-10 h-7 rounded" style={{background:"linear-gradient(135deg,rgba(255,210,80,.55),rgba(200,160,40,.35))",border:"1px solid rgba(255,200,60,.2)"}}/>
            <div>
              <p className="font-mono text-sm tracking-[3px]" style={{color:"#7aa0cc"}}>4929 •••• •••• 6183</p>
              <div className="flex justify-between items-end mt-2">
                <div>
                  <p className="text-[9px] uppercase tracking-widest" style={{color:"#3a5a80"}}>{t.cardHolder}</p>
                  <p className="text-xs font-semibold uppercase tracking-wide" style={{color:"#b8d0ee"}}>{name}</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] uppercase tracking-widest" style={{color:"#3a5a80"}}>{t.expires}</p>
                  <p className="text-xs font-semibold" style={{color:"#b8d0ee"}}>09/30</p>
                </div>
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full opacity-80" style={{background:"#c00"}}/>
                  <div className="w-7 h-7 rounded-full opacity-80" style={{background:"#f60"}}/>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Back */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{backfaceVisibility:"hidden",transform:"rotateY(180deg)"}}>
          <div className="absolute inset-0" style={{background:"#162035"}}/>
          <div className="absolute top-0 left-0 right-0 h-[3px]" style={{background:"linear-gradient(90deg,#003087,#0077ff,#003087)"}}/>
          <div className="relative h-full flex flex-col justify-center">
            <div className="h-10 w-full mb-5" style={{background:"#0f1a2e"}}/>
            <div className="px-5">
              <div className="h-9 rounded flex items-center justify-end px-3" style={{background:"linear-gradient(90deg,#1a2840,#1e3050)"}}>
                <span className="font-mono text-sm" style={{color:"#4a6a8a"}}>CVV: •••</span>
              </div>
              <p className="text-center text-[10px] tracking-widest uppercase mt-3" style={{color:"#2a4060"}}>{t.tapFlip}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ── LOGIN SCREEN ────────────────────────────────────────────── */
function LoginScreen({ onLogin, lang }) {
  const t = T[lang];
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = () => {
    if (!username || !password) { setErr(t.loginErr); return; }
    setLoading(true);
    setTimeout(() => {
      if (username === "Francis150522" && password === "Leonard5683") {
        onLogin();
      } else {
        setErr(t.loginErr);
        setLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "linear-gradient(135deg,#0a1020 0%,#0d1830 50%,#0a1020 100%)", fontFamily: "'Outfit',sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Roboto+Mono:wght@400;500&display=swap');`}</style>

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div style={{ position:"absolute", top:"-20%", right:"-10%", width:"500px", height:"500px", borderRadius:"50%", background:"radial-gradient(circle,rgba(0,82,204,.18) 0%,transparent 70%)" }}/>
        <div style={{ position:"absolute", bottom:"-20%", left:"-10%", width:"400px", height:"400px", borderRadius:"50%", background:"radial-gradient(circle,rgba(0,60,150,.12) 0%,transparent 70%)" }}/>
      </div>

      <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
        className="w-full max-w-sm relative">

        {/* Card */}
        <div className="rounded-3xl overflow-hidden shadow-2xl" style={{ background:"#131e35", border:"1px solid #1e2e50" }}>

          {/* Header stripe */}
          <div className="h-1" style={{ background:"linear-gradient(90deg,#003087,#0077ff,#003087)" }}/>

          {/* Logo area */}
          <div className="px-8 pt-8 pb-6 text-center border-b" style={{ borderColor:"#1a2840" }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-xl mx-auto mb-4"
              style={{ background:"linear-gradient(135deg,#003087,#0052CC)", boxShadow:"0 8px 24px rgba(0,82,204,.4)" }}>
              DB
            </div>
            <p className="font-bold text-lg" style={{ color:"#dce8ff" }}>Deutsche Bank</p>
            <p className="text-[11px] tracking-[3px] uppercase mt-0.5" style={{ color:"#2a4a70" }}>OnlineBanking</p>
          </div>

          {/* Form */}
          <div className="px-8 py-7 space-y-4">
            <div className="text-center mb-5">
              <p className="font-bold text-base" style={{ color:"#dce8ff" }}>{t.loginTitle}</p>
              <p className="text-xs mt-1" style={{ color:"#3a5a80" }}>{t.loginSub}</p>
            </div>

            {/* Username */}
            <LoginField label={t.loginUser} value={username} onChange={setUsername} placeholder="e.g. Francis150522" />

            {/* Password */}
            <div>
              <label className="block text-[10px] uppercase tracking-[2px] font-semibold mb-1.5" style={{ color:"#3a5a80" }}>{t.loginPass}</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handle()}
                  placeholder="••••••••••"
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all pr-11"
                  style={{ background:"#0f1928", border:"1.5px solid #1e2e50", color:"#dce8ff" }}
                  onFocus={e => { e.target.style.borderColor="#0052CC"; e.target.style.boxShadow="0 0 0 3px rgba(0,82,204,.2)"; }}
                  onBlur={e => { e.target.style.borderColor="#1e2e50"; e.target.style.boxShadow="none"; }}
                />
                <button type="button" onClick={() => setShowPass(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-80"
                  style={{ color:"#3a5a80" }}>
                  {showPass ? <EyeOff size={15}/> : <Eye size={15}/>}
                </button>
              </div>
            </div>

            {/* Error */}
            <AnimatePresence>
              {err && (
                <motion.div initial={{ opacity:0, y:-6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                  className="flex items-center gap-2 rounded-xl px-3.5 py-2.5"
                  style={{ background:"rgba(220,60,40,.12)", border:"1px solid rgba(220,60,40,.25)" }}>
                  <AlertCircle size={13} className="text-red-400 flex-shrink-0"/>
                  <p className="text-red-400 text-xs">{err}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <button onClick={handle} disabled={loading}
              className="w-full py-3.5 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-70 mt-2"
              style={{ background:"linear-gradient(135deg,#003087,#0052CC)", boxShadow:"0 6px 20px rgba(0,82,204,.3)" }}>
              {loading
                ? <><motion.div animate={{ rotate:360 }} transition={{ duration:.8, repeat:Infinity, ease:"linear" }}><RefreshCw size={15}/></motion.div> Signing in…</>
                : <><Lock size={14}/> {t.loginBtn}</>
              }
            </button>
          </div>

          {/* Footer */}
          <div className="px-8 pb-7 text-center">
            <p className="text-[10px] flex items-center justify-center gap-1.5" style={{ color:"#1e3050" }}>
              <Shield size={10}/> {t.loginFooter}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function LoginField({ label, value, onChange, placeholder }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[2px] font-semibold mb-1.5" style={{ color:"#3a5a80" }}>{label}</label>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all"
        style={{ background:"#0f1928", border:`1.5px solid ${focused?"#0052CC":"#1e2e50"}`, color:"#dce8ff",
          boxShadow: focused?"0 0 0 3px rgba(0,82,204,.2)":"none" }}/>
    </div>
  );
}

/* ── PIN MODAL ───────────────────────────────────────────────── */
function PinModal({ onConfirm, onCancel, lang }) {
  const t = T[lang];
  const [pin, setPin] = useState("");
  const [err, setErr] = useState(false);
  const [shake, setShake] = useState(false);

  const confirm = () => {
    if (pin === "150522") {
      onConfirm();
    } else {
      setErr(true);
      setShake(true);
      setPin("");
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md"
      initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
      <motion.div
        className="w-full max-w-xs mx-4 rounded-2xl overflow-hidden shadow-2xl"
        style={{ background:C.card, border:`1px solid ${C.borderHi}` }}
        initial={{ scale:.88, y:24 }} animate={{ scale:1, y:0 }} exit={{ scale:.88, y:24 }}>

        {/* Header */}
        <div className="px-6 py-5 text-center border-b" style={{ borderColor:C.border, background:C.sidebar }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3"
            style={{ background:"rgba(0,82,204,.15)", border:`1px solid rgba(0,82,204,.3)` }}>
            <Shield size={20} style={{ color:"#5599ff" }}/>
          </div>
          <p className="font-bold text-sm" style={{ color:C.textPri }}>{t.pinTitle}</p>
          <p className="text-xs mt-1 leading-relaxed" style={{ color:C.textDim }}>{t.pinSub}</p>
        </div>

        <div className="px-6 py-6 space-y-5">
          {/* PIN dots display */}
          <motion.div className="flex gap-2.5 justify-center"
            animate={shake ? { x:[-6,6,-6,6,-4,4,0] } : {}} transition={{ duration:.4 }}>
            {Array.from({ length:6 }).map((_, i) => (
              <div key={i} className="w-10 h-10 rounded-xl border flex items-center justify-center text-lg font-bold transition-all"
                style={{
                  background: C.inputBg,
                  borderColor: pin[i] ? "#0052CC" : C.border,
                  color: "#dce8ff",
                  boxShadow: pin[i] ? "0 0 0 2px rgba(0,82,204,.25)" : "none"
                }}>
                {pin[i] ? "•" : ""}
              </div>
            ))}
          </motion.div>

          {/* Error */}
          <AnimatePresence>
            {err && (
              <motion.p initial={{ opacity:0, y:-4 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                className="text-center text-xs flex items-center justify-center gap-1.5"
                style={{ color:"#f87171" }}>
                <AlertCircle size={12}/> {t.pinErr}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Numpad */}
          <div className="grid grid-cols-3 gap-2">
            {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((n, i) => (
              <button key={i}
                onClick={() => {
                  setErr(false);
                  if (n === "⌫") setPin(p => p.slice(0,-1));
                  else if (n !== "" && pin.length < 6) setPin(p => p + n);
                }}
                className={`py-3.5 rounded-xl text-base font-semibold transition-all ${n === "" ? "invisible" : ""}`}
                style={n !== "" ? { background:C.inputBg, border:`1px solid ${C.border}`, color:C.textPri } : {}}
                onMouseEnter={e => n !== "" && (e.currentTarget.style.borderColor="#0052CC")}
                onMouseLeave={e => n !== "" && (e.currentTarget.style.borderColor=C.border)}>
                {n}
              </button>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-1">
            <button onClick={onCancel} className="flex-1 py-3 rounded-xl text-sm font-medium transition-all"
              style={{ border:`1px solid ${C.border}`, color:C.textDim, background:"transparent" }}>
              {t.pinCancel}
            </button>
            <button onClick={confirm} disabled={pin.length < 6}
              className="flex-1 py-3 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-40"
              style={{ background:"linear-gradient(135deg,#003087,#0052CC)" }}>
              <Check size={14}/> {t.pinConfirm}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── TRANSFER FORM ───────────────────────────────────────────── */
function TransferForm({balance,onPayment,lang}) {
  const t=T[lang];
  const [type,setType]=useState("local");
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({toName:"",accountNumber:"",bankName:"",swiftCode:"",country:"",amount:"",reference:""});
  const [err,setErr]=useState("");
  const [loading,setLoading]=useState(false);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const amt=parseFloat(form.amount)||0;

  const validate=()=>{
    if(!form.toName.trim()) return t.errName;
    if(!form.accountNumber.trim()) return t.errIban;
    if(!form.amount||amt<=0) return t.errAmt;
    if(amt>balance) return t.errFunds;
    if(type==="international"&&(!form.bankName||!form.swiftCode||!form.country)) return t.errIntl;
    return "";
  };

  const toConfirm=()=>{const e=validate();if(e){setErr(e);return;}setErr("");setStep(2);};
  const [showPin, setShowPin] = useState(false);
  const send=()=>{setLoading(true);setTimeout(()=>{setLoading(false);setStep(3);onPayment({...form,amount:amt,transferType:type});},1800);};
  const reset=()=>{setStep(1);setForm({toName:"",accountNumber:"",bankName:"",swiftCode:"",country:"",amount:"",reference:""});};

  if(step===3) return (
    <motion.div initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}}
      className="flex flex-col items-center justify-center py-10 text-center gap-4">
      <div className="w-16 h-16 rounded-full border-2 border-green-400/50 bg-green-400/10 flex items-center justify-center">
        <CheckCircle size={30} className="text-green-400"/>
      </div>
      <div>
        <p className="font-bold text-lg" style={{color:C.textPri}}>{t.successTitle}</p>
        <p className="text-sm mt-1" style={{color:C.textSec}}>{fmt(amt)} → {form.toName}</p>
      </div>
      <p className="text-xs" style={{color:C.textDim}}>{t.successSub}</p>
      <button onClick={reset} className="mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white border transition-all hover:opacity-80"
        style={{borderColor:C.border,background:"transparent",color:C.textSec}}>{t.newTransfer}</button>
    </motion.div>
  );

  return (
    <div className="space-y-5">
      {/* toggle */}
      <div className="flex rounded-xl overflow-hidden border text-xs font-semibold uppercase tracking-wider" style={{borderColor:C.border}}>
        {[["local",<MapPin size={12}/>,t.sepa],["international",<Globe size={12}/>,t.intl]].map(([tp,icon,lbl])=>(
          <button key={tp} onClick={()=>{setType(tp);setStep(1);}} className="flex-1 py-3 flex items-center justify-center gap-2 transition-all"
            style={type===tp?{background:"linear-gradient(135deg,#003087,#0052CC)",color:"#fff"}:{background:C.inputBg,color:C.textDim}}>
            {icon}{lbl}
          </button>
        ))}
      </div>

      {step===1 && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-4">
          <Field label={t.recipientLbl} value={form.toName} onChange={v=>set("toName",v)} placeholder="e.g. Maria Schmidt"/>
          <Field label={type==="international"?t.ibanIntlLbl:t.ibanLbl} value={form.accountNumber} onChange={v=>set("accountNumber",v)} placeholder="DE89 3704 0044 0532 0130 00" mono/>
          {type==="international"&&<>
            <Field label={t.bankLbl} value={form.bankName} onChange={v=>set("bankName",v)} placeholder="e.g. BNP Paribas"/>
            <div className="grid grid-cols-2 gap-3">
              <Field label={t.swiftLbl} value={form.swiftCode} onChange={v=>set("swiftCode",v)} placeholder="BNPAFRPP" mono/>
              <Field label={t.countryLbl} value={form.country} onChange={v=>set("country",v)} placeholder="e.g. France"/>
            </div>
          </>}
          <Field label={t.amountLbl} value={form.amount} onChange={v=>set("amount",v)} placeholder="0.00" type="number"/>
          <Field label={t.refLbl} value={form.reference} onChange={v=>set("reference",v)} placeholder={t.optionalPh}/>
          {err&&<div className="flex items-center gap-2 rounded-xl px-4 py-3"
            style={{background:"rgba(220,60,40,.12)",border:"1px solid rgba(220,60,40,.25)"}}>
            <AlertCircle size={14} className="text-red-400 flex-shrink-0"/>
            <p className="text-red-400 text-xs">{err}</p>
          </div>}
          <button onClick={toConfirm} className="w-full py-3.5 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all hover:opacity-90"
            style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>
            <Send size={15}/>{t.continueLbl}
          </button>
        </motion.div>
      )}

      {step===2 && (
        <motion.div initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} className="space-y-4">
          <div className="rounded-xl border overflow-hidden" style={{background:C.inputBg,borderColor:C.border}}>
            <div className="px-4 py-3 border-b" style={{borderColor:C.border}}>
              <p className="text-[11px] uppercase tracking-[2px] font-semibold" style={{color:C.textDim}}>{t.reviewTitle}</p>
            </div>
            {[
              [t.rowAmt,<span className="font-bold text-base" style={{color:C.textPri}}>{fmt(amt)}</span>],
              [t.rowRec,form.toName],[t.rowIban,<span className="font-mono text-xs">{form.accountNumber}</span>],
              ...(type==="international"?[[t.rowBank,form.bankName],[t.rowSwift,<span className="font-mono text-xs">{form.swiftCode}</span>],[t.rowCountry,form.country]]:[]),
              [t.rowType,type==="international"?t.intlLabel:t.sepaLabel],
              [t.rowRef,form.reference||"–"],
            ].map(([lbl,val],i)=>(
              <div key={i} className="flex items-center justify-between px-4 py-3 border-b" style={{borderColor:C.border}}>
                <span className="text-xs" style={{color:C.textDim}}>{lbl}</span>
                <span className="text-xs font-medium text-right" style={{color:C.textSec}}>{val}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={()=>setStep(1)} className="flex-1 py-3 rounded-xl text-sm font-medium transition-all"
              style={{border:`1px solid ${C.border}`,color:C.textDim,background:"transparent"}}>{t.back}</button>
            <button onClick={()=>setShowPin(true)} disabled={loading} className="flex-1 py-3 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-70"
              style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>
              {loading?<><motion.div animate={{rotate:360}} transition={{duration:.8,repeat:Infinity,ease:"linear"}}><RefreshCw size={15}/></motion.div>{t.sending}</>:<><Send size={15}/>{t.sendNow}</>}
            </button>
          </div>

          {/* PIN modal overlay */}
          <AnimatePresence>
            {showPin && (
              <PinModal
                lang={lang}
                onConfirm={() => { setShowPin(false); send(); }}
                onCancel={() => setShowPin(false)}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

/* ── CHATBOT ─────────────────────────────────────────────────── */
function Chatbot({agentReply,lang}) {
  const t=T[lang];
  const [msgs,setMsgs]=useState([{from:"bot",text:t.botWelcome}]);
  const [input,setInput]=useState("");
  const bottomRef=useRef(null);
  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[msgs]);
  useEffect(()=>{setMsgs([{from:"bot",text:t.botWelcome}]);},[lang]);
  const send=text=>{
    if(!text.trim()) return;
    setMsgs(m=>[...m,{from:"user",text},{from:"bot",text:agentReply}]);
    setInput("");
  };
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-3 pb-2 pr-1">
        <AnimatePresence initial={false}>
          {msgs.map((m,i)=>(
            <motion.div key={i} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className={`flex ${m.from==="user"?"justify-end":"justify-start"}`}>
              {m.from==="bot"&&<div className="w-7 h-7 rounded-full flex items-center justify-center mr-2 mt-1 flex-shrink-0 text-[10px] font-black text-white"
                style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>DB</div>}
              <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${m.from==="user"?"text-white rounded-br-sm":"rounded-bl-sm"}`}
                style={m.from==="user"?{background:"linear-gradient(135deg,#003087,#0052CC)"}:{background:C.inputBg,border:`1px solid ${C.border}`,color:C.textSec}}>
                {m.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={bottomRef}/>
      </div>
      <div className="flex flex-wrap gap-2 mt-3 mb-3">
        {t.presets.map(q=>(
          <button key={q} onClick={()=>send(q)} className="px-3 py-1.5 text-xs rounded-full transition-all"
            style={{background:C.inputBg,border:`1px solid ${C.border}`,color:C.textDim}}
            onMouseEnter={e=>{e.target.style.borderColor=C.blue;e.target.style.color=C.textSec;}}
            onMouseLeave={e=>{e.target.style.borderColor=C.border;e.target.style.color=C.textDim;}}>
            {q}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <input className="flex-1 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
          style={{background:C.inputBg,border:`1.5px solid ${C.border}`,color:C.textPri}}
          placeholder={t.typeMsg} value={input}
          onChange={e=>setInput(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&send(input)}
          onFocus={e=>{e.target.style.borderColor=C.blue;e.target.style.boxShadow="0 0 0 3px rgba(0,82,204,.18)";}}
          onBlur={e=>{e.target.style.borderColor=C.border;e.target.style.boxShadow="none";}}/>
        <button onClick={()=>send(input)} className="rounded-xl px-4 flex items-center justify-center hover:opacity-90 transition-all"
          style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>
          <Send size={16} className="text-white"/>
        </button>
      </div>
    </div>
  );
}

/* ── STAFF PANEL ─────────────────────────────────────────────── */
function StaffPanel({accountName,balance,agentReply,onSave,onClose,lang}) {
  const t=T[lang];
  const [locked,setLocked]=useState(true);
  const [pin,setPin]=useState("");
  const [pinErr,setPinErr]=useState(false);
  const [lName,setLName]=useState(accountName);
  const [lBal,setLBal]=useState(String(balance));
  const [lReply,setLReply]=useState(agentReply);
  const unlock=()=>{if(pin==="5683"){setLocked(false);setPinErr(false);}else{setPinErr(true);setPin("");}};
  const save=()=>{onSave({name:lName,balance:parseFloat(lBal)||balance,reply:lReply});onClose();};
  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md"
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <motion.div className="w-full max-w-md mx-4 rounded-2xl overflow-hidden shadow-2xl"
        style={{background:C.card,border:`1px solid ${C.borderHi}`}}
        initial={{scale:.9,y:28}} animate={{scale:1,y:0}} exit={{scale:.9,y:28}}>
        <div className="px-6 py-4 flex items-center justify-between border-b" style={{borderColor:C.border,background:C.sidebar}}>
          <div className="flex items-center gap-2">
            <Shield size={15} className="text-[#5599ff]"/>
            <span className="font-bold text-sm tracking-wide" style={{color:C.textPri}}>{t.staffTitle}</span>
            <span className="text-[10px] uppercase tracking-widest ml-1" style={{color:C.textDim}}>{t.staffInternal}</span>
          </div>
          <button onClick={onClose} style={{color:C.textDim}} className="hover:opacity-80 transition-opacity"><X size={16}/></button>
        </div>
        {locked?(
          <div className="p-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl border flex items-center justify-center mx-auto" style={{background:C.inputBg,borderColor:C.border}}>
              <Lock size={22} className="text-[#5599ff]"/>
            </div>
            <div>
              <p className="font-semibold" style={{color:C.textPri}}>{t.staffLabel}</p>
              <p className="text-xs mt-1" style={{color:C.textDim}}>{t.staffSub}</p>
            </div>
            <div className="flex gap-3 justify-center">
              {[0,1,2,3].map(i=>(
                <div key={i} className="w-12 h-12 rounded-xl border flex items-center justify-center text-2xl font-bold text-white transition-all"
                  style={{background:C.inputBg,borderColor:pin[i]?C.blue:C.border}}>
                  {pin[i]?"•":""}
                </div>
              ))}
            </div>
            {pinErr&&<motion.p initial={{x:-4}} animate={{x:[0,-4,4,-4,4,0]}} className="text-red-400 text-xs flex items-center justify-center gap-1">
              <AlertCircle size={11}/>{t.wrongPin}
            </motion.p>}
            <div className="grid grid-cols-3 gap-2.5 max-w-[210px] mx-auto">
              {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((n,i)=>(
                <button key={i} onClick={()=>{if(n==="⌫")setPin(p=>p.slice(0,-1));else if(n!==""&&pin.length<4)setPin(p=>p+n);}}
                  className={`py-3.5 rounded-xl text-base font-semibold transition-all ${n===""?"invisible":""}`}
                  style={n!==""?{background:C.inputBg,border:`1px solid ${C.border}`,color:C.textPri}:{}}
                  onMouseEnter={e=>n!==""&&(e.target.style.borderColor=C.blue)}
                  onMouseLeave={e=>n!==""&&(e.target.style.borderColor=C.border)}>
                  {n}
                </button>
              ))}
            </div>
            <button onClick={unlock} className="w-full py-3 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 hover:opacity-90 transition-all"
              style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>
              <Unlock size={14}/>{t.unlock}
            </button>
          </div>
        ):(
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-2 text-green-400 text-xs rounded-xl px-3 py-2"
              style={{background:"rgba(74,222,128,.08)",border:"1px solid rgba(74,222,128,.2)"}}>
              <Unlock size={12}/>{t.granted}
            </div>
            {[[t.nameField,lName,setLName,"text"],[t.balField,lBal,setLBal,"number"]].map(([lbl,val,setter,tp])=>(
              <div key={lbl}>
                <label className="block text-[10px] uppercase tracking-[2px] font-semibold mb-1.5" style={{color:C.textDim}}>{lbl}</label>
                <input type={tp} value={val} onChange={e=>setter(e.target.value)}
                  className="w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                  style={{background:C.inputBg,border:`1.5px solid ${C.border}`,color:C.textPri}}
                  onFocus={e=>{e.target.style.borderColor=C.blue;e.target.style.boxShadow="0 0 0 3px rgba(0,82,204,.2)";}}
                  onBlur={e=>{e.target.style.borderColor=C.border;e.target.style.boxShadow="none";}}/>
              </div>
            ))}
            <div>
              <label className="block text-[10px] uppercase tracking-[2px] font-semibold mb-1.5" style={{color:C.textDim}}>{t.replyField}</label>
              <textarea rows={3} value={lReply} onChange={e=>setLReply(e.target.value)}
                className="w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-all resize-none"
                style={{background:C.inputBg,border:`1.5px solid ${C.border}`,color:C.textPri}}
                onFocus={e=>{e.target.style.borderColor=C.blue;e.target.style.boxShadow="0 0 0 3px rgba(0,82,204,.2)";}}
                onBlur={e=>{e.target.style.borderColor=C.border;e.target.style.boxShadow="none";}}/>
              <p className="text-[10px] mt-1.5" style={{color:C.textDim}}>{t.replyHint}</p>
            </div>
            <div className="flex gap-3 pt-1">
              <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-medium transition-all"
                style={{border:`1px solid ${C.border}`,color:C.textDim,background:"transparent"}}>{t.cancel}</button>
              <button onClick={save} className="flex-1 py-3 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 hover:opacity-90 transition-all"
                style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>
                <Check size={14}/>{t.save}
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ── MAIN APP ────────────────────────────────────────────────── */
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [lang,setLang]=useState("de");
  const [tab,setTab]=useState("dashboard");
  const [accountName,setAccountName]=useState("Alexandra Bauer");
  const [balance,setBalance]=useState(28450.62);
  const [txns,setTxns]=useState(INIT_TXN);
  const [agentReply,setAgentReply]=useState("Vielen Dank für Ihre Anfrage. Unser Team meldet sich innerhalb von 24 Stunden. Dringend: 0800 803 6000.");
  const [showStaff,setShowStaff]=useState(false);
  const [receipt,setReceipt]=useState(null);
  const [balVis,setBalVis]=useState(true);
  const [sidebar,setSidebar]=useState(true);
  const [toast,setToast]=useState(null);
  const t=T[lang];

  // Show login screen until authenticated
  if (!loggedIn) return (
    <>
      <LoginScreen onLogin={() => setLoggedIn(true)} lang={lang} />
      {/* Language toggle even on login */}
      <button onClick={() => setLang(l => l === "de" ? "en" : "de")}
        className="fixed top-4 right-4 z-50 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
        style={{ background:"rgba(0,82,204,.2)", border:"1px solid rgba(0,82,204,.35)", color:"#5599ff", fontFamily:"'Outfit',sans-serif" }}>
        <Globe size={11}/>{lang === "de" ? "EN" : "DE"}
      </button>
    </>
  );

  const showToast=msg=>{setToast(msg);setTimeout(()=>setToast(null),3500);};

  const handlePayment=data=>{
    const tx={
      id:genId("T"),
      name:{de:`Überweisung an ${data.toName}`,en:`Transfer to ${data.toName}`},
      date:todayStr(),amount:-data.amount,type:"debit",
      cat:{de:data.transferType==="international"?"Auslandsüberweisung":"SEPA-Überweisung",
           en:data.transferType==="international"?"International Wire":"SEPA Transfer"}
    };
    setBalance(b=>parseFloat((b-data.amount).toFixed(2)));
    setTxns(prev=>[tx,...prev]);
    const r={receiptId:genId("RCP"),txId:tx.id,date:nowStr(),fromAccount:"DE89 3704 0044 •••• •••• 83",...data};
    setReceipt(r);
    downloadReceipt(r,lang);
    showToast(t.toastPay);
  };

  const handleStaffSave=({name,balance:b,reply})=>{
    setAccountName(name);setBalance(b);setAgentReply(reply);
    showToast(t.toastStaff);
  };

  const navIds=["dashboard","cards","transfer","support"];
  const NavIcons=[Home,CreditCard,ArrowLeftRight,MessageCircle];

  return (
    <div className="flex h-screen overflow-hidden" style={{background:C.bg,fontFamily:"'Outfit',sans-serif"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Roboto+Mono:wght@400;500&display=swap');
      .font-mono{font-family:'Roboto Mono',monospace!important;}
      ::-webkit-scrollbar{width:5px;} ::-webkit-scrollbar-track{background:${C.bg};} ::-webkit-scrollbar-thumb{background:${C.border};border-radius:3px;}
      `}</style>

      {/* ── Sidebar ── */}
      <AnimatePresence>
        {sidebar&&(
          <motion.aside initial={{x:-240}} animate={{x:0}} exit={{x:-240}} transition={{type:"spring",stiffness:130,damping:22}}
            className="w-56 fixed h-full z-30 flex flex-col border-r" style={{background:C.sidebar,borderColor:C.border}}>
            {/* Logo */}
            <div className="px-5 py-5 border-b" style={{borderColor:C.border}}>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-sm" style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>DB</div>
                <div>
                  <p className="font-bold text-sm leading-none" style={{color:C.textPri}}>Deutsche Bank</p>
                  <p className="text-[10px] tracking-widest uppercase mt-0.5" style={{color:C.textDim}}>OnlineBanking</p>
                </div>
              </div>
            </div>
            {/* User */}
            <div className="px-4 py-3.5 border-b" style={{borderColor:C.border}}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0" style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>
                  {accountName.split(" ").map(n=>n[0]).join("").slice(0,2)}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-semibold truncate" style={{color:C.textPri}}>{accountName}</p>
                  <p className="text-[10px]" style={{color:C.textDim}}>{t.premium}</p>
                </div>
              </div>
            </div>
            {/* Nav */}
            <nav className="flex-1 px-2.5 py-3 space-y-0.5">
              {navIds.map((id,i)=>{
                const Icon=NavIcons[i];
                const active=tab===id;
                return (
                  <button key={id} onClick={()=>setTab(id)}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all"
                    style={active?{background:"linear-gradient(135deg,#0d1e40,#0f2a5a)",color:"#99c0ff",border:`1px solid rgba(0,82,204,.3)`}:{color:C.textDim,border:"1px solid transparent"}}
                    onMouseEnter={e=>{if(!active){e.currentTarget.style.color=C.textSec;e.currentTarget.style.background="rgba(255,255,255,.03)";}}}
                    onMouseLeave={e=>{if(!active){e.currentTarget.style.color=C.textDim;e.currentTarget.style.background="transparent";}}}>
                    <Icon size={15} style={{color:active?"#5599ff":C.textDim}}/>
                    {t.nav[i]}
                  </button>
                );
              })}
            </nav>
            {/* Language switcher */}
            <div className="px-3 py-3 border-t" style={{borderColor:C.border}}>
              <button onClick={()=>setLang(l=>l==="de"?"en":"de")}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all"
                style={{background:"rgba(0,82,204,.12)",border:`1px solid rgba(0,82,204,.25)`,color:"#7ab0ee"}}
                onMouseEnter={e=>{e.currentTarget.style.background="rgba(0,82,204,.2)";e.currentTarget.style.color="#a0c8ff";}}
                onMouseLeave={e=>{e.currentTarget.style.background="rgba(0,82,204,.12)";e.currentTarget.style.color="#7ab0ee";}}>
                <Languages size={14} style={{color:"#5599ff"}}/>
                <span>{t.switchLang}</span>
                <span className="ml-auto text-[10px] px-2 py-0.5 rounded-md font-bold" style={{background:"rgba(0,82,204,.3)",color:"#88bbff"}}>
                  {lang==="de"?"EN":"DE"}
                </span>
              </button>
            </div>
            {/* Bottom */}
            <div className="px-2.5 pb-4 space-y-0.5">
              <button onClick={()=>setShowStaff(true)}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all"
                style={{color:C.textDim}}
                onMouseEnter={e=>{e.currentTarget.style.color="#5599ff";e.currentTarget.style.background="rgba(0,82,204,.08)";}}
                onMouseLeave={e=>{e.currentTarget.style.color=C.textDim;e.currentTarget.style.background="transparent";}}>
                <Shield size={14}/>{t.staff}
              </button>
              <button onClick={() => setLoggedIn(false)} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all"
                style={{color:C.textDim}}
                onMouseEnter={e=>e.currentTarget.style.color=C.textSec}
                onMouseLeave={e=>e.currentTarget.style.color=C.textDim}>
                <LogOut size={14}/>{t.signout}
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ── Main ── */}
      <div className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ${sidebar?"ml-56":"ml-0"}`}>
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-3.5 border-b flex-shrink-0" style={{background:C.sidebar,borderColor:C.border}}>
          <div className="flex items-center gap-3">
            <button onClick={()=>setSidebar(s=>!s)} style={{color:C.textDim}} className="hover:opacity-80 transition-opacity"><Menu size={18}/></button>
            <div className="h-4 w-px" style={{background:C.border}}/>
            <p className="text-xs" style={{color:C.textDim}}>{t.greeting} <span className="font-semibold" style={{color:C.textSec}}>{accountName.split(" ")[0]}</span></p>
          </div>
          <div className="flex items-center gap-2">
            {/* Quick lang toggle in header */}
            <button onClick={()=>setLang(l=>l==="de"?"en":"de")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
              style={{background:"rgba(0,82,204,.15)",border:`1px solid rgba(0,82,204,.3)`,color:"#5599ff"}}
              onMouseEnter={e=>{e.currentTarget.style.background="rgba(0,82,204,.25)";}}
              onMouseLeave={e=>{e.currentTarget.style.background="rgba(0,82,204,.15)";}}>
              <Globe size={11}/>{lang==="de"?"EN":"DE"}
            </button>
            <button className="relative w-8 h-8 rounded-lg flex items-center justify-center border transition-all" style={{background:C.inputBg,borderColor:C.border}}>
              <Bell size={14} style={{color:C.textDim}}/>
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{background:C.blue}}/>
            </button>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-[10px]" style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>
              {accountName.split(" ").map(n=>n[0]).join("").slice(0,2)}
            </div>
          </div>
        </header>

        {/* Toast */}
        <AnimatePresence>
          {toast&&(
            <motion.div initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}
              className="fixed top-4 right-5 z-50 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2 shadow-2xl"
              style={{background:C.card,border:`1px solid rgba(0,120,255,.35)`,color:"#88bbff"}}>
              <Check size={14}/>{toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6" style={{background:C.bg}}>

          {/* DASHBOARD */}
          {tab==="dashboard"&&(
            <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} className="space-y-5 max-w-4xl mx-auto">
              {/* Hero */}
              <div className="rounded-2xl p-6 relative overflow-hidden" style={{background:"linear-gradient(135deg,#0e1c38 0%,#152240 60%,#0e1c38 100%)",border:`1px solid ${C.borderHi}`}}>
                <div className="absolute inset-0" style={{background:"radial-gradient(ellipse at 85% 0%,rgba(0,100,220,.35),transparent 55%)"}}/>
                <div className="absolute top-0 left-0 right-0 h-[2px]" style={{background:"linear-gradient(90deg,transparent,#0077ff,transparent)"}}/>
                <div className="relative flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <p className="text-[10px] tracking-[3px] uppercase font-semibold mb-2" style={{color:"#2a5599"}}>{t.balance}</p>
                    <div className="flex items-center gap-3">
                      <p className="text-4xl font-bold" style={{color:C.textPri}}>{balVis?fmt(balance):"€ •••••••"}</p>
                      <button onClick={()=>setBalVis(v=>!v)} style={{color:C.textDim}} className="transition-opacity hover:opacity-80 mt-1">
                        {balVis?<EyeOff size={17}/>:<Eye size={17}/>}
                      </button>
                    </div>
                    <p className="text-xs mt-2 font-mono" style={{color:"#2a4a70"}}>DE89 3704 0044 •••• •••• 83 · {accountName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] tracking-[2px] uppercase font-semibold" style={{color:"#1a3050"}}>Deutsche Bank</p>
                    <p className="text-[10px] mt-1" style={{color:"#1a3050"}}>{t.premium}</p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  {lbl:t.income,val:fmt(5600),Icon:TrendingUp,up:true},
                  {lbl:t.expenses,val:fmt(1483.28),Icon:TrendingDown,up:false},
                  {lbl:t.savings,val:fmt(14200),Icon:RefreshCw,up:true},
                ].map(({lbl,val,Icon,up})=>(
                  <div key={lbl} className="rounded-xl p-4 border transition-all" style={{background:C.card,borderColor:C.border}}
                    onMouseEnter={e=>e.currentTarget.style.borderColor=C.borderHi}
                    onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-[10px] uppercase tracking-[2px] font-semibold" style={{color:C.textDim}}>{lbl}</p>
                      <Icon size={13} style={{color:up?"#5599ff":"#dd6644"}}/>
                    </div>
                    <p className="font-bold text-base" style={{color:C.textPri}}>{val}</p>
                    <div className="mt-2.5 h-1 rounded-full" style={{background:up?"rgba(0,100,220,.15)":"rgba(200,80,50,.15)"}}>
                      <div className="h-full rounded-full" style={{width:"62%",background:up?"#0052CC":"#cc5533"}}/>
                    </div>
                  </div>
                ))}
              </div>

              {/* Transactions */}
              <div className="rounded-2xl border overflow-hidden" style={{background:C.card,borderColor:C.border}}>
                <div className="px-5 py-4 flex items-center justify-between border-b" style={{borderColor:C.border}}>
                  <p className="text-[11px] uppercase tracking-[2px] font-semibold" style={{color:C.textDim}}>{t.recentTx}</p>
                  <button className="text-[10px] uppercase tracking-wider transition-colors" style={{color:"#2a5588"}}
                    onMouseEnter={e=>e.target.style.color="#5599ff"} onMouseLeave={e=>e.target.style.color="#2a5588"}>{t.viewAll}</button>
                </div>
                <AnimatePresence>
                  {txns.slice(0,7).map((tx,i)=>(
                    <motion.div key={tx.id} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*.04}}
                      className="flex items-center gap-4 px-5 py-4 border-b transition-colors" style={{borderColor:"#182540"}}
                      onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,.025)"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{background:tx.type==="credit"?"rgba(0,200,100,.1)":"rgba(220,70,50,.1)",
                                border:`1px solid ${tx.type==="credit"?"rgba(0,200,100,.2)":"rgba(220,70,50,.2)"}`}}>
                        {tx.type==="credit"?<TrendingUp size={14} className="text-green-400"/>:<TrendingDown size={14} className="text-red-400"/>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate" style={{color:C.textPri}}>{tx.name[lang]||tx.name.de}</p>
                        <p className="text-[10px] mt-0.5" style={{color:C.textDim}}>{tx.date} · {tx.cat[lang]||tx.cat.de}</p>
                      </div>
                      <span className={`text-xs font-bold ${tx.type==="credit"?"text-green-400":"text-red-400"}`}>
                        {tx.type==="credit"?"+":""}{fmt(tx.amount)}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* CARDS */}
          {tab==="cards"&&(
            <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} className="max-w-md mx-auto space-y-6">
              <p className="text-[11px] uppercase tracking-[3px] font-semibold" style={{color:C.textDim}}>{t.myCard}</p>
              <VirtualCard name={accountName} balance={balance} visible={balVis} lang={lang}/>
              <p className="text-center text-[10px] tracking-widest uppercase" style={{color:C.textDim}}>{t.tapFlip}</p>
              <div className="rounded-2xl border overflow-hidden" style={{background:C.card,borderColor:C.border}}>
                <div className="px-5 py-4 border-b" style={{borderColor:C.border}}>
                  <p className="text-[11px] uppercase tracking-[2px] font-semibold" style={{color:C.textDim}}>{t.cardDetails}</p>
                </div>
                {[[t.cardType,"Visa Infinite",false,false],[t.cardHolder,accountName,false,false],[t.cardNum,"**** **** **** 6183",true,false],[t.expires,"09/30",false,false],[t.status,t.active,false,true]].map(([lbl,val,mono,green])=>(
                  <div key={lbl} className="flex items-center justify-between px-5 py-3.5 border-b" style={{borderColor:"#182540"}}>
                    <span className="text-xs" style={{color:C.textDim}}>{lbl}</span>
                    <span className={`text-xs font-medium ${mono?"font-mono":""} ${green?"text-green-400":""}`}
                      style={!green?{color:C.textSec}:{}}>{val}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TRANSFER */}
          {tab==="transfer"&&(
            <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} className="max-w-lg mx-auto space-y-5">
              <div>
                <p className="text-[11px] uppercase tracking-[3px] font-semibold" style={{color:C.textDim}}>{t.transfer}</p>
                <p className="text-xs mt-1" style={{color:C.textDim}}>{t.available}: <span className="font-semibold" style={{color:"#5599ff"}}>{fmt(balance)}</span></p>
              </div>
              <div className="rounded-2xl border p-6" style={{background:C.card,borderColor:C.border}}>
                <TransferForm balance={balance} onPayment={handlePayment} lang={lang}/>
              </div>
            </motion.div>
          )}

          {/* SUPPORT */}
          {tab==="support"&&(
            <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} className="max-w-lg mx-auto">
              <div className="rounded-2xl border overflow-hidden flex flex-col" style={{background:C.card,borderColor:C.border,height:"calc(100vh - 130px)"}}>
                <div className="px-5 py-4 flex items-center gap-3 border-b" style={{borderColor:C.border}}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-[10px]" style={{background:"linear-gradient(135deg,#003087,#0052CC)"}}>DB</div>
                  <div>
                    <p className="text-xs font-semibold" style={{color:C.textPri}}>Deutsche Bank {t.support}</p>
                    <p className="text-[10px] text-green-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse"/>{t.online}
                    </p>
                  </div>
                </div>
                <div className="flex-1 overflow-hidden p-5">
                  <Chatbot agentReply={agentReply} lang={lang}/>
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>

      <AnimatePresence>
        {showStaff&&<StaffPanel accountName={accountName} balance={balance} agentReply={agentReply} onSave={handleStaffSave} onClose={()=>setShowStaff(false)} lang={lang}/>}
      </AnimatePresence>
      <AnimatePresence>
        {receipt&&<ReceiptModal r={receipt} onClose={()=>setReceipt(null)} lang={lang}/>}
      </AnimatePresence>

      {/* ── Floating WhatsApp Button ── */}
      <WhatsAppFloat lang={lang} />
    </div>
  );
}

/* ── WHATSAPP FLOAT ──────────────────────────────────────────── */
const WA_NUMBER = "4915511240492";
const WA_URL = `https://wa.me/${WA_NUMBER}`;

function WhatsAppFloat({ lang }) {
  const t = T[lang];
  const [hovered, setHovered] = useState(false);
  const [pulse, setPulse] = useState(true);

  // stop pulsing after 6 seconds so it's not distracting forever
  useEffect(() => {
    const timer = setTimeout(() => setPulse(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      style={{ fontFamily: "'Outfit', sans-serif" }}>

      {/* Tooltip card */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="rounded-2xl shadow-2xl overflow-hidden"
            style={{
              background: "#1a2840",
              border: "1px solid #243255",
              width: "240px",
            }}
          >
            {/* Card header */}
            <div className="px-4 py-3 flex items-center gap-3"
              style={{ background: "linear-gradient(135deg,#075E54,#128C7E)" }}>
              {/* WhatsApp SVG icon */}
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-xs">Deutsche Bank</p>
                <p className="text-green-200 text-[10px] flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-300 inline-block animate-pulse"/>
                  {t.waOnline}
                </p>
              </div>
            </div>

            {/* Card body */}
            <div className="px-4 py-3.5">
              <p className="text-xs font-semibold mb-0.5" style={{ color: "#dce8ff" }}>{t.waLine1}</p>
              <p className="text-xs mb-3" style={{ color: "#5a7a9a" }}>{t.waLine2}</p>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-semibold text-xs text-white transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg,#075E54,#25D366)" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                +49 155 1124 0492
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB button */}
      <motion.button
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => window.open(WA_URL, "_blank")}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        animate={pulse ? {
          boxShadow: [
            "0 0 0 0 rgba(37,211,102,0.5)",
            "0 0 0 14px rgba(37,211,102,0)",
            "0 0 0 0 rgba(37,211,102,0)",
          ]
        } : {}}
        transition={pulse ? { duration: 1.6, repeat: 3, ease: "easeOut" } : {}}
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl relative"
        style={{
          background: "linear-gradient(135deg,#075E54,#25D366)",
          boxShadow: "0 8px 25px rgba(37,211,102,0.4)",
        }}
        aria-label="WhatsApp Customer Service"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>

        {/* notification dot */}
        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 border-2 border-[#14203a] flex items-center justify-center text-white font-bold" style={{ fontSize: "8px" }}>1</span>
      </motion.button>
    </div>
  );
}
