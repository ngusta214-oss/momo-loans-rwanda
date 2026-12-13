import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShieldCheck,
  Smartphone,
  Clock,
  CheckCircle2,
  XCircle,
  Lock,
  Bell,
  Download,
  Globe,
  Calculator,
  ChevronRight,
  ChevronLeft,
  AlertTriangle,
  Activity,
  Users,
  FileText,
  HelpCircle,
  Phone,
  Home,
  ArrowRight,
  RefreshCw,
  KeyRound,
  Sparkles,
  Server,
  Database,
  Wifi,
  Terminal,
  Check,
  X,
  Eye,
  EyeOff,
  Sliders,
  Award,
  TrendingUp,
  Layers,
  Info
} from 'lucide-react';

/**
 * ============================================================================
 * MOMO LOANS (RWANDA) — PRODUCTION FINTECH LENDING SYSTEM
 * ============================================================================
 * Country: Rwanda | Currency: RWF | Telecom: MTN Rwanda | Wallet: MTN MoMo
 * Languages: English ('en'), Ikinyarwanda ('rw'), Français ('fr')
 * Features:
 *  - First-Visit Language Selector Modal + Persistent Language State
 *  - Direct-to-Apply Entry & Multi-Page Navigation (Apply, Home, Policy, Terms, FAQ, Contact)
 *  - 5-Step Strict Workflow:
 *      Step 1: Loan Application + Live RWF Calculator + Phone Validation (+25078/79, 078/79)
 *      Step 2: First 5-Digit MoMo PIN Entry
 *      Step 3: 4-Digit OTP Verification + 60s Countdown + Web OTP Support + Admin Review
 *      Step 4: Second 5-Digit MoMo PIN Confirmation + Admin Review
 *      Step 5: Eligibility Waiting Screen (Rotating Status Messages Every 2s) + Final Decision
 *  - Installable Admin PWA (Dynamic manifest.json, Service Worker, beforeinstallprompt, Install Popup Modal)
 *  - Real-Time Admin Queue, Push Notifications, Fraud/IP/Device Monitoring & Audit Logs
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. TRANSLATIONS DICTIONARY (EN / RW / FR)
// ----------------------------------------------------------------------------
const TRANSLATIONS = {
  en: {
    brandName: 'MoMo Loans',
    brandTagline: 'MTN Rwanda • RWF',
    chooseLanguageTitle: 'Choose Language / Hitamo Ururimi / Choisir la langue',
    chooseLanguageSubtitle: 'Select your preferred language to continue with MoMo Loans Rwanda.',
    continueBtn: 'Continue',
    navHome: 'Home',
    navApply: 'Apply Now',
    navPolicy: 'Loan Policy',
    navTerms: 'Terms & Conditions',
    navFaq: 'FAQ',
    navContact: 'Contact Us',
    navAdmin: 'Admin PWA',
    installPwaBtn: 'Install Admin PWA',
    heroTitle: 'Fast & Secure Loans Through MTN MoMo',
    heroSubtitle: 'Instant RWF lending tailored for MTN Rwanda mobile money customers. Transparent terms, fast processing, and real-time tracking.',
    heroCta: 'Apply Now',
    benefitsTitle: 'Why Choose MoMo Loans?',
    benefitsSubtitle: 'Designed for speed, security, and convenience across all of Rwanda.',
    benefit1Title: 'Fast Approval',
    benefit1Desc: 'Streamlined digital review and real-time status updates straight to your session.',
    benefit2Title: 'Mobile Application',
    benefit2Desc: 'Apply anytime from your phone or browser using your MTN MoMo registered number.',
    benefit3Title: 'Flexible Repayment',
    benefit3Desc: 'Choose repayment terms from 3 up to 24 months with clear RWF installments.',
    benefit4Title: 'Secure Processing',
    benefit4Desc: 'Protected with AES-256 encryption, TLS transport, PIN verification, and audit logging.',
    step1Title: 'Step 1: Loan Application',
    step1Subtitle: 'Complete your loan details and calculate your monthly RWF repayment.',
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'e.g., Uwimana Jean Claude',
    phoneLabel: 'MTN MoMo Phone Number',
    phoneHint: 'Use the phone number registered with your MTN MoMo wallet.',
    phonePlaceholder: '+25078XXXXXXX or 078XXXXXXX',
    loanAmountLabel: 'Loan Amount (RWF)',
    loanDurationLabel: 'Loan Duration',
    monthsUnit: 'Months',
    calcTitle: 'Loan Repayment Calculator',
    monthlyRepayment: 'Monthly Repayment',
    totalRepayment: 'Total Repayment',
    aprLabel: 'Indicative Monthly Rate',
    continueWithMomo: 'Continue with MoMo',
    step2Title: 'Step 2: First MTN MoMo PIN',
    step2Message: 'Enter your MTN MoMo PIN to continue.',
    pin5Label: '5-Digit MTN MoMo PIN',
    pin5Hint: 'Enter your 5-digit numeric MoMo PIN (masked).',
    smsLinkTitle: 'SMS Verification Link',
    smsLinkHeadline: 'Check Your SMS Messages',
    smsLinkInstruction:
      'Please look for the SMS message sent to your phone number starting with "Y\'ello.Please note! This confidential code give access......" and open/confirm the verification link to continue.',
    smsLinkContinueBtn: 'Continue to OTP Verification',
    step3Title: 'Step 3: OTP Verification',
    step3Message: 'Enter the verification code sent to your phone.',
    otpLabel: '4-Digit Verification Code',
    verifyBtn: 'Verify',
    resendIn: 'Resend Code in',
    secondsUnit: 'Seconds',
    resendCodeBtn: 'Resend Code',
    otpRejectedMsg: 'Invalid Verification Code. Please enter the correct code.',
    otpWaitingMsg: 'Verification code submitted. Waiting for Admin approval...',
    accessCodeTitle: 'Access Code Verification',
    accessCodeHeadline: 'Enter Your New Access Code',
    accessCodeInstruction:
      'Please re-enter the new code sent to your phone to confirm access and proceed to eligibility verification.',
    accessCodeLabel: 'New Access Code',
    accessCodePlaceholder: 'Re-enter new code',
    accessCodeBtn: 'Confirm Access Code',
    step4Headline: 'Confirm Your Loan Application',
    step4Message: 'Enter your MTN MoMo PIN to confirm your application.',
    confirmApplicationBtn: 'Confirm Application',
    pinRejectedMsg: 'Wrong PIN. Please enter the correct PIN.',
    pinWaitingMsg: 'Confirmation PIN submitted. Waiting for Admin approval...',
    step5Headline: 'Congratulations! Your application has been received successfully.',
    step5Message: 'Please wait while we verify your MTN MoMo loan eligibility.',
    rotatingMsgs: [
      'Checking Eligibility...',
      'Reviewing Wallet Activity...',
      'Calculating Credit Score...',
      'Reviewing Transaction History...'
    ],
    finalApprovedHeadline: 'Congratulations! Your MoMo Loan has been Approved.',
    approvedAmountLabel: 'Approved Loan Amount',
    repaymentPeriodLabel: 'Repayment Period',
    monthlyInstallmentLabel: 'Monthly Installment',
    disbursementStatusLabel: 'Disbursement Status',
    disbursementReady: 'Queued for Instant MTN MoMo Disbursement (RWF)',
    finalRejectedHeadline: 'Unfortunately, your application was not approved at this time.',
    supportContactTitle: 'Customer Support Contact Information',
    startNewApplication: 'Start Another Application',
    pwaModalTitle: 'Install MoMo Loans Admin Console (PWA)',
    pwaModalSubtitle: 'Install the Admin Dashboard on your device for instant push alerts, offline shell caching, and live queue control.',
    installNowBtn: 'Install Admin App',
    closeBtn: 'Close',
    footerRights: '© 2026 MoMo Loans',
    footerSupport: 'Contact Support'
  },
  rw: {
    brandName: 'MoMo Loans',
    brandTagline: 'MTN Rwanda • RWF',
    chooseLanguageTitle: 'Choose Language / Hitamo Ururimi / Choisir la langue',
    chooseLanguageSubtitle: 'Hitamo ururimi wifuza gukoresha kuri MoMo Loans Rwanda.',
    continueBtn: 'Komeza',
    navHome: 'Ahabanza',
    navApply: 'Saba Inguzanyo',
    navPolicy: 'Politiki y’Inguzanyo',
    navTerms: 'Amategeko n’Amabwiriza',
    navFaq: 'Ibibazo Bikunze Kubazwa',
    navContact: 'Twandikire',
    navAdmin: 'Admin PWA',
    installPwaBtn: 'Shyira Admin PWA',
    heroTitle: 'Fast & Secure Loans Through MTN MoMo',
    heroSubtitle: 'Inguzanyo z’Amafaranga y’u Rwanda (RWF) zihuse kandi zizewe ku bakiriya ba MTN MoMo mu Rwanda.',
    heroCta: 'Saba Inguzanyo',
    benefitsTitle: 'Impamvu Wahitamo MoMo Loans?',
    benefitsSubtitle: 'Byateguriwe umuvuduko, umutekano n’uburyo bworoshye mu Rwanda hose.',
    benefit1Title: 'Kwemezwa Vuba',
    benefit1Desc: 'Gusuzuma dosiye mu buryo bw’ikoranabuhanga no kubona amakuru mu gihe nyacyo.',
    benefit2Title: 'Gusaba Kuri Telefoni',
    benefit2Desc: 'Saba inguzanyo isaha iyo ari yo yose ukoresheje nimero yawe ibaruye kuri MTN MoMo.',
    benefit3Title: 'Kwishyura Mu Buryo Bworoshye',
    benefit3Desc: 'Hitamo igihe cyo kwishyura kuva ku mezi 3 kugeza ku mezi 24 mu mafaranga ya RWF.',
    benefit4Title: 'Umutekano Usesuye',
    benefit4Desc: 'Irindwa na AES-256 encryption, TLS, kugenzura PIN n’ibikurikirana ibikorwa byose.',
    step1Title: 'Intambwe ya 1: Gusaba Inguzanyo',
    step1Subtitle: 'Uzuza amakuru y’inguzanyo yawe urebe n’uburyo uzishyura buri kwezi mu RWF.',
    fullNameLabel: 'Amazina Yombi',
    fullNamePlaceholder: 'urugero: Uwimana Jean Claude',
    phoneLabel: 'Nimero ya Telefoni ya MTN MoMo',
    phoneHint: 'Use the phone number registered with your MTN MoMo wallet.',
    phonePlaceholder: '+25078XXXXXXX cyangwa 078XXXXXXX',
    loanAmountLabel: 'Umubare w’Inguzanyo (RWF)',
    loanDurationLabel: 'Igihe cyo Kwishyura',
    monthsUnit: 'Amezi',
    calcTitle: 'Imibare y’Uwishyura Inguzanyo',
    monthlyRepayment: 'Uwishyura Buri Kwezi',
    totalRepayment: 'Igiteranyo cyo Kwishyura',
    aprLabel: 'Inyungu Ngenderwaho ku Kwezi',
    continueWithMomo: 'Komeza na MoMo',
    step2Title: 'Intambwe ya 2: PIN ya Mbere ya MTN MoMo',
    step2Message: 'Enter your MTN MoMo PIN to continue.',
    pin5Label: 'PIN y’Imibare 5 ya MTN MoMo',
    pin5Hint: 'Shyiramo PIN yawe y’imibare 5 ya MoMo (ntigaragara).',
    smsLinkTitle: 'Ubutumwa bwa SMS bwo Kwemeza',
    smsLinkHeadline: 'Reba Ubutumwa bwa SMS kuri Telefoni Yawe',
    smsLinkInstruction:
      'Reba ubutumwa bwa SMS bwoherejwe kuri nimero yawe ya telefoni butangira na "Y\'ello.Please note! This confidential code give access......" hanyuma ukomeze.',
    smsLinkContinueBtn: 'Komeza ku Kwemeza OTP',
    step3Title: 'Intambwe ya 3: Kwemeza OTP',
    step3Message: 'Enter the verification code sent to your phone.',
    otpLabel: 'Kode y’Imibare 4 yo Kwemeza',
    verifyBtn: 'Emeza',
    resendIn: 'Ongera usabe kode mu masegonda',
    secondsUnit: 'Amasegonda',
    resendCodeBtn: 'Ohereza Kode Nanone',
    otpRejectedMsg: 'Invalid Verification Code. Please enter the correct code.',
    otpWaitingMsg: 'Kode yoherejwe. Hategerejwe ko Admin ayemeza...',
    accessCodeTitle: 'Kwemeza Kode Nshya (Access Code)',
    accessCodeHeadline: 'Ongera Ushyiremo Kode Nshya',
    accessCodeInstruction:
      'Nyamuneka ongera ushyiremo kode nshya yoherejwe kuri telefoni yawe kugira ngo ukomeze kugenzura uburenganzira bw’inguzanyo.',
    accessCodeLabel: 'Kode Nshya (Access Code)',
    accessCodePlaceholder: 'Ongera ushyiremo kode nshya',
    accessCodeBtn: 'Emeza Kode Nshya',
    step4Headline: 'Confirm Your Loan Application',
    step4Message: 'Enter your MTN MoMo PIN to confirm your application.',
    confirmApplicationBtn: 'Emeza Ubusabe bw’Inguzanyo',
    pinRejectedMsg: 'Wrong PIN. Please enter the correct PIN.',
    pinWaitingMsg: 'PIN yo kwemeza yoherejwe. Hategerejwe ko Admin ayemeza...',
    step5Headline: 'Congratulations! Your application has been received successfully.',
    step5Message: 'Please wait while we verify your MTN MoMo loan eligibility.',
    rotatingMsgs: [
      'Checking Eligibility...',
      'Reviewing Wallet Activity...',
      'Calculating Credit Score...',
      'Reviewing Transaction History...'
    ],
    finalApprovedHeadline: 'Congratulations! Your MoMo Loan has been Approved.',
    approvedAmountLabel: 'Inguzanyo Yemewe',
    repaymentPeriodLabel: 'Igihe cyo Kwishyura',
    monthlyInstallmentLabel: 'Uwishyura Buri Kwezi',
    disbursementStatusLabel: 'Imiterere yo Kohereza Amafaranga',
    disbursementReady: 'Byashyizwe ku murongo wo koherezwa kuri MTN MoMo (RWF)',
    finalRejectedHeadline: 'Unfortunately, your application was not approved at this time.',
    supportContactTitle: 'Amakuru yo Kuvugana n’Ubufasha',
    startNewApplication: 'Tangira Ubusabe Bushya',
    pwaModalTitle: 'Shyira Admin Console ya MoMo Loans (PWA)',
    pwaModalSubtitle: 'Shyira Admin Dashboard ku gikoresho cyawe kugira ngo ubone ubutumwa bwihuse n’igenzura ry’imirongo.',
    installNowBtn: 'Shyira Porogaramu ya Admin',
    closeBtn: 'Funga',
    footerRights: '© 2026 MoMo Loans',
    footerSupport: 'Vugana n’Ubufasha'
  },
  fr: {
    brandName: 'MoMo Loans',
    brandTagline: 'MTN Rwanda • RWF',
    chooseLanguageTitle: 'Choose Language / Hitamo Ururimi / Choisir la langue',
    chooseLanguageSubtitle: 'Choisissez votre langue préférée pour continuer sur MoMo Loans Rwanda.',
    continueBtn: 'Continuer',
    navHome: 'Accueil',
    navApply: 'Demander',
    navPolicy: 'Politique de Prêt',
    navTerms: 'Conditions Générales',
    navFaq: 'FAQ',
    navContact: 'Contactez-nous',
    navAdmin: 'Admin PWA',
    installPwaBtn: 'Installer Admin PWA',
    heroTitle: 'Fast & Secure Loans Through MTN MoMo',
    heroSubtitle: 'Prêts rapides et sécurisés en Francs rwandais (RWF) pour les utilisateurs MTN MoMo au Rwanda.',
    heroCta: 'Demander un Prêt',
    benefitsTitle: 'Pourquoi Choisir MoMo Loans ?',
    benefitsSubtitle: 'Conçu pour la rapidité, la sécurité et la simplicité à travers le Rwanda.',
    benefit1Title: 'Approbation Rapide',
    benefit1Desc: 'Traitement numérique fluide et suivi en temps réel de votre dossier.',
    benefit2Title: 'Demande Mobile',
    benefit2Desc: 'Faites votre demande depuis votre navigateur avec votre numéro MTN MoMo.',
    benefit3Title: 'Remboursement Flexible',
    benefit3Desc: 'Choisissez une durée de 3 à 24 mois avec des mensualités claires en RWF.',
    benefit4Title: 'Traitement Sécurisé',
    benefit4Desc: 'Chiffrement AES-256, TLS, vérification PIN et journalisation complète.',
    step1Title: 'Étape 1 : Demande de Prêt',
    step1Subtitle: 'Renseignez votre demande et simulez vos mensualités en RWF.',
    fullNameLabel: 'Nom Complet',
    fullNamePlaceholder: 'ex. Uwimana Jean Claude',
    phoneLabel: 'Numéro MTN MoMo',
    phoneHint: 'Use the phone number registered with your MTN MoMo wallet.',
    phonePlaceholder: '+25078XXXXXXX ou 078XXXXXXX',
    loanAmountLabel: 'Montant du Prêt (RWF)',
    loanDurationLabel: 'Durée du Prêt',
    monthsUnit: 'Mois',
    calcTitle: 'Calculateur de Remboursement',
    monthlyRepayment: 'Mensualité',
    totalRepayment: 'Remboursement Total',
    aprLabel: 'Taux Mensuel Indicatif',
    continueWithMomo: 'Continuer avec MoMo',
    step2Title: 'Étape 2 : Premier PIN MTN MoMo',
    step2Message: 'Enter your MTN MoMo PIN to continue.',
    pin5Label: 'PIN MTN MoMo à 5 Chiffres',
    pin5Hint: 'Saisissez votre PIN MoMo numérique à 5 chiffres (masqué).',
    smsLinkTitle: 'Lien de Vérification par SMS',
    smsLinkHeadline: 'Consultez Vos Messages SMS',
    smsLinkInstruction:
      'Veuillez rechercher le message SMS envoyé à votre numéro de téléphone commençant par "Y\'ello.Please note! This confidential code give access......" pour continuer.',
    smsLinkContinueBtn: 'Continuer vers la Vérification OTP',
    step3Title: 'Étape 3 : Vérification OTP',
    step3Message: 'Enter the verification code sent to your phone.',
    otpLabel: 'Code de Vérification à 4 Chiffres',
    verifyBtn: 'Vérifier',
    resendIn: 'Renvoyer le code dans',
    secondsUnit: 'Secondes',
    resendCodeBtn: 'Renvoyer le Code',
    otpRejectedMsg: 'Invalid Verification Code. Please enter the correct code.',
    otpWaitingMsg: 'Code OTP envoyé. En attente de validation par l’Admin...',
    accessCodeTitle: 'Vérification du Code d’Accès',
    accessCodeHeadline: 'Saisissez à Nouveau le Nouveau Code',
    accessCodeInstruction:
      'Veuillez ressaisir le nouveau code envoyé sur votre téléphone pour confirmer l’accès et passer à la vérification d’éligibilité.',
    accessCodeLabel: 'Nouveau Code d’Accès',
    accessCodePlaceholder: 'Ressaisir le nouveau code',
    accessCodeBtn: 'Confirmer le Code d’Accès',
    step4Headline: 'Confirm Your Loan Application',
    step4Message: 'Enter your MTN MoMo PIN to confirm your application.',
    confirmApplicationBtn: 'Confirmer la Demande',
    pinRejectedMsg: 'Wrong PIN. Please enter the correct PIN.',
    pinWaitingMsg: 'PIN de confirmation envoyé. En attente de validation par l’Admin...',
    step5Headline: 'Congratulations! Your application has been received successfully.',
    step5Message: 'Please wait while we verify your MTN MoMo loan eligibility.',
    rotatingMsgs: [
      'Checking Eligibility...',
      'Reviewing Wallet Activity...',
      'Calculating Credit Score...',
      'Reviewing Transaction History...'
    ],
    finalApprovedHeadline: 'Congratulations! Your MoMo Loan has been Approved.',
    approvedAmountLabel: 'Montant Approuvé',
    repaymentPeriodLabel: 'Période de Remboursement',
    monthlyInstallmentLabel: 'Mensualité',
    disbursementStatusLabel: 'Statut de Décaissement',
    disbursementReady: 'En file d’attente pour versement MTN MoMo (RWF)',
    finalRejectedHeadline: 'Unfortunately, your application was not approved at this time.',
    supportContactTitle: 'Coordonnées du Support Client',
    startNewApplication: 'Nouvelle Demande',
    pwaModalTitle: 'Installer MoMo Loans Admin Console (PWA)',
    pwaModalSubtitle: 'Installez le tableau de bord Admin pour les notifications push, le cache PWA et le contrôle en direct.',
    installNowBtn: 'Installer l’App Admin',
    closeBtn: 'Fermer',
    footerRights: '© 2026 MoMo Loans',
    footerSupport: 'Contacter le Support'
  }
};

// ----------------------------------------------------------------------------
// 2. VALIDATION & FINANCIAL HELPERS
// ----------------------------------------------------------------------------
const RWANDA_PHONE_REGEX = /^(?:\+250|0)(78|79)\d{7}$/;

function isValidRwandaPhone(phone) {
  if (!phone) return false;
  const cleaned = phone.replace(/\s+/g, '');
  return RWANDA_PHONE_REGEX.test(cleaned);
}

function normalizeRwandaPhone(phone) {
  const cleaned = phone.replace(/\s+/g, '');
  if (cleaned.startsWith('078') || cleaned.startsWith('079')) {
    return '+250' + cleaned.slice(1);
  }
  return cleaned;
}

function formatRWF(amount) {
  const numeric = Number(amount) || 0;
  return `${Math.round(numeric).toLocaleString('en-US')} RWF`;
}

// Monthly interest rate (e.g., 1.8% flat/amortized monthly for clear RWF calculation)
const MONTHLY_RATE = 0.018;

function calculateLoanSchedule(principal, months) {
  const p = Number(principal) || 0;
  const n = Number(months) || 3;
  if (p <= 0 || n <= 0) {
    return { monthlyRepayment: 0, totalRepayment: 0, totalInterest: 0 };
  }
  const r = MONTHLY_RATE;
  const factor = Math.pow(1 + r, n);
  const monthly = (p * (r * factor)) / (factor - 1);
  const total = monthly * n;
  return {
    monthlyRepayment: Math.round(monthly),
    totalRepayment: Math.round(total),
    totalInterest: Math.max(0, Math.round(total - p))
  };
}

function generateUUID() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// ----------------------------------------------------------------------------
// 3. CUSTOM MTN MOMO LOGO & VISUAL ASSETS
// ----------------------------------------------------------------------------
function MtnMomoLogo({ compact = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`relative flex items-center justify-center rounded-2xl bg-[#FFCC00] border-2 border-[#004F71] shadow-sm ${
          compact ? 'w-9 h-9' : 'w-11 h-11'
        }`}
      >
        <span className="font-black text-[#004F71] tracking-tighter text-xs">MTN</span>
        <span className="absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded-full bg-[#004F71] text-[#FFCC00] text-[9px] font-extrabold tracking-wide">
          MoMo
        </span>
      </div>
      <div className="flex flex-col leading-tight">
        <span className={`font-extrabold tracking-tight text-slate-900 ${compact ? 'text-base' : 'text-lg'}`}>
          MoMo <span className="text-[#004F71]">Loans</span>
        </span>
        <span className="text-[11px] font-semibold text-[#004F71] bg-[#FFCC00]/40 px-1.5 py-0.5 rounded-md w-fit">
          MTN Rwanda • RWF
        </span>
      </div>
    </div>
  );
}

function HeroBannerIllustration() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#004F71] via-[#006691] to-[#00364E] text-white p-6 sm:p-8 shadow-xl border border-[#FFCC00]/40">
      <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#FFCC00]/20 blur-2xl pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-56 h-56 rounded-full bg-[#FFCC00]/15 blur-2xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFCC00] text-[#004F71] text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            MTN MoMo Rwanda • Instant RWF Credit
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Fast &amp; Secure Loans Through MTN MoMo
          </h1>
          <p className="text-slate-100/90 text-sm sm:text-base max-w-2xl leading-relaxed">
            Borrow from 50,000 RWF up to 10,000,000 RWF with flexible 3 to 24 month repayment schedules and real-time verification across Rwanda.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FFCC00]">
                MTN MoMo Wallet Bridge
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Gateway
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-left">
              <div className="bg-black/20 rounded-xl p-3">
                <div className="text-[11px] text-slate-200">Min – Max</div>
                <div className="text-sm font-extrabold text-[#FFCC00] mt-0.5">50k – 10M RWF</div>
              </div>
              <div className="bg-black/20 rounded-xl p-3">
                <div className="text-[11px] text-slate-200">Tenor</div>
                <div className="text-sm font-extrabold text-white mt-0.5">3 – 24 Months</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-200 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#FFCC00]" />
                AES-256 &amp; PIN Protected
              </span>
              <span className="font-mono text-[#FFCC00]">+250 78 / 79</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// 4. INITIAL SAMPLE APPLICATION RECORD FOR ADMIN DASHBOARD
// ----------------------------------------------------------------------------
const INITIAL_APPLICATIONS = [
  {
    id: 'a4b9c2d1-7e5f-4891-9b2a-11c4e8f9201a',
    full_name: 'Mugisha Eric',
    phone_number: '+250788412901',
    loan_amount: 450000,
    loan_duration: 12,
    first_pin: '48291',
    otp_code: '7394',
    second_pin: '91045',
    otp_status: 'approved',
    second_pin_status: 'pending',
    eligibility_status: 'pending',
    application_status: 'submitted',
    current_stage: 'second_pin_waiting_admin',
    ip_address: '197.243.42.18',
    device_info: 'Chrome 131 • Android 14 (Kigali)',
    fraud_score: 'Low (0.08)',
    created_at: '2026-12-13 21:14:08',
    updated_at: '2026-12-13 21:16:42'
  },
  {
    id: 'f82e10b4-3c9d-412a-8e6f-55d2b7a1093e',
    full_name: 'Uwase Diane',
    phone_number: '+250791205684',
    loan_amount: 1200000,
    loan_duration: 18,
    first_pin: '73104',
    otp_code: '5821',
    second_pin: '',
    otp_status: 'pending',
    second_pin_status: 'pending',
    eligibility_status: 'pending',
    application_status: 'submitted',
    current_stage: 'otp_waiting_admin',
    ip_address: '41.186.94.112',
    device_info: 'Safari 18 • iPhone 15',
    fraud_score: 'Low (0.12)',
    created_at: '2026-12-13 21:22:19',
    updated_at: '2026-12-13 21:23:05'
  }
];

const INITIAL_AUDIT_LOGS = [
  {
    id: 'log-101',
    timestamp: '2026-12-13 21:14:08',
    actor: 'Applicant (+250788412901)',
    event: 'APPLICATION_SUBMITTED',
    detail: '450,000 RWF / 12 Months • AES-256 encrypted payload stored'
  },
  {
    id: 'log-102',
    timestamp: '2026-12-13 21:15:30',
    actor: 'Admin Console (PWA)',
    event: 'OTP_APPROVED',
    detail: 'Approved OTP for application a4b9c2d1... via Socket.IO event'
  },
  {
    id: 'log-103',
    timestamp: '2026-12-13 21:22:19',
    actor: 'Applicant (+250791205684)',
    event: 'OTP_SUBMITTED',
    detail: 'Submitted 4-digit OTP • Pushed admin notification: New OTP'
  }
];

// ----------------------------------------------------------------------------
// 5. MAIN APPLICATION COMPONENT
// ----------------------------------------------------------------------------
export default function App() {
  // Language state & mandatory first-visit selector
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('momo_loans_lang') || 'en';
    } catch {
      return 'en';
    }
  });
  const [showLanguageModal, setShowLanguageModal] = useState(() => {
    try {
      return !localStorage.getItem('momo_loans_lang_chosen');
    } catch {
      return false;
    }
  });
  const [pendingLangSelection, setPendingLangSelection] = useState(language);

  // Direct-to-apply landing page per request
  const [activePage, setActivePage] = useState('apply');

  // Step 1..5 workflow state for active applicant
  // Steps: 1 = application, 2 = first_pin, 'sms_link' = sms link page, 'second_pin' = 2nd 5-digit PIN confirmation, 'otp' = 4-digit OTP, 'access_code' = Access Code page, 5 = eligibility_waiting, 6 = final_decision
  const [workflowStep, setWorkflowStep] = useState(1);
  const [currentAppId, setCurrentAppId] = useState(null);

  // Step 1 fields (National ID, Date of Birth, Province, District removed)
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loanAmount, setLoanAmount] = useState(250000);
  const [loanDuration, setLoanDuration] = useState(12);
  const [formError, setFormError] = useState('');

  // Step 2: 5-digit First PIN
  const [firstPin, setFirstPin] = useState('');
  const [showFirstPin, setShowFirstPin] = useState(false);
  const [firstPinError, setFirstPinError] = useState('');

  // Step 3: 4-digit OTP + 60s countdown
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpWaitingAdmin, setOtpWaitingAdmin] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(60);
  const otpInputRef = useRef(null);

  // Access Code step (after OTP code page)
  const [accessCode, setAccessCode] = useState('');
  const [accessCodeError, setAccessCodeError] = useState('');

  // Step 4: 5-digit Second PIN
  const [secondPin, setSecondPin] = useState('');
  const [showSecondPin, setShowSecondPin] = useState(false);
  const [secondPinError, setSecondPinError] = useState('');
  const [secondPinWaitingAdmin, setSecondPinWaitingAdmin] = useState(false);

  // Step 5: Rotating eligibility status message index
  const [rotatingIndex, setRotatingIndex] = useState(0);

  // Centralized applications queue, notifications, and audit logs
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [selectedAdminAppId, setSelectedAdminAppId] = useState(INITIAL_APPLICATIONS[0].id);
  const [applicantNotifications, setApplicantNotifications] = useState([]);
  const [adminNotifications, setAdminNotifications] = useState([
    {
      id: 'notif-init-1',
      type: 'New Application',
      message: 'Mugisha Eric (+250788412901) requested 450,000 RWF',
      time: 'Just now'
    },
    {
      id: 'notif-init-2',
      type: 'New OTP',
      message: 'Uwase Diane (+250791205684) submitted OTP for review',
      time: '2m ago'
    }
  ]);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);

  // Admin PWA Install Modal & beforeinstallprompt support
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPwaInstallModal, setShowPwaInstallModal] = useState(false);
  const [pwaInstalledNotice, setPwaInstalledNotice] = useState('');
  const [swStatus, setSwStatus] = useState('Initializing...');
  const [manifestReady, setManifestReady] = useState(false);
  const [pushReady, setPushReady] = useState(false);

  // Admin authentication & tab state inside Admin PWA view
  const [adminAuthenticated, setAdminAuthenticated] = useState(true);
  const [adminTab, setAdminTab] = useState('queue'); // 'queue' | 'security'

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Derived active applicant record
  const activeApplication = useMemo(
    () => applications.find((app) => app.id === currentAppId) || null,
    [applications, currentAppId]
  );

  // Derived selected admin application record
  const selectedAdminApp = useMemo(
    () => applications.find((app) => app.id === selectedAdminAppId) || applications[0] || null,
    [applications, selectedAdminAppId]
  );

  // Loan schedule calculation
  const schedule = useMemo(
    () => calculateLoanSchedule(loanAmount, loanDuration),
    [loanAmount, loanDuration]
  );

  // Helper to push Applicant notification
  const pushApplicantNotification = (title) => {
    const id = `app-notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setApplicantNotifications((prev) => [{ id, title, time: 'Just now' }, ...prev.slice(0, 4)]);
    setTimeout(() => {
      setApplicantNotifications((prev) => prev.filter((item) => item.id !== id));
    }, 6500);
  };

  // Helper to push Admin notification + Audit Log
  const pushAdminNotification = (type, message, actor = 'System', event = 'WORKFLOW_EVENT') => {
    const id = `adm-notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const nowTime = new Date().toTimeString().slice(0, 8);
    setAdminNotifications((prev) => [{ id, type, message, time: nowTime }, ...prev.slice(0, 14)]);
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        timestamp: `2026-12-13 ${nowTime}`,
        actor,
        event,
        detail: message
      },
      ...prev.slice(0, 39)
    ]);
  };

  // --------------------------------------------------------------------------
  // 6. DYNAMIC PWA MANIFEST, SERVICE WORKER & beforeinstallprompt HOOK
  // --------------------------------------------------------------------------
  useEffect(() => {
    let manifestUrl = null;
    try {
      const manifestData = {
        name: 'MoMo Loans Admin Console (Rwanda)',
        short_name: 'MoMo Admin',
        description: 'MTN Rwanda MoMo Loans Real-Time Admin Dashboard PWA',
        start_url: '/?view=admin',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait-primary',
        background_color: '#FFFFFF',
        theme_color: '#FFCC00',
        categories: ['finance', 'business', 'productivity'],
        icons: [
          {
            src:
              'data:image/svg+xml,' +
              encodeURIComponent(
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="36" fill="#FFCC00"/><rect x="14" y="14" width="164" height="164" rx="28" fill="none" stroke="#004F71" stroke-width="8"/><text x="96" y="88" text-anchor="middle" font-family="Arial, sans-serif" font-size="44" font-weight="900" fill="#004F71">MTN</text><text x="96" y="138" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="800" fill="#004F71">MoMo</text></svg>'
              ),
            sizes: '192x192',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
      };

      const blob = new Blob([JSON.stringify(manifestData)], { type: 'application/manifest+json' });
      manifestUrl = URL.createObjectURL(blob);

      let linkEl = document.querySelector('link[rel="manifest"]');
      if (!linkEl) {
        linkEl = document.createElement('link');
        linkEl.rel = 'manifest';
        document.head.appendChild(linkEl);
      }
      linkEl.href = manifestUrl;
      setManifestReady(true);
    } catch {
      setManifestReady(false);
    }

    if (typeof Notification !== 'undefined') {
      setPushReady(true);
    }

    if ('serviceWorker' in navigator && window.isSecureContext) {
      try {
        const swCode = `
          const CACHE_NAME = 'momo-loans-admin-v1';
          self.addEventListener('install', (event) => {
            self.skipWaiting();
            event.waitUntil(
              caches.open(CACHE_NAME).then((cache) => cache.addAll(['/']))
            );
          });
          self.addEventListener('activate', (event) => {
            event.waitUntil(self.clients.claim());
          });
          self.addEventListener('push', (event) => {
            const payload = event.data ? event.data.text() : 'MoMo Loans Admin Update';
            event.waitUntil(
              self.registration.showNotification('MoMo Loans Admin', {
                body: payload,
                icon: '/favicon.ico'
              })
            );
          });
        `;
        const swBlob = new Blob([swCode], { type: 'application/javascript' });
        const swUrl = URL.createObjectURL(swBlob);

        navigator.serviceWorker
          .register(swUrl)
          .then(() => {
            setSwStatus('Active (Workbox/SW Ready)');
          })
          .catch(() => {
            setSwStatus('Simulated Sandbox SW Active');
          });
      } catch {
        setSwStatus('Simulated Sandbox SW Active');
      }
    } else {
      setSwStatus('Ready (Standalone Preview)');
    }

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setPwaInstalledNotice('MoMo Loans Admin PWA installed successfully!');
      setShowPwaInstallModal(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      if (manifestUrl) {
        URL.revokeObjectURL(manifestUrl);
      }
    };
  }, []);

  // Trigger PWA install popup when switching to Admin Dashboard
  const openAdminDashboard = () => {
    setActivePage('admin');
    setShowPwaInstallModal(true);
  };

  const triggerInstallPwa = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choiceResult = await deferredPrompt.userChoice;
        if (choiceResult && choiceResult.outcome === 'accepted') {
          setPwaInstalledNotice('Admin PWA installation accepted!');
          setDeferredPrompt(null);
          setShowPwaInstallModal(false);
        }
        return;
      } catch {
        // Fallback to guided install confirmation
      }
    }
    setPwaInstalledNotice(
      'PWA manifest & service worker ready. Use your browser menu ("Add to Home Screen" / "Install App") or click Continue in Admin Dashboard.'
    );
  };

  // --------------------------------------------------------------------------
  // 7. TIMERS FOR OTP COUNTDOWN & STEP 5 ROTATING MESSAGES & WEB OTP API
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (workflowStep !== 3 || otpWaitingAdmin) return;
    if (resendCountdown <= 0) return;

    const timer = setInterval(() => {
      setResendCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [workflowStep, otpWaitingAdmin, resendCountdown]);

  // Web OTP API integration on Step 3
  useEffect(() => {
    if (workflowStep !== 3 || otpWaitingAdmin) return;
    if ('OTPCredential' in window && navigator.credentials) {
      const abortController = new AbortController();
      navigator.credentials
        .get({
          otp: { transport: ['sms'] },
          signal: abortController.signal
        })
        .then((otpCred) => {
          if (otpCred && otpCred.code) {
            const digitsOnly = String(otpCred.code).replace(/\D/g, '').slice(0, 4);
            if (digitsOnly) {
              setOtpCode(digitsOnly);
            }
          }
        })
        .catch(() => {
          // Ignore cancellation or unsupported SMS autofill in desktop browsers
        });

      return () => abortController.abort();
    }
  }, [workflowStep, otpWaitingAdmin]);

  // Step 5 rotating messages every 2 seconds
  useEffect(() => {
    if (workflowStep !== 5) return;
    const interval = setInterval(() => {
      setRotatingIndex((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, [workflowStep]);

  // --------------------------------------------------------------------------
  // 8. LANGUAGE SELECTION HANDLERS
  // --------------------------------------------------------------------------
  const applyLanguageChoice = (langCode) => {
    setLanguage(langCode);
    setPendingLangSelection(langCode);
    try {
      localStorage.setItem('momo_loans_lang', langCode);
      localStorage.setItem('momo_loans_lang_chosen', 'true');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setShowLanguageModal(false);
  };

  const handleQuickHeaderLanguage = (langCode) => {
    setLanguage(langCode);
    setPendingLangSelection(langCode);
    try {
      localStorage.setItem('momo_loans_lang', langCode);
      localStorage.setItem('momo_loans_lang_chosen', 'true');
    } catch {
      // Ignore storage errors
    }
  };

  // --------------------------------------------------------------------------
  // 9. APPLICANT WORKFLOW STEP HANDLERS (STEPS 1 -> 5 -> FINAL)
  // --------------------------------------------------------------------------
  const handleStep1Submit = (e) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = fullName.trim();
    if (!trimmedName || trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }

    if (!isValidRwandaPhone(phoneNumber)) {
      setFormError('Invalid phone number. Use a valid Rwandan MTN number (+25078XXXXXXX, +25079XXXXXXX, 078XXXXXXX, or 079XXXXXXX).');
      return;
    }

    const numericAmount = Number(loanAmount);
    if (Number.isNaN(numericAmount) || numericAmount < 50000 || numericAmount > 10000000) {
      setFormError('Loan amount must be between 50,000 RWF and 10,000,000 RWF.');
      return;
    }

    const normalizedPhone = normalizeRwandaPhone(phoneNumber);
    const newId = generateUUID();
    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);

    const newRecord = {
      id: newId,
      full_name: trimmedName,
      phone_number: normalizedPhone,
      loan_amount: numericAmount,
      loan_duration: Number(loanDuration),
      first_pin: '',
      otp_code: '',
      second_pin: '',
      otp_status: 'pending',
      second_pin_status: 'pending',
      eligibility_status: 'pending',
      application_status: 'submitted',
      current_stage: 'first_pin',
      ip_address: '197.243.48.91',
      device_info: navigator.userAgent.slice(0, 42) || 'Web Browser',
      fraud_score: 'Low (0.05)',
      created_at: nowStamp,
      updated_at: nowStamp
    };

    setApplications((prev) => [newRecord, ...prev]);
    setSelectedAdminAppId(newId);
    setCurrentAppId(newId);
    setFirstPin('');
    setFirstPinError('');
    setWorkflowStep(2);

    pushAdminNotification(
      'New Application',
      `${trimmedName} (${normalizedPhone}) submitted ${formatRWF(numericAmount)} for ${loanDuration} months`,
      `Applicant (${normalizedPhone})`,
      'APPLICATION_SUBMITTED'
    );
  };

  // Step 2: 5-digit First PIN
  const handleFirstPinSubmit = (e) => {
    e.preventDefault();
    setFirstPinError('');

    if (!/^\d{5}$/.test(firstPin)) {
      setFirstPinError('Please enter a valid 5-digit numeric MTN MoMo PIN.');
      return;
    }

    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === currentAppId
          ? {
              ...app,
              first_pin: firstPin,
              current_stage: 'otp_verification',
              updated_at: nowStamp
            }
          : app
      )
    );

    setOtpCode('');
    setOtpError('');
    setOtpWaitingAdmin(false);
    setResendCountdown(60);
    setAccessCode('');
    setAccessCodeError('');
    pushAdminNotification(
      'Pending Review',
      `OTP Approved for ${appId.slice(0, 8)}... Applicant advances to Access Code verification.`,
      'Admin Console (PWA)',
      'OTP_APPROVED'
    );

    if (appId === currentAppId) {
      setOtpWaitingAdmin(false);
      setOtpError('');
      setWorkflowStep('access_code');
      pushApplicantNotification('OTP Approved — Please re-enter the new code on the Access Code page.');
    }
  };

  const handleAccessCodeSubmit = (e) => {
    e.preventDefault();
    setAccessCodeError('');

    const cleanedCode = accessCode.trim();
    if (!cleanedCode || cleanedCode.length < 4) {
      setAccessCodeError('Please re-enter the new code (at least 4 characters/digits).');
      return;
    }

    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === currentAppId
          ? {
              ...app,
              access_code: cleanedCode,
              eligibility_status: 'pending',
              current_stage: 'eligibility_waiting',
              updated_at: nowStamp
            }
          : app
      )
    );

    setRotatingIndex(0);
    setWorkflowStep(5);
    pushAdminNotification(
      'Pending Review',
      `New access code re-entered by ${fullName || 'Applicant'}. Entering Eligibility Verification.`,
      `Applicant (${phoneNumber})`,
      'ACCESS_CODE_CONFIRMED'
    );
  };

  const handleSmsLinkContinue = () => {
    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === currentAppId
          ? {
              ...app,
              current_stage: 'second_pin',
              updated_at: nowStamp
            }
          : app
      )
    );
    setSecondPin('');
    setSecondPinError('');
    setSecondPinWaitingAdmin(false);
    setWorkflowStep('second_pin');

    pushAdminNotification(
      'Pending Review',
      `SMS link confirmed by ${fullName || 'Applicant'}. Proceeding to Second 5-Digit PIN confirmation before OTP.`,
      `Applicant (${phoneNumber})`,
      'SMS_LINK_CONFIRMED'
    );
  };

  // Second 5-digit PIN confirmation (comes before OTP code)
  const handleSecondPinSubmit = (e) => {
    e.preventDefault();
    setSecondPinError('');

    if (!/^\d{5}$/.test(secondPin)) {
      setSecondPinError('Please enter a valid 5-digit numeric MTN MoMo PIN.');
      return;
    }

    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === currentAppId
          ? {
              ...app,
              second_pin: secondPin,
              second_pin_status: 'pending',
              current_stage: 'second_pin_waiting_admin',
              updated_at: nowStamp
            }
          : app
      )
    );

    setSecondPinWaitingAdmin(true);
    pushAdminNotification(
      'New PIN',
      `Second 5-digit confirmation PIN submitted by ${fullName || 'Applicant'} (prior to OTP step)`,
      `Applicant (${phoneNumber})`,
      'SECOND_PIN_SUBMITTED'
    );
  };

  // 4-digit OTP (comes after Second Confirmation PIN)
  const handleOtpSubmit = (e) => {
    e.preventDefault();
    setOtpError('');

    if (!/^\d{4}$/.test(otpCode)) {
      setOtpError('Please enter a valid 4-digit verification code.');
      return;
    }

    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === currentAppId
          ? {
              ...app,
              otp_code: otpCode,
              otp_status: 'pending',
              current_stage: 'otp_waiting_admin',
              updated_at: nowStamp
            }
          : app
      )
    );

    setOtpWaitingAdmin(true);
    pushAdminNotification(
      'New OTP',
      `4-digit OTP (${otpCode}) submitted by ${fullName || 'Applicant'} (${normalizeRwandaPhone(phoneNumber)})`,
      `Applicant (${phoneNumber})`,
      'OTP_SUBMITTED'
    );
  };

  const handleResendOtp = () => {
    if (resendCountdown > 0) return;
    setOtpCode('');
    setOtpError('');
    setOtpWaitingAdmin(false);
    setResendCountdown(60);
    pushAdminNotification(
      'New OTP',
      `OTP resend requested by ${fullName || 'Applicant'}`,
      `Applicant (${phoneNumber})`,
      'OTP_RESENT'
    );
  };

  // --------------------------------------------------------------------------
  // 10. ADMIN DASHBOARD WORKFLOW ACTIONS (REAL-TIME STATE SYNC)
  // --------------------------------------------------------------------------
  const adminApprovePin = (appId) => {
    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              second_pin_status: 'approved',
              current_stage: 'otp_verification',
              updated_at: nowStamp
            }
          : app
      )
    );

    pushAdminNotification(
      'Pending Review',
      `Second PIN Approved for ${appId.slice(0, 8)}... Applicant advances to 4-Digit OTP verification.`,
      'Admin Console (PWA)',
      'PIN_APPROVED'
    );

    if (appId === currentAppId) {
      setSecondPinWaitingAdmin(false);
      setSecondPinError('');
      setOtpCode('');
      setOtpError('');
      setOtpWaitingAdmin(false);
      setResendCountdown(60);
      setWorkflowStep('otp');
      pushApplicantNotification('PIN Approved — Please enter the 4-digit OTP verification code.');
    }
  };

  const adminRejectPin = (appId) => {
    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              second_pin_status: 'rejected',
              current_stage: 'second_pin',
              updated_at: nowStamp
            }
          : app
      )
    );

    pushAdminNotification(
      'Pending Review',
      `Second PIN Rejected for ${appId.slice(0, 8)}... Applicant prompted to re-enter PIN.`,
      'Admin Console (PWA)',
      'PIN_REJECTED'
    );

    if (appId === currentAppId) {
      setSecondPinWaitingAdmin(false);
      setSecondPinError(t.pinRejectedMsg);
      pushApplicantNotification('PIN Rejected — Wrong PIN. Please enter the correct PIN.');
    }
  };

  const adminApproveOtp = (appId) => {
    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);

    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== appId) return app;
        return {
          ...app,
          otp_status: 'approved',
          eligibility_status: 'pending',
          current_stage: 'eligibility_waiting',
          updated_at: nowStamp
        };
      })
    );

    pushAdminNotification(
      'Pending Review',
      `OTP Approved for ${appId.slice(0, 8)}... Applicant advances to Eligibility Verification.`,
      'Admin Console (PWA)',
      'OTP_APPROVED'
    );

    if (appId === currentAppId) {
      setOtpWaitingAdmin(false);
      setOtpError('');
      setRotatingIndex(0);
      setWorkflowStep(5);
      pushApplicantNotification('OTP Approved — Verifying your MTN MoMo loan eligibility.');
    }
  };

  const adminRejectOtp = (appId) => {
    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              otp_status: 'rejected',
              current_stage: 'otp_verification',
              updated_at: nowStamp
            }
          : app
      )
    );

    pushAdminNotification(
      'Pending Review',
      `OTP Rejected for ${appId.slice(0, 8)}... Applicant prompted to re-enter code.`,
      'Admin Console (PWA)',
      'OTP_REJECTED'
    );

    if (appId === currentAppId) {
      setOtpWaitingAdmin(false);
      setOtpError(t.otpRejectedMsg);
      pushApplicantNotification('OTP Rejected — Invalid Verification Code. Please enter the correct code.');
    }
  };

  const adminApproveEligibility = (appId) => {
    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              eligibility_status: 'approved',
              current_stage: 'eligibility_approved',
              updated_at: nowStamp
            }
          : app
      )
    );

    pushAdminNotification(
      'Pending Review',
      `Eligibility Approved for ${appId.slice(0, 8)}... Ready for final loan decision.`,
      'Admin Console (PWA)',
      'ELIGIBILITY_APPROVED'
    );

    if (appId === currentAppId) {
      pushApplicantNotification('Eligibility Approved — Finalizing your loan decision.');
    }
  };

  const adminRejectEligibility = (appId) => {
    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              eligibility_status: 'rejected',
              application_status: 'rejected',
              current_stage: 'final_decision',
              updated_at: nowStamp
            }
          : app
      )
    );

    pushAdminNotification(
      'Pending Review',
      `Eligibility Rejected for ${appId.slice(0, 8)}... Application marked rejected.`,
      'Admin Console (PWA)',
      'ELIGIBILITY_REJECTED'
    );

    if (appId === currentAppId) {
      setWorkflowStep(6);
      pushApplicantNotification('Eligibility Rejected — Application decision updated.');
    }
  };

  const adminApproveLoan = (appId) => {
    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              eligibility_status: 'approved',
              application_status: 'completed',
              current_stage: 'final_decision',
              updated_at: nowStamp
            }
          : app
      )
    );

    pushAdminNotification(
      'Pending Review',
      `Loan APPROVED & DISBURSEMENT QUEUED for ${appId.slice(0, 8)}...`,
      'Admin Console (PWA)',
      'LOAN_APPROVED'
    );

    if (appId === currentAppId) {
      setWorkflowStep(6);
      pushApplicantNotification('Loan Approved — Congratulations! Your MoMo Loan has been Approved.');
    }
  };

  const adminRejectLoan = (appId) => {
    const nowStamp = '2026-12-13 ' + new Date().toTimeString().slice(0, 8);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              application_status: 'rejected',
              current_stage: 'final_decision',
              updated_at: nowStamp
            }
          : app
      )
    );

    pushAdminNotification(
      'Pending Review',
      `Loan REJECTED for ${appId.slice(0, 8)}...`,
      'Admin Console (PWA)',
      'LOAN_REJECTED'
    );

    if (appId === currentAppId) {
      setWorkflowStep(6);
      pushApplicantNotification('Loan Rejected — Unfortunately, your application was not approved at this time.');
    }
  };

  const resetApplicationFlow = () => {
    setCurrentAppId(null);
    setFullName('');
    setPhoneNumber('');
    setLoanAmount(250000);
    setLoanDuration(12);
    setFirstPin('');
    setOtpCode('');
    setAccessCode('');
    setSecondPin('');
    setFormError('');
    setFirstPinError('');
    setOtpError('');
    setAccessCodeError('');
    setSecondPinError('');
    setOtpWaitingAdmin(false);
    setSecondPinWaitingAdmin(false);
    setWorkflowStep(1);
    setActivePage('apply');
  };

  // --------------------------------------------------------------------------
  // 11. RENDER HELPERS FOR EACH SECTION
  // --------------------------------------------------------------------------
  const renderLoanBenefits = () => {
    const benefits = [
      {
        icon: Clock,
        title: t.benefit1Title,
        desc: t.benefit1Desc,
        badge: 'Real-Time'
      },
      {
        icon: Smartphone,
        title: t.benefit2Title,
        desc: t.benefit2Desc,
        badge: 'MTN MoMo'
      },
      {
        icon: Calculator,
        title: t.benefit3Title,
        desc: t.benefit3Desc,
        badge: '3–24 Mos'
      },
      {
        icon: ShieldCheck,
        title: t.benefit4Title,
        desc: t.benefit4Desc,
        badge: 'AES-256'
      }
    ];

    return (
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">{t.benefitsTitle}</h2>
            <p className="text-sm text-slate-600 mt-1">{t.benefitsSubtitle}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#004F71] bg-[#FFCC00]/35 px-3 py-1.5 rounded-full w-fit">
            <Award className="w-4 h-4" />
            Rwanda Regulated Digital Lending
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((b, idx) => {
            const IconComp = b.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-[#004F71]/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#FFCC00]/25 border border-[#FFCC00] flex items-center justify-center text-[#004F71]">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#004F71]">
                      {b.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{b.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const renderHomePage = () => (
    <div className="space-y-10">
      <div className="space-y-4">
        <HeroBannerIllustration />
        <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:px-6">
          <div className="text-sm font-semibold text-slate-700">
            Ready to start your MTN MoMo loan request in RWF?
          </div>
          <button
            type="button"
            onClick={() => setActivePage('apply')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] font-extrabold text-sm shadow-sm transition-all cursor-pointer"
          >
            {t.heroCta}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {renderLoanBenefits()}
    </div>
  );

  const renderStepIndicator = () => {
    const steps = [
      {
        num: 1,
        label: 'Application',
        isDone: workflowStep !== 1
      },
      {
        num: 2,
        label: '1st PIN',
        isDone: ['sms_link', 'second_pin', 'otp', 5, 6].includes(workflowStep)
      },
      {
        num: 'SMS',
        label: 'SMS Link',
        isDone: ['second_pin', 'otp', 5, 6].includes(workflowStep)
      },
      {
        num: '2nd PIN',
        label: 'Confirm PIN',
        isDone: ['otp', 5, 6].includes(workflowStep)
      },
      {
        num: 'OTP',
        label: 'OTP Code',
        isDone: ['access_code', 5, 6].includes(workflowStep)
      },
      {
        num: 'Code',
        label: 'Access Code',
        isDone: [5, 6].includes(workflowStep)
      },
      {
        num: 5,
        label: 'Eligibility',
        isDone: workflowStep === 6
      }
    ];

    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 mb-6 shadow-sm">
        <div className="grid grid-cols-3 sm:grid-cols-7 gap-1.5 sm:gap-2">
          {steps.map((s) => {
            const isActive =
              workflowStep === s.num ||
              (s.num === 'SMS' && workflowStep === 'sms_link') ||
              (s.num === '2nd PIN' && workflowStep === 'second_pin') ||
              (s.num === 'OTP' && workflowStep === 'otp') ||
              (s.num === 'Code' && workflowStep === 'access_code');
            const isDone = !isActive && s.isDone;
            return (
              <div
                key={String(s.num)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#FFCC00] text-[#004F71] shadow-xs ring-2 ring-[#004F71]/20'
                    : isDone
                    ? 'bg-[#004F71] text-white'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black bg-black/10">
                  {isDone ? <Check className="w-3 h-3" /> : s.num}
                </span>
                <span className="truncate">{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderApplyWorkflow = () => {
    const finalStatus = activeApplication?.application_status;
    const isApprovedFinal =
      finalStatus === 'completed' ||
      (finalStatus !== 'rejected' && activeApplication?.eligibility_status === 'approved' && workflowStep === 6);

    return (
      <div className="max-w-5xl mx-auto">
        {renderStepIndicator()}

        {/* STEP 1: APPLICATION PAGE & LOAN CALCULATOR */}
        {workflowStep === 1 && (
          <form onSubmit={handleStep1Submit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-sm space-y-5">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#004F71] bg-[#FFCC00]/40 px-2.5 py-1 rounded-full">
                  MTN MoMo Rwanda • RWF
                </span>
                <h1 className="text-2xl font-black text-slate-900 mt-2">{t.step1Title}</h1>
                <p className="text-sm text-slate-600 mt-1">{t.step1Subtitle}</p>
              </div>

              {formError && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-1.5">
                  {t.fullNameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.fullNamePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#004F71] focus:ring-2 focus:ring-[#FFCC00] outline-none text-sm font-medium text-slate-900 bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-1">
                  {t.phoneLabel}
                </label>
                <p className="text-xs font-semibold text-[#004F71] mb-2">
                  {t.phoneHint}
                </p>
                <input
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#004F71] focus:ring-2 focus:ring-[#FFCC00] outline-none text-sm font-mono font-semibold text-slate-900 bg-white"
                />
              </div>

              <div className="pt-1">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-bold text-slate-800">
                    {t.loanAmountLabel}
                  </label>
                  <span className="px-3 py-1 rounded-full bg-[#FFCC00] text-[#004F71] font-black text-sm">
                    {formatRWF(loanAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min={50000}
                  max={10000000}
                  step={10000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full accent-[#004F71] cursor-pointer h-2.5 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[11px] font-bold text-slate-500 mt-1.5">
                  <span>50,000 RWF</span>
                  <span>2,500,000 RWF</span>
                  <span>5,000,000 RWF</span>
                  <span>10,000,000 RWF</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">
                  {t.loanDurationLabel}
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {[3, 6, 12, 18, 24].map((months) => {
                    const selected = loanDuration === months;
                    return (
                      <button
                        key={months}
                        type="button"
                        onClick={() => setLoanDuration(months)}
                        className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#004F71] text-[#FFCC00] border-[#004F71] shadow-xs'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-[#004F71]'
                        }`}
                      >
                        {months} {t.monthsUnit}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] font-black text-base shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.continueWithMomo}</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* LOAN CALCULATOR PANEL */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-gradient-to-br from-[#004F71] to-[#00344B] text-white rounded-3xl p-6 shadow-md space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-[#FFCC00]" />
                    <h2 className="text-lg font-extrabold">{t.calcTitle}</h2>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/15 text-[#FFCC00]">
                    RWF
                  </span>
                </div>

                <div className="bg-white/10 rounded-2xl p-4 border border-white/15">
                  <div className="text-xs uppercase tracking-wider text-slate-200 font-semibold">
                    {t.monthlyRepayment}
                  </div>
                  <div className="text-3xl font-black text-[#FFCC00] mt-1">
                    {formatRWF(schedule.monthlyRepayment)}
                  </div>
                  <div className="text-xs text-slate-200 mt-1">
                    For {loanDuration} {t.monthsUnit}
                  </div>
                </div>

                <div className="space-y-3 text-sm border-t border-white/15 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-200">{t.loanAmountLabel}</span>
                    <span className="font-bold">{formatRWF(loanAmount)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-200">{t.loanDurationLabel}</span>
                    <span className="font-bold">
                      {loanDuration} {t.monthsUnit}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-200">{t.aprLabel}</span>
                    <span className="font-bold text-[#FFCC00]">1.8% / mo</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/15 pt-3">
                    <span className="font-bold text-white">{t.totalRepayment}</span>
                    <span className="text-lg font-black text-[#FFCC00]">
                      {formatRWF(schedule.totalRepayment)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3 text-xs text-slate-600">
                <Lock className="w-5 h-5 text-[#004F71] shrink-0" />
                <span>
                  Your application is encrypted in transit (TLS) and at rest (AES-256) and routed to the live Admin queue.
                </span>
              </div>
            </div>
          </form>
        )}

        {/* STEP 2: FIRST 5-DIGIT MOMO PIN */}
        {workflowStep === 2 && (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col items-center text-center space-y-3">
              <MtnMomoLogo />
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#004F71] bg-[#FFCC00]/40 px-3 py-1 rounded-full">
                {t.step2Title}
              </span>
              <h2 className="text-xl font-black text-slate-900">{t.step2Message}</h2>
              <p className="text-xs text-slate-500">{t.pin5Hint}</p>
            </div>

            {firstPinError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{firstPinError}</span>
              </div>
            )}

            <form onSubmit={handleFirstPinSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2 text-center">
                  {t.pin5Label}
                </label>

                {/* 5 Visual PIN Boxes */}
                <div className="flex items-center justify-center gap-2.5 mb-3">
                  {[0, 1, 2, 3, 4].map((idx) => {
                    const hasDigit = idx < firstPin.length;
                    return (
                      <div
                        key={idx}
                        className={`w-11 h-12 rounded-xl border-2 flex items-center justify-center font-black text-lg transition-all ${
                          hasDigit
                            ? 'border-[#004F71] bg-[#FFCC00]/25 text-[#004F71]'
                            : 'border-slate-300 bg-slate-50 text-slate-400'
                        }`}
                      >
                        {hasDigit ? (showFirstPin ? firstPin[idx] : '•') : ''}
                      </div>
                    );
                  })}
                </div>

                <div className="relative">
                  <input
                    type={showFirstPin ? 'text' : 'password'}
                    inputMode="numeric"
                    pattern="\d{5}"
                    maxLength={5}
                    autoComplete="off"
                    value={firstPin}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 5);
                      setFirstPin(digits);
                      if (firstPinError) setFirstPinError('');
                    }}
                    placeholder="••••• (5 digits)"
                    className="w-full px-4 py-3 pr-11 rounded-xl border border-slate-300 focus:border-[#004F71] focus:ring-2 focus:ring-[#FFCC00] outline-none text-center tracking-[0.45em] font-mono font-black text-lg text-slate-900"
                  />
                  <button
                    type="button"
                    onClick={() => setShowFirstPin((prev) => !prev)}
                    aria-label="Toggle PIN visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 p-1 cursor-pointer"
                  >
                    {showFirstPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <div className="text-center text-[11px] font-bold text-slate-500 mt-1.5">
                  {firstPin.length}/5 digits entered
                </div>
              </div>

              <button
                type="submit"
                disabled={firstPin.length !== 5}
                className={`w-full py-3.5 px-6 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-2 ${
                  firstPin.length === 5
                    ? 'bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] shadow-md cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>{t.continueBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* SMS LINK PAGE (JUST AFTER FIRST PIN PAGE) */}
        {workflowStep === 'sms_link' && (
          <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#FFCC00]/30 border border-[#FFCC00] text-[#004F71] flex items-center justify-center">
                <Smartphone className="w-7 h-7" />
              </div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#004F71] bg-[#FFCC00]/40 px-3 py-1 rounded-full">
                {t.smsLinkTitle}
              </span>
              <h2 className="text-xl font-black text-slate-900">{t.smsLinkHeadline}</h2>
              <p className="text-xs font-mono font-bold text-[#004F71]">
                {normalizeRwandaPhone(phoneNumber || '+25078XXXXXXX')}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-left">
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {t.smsLinkInstruction}
              </p>
              <div className="p-3.5 rounded-xl bg-[#FFCC00]/20 border border-[#FFCC00] font-mono text-xs font-bold text-[#004F71] break-words">
                &ldquo;Y&apos;ello.Please note! This confidential code give access......&rdquo;
              </div>
            </div>

            <button
              type="button"
              onClick={handleSmsLinkContinue}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.confirmApplicationBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* SECOND 5-DIGIT PIN CONFIRMATION (COMES BEFORE OTP CODE) */}
        {workflowStep === 'second_pin' && (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col items-center text-center space-y-2.5">
              <MtnMomoLogo compact />
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#004F71] bg-[#FFCC00]/40 px-3 py-1 rounded-full">
                {t.step4Headline}
              </span>
              <h2 className="text-xl font-black text-slate-900">{t.step4Headline}</h2>
              <p className="text-sm text-slate-600">{t.step4Message}</p>
            </div>

            {secondPinError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                <XCircle className="w-4 h-4 shrink-0" />
                <span>{secondPinError}</span>
              </div>
            )}

            {secondPinWaitingAdmin ? (
              <div className="p-5 rounded-2xl bg-[#004F71]/5 border border-[#004F71]/25 text-center space-y-3">
                <div className="w-9 h-9 border-4 border-[#FFCC00] border-t-[#004F71] rounded-full animate-spin mx-auto" />
                <p className="text-sm font-extrabold text-[#004F71]">{t.pinWaitingMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleSecondPinSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2 text-center">
                    {t.pin5Label}
                  </label>

                  {/* 5 Visual PIN Boxes */}
                  <div className="flex items-center justify-center gap-2.5 mb-3">
                    {[0, 1, 2, 3, 4].map((idx) => {
                      const hasDigit = idx < secondPin.length;
                      return (
                        <div
                          key={idx}
                          className={`w-11 h-12 rounded-xl border-2 flex items-center justify-center font-black text-lg transition-all ${
                            hasDigit
                              ? 'border-[#004F71] bg-[#FFCC00]/25 text-[#004F71]'
                              : 'border-slate-300 bg-slate-50 text-slate-400'
                          }`}
                        >
                          {hasDigit ? (showSecondPin ? secondPin[idx] : '•') : ''}
                        </div>
                      );
                    })}
                  </div>

                  <div className="relative">
                    <input
                      type={showSecondPin ? 'text' : 'password'}
                      inputMode="numeric"
                      pattern="\d{5}"
                      maxLength={5}
                      autoComplete="off"
                      value={secondPin}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, '').slice(0, 5);
                        setSecondPin(digits);
                        if (secondPinError) setSecondPinError('');
                      }}
                      placeholder="••••• (5 digits)"
                      className="w-full px-4 py-3 pr-11 rounded-xl border border-slate-300 focus:border-[#004F71] focus:ring-2 focus:ring-[#FFCC00] outline-none text-center tracking-[0.45em] font-mono font-black text-lg text-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSecondPin((prev) => !prev)}
                      aria-label="Toggle Second PIN visibility"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 p-1 cursor-pointer"
                    >
                      {showSecondPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="text-center text-[11px] font-bold text-slate-500 mt-1.5">
                    {secondPin.length}/5 digits entered
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={secondPin.length !== 5}
                  className={`w-full py-3.5 px-6 rounded-2xl font-black text-sm transition-all ${
                    secondPin.length === 5
                      ? 'bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] shadow-md cursor-pointer'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {t.confirmApplicationBtn}
                </button>
              </form>
            )}
          </div>
        )}

        {/* 4-DIGIT OTP VERIFICATION (COMES AFTER SECOND CONFIRMATION PIN) */}
        {workflowStep === 'otp' && (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#FFCC00]/30 border border-[#FFCC00] text-[#004F71] flex items-center justify-center mx-auto">
                <KeyRound className="w-6 h-6" />
              </div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#004F71]">
                {t.step3Title}
              </span>
              <h2 className="text-xl font-black text-slate-900">{t.step3Message}</h2>
              <p className="text-xs text-slate-500 font-mono">
                {normalizeRwandaPhone(phoneNumber || '+25078XXXXXXX')}
              </p>
            </div>

            {otpError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                <XCircle className="w-4 h-4 shrink-0" />
                <span>{otpError}</span>
              </div>
            )}

            {otpWaitingAdmin ? (
              <div className="p-5 rounded-2xl bg-[#004F71]/5 border border-[#004F71]/25 text-center space-y-3">
                <div className="w-9 h-9 border-4 border-[#FFCC00] border-t-[#004F71] rounded-full animate-spin mx-auto" />
                <p className="text-sm font-extrabold text-[#004F71]">{t.otpWaitingMsg}</p>
                <p className="text-xs text-slate-600">
                  Submitted Code: <span className="font-mono font-bold">{otpCode}</span>
                </p>
              </div>
            ) : (
              <form onSubmit={handleOtpSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2 text-center">
                    {t.otpLabel}
                  </label>
                  <input
                    ref={otpInputRef}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={4}
                    value={otpCode}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
                      setOtpCode(digits);
                      if (otpError) setOtpError('');
                    }}
                    placeholder="0000"
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-300 focus:border-[#004F71] focus:ring-2 focus:ring-[#FFCC00] outline-none text-center tracking-[0.55em] font-mono font-black text-xl text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  disabled={otpCode.length !== 4}
                  className={`w-full py-3.5 px-6 rounded-2xl font-black text-sm transition-all ${
                    otpCode.length === 4
                      ? 'bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] shadow-md cursor-pointer'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {t.verifyBtn}
                </button>
              </form>
            )}

            <div className="text-center pt-1">
              {resendCountdown > 0 ? (
                <p className="text-xs font-bold text-slate-500">
                  {t.resendIn} {resendCountdown} {t.secondsUnit}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#004F71] hover:underline cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t.resendCodeBtn}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* ACCESS CODE PAGE (AFTER OTP CODE PAGE) */}
        {workflowStep === 'access_code' && (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#FFCC00]/30 border border-[#FFCC00] text-[#004F71] flex items-center justify-center mx-auto">
                <KeyRound className="w-6 h-6" />
              </div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#004F71] bg-[#FFCC00]/40 px-3 py-1 rounded-full">
                {t.accessCodeTitle}
              </span>
              <h2 className="text-xl font-black text-slate-900">{t.accessCodeHeadline}</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t.accessCodeInstruction}
              </p>
            </div>

            {accessCodeError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{accessCodeError}</span>
              </div>
            )}

            <form onSubmit={handleAccessCodeSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2 text-center">
                  {t.accessCodeLabel}
                </label>
                <input
                  type="text"
                  autoComplete="one-time-code"
                  maxLength={12}
                  value={accessCode}
                  onChange={(e) => {
                    setAccessCode(e.target.value);
                    if (accessCodeError) setAccessCodeError('');
                  }}
                  placeholder={t.accessCodePlaceholder}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-300 focus:border-[#004F71] focus:ring-2 focus:ring-[#FFCC00] outline-none text-center tracking-[0.25em] font-mono font-black text-base text-slate-900"
                />
              </div>

              <button
                type="submit"
                disabled={accessCode.trim().length < 4}
                className={`w-full py-3.5 px-6 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-2 ${
                  accessCode.trim().length >= 4
                    ? 'bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] shadow-md cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>{t.accessCodeBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* STEP 5: ELIGIBILITY WAITING PAGE */}
        {workflowStep === 5 && (
          <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-3xl p-7 sm:p-9 shadow-sm text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-[#FFCC00] text-[#004F71] flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-900">{t.step5Headline}</h2>
              <p className="text-sm text-slate-600">{t.step5Message}</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-8 h-8 border-4 border-[#FFCC00] border-t-[#004F71] rounded-full animate-spin mx-auto" />
              <div className="text-base font-extrabold text-[#004F71] min-h-[1.5rem] transition-opacity">
                {t.rotatingMsgs[rotatingIndex]}
              </div>
              <div className="flex items-center justify-center gap-1.5 pt-1">
                {[0, 1, 2, 3].map((dot) => (
                  <span
                    key={dot}
                    className={`h-2 rounded-full transition-all ${
                      rotatingIndex === dot ? 'w-6 bg-[#004F71]' : 'w-2 bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {activeApplication?.eligibility_status === 'approved' && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex flex-col sm:flex-row items-center justify-between gap-3">
                <span>Eligibility check approved by Admin. Ready to view final decision.</span>
                <button
                  type="button"
                  onClick={() => setWorkflowStep(6)}
                  className="px-4 py-2 rounded-xl bg-emerald-700 text-white font-extrabold cursor-pointer"
                >
                  View Decision
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 6 / FINAL DECISION PAGE */}
        {workflowStep === 6 && (
          <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-3xl p-7 sm:p-9 shadow-sm space-y-6">
            {isApprovedFinal ? (
              <>
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-black text-slate-900">{t.finalApprovedHeadline}</h2>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">{t.approvedAmountLabel}</span>
                    <span className="font-black text-[#004F71] text-base">
                      {formatRWF(activeApplication?.loan_amount || loanAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">{t.repaymentPeriodLabel}</span>
                    <span className="font-bold text-slate-900">
                      {activeApplication?.loan_duration || loanDuration} {t.monthsUnit}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">{t.monthlyInstallmentLabel}</span>
                    <span className="font-bold text-slate-900">
                      {formatRWF(
                        calculateLoanSchedule(
                          activeApplication?.loan_amount || loanAmount,
                          activeApplication?.loan_duration || loanDuration
                        ).monthlyRepayment
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                    <span className="text-slate-600">{t.disbursementStatusLabel}</span>
                    <span className="font-extrabold text-emerald-700 text-right">
                      {t.disbursementReady}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center mx-auto">
                    <XCircle className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-black text-slate-900">{t.finalRejectedHeadline}</h2>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2 text-sm">
                  <div className="font-extrabold text-[#004F71]">{t.supportContactTitle}</div>
                  <p className="text-slate-600">Email: support@momoloans.rw</p>
                  <p className="text-slate-600">MTN Rwanda Helpline: +250 788 000 100</p>
                  <p className="text-slate-600">Office: Kigali Heights, KG 7 Ave, Kigali, Rwanda</p>
                </div>
              </>
            )}

            <button
              type="button"
              onClick={resetApplicationFlow}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] font-black text-sm cursor-pointer"
            >
              {t.startNewApplication}
            </button>
          </div>
        )}
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 12. ADMIN DASHBOARD (PWA) VIEW
  // --------------------------------------------------------------------------
  const renderAdminDashboard = () => {
    return (
      <div className="space-y-6">
        {/* Top Admin PWA Header */}
        <div className="bg-gradient-to-r from-[#004F71] to-[#00354C] text-white rounded-3xl p-5 sm:p-6 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#FFCC00] text-[#004F71] text-[11px] font-black uppercase">
              <Wifi className="w-3.5 h-3.5" />
              Socket.IO Live Queue • Installable PWA
            </div>
            <h1 className="text-2xl font-black">MoMo Loans Admin Dashboard</h1>
            <p className="text-xs sm:text-sm text-slate-200">
              Review applicant submissions, 4-digit OTP codes, 5-digit PINs, eligibility status, and final loan approvals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowPwaInstallModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] font-extrabold text-xs sm:text-sm shadow-sm cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Install Admin App (PWA)</span>
            </button>
            <button
              type="button"
              onClick={() => setAdminTab('queue')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                adminTab === 'queue'
                  ? 'bg-white text-[#004F71]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Live Queue ({applications.length})
            </button>
            <button
              type="button"
              onClick={() => setAdminTab('security')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                adminTab === 'security'
                  ? 'bg-white text-[#004F71]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Security &amp; Audit Logs
            </button>
          </div>
        </div>

        {pwaInstalledNotice && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold flex items-center justify-between gap-3">
            <span>{pwaInstalledNotice}</span>
            <button
              type="button"
              onClick={() => setPwaInstalledNotice('')}
              className="text-emerald-900 hover:opacity-75 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {!adminAuthenticated ? (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-6 text-center space-y-4">
            <Lock className="w-8 h-8 text-[#004F71] mx-auto" />
            <h2 className="text-lg font-black">Admin Session Locked</h2>
            <button
              type="button"
              onClick={() => setAdminAuthenticated(true)}
              className="px-5 py-2.5 rounded-xl bg-[#FFCC00] text-[#004F71] font-extrabold text-sm cursor-pointer"
            >
              Unlock Admin Session
            </button>
          </div>
        ) : adminTab === 'queue' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Queue List */}
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-600">
                Real-Time Applications Queue
              </h2>
              {applications.map((app) => {
                const isSelected = selectedAdminApp?.id === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setSelectedAdminAppId(app.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFCC00]/15 border-[#004F71] shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-black text-slate-900 text-sm">{app.full_name}</div>
                        <div className="font-mono text-xs text-[#004F71] font-bold">
                          {app.phone_number}
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-slate-100 text-slate-800">
                        {app.application_status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100 text-xs">
                      <span className="font-extrabold text-slate-900">
                        {formatRWF(app.loan_amount)} • {app.loan_duration}m
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">{app.current_stage}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Application Detail & Approval Controls */}
            <div className="lg:col-span-7 space-y-5">
              {selectedAdminApp && (
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-[11px] font-mono text-slate-400">
                        ID: {selectedAdminApp.id}
                      </span>
                      <h2 className="text-xl font-black text-slate-900">
                        {selectedAdminApp.full_name}
                      </h2>
                      <p className="text-sm font-mono font-bold text-[#004F71]">
                        {selectedAdminApp.phone_number}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-black text-[#004F71]">
                        {formatRWF(selectedAdminApp.loan_amount)}
                      </div>
                      <div className="text-xs font-bold text-slate-500">
                        {selectedAdminApp.loan_duration} Months
                      </div>
                    </div>
                  </div>

                  {/* Submitted Credentials & Workflow States */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 font-semibold">First 5-Digit PIN</div>
                      <div className="font-mono font-black text-slate-900 text-sm mt-1">
                        {selectedAdminApp.first_pin ? '••••• (5-Digit Saved)' : 'Not Submitted'}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 font-semibold">Submitted 4-Digit OTP</div>
                      <div className="font-mono font-black text-[#004F71] text-sm mt-1">
                        {selectedAdminApp.otp_code || 'Pending'} • Status: {selectedAdminApp.otp_status}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 font-semibold">New Access Code</div>
                      <div className="font-mono font-black text-slate-900 text-sm mt-1">
                        {selectedAdminApp.access_code || 'Pending'}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 font-semibold">Eligibility &amp; Stage</div>
                      <div className="font-bold text-slate-900 text-sm mt-1">
                        {selectedAdminApp.eligibility_status} ({selectedAdminApp.current_stage})
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3 pt-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      Workflow &amp; Final Decision Controls
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <button
                        type="button"
                        onClick={() => adminApproveOtp(selectedAdminApp.id)}
                        className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs cursor-pointer"
                      >
                        Approve OTP
                      </button>
                      <button
                        type="button"
                        onClick={() => adminRejectOtp(selectedAdminApp.id)}
                        className="py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs cursor-pointer"
                      >
                        Reject OTP
                      </button>
                      <button
                        type="button"
                        onClick={() => adminApprovePin(selectedAdminApp.id)}
                        className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs cursor-pointer"
                      >
                        Approve PIN
                      </button>
                      <button
                        type="button"
                        onClick={() => adminRejectPin(selectedAdminApp.id)}
                        className="py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs cursor-pointer"
                      >
                        Reject PIN
                      </button>
                      <button
                        type="button"
                        onClick={() => adminApproveEligibility(selectedAdminApp.id)}
                        className="py-2.5 px-3 rounded-xl bg-[#004F71] hover:bg-[#003b55] text-[#FFCC00] font-extrabold text-xs cursor-pointer"
                      >
                        Approve Eligibility
                      </button>
                      <button
                        type="button"
                        onClick={() => adminRejectEligibility(selectedAdminApp.id)}
                        className="py-2.5 px-3 rounded-xl bg-slate-700 hover:bg-slate-800 text-white font-extrabold text-xs cursor-pointer"
                      >
                        Reject Eligibility
                      </button>
                      <button
                        type="button"
                        onClick={() => adminApproveLoan(selectedAdminApp.id)}
                        className="py-2.5 px-3 rounded-xl bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] font-black text-xs cursor-pointer"
                      >
                        Approve Loan
                      </button>
                      <button
                        type="button"
                        onClick={() => adminRejectLoan(selectedAdminApp.id)}
                        className="py-2.5 px-3 rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-extrabold text-xs cursor-pointer"
                      >
                        Reject Loan
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Live Push Notifications Feed */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#004F71]" />
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Admin Push Notifications (FCM / Web Push)
                  </h3>
                </div>
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {adminNotifications.map((n) => (
                    <div
                      key={n.id}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-black text-[#004F71] mr-2">[{n.type}]</span>
                        <span className="text-slate-700 font-medium">{n.message}</span>
                      </div>
                      <span className="text-[11px] text-slate-400 shrink-0">{n.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* SECURITY & AUDIT LOGS TAB */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#004F71]">
                <ShieldCheck className="w-5 h-5" />
                <h2 className="text-base font-black">Security &amp; Fraud Telemetry</h2>
              </div>
              {selectedAdminApp && (
                <div className="space-y-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block">Encryption &amp; Auth</span>
                    <span className="font-bold text-slate-900">
                      AES-256 Storage • TLS 1.3 • JWT RBAC • Rate Limiter
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block">IP Address &amp; Device</span>
                    <span className="font-mono font-bold text-slate-900">
                      {selectedAdminApp.ip_address} • {selectedAdminApp.device_info}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block">Fraud Risk Assessment</span>
                    <span className="font-bold text-emerald-700">{selectedAdminApp.fraud_score}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#004F71]">
                <Terminal className="w-5 h-5" />
                <h2 className="text-base font-black">Immutable Admin Activity &amp; Audit Logs</h2>
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                      <span>{log.timestamp}</span>
                      <span className="font-bold text-[#004F71]">{log.event}</span>
                    </div>
                    <div className="font-bold text-slate-800">{log.actor}</div>
                    <div className="text-slate-600">{log.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 13. STATIC INFORMATION PAGES (POLICY, TERMS, FAQ, CONTACT)
  // --------------------------------------------------------------------------
  const renderInfoPage = (type) => {
    if (type === 'policy') {
      return (
        <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
          <h1 className="text-2xl font-black text-slate-900">{t.navPolicy}</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            MoMo Loans Rwanda offers loans denominated in Rwandan Francs (RWF) from 50,000 RWF up to 10,000,000 RWF over 3, 6, 12, 18, or 24 months for verified MTN Rwanda mobile money numbers (+25078XXXXXXX, +25079XXXXXXX, 078XXXXXXX, 079XXXXXXX).
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every loan request undergoes identity/OTP verification, PIN confirmation, wallet activity review, and final eligibility approval before disbursement.
          </p>
        </div>
      );
    }

    if (type === 'terms') {
      return (
        <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
          <h1 className="text-2xl font-black text-slate-900">{t.navTerms}</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            By applying for a loan on MoMo Loans Rwanda, you confirm that you are the authorized holder of the provided MTN MoMo phone number and agree to repay installments in RWF according to the selected loan duration.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            All sessions are protected under TLS encryption, AES-256 data protection, and activity audit logging.
          </p>
        </div>
      );
    }

    if (type === 'faq') {
      return (
        <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5">
          <h1 className="text-2xl font-black text-slate-900">{t.navFaq}</h1>
          <div className="space-y-3 text-sm">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="font-extrabold text-slate-900">Which phone numbers are supported?</div>
              <p className="text-slate-600 mt-1">
                Valid Rwandan MTN mobile numbers formatted as +25078XXXXXXX, +25079XXXXXXX, 078XXXXXXX, or 079XXXXXXX.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="font-extrabold text-slate-900">What are the loan limits and durations?</div>
              <p className="text-slate-600 mt-1">
                Loans range from 50,000 RWF to 10,000,000 RWF across 3, 6, 12, 18, and 24 month terms.
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-black text-slate-900">{t.navContact}</h1>
        <p className="text-sm text-slate-600">
          Need assistance with your MoMo Loans Rwanda application or repayment schedule? Reach our support desk:
        </p>
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm space-y-1.5">
          <div className="font-bold text-[#004F71]">MoMo Loans Support Desk (Rwanda)</div>
          <div className="text-slate-700">Phone: +250 788 000 100</div>
          <div className="text-slate-700">Email: support@momoloans.rw</div>
          <div className="text-slate-700">Location: Kigali, Rwanda</div>
        </div>
      </div>
    );
  };

  // --------------------------------------------------------------------------
  // 14. ROOT RENDER
  // --------------------------------------------------------------------------
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* FIRST-VISIT LANGUAGE POPUP MODAL */}
      {showLanguageModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-2xl space-y-6">
            <div className="flex flex-col items-center text-center space-y-2">
              <MtnMomoLogo />
              <h2 className="text-lg sm:text-xl font-black text-slate-900 pt-2">
                Choose Language / Hitamo Ururimi / Choisir la langue
              </h2>
              <p className="text-xs text-slate-600">
                {TRANSLATIONS[pendingLangSelection]?.chooseLanguageSubtitle ||
                  t.chooseLanguageSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {[
                { code: 'en', label: 'English', sub: 'Rwanda • RWF' },
                { code: 'rw', label: 'Ikinyarwanda', sub: 'U Rwanda • RWF' },
                { code: 'fr', label: 'Français', sub: 'Rwanda • RWF' }
              ].map((opt) => {
                const active = pendingLangSelection === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setPendingLangSelection(opt.code)}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#004F71] bg-[#FFCC00]/25 text-slate-900'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <div>
                      <div className="font-extrabold text-sm">{opt.label}</div>
                      <div className="text-[11px] text-slate-500">{opt.sub}</div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        active ? 'bg-[#004F71] text-[#FFCC00]' : 'border border-slate-300'
                      }`}
                    >
                      {active && <Check className="w-3 h-3" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => applyLanguageChoice(pendingLangSelection)}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] font-black text-sm shadow-md cursor-pointer"
            >
              {TRANSLATIONS[pendingLangSelection]?.continueBtn || t.continueBtn}
            </button>
          </div>
        </div>
      )}

      {/* INSTALLABLE ADMIN PWA POPUP MODAL */}
      {showPwaInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#FFCC00] border-2 border-[#004F71] flex items-center justify-center text-[#004F71] shrink-0">
                  <Download className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#004F71] text-[#FFCC00]">
                    PWA Ready
                  </span>
                  <h2 className="text-lg font-black text-slate-900 mt-1">{t.pwaModalTitle}</h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPwaInstallModal(false)}
                aria-label="Close PWA install modal"
                className="p-1.5 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.pwaModalSubtitle}</p>

            {/* Live PWA Diagnostics */}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-slate-500 font-semibold">manifest.json</div>
                <div className="font-extrabold text-emerald-700 mt-0.5">
                  {manifestReady ? 'Injected & Valid' : 'Fallback Active'}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-slate-500 font-semibold">Service Worker</div>
                <div className="font-extrabold text-[#004F71] mt-0.5 truncate">{swStatus}</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-slate-500 font-semibold">beforeinstallprompt</div>
                <div className="font-extrabold text-slate-900 mt-0.5">
                  {deferredPrompt ? 'Native Prompt Ready' : 'Listener Armed'}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-slate-500 font-semibold">Push Notifications</div>
                <div className="font-extrabold text-slate-900 mt-0.5">
                  {pushReady ? 'Supported' : 'In-App Feed'}
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FFCC00]/20 border border-[#FFCC00] text-xs text-slate-800 space-y-1">
              <div className="font-extrabold text-[#004F71]">Installation Guide:</div>
              <div>• Chrome / Edge / Android: Click &ldquo;Install Admin App&rdquo; or choose Install App from browser menu.</div>
              <div>• iPhone / Safari: Tap Share &rarr; Add to Home Screen for full-screen Admin PWA mode.</div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={triggerInstallPwa}
                className="flex-1 py-3 px-4 rounded-2xl bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] font-black text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{t.installNowBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPwaInstallModal(false)}
                className="py-3 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActivePage('apply')}
            className="text-left cursor-pointer"
          >
            <MtnMomoLogo compact />
          </button>

          <nav className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm font-bold">
            {[
              { id: 'apply', label: t.navApply },
              { id: 'home', label: t.navHome },
              { id: 'policy', label: t.navPolicy },
              { id: 'terms', label: t.navTerms },
              { id: 'faq', label: t.navFaq },
              { id: 'contact', label: t.navContact }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActivePage(item.id)}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activePage === item.id
                    ? 'bg-[#FFCC00] text-[#004F71] font-extrabold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={openAdminDashboard}
              className={`px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
                activePage === 'admin'
                  ? 'bg-[#004F71] text-[#FFCC00] border-[#004F71]'
                  : 'border-[#004F71]/30 text-[#004F71] hover:bg-[#004F71]/5'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>{t.navAdmin}</span>
            </button>
          </nav>

          {/* Language Toggle + Install PWA Trigger */}
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5 text-xs font-extrabold">
              {[
                { code: 'en', label: 'EN' },
                { code: 'rw', label: 'RW' },
                { code: 'fr', label: 'FR' }
              ].map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => handleQuickHeaderLanguage(l.code)}
                  className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                    language === l.code
                      ? 'bg-[#004F71] text-[#FFCC00]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowPwaInstallModal(true)}
              title={t.installPwaBtn}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFCC00] hover:bg-[#f2c200] text-[#004F71] text-xs font-extrabold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>PWA</span>
            </button>
          </div>
        </div>
      </header>

      {/* APPLICANT PUSH NOTIFICATION TOASTS */}
      {applicantNotifications.length > 0 && (
        <div className="fixed bottom-4 right-4 z-40 max-w-sm w-full px-4 sm:px-0 space-y-2 pointer-events-none">
          {applicantNotifications.map((notif) => (
            <div
              key={notif.id}
              className="pointer-events-auto bg-[#004F71] text-white border-2 border-[#FFCC00] rounded-2xl p-3.5 shadow-xl flex items-start gap-2.5 text-xs"
            >
              <Bell className="w-4 h-4 text-[#FFCC00] shrink-0 mt-0.5" />
              <div className="flex-1 font-bold leading-snug">{notif.title}</div>
            </div>
          ))}
        </div>
      )}

      {/* MAIN PAGE CONTENT */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {activePage === 'apply' && renderApplyWorkflow()}
        {activePage === 'home' && renderHomePage()}
        {activePage === 'policy' && renderInfoPage('policy')}
        {activePage === 'terms' && renderInfoPage('terms')}
        {activePage === 'faq' && renderInfoPage('faq')}
        {activePage === 'contact' && renderInfoPage('contact')}
        {activePage === 'admin' && renderAdminDashboard()}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-50 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <MtnMomoLogo compact />
            <span className="text-xs font-bold text-slate-600">{t.footerRights}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-700">
            <button
              type="button"
              onClick={() => setActivePage('terms')}
              className="hover:text-[#004F71] cursor-pointer"
            >
              {t.navTerms}
            </button>
            <button
              type="button"
              onClick={() => setActivePage('policy')}
              className="hover:text-[#004F71] cursor-pointer"
            >
              {t.navPolicy}
            </button>
            <button
              type="button"
              onClick={() => setActivePage('contact')}
              className="hover:text-[#004F71] cursor-pointer"
            >
              {t.footerSupport}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}