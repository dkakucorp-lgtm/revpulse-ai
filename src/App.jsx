import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { supabase } from './components/supabaseClient';
import { trackDailyVisit } from './utils/trackVisit';
import RevPulseAdminDashboard from './components/RevPulseAdminDashboard';
import slide1Img from './slide1.png';
import slide2Img from './slide2.png';
import slide3Img from './slide3.png';
import slide4Img from './slide4.png';

// Standard SOP (RP-SOP-001) Copy Templates
const DEFAULT_PUBLIC_HANDOFF =
  "Great question! Since this is outside our usual topics, we've sent you a quick DM so our team can give you an accurate answer.";

const getFallbackResponse = (text) => {
  const clean = String(text || '')
    .toLowerCase()
    .replace(/@[\w.]+/g, '')
    .trim();

  if (/\b(thanks|thank you|thx|ty|jazakallah|shukriya|appreciate|grateful)\b/.test(clean)) {
    return {
      isNonTrade: false,
      label: 'Simple acknowledgment',
      draft: 'You are most welcome! Thank you for reaching out—have a blessed day!',
    };
  }

  if (/^(hi|hello|hey|salam|assalam|good morning|good evening|good afternoon)\b/.test(clean)) {
    return {
      isNonTrade: false,
      label: 'Greeting',
      draft: 'Hello! Thank you for connecting with us. How can we help you today?',
    };
  }

  if (/\b(great|awesome|love this|nice|wonderful|mashallah|subhanallah|amazing)\b/.test(clean)) {
    return {
      isNonTrade: false,
      label: 'Positive feedback',
      draft: 'Thank you so much for your kind words! We truly appreciate your support—have a blessed day!',
    };
  }

  return {
    isNonTrade: true,
    label: 'Question is non-trade related',
    draft: DEFAULT_PUBLIC_HANDOFF,
  };
};

const STATUS_TABS = [
  { id: 'pending', label: 'Pending' },
  { id: 'replied', label: 'Replied' },
];

const translations = {
  en: {
    overview: "Overview",
    pricing: "Pricing",
    dashboard: "Customer Dashboard",
    knowledge: "Knowledge Center",
    legal: "Terms & Privacy",
    signIn: "Sign In",
    signOut: "Sign Out",
    getStarted: "Start 7-Day Free Trial — No Card Required",
    badge: "Multi-Industry AI Reputation & Omnichannel Suite",
    heroTitle: "Manage Customer Feedback Before Small Issues Escalate.",
    subtitle: "Protect your reputation across trades, healthcare, legal, retail, hospitality, and professional services. Generate professional draft responses and organize follow-ups with full human oversight.",
    exploreKnowledge: "📚 Explore Knowledge Center",
    howItWorks: "How It Works",
    workflowTitle: "Simple 3-Step Multi-Industry Workflow",
    workflowSubtitle: "Designed for operators across all sectors to maintain absolute control over every customer touchpoint.",
    step1Title: "Review & Feedback Intercept",
    step1Desc: "Incoming ratings, client inquiries, and platform feedback are gathered into your unified multi-channel dashboard.",
    step2Title: "Human-Approved AI Drafting",
    step2Desc: "Kaku drafts professional replies tailored to your specific industry guidelines. You retain final approval before publishing.",
    step3Title: "Omnichannel Follow-Up",
    step3Desc: "Route private resolution links or recovery sequences via SMS, WhatsApp, or Email to resolve client concerns efficiently.",
    demoTitle: "⚡ Interactive Multi-Industry Demo",
    demoSubtitle: "Select your industry and test how Kaku drafts professional private replies.",
    sampleFeedbackLabel: "Sample Feedback",
    generateBtn: "Generate Professional Private-Resolution Draft",
    generatingBtn: "Drafting Response...",
    approvedOutput: "Approved AI Output (Requires Human Review)",
    readyApproval: "Ready for Approval",
    knowledgeHeader: "RevPulse Multi-Industry Knowledge Center",
    knowledgeSubtitle: "Search across HVAC, Healthcare, Construction, Hospitality, E-Commerce, Automotive, Finance, Legal, Wellness, and Veterinary research articles.",
    searchPlaceholder: "🔍 Search HVAC, dental wait times, permit red tags, medical aesthetic reactions, veterinary bills...",
    allIndustries: "All Industries",
    askKakuTitle: "Ask Kaku / Situation Room",
    askKakuSubtitle: "Multi-Industry AI Ready",
    footerRights: "© 2026 RevPulse. All rights reserved. Operator: RevPulse Team (revpulsetools@gmail.com)",
    pricingHeader: "Transparent Pricing & Plans",
    pricingSub: "Select your tier to initialize secure checkout and instant workspace activation.",
    starterPlanBadge: "Starter Plan",
    starterPlanTitle: "Single Location",
    starterPrice: "$29",
    starterPeriod: " / month",
    starterFeature1: "✓ Assisted review-response workflow",
    starterFeature2: "✓ Strict human approval controls",
    starterFeature3: "✓ Multi-industry prompt matrices",
    proPlanBadge: "Pro Plan",
    proPlanTitle: "Multi-Location & Scale",
    proPrice: "$79",
    proPeriod: " / month",
    proFeature1: "✓ Up to 3 active locations",
    proFeature2: "✓ Omnichannel SMS, WhatsApp & Email suite",
    proFeature3: "✓ Live feedback intercept & recovery queue",
    mostPopular: "Most Popular",
    legalSubtitle: "Legal & Compliance",
    legalTitle: "RevPulse — Terms of Use & Privacy Policy",
    legalMeta: "Effective Date: November 11, 2026 | Operator: RevPulse Team (revpulsetools@gmail.com)",
    part1Title: "Part 1: Privacy Policy",
    part1Desc: "RevPulse is operated by RevPulse Team (“RevPulse,” “we,” “us,” or “our”). This Privacy Policy explains how we collect, use, share, retain, and protect information when you visit www.revpulse.tools, create an account, use the RevPulse workspace, or contact us.",
    p1Heading1: "1. Information We Collect",
    p1Text1: "We collect information you provide directly (name, email, telephone number, business name, credentials, billing info, review text, and support requests). We also collect automatic technical telemetry and integration metadata when you connect business profiles.",
    p1Heading2: "2. How We Use Information",
    p1Text2: "We use information to operate the Service, administer your account and 7-day trial, generate AI-assisted review response drafts, process authorized communication workflows, and send service notices. We do not sell personal information or customer contact lists.",
    p1Heading3: "3. AI-Assisted Features & Human Responsibility",
    p1Text3: "AI-generated suggestions can be imperfect. You are solely responsible for reviewing all drafts before publication, verifying legal compliance, and ensuring no sensitive information is exposed.",
    part2Title: "Part 2: Terms of Use",
    part2Desc: "These Terms of Use govern your access to the RevPulse platform provided by RevPulse Team. By creating an account or starting a trial, you agree to these terms.",
    p2Heading1: "1. Trial, Paid Plans & Billing",
    p2Text1: "RevPulse offers an unrestricted 7-day free trial without requiring a payment card upfront. Paid subscription plans are billed monthly ($29/mo Starter, $79/mo Pro). You may cancel anytime through your account settings or by emailing revpulsetools@gmail.com.",
    p2Heading2: "2. Responsible Communications & Consent",
    p2Text2: "If you use RevPulse for SMS, WhatsApp, or email messaging, you are the sender and are solely responsible for obtaining proper recipient consent, honoring opt-outs, and complying with carrier guidelines and applicable laws.",
    p2Heading3: "3. Contact Information",
    p2Text3: "For any questions regarding these terms or privacy inquiries, contact RevPulse Team directly at",
    backToOverview: "← Back to Overview"
  },
  fr: {
    overview: "Aperçu", pricing: "Tarifs", dashboard: "Tableau de bord", knowledge: "Centre de connaissances", legal: "Conditions & Confidentialité",
    signIn: "Connexion", signOut: "Déconnexion", getStarted: "Commencer l'essai gratuit de 7 jours — Sans carte",
    badge: "Suite IA multi-sectorielle pour la réputation", heroTitle: "Gérez les avis clients avant que les petits problèmes ne s'aggravent.",
    subtitle: "Protégez votre réputation dans tous les secteurs avec un contrôle humain total.", exploreKnowledge: "📚 Explorer le centre de connaissances",
    howItWorks: "Comment ça marche", workflowTitle: "Flux de travail multi-sectoriel simple en 3 étapes",
    workflowSubtitle: "Conçu pour les opérateurs de tous secteurs.", step1Title: "Interception des avis et retours",
    step1Desc: "Les retours sont centralisés dans votre tableau de bord unifié.", step2Title: "Rédaction IA approuvée par l'humain",
    step2Desc: "Kaku rédige des réponses professionnelles avec approbation finale.", step3Title: "Suivi omnicanal",
    step3Desc: "Relances par SMS, WhatsApp ou e-mail.", demoTitle: "⚡ Démo interactive multi-sectorielle",
    demoSubtitle: "Sélectionnez votre secteur et testez Kaku.", sampleFeedbackLabel: "Exemple de retour",
    generateBtn: "Générer un projet de résolution privée", generatingBtn: "Rédaction en cours...",
    approvedOutput: "Sortie IA approuvée (Révision humaine requise)", readyApproval: "Prêt pour approbation",
    knowledgeHeader: "Centre de connaissances RevPulse", knowledgeSubtitle: "Recherchez parmi les articles multi-sectoriels.",
    searchPlaceholder: "🔍 Rechercher HVAC, dentaires, permis...", allIndustries: "Toutes les industries",
    askKakuTitle: "Demander à Kaku / Salle de situation", askKakuSubtitle: "IA multi-sectorielle prête",
    footerRights: "© 2026 RevPulse. Tous droits réservés. Opérateur : RevPulse Team (revpulsetools@gmail.com)",
    pricingHeader: "Tarifs et Formules Transparents", pricingSub: "Sélectionnez votre formule.",
    starterPlanBadge: "Formule Débutant", starterPlanTitle: "Emplacement Unique", starterPrice: "29 $", starterPeriod: " / mois",
    starterFeature1: "✓ Flux de réponse assisté", starterFeature2: "✓ Contrôles d'approbation humaine", starterFeature3: "✓ Matrices multi-industries",
    proPlanBadge: "Formule Pro", proPlanTitle: "Multi-Emplacements & Échelle", proPrice: "79 $", proPeriod: " / mois",
    proFeature1: "✓ Jusqu'à 3 emplacements actifs", proFeature2: "✓ Suite SMS, WhatsApp et e-mail", proFeature3: "✓ File de récupération en direct",
    mostPopular: "Le Plus Populaire", legalSubtitle: "Juridique & Conformité",
    legalTitle: "RevPulse — Conditions d'utilisation & Politique de confidentialité",
    legalMeta: "Date d'effet : 11 novembre 2026 | Opérateur : RevPulse Team (revpulsetools@gmail.com)",
    part1Title: "Partie 1 : Politique de confidentialité", part1Desc: "RevPulse est exploité par RevPulse Team.",
    p1Heading1: "1. Informations collectées", p1Text1: "Coordonnées, métadonnées et textes d'avis.",
    p1Heading2: "2. Utilisation", p1Text2: "Exploitation du service et de l'essai de 7 jours.",
    p1Heading3: "3. Responsabilité humaine", p1Text3: "Vérifiez chaque brouillon avant publication.",
    part2Title: "Partie 2 : Conditions d'utilisation", part2Desc: "Conditions d'accès à RevPulse.",
    p2Heading1: "1. Essai et facturation", p2Text1: "7 jours gratuits sans carte, puis 29 $/mois ou 79 $/mois.",
    p2Heading2: "2. Communications", p2Text2: "Respectez le consentement des destinataires.",
    p2Heading3: "3. Contact", p2Text3: "Contactez RevPulse Team à", backToOverview: "← Retour à l'aperçu"
  },
  es: {
    overview: "Resumen", pricing: "Precios", dashboard: "Panel de Cliente", knowledge: "Centro de Conocimiento", legal: "Términos y Privacidad",
    signIn: "Iniciar Sesión", signOut: "Cerrar Sesión", getStarted: "Comenzar prueba gratuita de 7 días — Sin tarjeta",
    badge: "Suite de Reputación IA Multiindustria", heroTitle: "Gestione los comentarios de los clientes antes de que escalen.",
    subtitle: "Proteja su reputación con supervisión humana total.", exploreKnowledge: "📚 Explorar Centro de Conocimiento",
    howItWorks: "Cómo Funciona", workflowTitle: "Flujo de trabajo multiindustria simple de 3 pasos",
    workflowSubtitle: "Control total en cada punto de contacto.", step1Title: "Intercepción de Reseñas",
    step1Desc: "Consultas y reseñas unificadas.", step2Title: "Redacción IA con Supervisión Humana",
    step2Desc: "Kaku redacta borradores con aprobación final.", step3Title: "Seguimiento Omnicanal",
    step3Desc: "SMS, WhatsApp o Email.", demoTitle: "⚡ Demostración Interactiva",
    demoSubtitle: "Pruebe Kaku por sector.", sampleFeedbackLabel: "Comentario de Ejemplo",
    generateBtn: "Generar Borrador de Resolución Privada", generatingBtn: "Redactando...",
    approvedOutput: "Salida IA Aprobada", readyApproval: "Listo para Aprobar",
    knowledgeHeader: "Centro de Conocimiento RevPulse", knowledgeSubtitle: "Artículos por industria.",
    searchPlaceholder: "🔍 Buscar HVAC, dental, permisos...", allIndustries: "Todas las industrias",
    askKakuTitle: "Preguntar a Kaku", askKakuSubtitle: "IA Lista",
    footerRights: "© 2026 RevPulse. Operador: RevPulse Team (revpulsetools@gmail.com)",
    pricingHeader: "Precios y Planes Transparentes", pricingSub: "Elija su plan.",
    starterPlanBadge: "Plan Inicial", starterPlanTitle: "Ubicación Única", starterPrice: "$29", starterPeriod: " / mes",
    starterFeature1: "✓ Flujo asistido", starterFeature2: "✓ Aprobación humana", starterFeature3: "✓ Matrices multiindustria",
    proPlanBadge: "Plan Pro", proPlanTitle: "Multi-Ubicación", proPrice: "$79", proPeriod: " / mes",
    proFeature1: "✓ Hasta 3 ubicaciones", proFeature2: "✓ SMS, WhatsApp y Email", proFeature3: "✓ Recuperación en vivo",
    mostPopular: "Más Popular", legalSubtitle: "Legal y Cumplimiento",
    legalTitle: "RevPulse — Términos y Privacidad", legalMeta: "Vigencia: 11 de noviembre de 2026 | revpulsetools@gmail.com",
    part1Title: "Parte 1: Privacidad", part1Desc: "Operado por RevPulse Team.",
    p1Heading1: "1. Datos", p1Text1: "Datos de contacto y reseñas.", p1Heading2: "2. Uso", p1Text2: "Operación del servicio.",
    p1Heading3: "3. Responsabilidad", p1Text3: "Revise antes de publicar.", part2Title: "Parte 2: Términos",
    p2Heading1: "1. Prueba", p2Text1: "7 días sin tarjeta.", p2Heading2: "2. Mensajería", p2Text2: "Cumpla el consentimiento.",
    p2Heading3: "3. Contacto", p2Text3: "Escriba a", backToOverview: "← Volver al Resumen"
  },
  it: {
    overview: "Panoramica", pricing: "Prezzi", dashboard: "Dashboard", knowledge: "Centro Conoscenze", legal: "Termini e Privacy",
    signIn: "Accedi", signOut: "Esci", getStarted: "Inizia prova gratuita di 7 giorni — Nessuna carta richiesta",
    badge: "Suite IA Multi-Settore", heroTitle: "Gestisci i feedback prima che degenerino.",
    subtitle: "Controllo umano completo.", exploreKnowledge: "📚 Esplora il Centro Conoscenze",
    howItWorks: "Come Funziona", workflowTitle: "Flusso in 3 passaggi", workflowSubtitle: "Controllo totale.",
    step1Title: "Intercettazione Feedback", step1Desc: "Dati unificati.", step2Title: "Bozze IA approvate",
    step2Desc: "Kaku prepara risposte.", step3Title: "Follow-up Omnicanale", step3Desc: "SMS, WhatsApp o Email.",
    demoTitle: "⚡ Demo Interattiva", demoSubtitle: "Prova Kaku.", sampleFeedbackLabel: "Feedback di Esempio",
    generateBtn: "Genera Bozza", generatingBtn: "Generazione...", approvedOutput: "Output Approvato", readyApproval: "Pronto",
    knowledgeHeader: "Centro Conoscenze RevPulse", knowledgeSubtitle: "Articoli multi-settore.",
    searchPlaceholder: "🔍 Cerca HVAC...", allIndustries: "Tutte le industrie",
    askKakuTitle: "Chiedi a Kaku", askKakuSubtitle: "IA Pronta",
    footerRights: "© 2026 RevPulse. Operatore: RevPulse Team (revpulsetools@gmail.com)",
    pricingHeader: "Prezzi Trasparenti", pricingSub: "Scegli il piano.",
    starterPlanBadge: "Piano Base", starterPlanTitle: "Sede Singola", starterPrice: "$29", starterPeriod: " / mese",
    starterFeature1: "✓ Flusso assistito", starterFeature2: "✓ Approvazione umana", starterFeature3: "✓ Prompt multi-settore",
    proPlanBadge: "Piano Pro", proPlanTitle: "Multi-Sede", proPrice: "$79", proPeriod: " / mese",
    proFeature1: "✓ Fino a 3 sedi", proFeature2: "✓ SMS, WhatsApp, Email", proFeature3: "✓ Recupero live",
    mostPopular: "Più Popolare", legalSubtitle: "Legale", legalTitle: "RevPulse — Termini e Privacy",
    legalMeta: "11 novembre 2026 | revpulsetools@gmail.com", part1Title: "Privacy", part1Desc: "Gestito da RevPulse Team.",
    p1Heading1: "1. Dati", p1Text1: "Dati account e recensioni.", p1Heading2: "2. Uso", p1Text2: "Erogazione servizio.",
    p1Heading3: "3. Responsabilità", p1Text3: "Revisione umana.", part2Title: "Termini",
    p2Heading1: "1. Prova", p2Text1: "7 giorni gratuiti.", p2Heading2: "2. Consenso", p2Text2: "Rispetta le norme.",
    p2Heading3: "3. Contatti", p2Text3: "Scrivi a", backToOverview: "← Torna alla Panoramica"
  },
  ar: {
    overview: "نظرة عامة", pricing: "الأسعار", dashboard: "لوحة التحكم", knowledge: "مركز المعرفة", legal: "الشروط والخصوصية",
    signIn: "تسجيل الدخول", signOut: "تسجيل الخروج", getStarted: "ابدأ التجربة المجانية لمدة 7 أيام - لا توجد بطاقة مطلوبة",
    badge: "مجموعة الذكاء الاصطناعي للسمعة", heroTitle: "إدارة ملاحظات العملاء قبل تفاقمها.",
    subtitle: "إشراف بشري كامل.", exploreKnowledge: "📚 استكشف مركز المعرفة",
    howItWorks: "كيف تعمل المنصة", workflowTitle: "سير عمل من 3 خطوات", workflowSubtitle: "تحكم كامل.",
    step1Title: "اعتراض التقييمات", step1Desc: "تجميع موحد.", step2Title: "صياغة بموافقة بشرية",
    step2Desc: "مسودات كاكو.", step3Title: "المتابعة المتعددة", step3Desc: "رسائل وواتساب وبريد.",
    demoTitle: "⚡ عرض تفاعلي", demoSubtitle: "اختبر كاكو.", sampleFeedbackLabel: "نموذج ملاحظات",
    generateBtn: "إنشاء مسودة", generatingBtn: "جاري الصياغة...", approvedOutput: "مخرج معتمد", readyApproval: "جاهز",
    knowledgeHeader: "مركز معرفة RevPulse", knowledgeSubtitle: "مقالات متعددة القطاعات.",
    searchPlaceholder: "🔍 ابحث...", allIndustries: "جميع الصناعات",
    askKakuTitle: "اسأل كاكو", askKakuSubtitle: "جاهز",
    footerRights: "© 2026 RevPulse. فريق RevPulse (revpulsetools@gmail.com)",
    pricingHeader: "أسعار شفافة", pricingSub: "اختر باقتك.",
    starterPlanBadge: "الباقة الأساسية", starterPlanTitle: "موقع واحد", starterPrice: "$29", starterPeriod: " / شهرياً",
    starterFeature1: "✓ سير عمل مدعوم", starterFeature2: "✓ موافقة بشرية", starterFeature3: "✓ قوالب متعددة",
    proPlanBadge: "الباقة الاحترافية", proPlanTitle: "مواقع متعددة", proPrice: "$79", proPeriod: " / شهرياً",
    proFeature1: "✓ حتى 3 مواقع", proFeature2: "✓ واتساب ورسائل وبريد", proFeature3: "✓ استرداد مباشر",
    mostPopular: "الأكثر طلباً", legalSubtitle: "الشؤون القانونية", legalTitle: "RevPulse — الشروط والخصوصية",
    legalMeta: "11 نوفمبر 2026 | revpulsetools@gmail.com", part1Title: "الخصوصية", part1Desc: "بواسطة فريق RevPulse.",
    p1Heading1: "1. البيانات", p1Text1: "بيانات الحساب والتقييمات.", p1Heading2: "2. الاستخدام", p1Text2: "تشغيل الخدمة.",
    p1Heading3: "3. المسؤولية", p1Text3: "مراجعة بشرية.", part2Title: "الشروط",
    p2Heading1: "1. التجربة", p2Text1: "7 أيام مجانية.", p2Heading2: "2. الموافقة", p2Text2: "التزام القوانين.",
    p2Heading3: "3. التواصل", p2Text3: "تواصل مع", backToOverview: "← العودة إلى نظرة عامة"
  },
  ur: {
    overview: "جائزہ", pricing: "قیمتیں", dashboard: "کسٹمر ڈیش بورڈ", knowledge: "نالج سینٹر", legal: "شرائط و ضوابط",
    signIn: "سائن ان", signOut: "سائن آؤٹ", getStarted: "7 دن کا مفت ٹرائل شروع کریں — کسی کارڈ کی ضرورت نہیں",
    badge: "ملٹی انڈسٹری اے آئی سوٹ", heroTitle: "چھوٹی مشکلات بڑھنے سے پہلے سنبھالیں۔",
    subtitle: "مکمل انسانی نگرانی۔", exploreKnowledge: "📚 نالج سینٹر دریافت کریں",
    howItWorks: "یہ کیسے کام کرتا ہے", workflowTitle: "3 قدمی ورک فلو", workflowSubtitle: "مکمل کنٹرول۔",
    step1Title: "ریویو انٹرسیپٹ", step1Desc: "یکجا ڈیش بورڈ۔", step2Title: "انسانی منظوری سے ڈرافٹنگ",
    step2Desc: "کاکو کے مسودے۔", step3Title: "اومنی چینل فولو اپ", step3Desc: "ایس ایم ایس، واٹس ایپ، ای میل۔",
    demoTitle: "⚡ انٹرایکٹو ڈیمو", demoSubtitle: "کاکو آزمائیں۔", sampleFeedbackLabel: "نمونہ فیڈ بیک",
    generateBtn: "ڈرافٹ بنائیں", generatingBtn: "تیار ہو رہا ہے...", approvedOutput: "منظور شدہ آؤٹ پٹ", readyApproval: "تیار",
    knowledgeHeader: "RevPulse نالج سینٹر", knowledgeSubtitle: "مضامین تلاش کریں۔",
    searchPlaceholder: "🔍 تلاش کریں...", allIndustries: "تمام صنعتیں",
    askKakuTitle: "کاکو سے پوچھیں", askKakuSubtitle: "تیار",
    footerRights: "© 2026 RevPulse. RevPulse ٹیم (revpulsetools@gmail.com)",
    pricingHeader: "شفاف قیمتیں", pricingSub: "پلان منتخب کریں۔",
    starterPlanBadge: "اسٹارٹر پلان", starterPlanTitle: "سنگل لوکیشن", starterPrice: "$29", starterPeriod: " / مہینہ",
    starterFeature1: "✓ تعاون یافتہ ورک فلو", starterFeature2: "✓ انسانی منظوری", starterFeature3: "✓ پرامپٹ میٹرکس",
    proPlanBadge: "پرو پلان", proPlanTitle: "ملٹی لوکیشن", proPrice: "$79", proPeriod: " / مہینہ",
    proFeature1: "✓ 3 مقامات تک", proFeature2: "✓ ایس ایم ایس، واٹس ایپ، ای میل", proFeature3: "✓ لائیو ریکوری",
    mostPopular: "مقبول ترین", legalSubtitle: "قانونی", legalTitle: "RevPulse — شرائط و پرائیویسی",
    legalMeta: "11 نومبر 2026 | revpulsetools@gmail.com", part1Title: "پرائیویسی", part1Desc: "RevPulse ٹیم۔",
    p1Heading1: "1. معلومات", p1Text1: "اکاؤنٹ اور ریویوز۔", p1Heading2: "2. استعمال", p1Text2: "سروس کا اجرا۔",
    p1Heading3: "3. ذمہ داری", p1Text3: "اشاعت سے پہلے جائزہ۔", part2Title: "شرائط",
    p2Heading1: "1. ٹرائل", p2Text1: "7 دن مفت۔", p2Heading2: "2. رضامندی", p2Text2: "قوانین کی پابندی۔",
    p2Heading3: "3. رابطہ", p2Text3: "رابطہ کریں", backToOverview: "← واپس جائزہ پر"
  }
};

const verticalTranslations = {
  en: { hvac: "HVAC & Trades", dental: "Dental Practices", contractors: "General Contractors", hospitality: "Restaurants & Dining", hotels: "Hotels & Rentals", ecommerce: "E-Commerce Retail", automotive: "Auto Repair", financial: "Financial Services / CPA", legal: "Legal & Consulting", wellness: "Health & Beauty", veterinary: "Veterinary & Pets" },
  fr: { hvac: "CVC & Métiers", dental: "Cabinets Dentaires", contractors: "Entrepreneurs", hospitality: "Restaurants", hotels: "Hôtels", ecommerce: "E-Commerce", automotive: "Auto", financial: "Finance", legal: "Juridique", wellness: "Santé & Beauté", veterinary: "Vétérinaire" },
  es: { hvac: "HVAC", dental: "Dental", contractors: "Contratistas", hospitality: "Restaurantes", hotels: "Hoteles", ecommerce: "E-Commerce", automotive: "Autos", financial: "Finanzas", legal: "Legal", wellness: "Bienestar", veterinary: "Veterinaria" },
  it: { hvac: "HVAC", dental: "Dentale", contractors: "Edilizia", hospitality: "Ristoranti", hotels: "Hotel", ecommerce: "E-Commerce", automotive: "Auto", financial: "Finanza", legal: "Legale", wellness: "Benessere", veterinary: "Veterinaria" },
  ar: { hvac: "التكييف", dental: "الأسنان", contractors: "المقاولون", hospitality: "المطاعم", hotels: "الفنادق", ecommerce: "التجارة", automotive: "السيارات", financial: "المالية", legal: "القانون", wellness: "العناية", veterinary: "البيطري" },
  ur: { hvac: "ایچ وی اے سی", dental: "ڈینٹل", contractors: "کنٹریکٹرز", hospitality: "ریسٹورنٹس", hotels: "ہوٹلز", ecommerce: "ای کامرس", automotive: "آٹو", financial: "فنانس", legal: "قانونی", wellness: "صحت", veterinary: "ویٹرنری" }
};

const categoryTranslations = {
  en: { all: "All Industries", hvac: "HVAC & Trades", dental: "Dental & Healthcare", contractors: "Contractors & Permits", hospitality: "Restaurants & Dining", hotels: "Hotels & Rentals", ecommerce: "E-Commerce", automotive: "Auto Repair", financial: "Finance & CPAs", legal: "Legal & Consulting", wellness: "Health & Beauty", veterinary: "Veterinary & Pets" },
  fr: { all: "Toutes", hvac: "CVC", dental: "Dentaire", contractors: "Permis", hospitality: "Restaurants", hotels: "Hôtels", ecommerce: "E-Commerce", automotive: "Auto", financial: "Finance", legal: "Juridique", wellness: "Santé", veterinary: "Vétérinaire" },
  es: { all: "Todas", hvac: "HVAC", dental: "Dental", contractors: "Permisos", hospitality: "Restaurantes", hotels: "Hoteles", ecommerce: "E-Commerce", automotive: "Autos", financial: "Finanzas", legal: "Legal", wellness: "Salud", veterinary: "Veterinaria" },
  it: { all: "Tutte", hvac: "HVAC", dental: "Dentale", contractors: "Permessi", hospitality: "Ristoranti", hotels: "Hotel", ecommerce: "E-Commerce", automotive: "Auto", financial: "Finanza", legal: "Legale", wellness: "Salute", veterinary: "Veterinaria" },
  ar: { all: "الكل", hvac: "التكييف", dental: "الأسنان", contractors: "التصاريح", hospitality: "المطاعم", hotels: "الفنادق", ecommerce: "التجارة", automotive: "السيارات", financial: "المالية", legal: "القانون", wellness: "الصحة", veterinary: "البيطري" },
  ur: { all: "سب", hvac: "ایچ وی اے سی", dental: "ڈینٹل", contractors: "پرمٹس", hospitality: "ریسٹورنٹس", hotels: "ہوٹلز", ecommerce: "ای کامرس", automotive: "آٹو", financial: "فنانس", legal: "قانونی", wellness: "صحت", veterinary: "ویٹرنری" }
};

const verticalData = {
  hvac: { review: "Called for an AC repair on Tuesday, technician arrived late, and the bill was higher than quoted.", response: "Hello. Thank you for sharing your feedback. We regret that your service timing and billing clarity did not meet our standard. Please reach out to our service manager directly so we can review your account." },
  dental: { review: "Wait time in the lobby was over 45 minutes past my scheduled appointment slot.", response: "Hello, thank you for your feedback. We strive to respect your time and apologize for the delay during your visit. Please contact our practice manager so we can assist you." },
  contractors: { review: "County inspector flagged our project for an unpermitted patio enclosure. Very stressed!", response: "Hello. We take building compliance seriously and are coordinating directly with the county office to resolve this permit inspection item immediately." },
  hospitality: { review: "Ordered takeout online, drove home, and realized two entrees were completely missing.", response: "Hello. We apologize for the missing items in your takeout order. Please reach out to our manager directly so we can issue an immediate refund." },
  hotels: { review: "Arrived at the rental property and the smart lock code didn't work for 30 minutes in the cold.", response: "Hello. We sincerely apologize for the lockbox delay upon your arrival. Please contact us directly so we can make this right." },
  ecommerce: { review: "My package tracking number has been stuck on 'Label Created' for 5 days with no update.", response: "Hello. Thank you for bringing this fulfillment delay to our attention. We are investigating with the carrier immediately." },
  automotive: { review: "Brought my car in for a squeak, and was told I needed $1,200 in extra unneeded flushes.", response: "Hello. Let's review the digital inspection photos together so we can clarify what service is truly necessary." },
  financial: { review: "Dropped off my corporate tax documents two months ago and haven't heard a single update.", response: "Hello. We apologize for the communication gap. Your return is currently in final review." },
  legal: { review: "My attorney hasn't returned my phone calls in three weeks regarding my case status.", response: "Hello. Our team is pulling your case file right now to provide a comprehensive update today." },
  wellness: { review: "Booked a balayage appointment and left with hair that turned out bright orange and damaged.", response: "Hello. Please come back into the salon this week so our master stylist can perform a complimentary corrective treatment." },
  veterinary: { review: "Was hit with a massive surprise bill at discharge without anyone discussing costs beforehand.", response: "Hello. Please speak with our practice director directly so we can review the itemized statement together." }
};

const knowledgeArticles = [
  { id: 1, category: 'hvac', title: 'Handling Severe 1-Star Billing & Delay Disputes (HVAC)', summary: 'Intercept arrival delays and invoice disputes early.', content: 'Acknowledge friction privately, offer a manager callback within 15 minutes, and provide a direct resolution link.' },
  { id: 2, category: 'dental', title: 'Managing Lobby Wait Times & Patient Sentiment', summary: 'Automate apology workflows when delays exceed 30 minutes.', content: 'Offer complimentary parking vouchers or priority rescheduling via SMS.' },
  { id: 3, category: 'contractors', title: 'Navigating Red-Tag Stop-Work Orders & Permitting', summary: 'Coordinate directly with county plan reviewers.', content: 'Pull required permits and communicate revised timelines transparently.' },
  { id: 4, category: 'hospitality', title: 'Preventing Silent Churn & Off-Premise Order Errors', summary: 'Resolve missing takeout items fast.', content: 'Double-check packing protocols and provide rapid manager follow-up.' }
];

const platformMetadata = [
  { key: 'google', name: 'Google Business Profile', badge: 'G', badgeBg: 'bg-blue-600/20 text-blue-400 border-blue-500/40', placeholder: 'Place ID, Google Maps link, or business name' },
  { key: 'yelp', name: 'Yelp Business Page', badge: 'Y', badgeBg: 'bg-red-600/20 text-red-400 border-red-500/40', placeholder: 'Business slug or https://www.yelp.com/biz/your-business-name' },
  { key: 'facebook', name: 'Facebook Business Page', badge: 'f', badgeBg: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/40', placeholder: 'Page ID, @handle, or https://www.facebook.com/yourpage' },
  { key: 'instagram', name: 'Instagram Business', badge: 'IG', badgeBg: 'bg-pink-600/20 text-pink-400 border-pink-500/40', placeholder: '@yourbusinesshandle, profile URL, or Business ID' },
  { key: 'trustpilot', name: 'Trustpilot Business Profile', badge: '★', badgeBg: 'bg-emerald-600/20 text-emerald-400 border-emerald-500/40', placeholder: 'yourdomain.com or https://www.trustpilot.com/review/yourdomain.com' }
];

const EMPTY_PLATFORMS = {
  google: { connected: false, details: '', pageName: '', rawInput: '', verifiedAt: null },
  yelp: { connected: false, details: '', pageName: '', rawInput: '', verifiedAt: null },
  facebook: { connected: false, details: '', pageName: '', rawInput: '', verifiedAt: null },
  instagram: { connected: false, details: '', pageName: '', rawInput: '', verifiedAt: null },
  trustpilot: { connected: false, details: '', pageName: '', rawInput: '', verifiedAt: null }
};

const createEmptyPlatforms = () => ({
  google: { ...EMPTY_PLATFORMS.google },
  yelp: { ...EMPTY_PLATFORMS.yelp },
  facebook: { ...EMPTY_PLATFORMS.facebook },
  instagram: { ...EMPTY_PLATFORMS.instagram },
  trustpilot: { ...EMPTY_PLATFORMS.trustpilot }
});

const getPlatformStorageKey = (userId) =>
  userId ? `revpulse_connected_platforms_v2_${userId}` : 'revpulse_connected_platforms_guest';

const isLegacyPlaceholderDetail = (details) => {
  if (typeof details !== 'string') return false;
  const trimmed = details.trim();
  if (!trimmed) return true;
  return /#8821\b/i.test(trimmed) || /^google business profile #\d+$/i.test(trimmed);
};

const sanitizePlatformEntry = (entry) => {
  if (!entry || typeof entry !== 'object') {
    return { connected: false, details: '', pageName: '', rawInput: '', verifiedAt: null };
  }
  const details = typeof entry.details === 'string' ? entry.details.trim() : '';
  if (!entry.connected || isLegacyPlaceholderDetail(details)) {
    return { connected: false, details: '', pageName: '', rawInput: '', verifiedAt: null };
  }
  return {
    connected: true,
    details,
    pageName: typeof entry.pageName === 'string' && entry.pageName.trim() ? entry.pageName.trim() : details,
    rawInput: typeof entry.rawInput === 'string' && entry.rawInput.trim() ? entry.rawInput.trim() : details,
    verifiedAt: entry.verifiedAt || null
  };
};

const readUserPlatforms = (user) => {
  const base = createEmptyPlatforms();
  if (!user?.id) return { platforms: base, hadLegacyData: false };
  let hadLegacyData = false;

  try {
    localStorage.removeItem(`revpulse_connected_platforms_${user.id}`);
    const raw = localStorage.getItem(getPlatformStorageKey(user.id));
    if (raw) {
      const parsed = JSON.parse(raw);
      for (const key of Object.keys(base)) {
        if (parsed?.[key]?.connected && isLegacyPlaceholderDetail(parsed[key]?.details)) hadLegacyData = true;
        base[key] = sanitizePlatformEntry(parsed?.[key]);
      }
    }
  } catch (_e) {}

  const meta = user?.user_metadata?.connected_platforms;
  if (meta && typeof meta === 'object') {
    for (const key of Object.keys(base)) {
      if (meta?.[key]?.connected && isLegacyPlaceholderDetail(meta[key]?.details)) hadLegacyData = true;
      const sanitized = sanitizePlatformEntry(meta[key]);
      if (sanitized.connected) base[key] = sanitized;
    }
  }

  return { platforms: base, hadLegacyData };
};

// Map everything into the 2 simplified folders: 'pending' or 'replied' (plus 'archived' excluded from folders)
const getFolder = (status) => {
  if (status === 'resolved' || status === 'replied' || status === 'approved') return 'replied';
  if (status === 'archived') return 'archived';
  return 'pending';
};

export default function RevPulsePlatform() {
  const [activeTab, setActiveTab] = useState('landing');
  const [selectedVertical, setSelectedVertical] = useState('hvac');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showSituationRoom, setShowSituationRoom] = useState(false);
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [dashboardSubTab, setDashboardSubTab] = useState('overview');
  const [statusFilter, setStatusFilter] = useState('pending');
  const [drafts, setDrafts] = useState({});
  const [busyQueueId, setBusyQueueId] = useState(null);
  const [toast, setToast] = useState(null);
  const [funnelData, setFunnelData] = useState([]);
  const [funnelLoading, setFunnelLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [trialRecord, setTrialRecord] = useState(null);
  const [trialActionLoading, setTrialActionLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [knowledgeSearch, setKnowledgeSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [twilioConfig, setTwilioConfig] = useState({ accountSid: '', authToken: '', phoneNumber: '', isLive: false });
  const [connectingPlatform, setConnectingPlatform] = useState(null);
  const [credentialInput, setCredentialInput] = useState('');
  const [verificationStep, setVerificationStep] = useState('enter_id');
  const [verificationChallenge, setVerificationChallenge] = useState(null);
  const [verificationCodeInput, setVerificationCodeInput] = useState('');
  const [verificationError, setVerificationError] = useState('');
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [connectedPlatforms, setConnectedPlatforms] = useState(() => createEmptyPlatforms());
  const [feedbackQueue, setFeedbackQueue] = useState([]);
  const [chatMessage, setChatMessage] = useState('');
  const [chatLogs, setChatLogs] = useState([
    { sender: 'kaku', text: 'Hello! I am Kaku, your AI reputation and multi-industry assistant. Ask me anything across HVAC, Medical, Legal, Veterinary, Restaurant, or E-Commerce operations!' }
  ]);
  const [aiResponse, setAiResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const heroSlides = [
    { image: slide1Img, badge: "AI-POWERED CUSTOMER FEEDBACK & REPUTATION", title: "Manage Customer Feedback Before Small Issues Escalate.", subtitle: "Identify concerns, generate professional draft responses, and keep every customer conversation on track — with full human oversight." },
    { image: slide2Img, badge: "MEET KAKU — YOUR AI BUSINESS ASSISTANT", title: "Better Decisions Begin With Better Guidance.", subtitle: "Ask Kaku for help with customer issues, response suggestions, and actionable next steps — across industries." },
    { image: slide3Img, badge: "OMNICHANNEL CUSTOMER CONVERSATIONS", title: "Bring Customer Conversations Into Focus.", subtitle: "Unify reviews, messages, and inquiries from multiple channels in one workspace." },
    { image: slide4Img, badge: "MULTI-INDUSTRY AI SOLUTION", title: "One Intelligent Platform. Multiple Industries.", subtitle: "Flexible customer experience management for businesses across sectors." }
  ];

  const isAdminRoute =
    typeof window !== 'undefined' &&
    (window.location.pathname.startsWith('/admin') ||
      new URLSearchParams(window.location.search).get('admin') === '1');

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    if (isAdminRoute) return;
    trackDailyVisit();
    try {
      localStorage.removeItem('revpulse_connected_platforms');
      localStorage.removeItem('revpulse_connected_platforms_guest');
    } catch (_e) {}
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isAdminRoute, heroSlides.length]);

  const loadOrCreateTrialRecord = async (user, triggerDay0Email = false) => {
    if (!user) {
      setTrialRecord(null);
      return null;
    }
    try {
      const { data, error } = await supabase
        .from('trial_subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (!error && data) {
        setTrialRecord(data);
        if (triggerDay0Email && !data.day_0_sent_at) {
          supabase.functions.invoke('trial-email-scheduler', { body: { user_id: user.id } }).catch(() => {});
        }
        return data;
      }

      const now = new Date();
      const ends = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      const { data: inserted } = await supabase
        .from('trial_subscriptions')
        .upsert({
          user_id: user.id,
          email: user.email,
          plan_status: 'trialing',
          trial_started_at: now.toISOString(),
          trial_ends_at: ends.toISOString(),
        })
        .select()
        .single();

      if (inserted) {
        setTrialRecord(inserted);
        supabase.functions.invoke('trial-email-scheduler', { body: { user_id: user.id } }).catch(() => {});
      }
      return inserted;
    } catch (_e) {
      return null;
    }
  };

  useEffect(() => {
    if (isAdminRoute) return;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setCurrentUser(session.user);
        loadOrCreateTrialRecord(session.user);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setCurrentUser(nextUser);
      if (nextUser) {
        loadOrCreateTrialRecord(nextUser);
      } else {
        setTrialRecord(null);
        setFeedbackQueue([]);
        setDrafts({});
        setFunnelData([]);
        setConnectedPlatforms(createEmptyPlatforms());
      }
    });

    return () => subscription.unsubscribe();
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute || activeTab !== 'dashboard' || !currentUser?.id) {
      setFunnelData([]);
      return;
    }
    let isMounted = true;
    setFunnelLoading(true);
    const cutoffDate = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    (async () => {
      try {
        const { data, error } = await supabase
          .from('daily_conversion_funnel')
          .select('*')
          .eq('user_id', currentUser.id)
          .gte('day', cutoffDate)
          .order('day', { ascending: false })
          .limit(14);
        if (!error && Array.isArray(data) && isMounted) setFunnelData(data.slice(0, 14));
      } catch (_e) {}
      if (isMounted) setFunnelLoading(false);
    })();

    return () => { isMounted = false; };
  }, [isAdminRoute, activeTab, currentUser?.id]);

  useEffect(() => {
    if (isAdminRoute || !currentUser?.id) {
      setFeedbackQueue([]);
      setDrafts({});
      return;
    }
    let isMounted = true;
    const mapRow = (row) => {
      const hasSavedDraft = Boolean(row.ai_private_draft?.trim());
      const fallback = hasSavedDraft
        ? { isNonTrade: false, label: null, draft: row.ai_private_draft }
        : getFallbackResponse(row.review_text);

      return {
        id: row.id,
        platform: row.platform || 'Channel',
        customer: row.reviewer_name || 'Customer',
        rating: row.rating || 3,
        vertical: row.location_id || 'General Inquiry',
        time: row.created_at ? new Date(row.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Live',
        text: row.review_text || '',
        aiDraft: fallback.draft,
        isNonTrade: fallback.isNonTrade,
        fallbackLabel: fallback.label,
        rawStatus: row.status || 'pending',
        isDm: !row.external_id && Boolean(row.external_event_id),
        recipientPageId: row.recipient_page_id || null,
        externalId:
          row.external_id ||
          row.external_event_id ||
          row.comment_id ||
          row.platform_review_id ||
          row.external_review_id ||
          null,
        isLiveDb: true
      };
    };

    supabase.from('reviews').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false }).limit(25)
      .then(({ data, error }) => {
        if (!error && Array.isArray(data) && isMounted) {
          const mapped = data.map(mapRow);
          setFeedbackQueue(mapped);
          const nextDrafts = {};
          mapped.forEach((item) => {
            nextDrafts[item.id] = item.aiDraft;
          });
          setDrafts(nextDrafts);
        }
      });

    const channel = supabase
      .channel(`public:reviews:user:${currentUser.id}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'reviews', filter: `user_id=eq.${currentUser.id}` }, (payload) => {
        if (payload?.new && isMounted) {
          const mapped = mapRow(payload.new);
          setFeedbackQueue((prev) => [mapped, ...prev]);
          setDrafts((prev) => ({
            ...prev,
            [mapped.id]: mapped.aiDraft
          }));
        }
      })
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, [isAdminRoute, currentUser?.id]);

  useEffect(() => {
    if (isAdminRoute) return;
    const { platforms, hadLegacyData } = readUserPlatforms(currentUser);
    setConnectedPlatforms(platforms);
    if (!currentUser?.id) return;

    try {
      localStorage.setItem(getPlatformStorageKey(currentUser.id), JSON.stringify(platforms));
    } catch (_e) {}
    if (hadLegacyData) {
      supabase.auth.updateUser({ data: { connected_platforms: platforms } }).catch(() => {});
    }

    let isMounted = true;
    supabase.from('channel_connections').select('platform, page_id, page_name, raw_input, verified_at, status').eq('user_id', currentUser.id)
      .then(({ data, error }) => {
        if (!error && Array.isArray(data) && isMounted && data.length > 0) {
          setConnectedPlatforms((prev) => {
            const merged = { ...prev };
            for (const row of data) {
              if (row?.platform && merged[row.platform] !== undefined) {
                const isActive = row.status !== 'disconnected' && Boolean(row.page_id);
                merged[row.platform] = isActive
                  ? { connected: true, details: row.page_id, pageName: row.page_name || row.page_id, rawInput: row.raw_input || row.page_id, verifiedAt: row.verified_at || null }
                  : { connected: false, details: '', pageName: '', rawInput: '', verifiedAt: null };
              }
            }
            return merged;
          });
        }
      });

    return () => { isMounted = false; };
  }, [isAdminRoute, currentUser?.id, currentUser?.user_metadata?.connected_platforms]);

  if (isAdminRoute) {
    return (
      <>
        <RevPulseAdminDashboard />
        <Analytics />
      </>
    );
  }

  const t = translations[selectedLanguage] || translations.en;
  const vt = verticalTranslations[selectedLanguage] || verticalTranslations.en;
  const ct = categoryTranslations[selectedLanguage] || categoryTranslations.en;
  const dt = verticalData[selectedVertical] || verticalData.hvac;
  const filteredArticles = knowledgeArticles.filter((art) => {
    const matchesSearch = art.title.toLowerCase().includes(knowledgeSearch.toLowerCase()) || art.summary.toLowerCase().includes(knowledgeSearch.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const persistPlatforms = (updater) => {
    setConnectedPlatforms((prev) => {
      const next = updater(prev);
      if (currentUser?.id) {
        try { localStorage.setItem(getPlatformStorageKey(currentUser.id), JSON.stringify(next)); } catch (_e) {}
        supabase.auth.updateUser({ data: { connected_platforms: next } }).catch(() => {});
      }
      return next;
    });
  };

  const resetConnectWizard = () => {
    setConnectingPlatform(null);
    setCredentialInput('');
    setVerificationStep('enter_id');
    setVerificationChallenge(null);
    setVerificationCodeInput('');
    setVerificationError('');
    setIsSendingCode(false);
  };

  const handleSignOutUser = async () => {
    try { await supabase.auth.signOut(); } catch (_e) {}
    setCurrentUser(null);
    setTrialRecord(null);
    setFeedbackQueue([]);
    setDrafts({});
    setFunnelData([]);
    setConnectedPlatforms(createEmptyPlatforms());
    resetConnectWizard();
    setActiveTab('landing');
  };

  const handleExtendTrialByThreeDays = async () => {
    if (!currentUser || !trialRecord || trialRecord.extended_days >= 3) return;
    setTrialActionLoading(true);
    const baseTime = new Date(trialRecord.trial_ends_at) > new Date() ? new Date(trialRecord.trial_ends_at) : new Date();
    const newEnd = new Date(baseTime.getTime() + 3 * 24 * 60 * 60 * 1000);
    const { data, error } = await supabase
      .from('trial_subscriptions')
      .update({ plan_status: 'trialing', trial_ends_at: newEnd.toISOString(), extended_days: (trialRecord.extended_days || 0) + 3, updated_at: new Date().toISOString() })
      .eq('user_id', currentUser.id).select().single();
    setTrialActionLoading(false);
    if (!error && data) {
      setTrialRecord(data);
      showToast(`Trial extended by 3 days! New end date: ${newEnd.toLocaleDateString()}.`);
    }
  };

  const handleCancelTrial = async () => {
    if (!currentUser || !trialRecord) return;
    setTrialActionLoading(true);
    const { data, error } = await supabase
      .from('trial_subscriptions')
      .update({ plan_status: 'cancelled', trial_ends_at: new Date().toISOString(), updated_at: new Date().toISOString() })
      .eq('user_id', currentUser.id).select().single();
    setTrialActionLoading(false);
    if (!error && data) {
      setTrialRecord(data);
      showToast('Your free trial has been cancelled.');
    }
  };

  const connectedPlatformList = platformMetadata.filter((p) => connectedPlatforms[p.key]?.connected);
  const pendingFeedbackCount = feedbackQueue.filter((item) => getFolder(item.rawStatus) === 'pending').length;
  const filteredFeedbackQueue = feedbackQueue.filter((item) => getFolder(item.rawStatus) === statusFilter);
  const daysRemaining = trialRecord?.trial_ends_at ? Math.max(0, Math.ceil((new Date(trialRecord.trial_ends_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24))) : 7;

  const handleGenerateResponse = () => {
    setIsGenerating(true);
    setTimeout(() => { setAiResponse(dt.response); setIsGenerating(false); }, 600);
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return showToast('Please enter both email and password.', 'error');
    try {
      if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data?.user && data?.session) {
          setCurrentUser(data.user);
          await loadOrCreateTrialRecord(data.user, true);
          setShowAuthModal(false);
          setActiveTab('dashboard');
        } else {
          showToast(`Account created! Check ${email} to confirm.`);
          setAuthMode('signin');
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setCurrentUser(data.user);
        await loadOrCreateTrialRecord(data.user, true);
        setShowAuthModal(false);
        setActiveTab('dashboard');
      }
    } catch (err) {
      showToast(`Authentication Error: ${err.message}`, 'error');
    }
  };

  const handleStripeCheckout = (planType) => {
    const links = { starter: 'https://buy.stripe.com/test_starter_29', pro: 'https://buy.stripe.com/test_pro_79' };
    window.location.href = links[planType] || 'https://stripe.com';
  };

  const handleOpenPlatformConnect = (platformKey) => {
    setConnectingPlatform(platformKey);
    const existing = connectedPlatforms[platformKey];
    setCredentialInput(existing?.rawInput || existing?.details || '');
    setVerificationStep('enter_id');
    setVerificationChallenge(null);
    setVerificationCodeInput('');
    setVerificationError('');
  };

  const handleSendVerificationCode = async (e) => {
    e.preventDefault();
    setVerificationError('');
    const rawTrimmed = credentialInput.trim();
    if (!rawTrimmed || isLegacyPlaceholderDetail(rawTrimmed)) return setVerificationError('Please enter a valid Business Page ID, @handle, or URL.');
    if (!currentUser?.email || !currentUser?.id) return setVerificationError('Please sign in first.');

    setIsSendingCode(true);
    let canonicalPageId = rawTrimmed;
    let resolvedPageName = rawTrimmed;

    try {
      const { data: resolvedData, error: resolveError } = await supabase.functions.invoke('resolve-channel', {
        body: { platform: connectingPlatform, input: rawTrimmed, user_id: currentUser.id, customer_email: currentUser.email }
      });
      if (resolveError || resolvedData?.ok === false) {
        setIsSendingCode(false);
        return setVerificationError(resolveError?.message || resolvedData?.error || 'Could not recognize that business page.');
      }
      if (resolvedData?.page_id) {
        canonicalPageId = String(resolvedData.page_id).trim();
        resolvedPageName = resolvedData.page_name ? String(resolvedData.page_name).trim() : canonicalPageId;
      }
    } catch (_e) {}

    const generatedCode = String(Math.floor(100000 + Math.random() * 900000));
    const platMeta = platformMetadata.find((p) => p.key === connectingPlatform);
    let emailSent = false;
    try {
      const { data, error } = await supabase.functions.invoke('send-channel-code', {
        body: { email: currentUser.email, platformKey: connectingPlatform, platformName: platMeta?.name || connectingPlatform, pageIdentifier: `${resolvedPageName} (${canonicalPageId})`, code: generatedCode }
      });
      if (!error && data?.sent) emailSent = true;
    } catch (_e) {}

    setIsSendingCode(false);
    setVerificationChallenge({ code: generatedCode, expiresAt: Date.now() + 10 * 60 * 1000, platformKey: connectingPlatform, details: canonicalPageId, pageName: resolvedPageName, rawInput: rawTrimmed, emailSent });
    setVerificationStep('enter_code');
  };

  const handleVerifyCodeAndLink = async (e) => {
    e.preventDefault();
    setVerificationError('');
    if (!verificationChallenge || Date.now() > verificationChallenge.expiresAt) return setVerificationError('Code expired.');
    if (verificationCodeInput.replace(/\s+/g, '') !== verificationChallenge.code) return setVerificationError('Incorrect verification code.');

    const verifiedAt = new Date().toISOString();
    const { error } = await supabase.from('channel_connections').upsert({
      user_id: currentUser.id,
      platform: verificationChallenge.platformKey,
      page_id: verificationChallenge.details,
      page_name: verificationChallenge.pageName,
      raw_input: verificationChallenge.rawInput,
      status: 'connected',
      verified_at: verifiedAt,
      updated_at: verifiedAt
    }, { onConflict: 'user_id,platform' });

    if (error) return setVerificationError(`Could not save: ${error.message}`);

    persistPlatforms((prev) => ({
      ...prev,
      [verificationChallenge.platformKey]: { connected: true, details: verificationChallenge.details, pageName: verificationChallenge.pageName, rawInput: verificationChallenge.rawInput, verifiedAt }
    }));
    resetConnectWizard();
  };

  const handleDisconnectPlatform = async (platformKey) => {
    if (currentUser?.id) {
      const { error } = await supabase.from('channel_connections').delete().eq('user_id', currentUser.id).eq('platform', platformKey);
      if (error) return showToast(`Could not remove: ${error.message}`, 'error');
    }
    persistPlatforms((prev) => ({ ...prev, [platformKey]: { connected: false, details: '', pageName: '', rawInput: '', verifiedAt: null } }));
  };

  const handleQueueAction = async (item, actionType) => {
    const draftText = (drafts[item.id] ?? item.aiDraft ?? '').trim();
    const nextStatus = actionType === 'reply' ? 'replied' : 'archived';

    setBusyQueueId(item.id);
    try {
      if (actionType === 'reply') {
        const isInstagram = String(item.platform || '').toLowerCase().includes('instagram');
        if (isInstagram) {
          if (!item.isDm && !item.externalId) {
            throw new Error('Missing Instagram comment_id on this review row.');
          }
          const { data: replyRes, error: replyErr } = await supabase.functions.invoke('send-instagram-reply', {
            body: item.isDm
              ? {
                  type: 'dm',
                  recipient_id: item.customer,
                  recipient_page_id: item.recipientPageId,
                  message: draftText,
                  user_id: currentUser.id,
                }
              : {
                  type: 'comment',
                  comment_id: item.externalId,
                  message: draftText,
                  user_id: currentUser.id,
                },
          });
          if (replyErr || replyRes?.error) {
            throw new Error(replyErr?.message || replyRes?.error || 'Instagram reply failed');
          }
        }
      }

      const payload = { status: nextStatus };
      if (actionType === 'reply') payload.ai_private_draft = draftText;

      const { error } = await supabase.from('reviews').update(payload).eq('id', item.id);
      if (error) throw error;

      setFeedbackQueue((prev) =>
        prev.map((row) =>
          row.id === item.id
            ? { ...row, rawStatus: nextStatus, aiDraft: actionType === 'reply' ? draftText : row.aiDraft }
            : row
        )
      );

      if (actionType === 'reply') showToast('Reply sent and moved to Replied.');
      else showToast('Item dismissed.');
    } catch (err) {
      showToast(`Could not complete action: ${err.message}`, 'error');
    } finally {
      setBusyQueueId(null);
    }
  };

  const handleSaveTwilioConfig = (e) => {
    e.preventDefault();
    setTwilioConfig((prev) => ({ ...prev, isLive: true }));
    showToast('Gateway credentials saved.');
  };

  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    const msg = chatMessage;
    setChatLogs((prev) => [...prev, { sender: 'user', text: msg }]);
    setChatMessage('');
    setTimeout(() => {
      setChatLogs((prev) => [...prev, { sender: 'kaku', text: `Recommended next step for "${msg}": acknowledge privately within 15 minutes and share a direct resolution link.` }]);
    }, 600);
  };

  const activePlatformMeta = platformMetadata.find((p) => p.key === connectingPlatform);
  const last14DaysFunnel = funnelData.slice(0, 14);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans relative selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {toast && (
        <div className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-xl text-xs font-semibold shadow-2xl border ${toast.type === 'error' ? 'bg-red-950 border-red-800 text-red-200' : 'bg-emerald-950 border-emerald-800 text-emerald-200'}`}>
          {toast.message}
        </div>
      )}

      <header className="border-b border-gray-800/80 bg-gray-900/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4 sm:space-x-6">
            <button onClick={() => { setActiveTab('landing'); setMobileMenuOpen(false); }} className="flex items-center space-x-2.5 bg-transparent border-none cursor-pointer">
              <img src="/logo.png" alt="RevPulse Logo" className="w-9 h-9 rounded-xl object-contain border border-purple-500/30" />
              <span className="text-lg font-extrabold text-white">RevPulse</span>
            </button>
            <nav className="hidden lg:flex space-x-5 text-sm text-gray-300 font-medium">
              <button onClick={() => setActiveTab('landing')} className={`bg-transparent border-none cursor-pointer ${activeTab === 'landing' ? 'text-blue-400 font-semibold' : ''}`}>{t.overview}</button>
              <button onClick={() => setActiveTab('pricing')} className={`bg-transparent border-none cursor-pointer ${activeTab === 'pricing' ? 'text-blue-400 font-semibold' : ''}`}>{t.pricing}</button>
              {currentUser && <button onClick={() => setActiveTab('dashboard')} className={`bg-transparent border-none cursor-pointer ${activeTab === 'dashboard' ? 'text-blue-400 font-semibold' : ''}`}>{t.dashboard}</button>}
              <button onClick={() => setActiveTab('knowledge')} className={`bg-transparent border-none cursor-pointer ${activeTab === 'knowledge' ? 'text-blue-400 font-semibold' : ''}`}>{t.knowledge}</button>
              <button onClick={() => setActiveTab('legal')} className={`bg-transparent border-none cursor-pointer ${activeTab === 'legal' ? 'text-blue-400 font-semibold' : ''}`}>{t.legal}</button>
            </nav>
          </div>
          <div className="flex items-center space-x-2.5">
            <select value={selectedLanguage} onChange={(e) => setSelectedLanguage(e.target.value)} className="bg-gray-900 text-gray-300 text-xs rounded-xl px-2.5 py-2 border border-gray-800">
              <option value="en">🌐 English</option>
              <option value="fr">🇫🇷 Français</option>
              <option value="it">🇮🇹 Italiano</option>
              <option value="es">🇪🇸 Español</option>
              <option value="ar">🇦🇪 العربية</option>
              <option value="ur">🇵🇰 اردو</option>
            </select>
            {currentUser ? (
              <button onClick={handleSignOutUser} className="text-xs text-red-400 bg-transparent border-none cursor-pointer">{t.signOut}</button>
            ) : (
              <>
                <button
                  onClick={() => { setAuthMode('signin'); setShowAuthModal(true); }}
                  className="px-3.5 py-2 bg-gray-900 hover:bg-gray-800 text-gray-200 text-xs font-semibold rounded-xl border border-gray-700 cursor-pointer"
                >
                  {t.signIn}
                </button>
                <button
                  onClick={() => { setAuthMode('signup'); setShowAuthModal(true); }}
                  className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl border-none cursor-pointer"
                >
                  {t.getStarted}
                </button>
              </>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300">☰</button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden bg-gray-900 border-b border-gray-800 px-6 py-4 flex flex-col space-y-2 text-sm">
            <button onClick={() => { setActiveTab('landing'); setMobileMenuOpen(false); }} className="text-left py-1 text-gray-300 bg-transparent border-none">{t.overview}</button>
            <button onClick={() => { setActiveTab('pricing'); setMobileMenuOpen(false); }} className="text-left py-1 text-gray-300 bg-transparent border-none">{t.pricing}</button>
            {currentUser && <button onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }} className="text-left py-1 text-gray-300 bg-transparent border-none">{t.dashboard}</button>}
            <button onClick={() => { setActiveTab('knowledge'); setMobileMenuOpen(false); }} className="text-left py-1 text-gray-300 bg-transparent border-none">{t.knowledge}</button>
            <button onClick={() => { setActiveTab('legal'); setMobileMenuOpen(false); }} className="text-left py-1 text-gray-300 bg-transparent border-none">{t.legal}</button>
            {!currentUser && (
              <button onClick={() => { setAuthMode('signin'); setShowAuthModal(true); setMobileMenuOpen(false); }} className="text-left py-1 text-blue-400 font-semibold bg-transparent border-none">
                {t.signIn}
              </button>
            )}
          </div>
        )}
      </header>

      {activeTab === 'landing' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-20 space-y-16">
          <div className="relative rounded-3xl overflow-hidden border border-blue-500/30 bg-gray-900 aspect-[21/9] min-h-[360px]">
            {heroSlides.map((slide, index) => (
              <div key={index} className={`absolute inset-0 transition-opacity duration-700 flex items-center ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none'}`}>
                <img src={slide.image} alt={slide.badge} className="absolute inset-0 w-full h-full object-cover opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/85 to-transparent" />
                <div className="relative z-20 max-w-2xl px-8 space-y-4">
                  <div className="text-xs font-semibold text-blue-300 uppercase">{slide.badge}</div>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white">{slide.title}</h1>
                  <p className="text-sm text-gray-300">{slide.subtitle}</p>
                  <div className="flex flex-wrap gap-3">
                    <button onClick={() => { setAuthMode('signup'); setShowAuthModal(true); }} className="px-5 py-3 bg-blue-600 text-white text-xs font-semibold rounded-xl border-none cursor-pointer">{t.getStarted}</button>
                    {!currentUser && (
                      <button onClick={() => { setAuthMode('signin'); setShowAuthModal(true); }} className="px-5 py-3 bg-gray-900/90 border border-gray-600 text-white text-xs font-semibold rounded-xl cursor-pointer">{t.signIn}</button>
                    )}
                    <button onClick={() => setActiveTab('knowledge')} className="px-5 py-3 bg-gray-900 border border-gray-700 text-gray-200 text-xs font-semibold rounded-xl cursor-pointer">{t.exploreKnowledge}</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <section className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl space-y-2"><h3 className="text-lg font-bold text-white">{t.step1Title}</h3><p className="text-xs text-gray-400">{t.step1Desc}</p></div>
            <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl space-y-2"><h3 className="text-lg font-bold text-white">{t.step2Title}</h3><p className="text-xs text-gray-400">{t.step2Desc}</p></div>
            <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl space-y-2"><h3 className="text-lg font-bold text-white">{t.step3Title}</h3><p className="text-xs text-gray-400">{t.step3Desc}</p></div>
          </section>

          <section className="max-w-4xl mx-auto bg-gray-900 border border-gray-800 rounded-3xl p-8 space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <div><h3 className="text-lg font-bold text-white">{t.demoTitle}</h3><p className="text-xs text-gray-400">{t.demoSubtitle}</p></div>
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(verticalData).map((k) => (
                  <button key={k} onClick={() => { setSelectedVertical(k); setAiResponse(''); }} className={`px-3 py-1 rounded-xl text-xs cursor-pointer ${selectedVertical === k ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400'}`}>{vt[k]}</button>
                ))}
              </div>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-4 text-sm text-gray-200">{dt.review}</div>
            <button onClick={handleGenerateResponse} disabled={isGenerating} className="w-full py-3 bg-indigo-600 text-white text-xs font-semibold rounded-xl border-none cursor-pointer">{isGenerating ? t.generatingBtn : t.generateBtn}</button>
            {aiResponse && <div className="bg-gray-950 border border-blue-900/50 rounded-2xl p-4 text-sm text-gray-300">{aiResponse}</div>}
          </section>
        </main>
      )}

      {activeTab === 'knowledge' && (
        <section className="py-16 px-6 max-w-5xl mx-auto space-y-6">
          <input value={knowledgeSearch} onChange={(e) => setKnowledgeSearch(e.target.value)} placeholder={t.searchPlaceholder} className="w-full bg-gray-900 border border-gray-800 rounded-2xl px-5 py-3 text-xs text-white" />
          <div className="flex flex-wrap gap-2">
            {Object.keys(ct).map((k) => (
              <button key={k} onClick={() => setSelectedCategory(k)} className={`px-3 py-1.5 rounded-xl text-xs cursor-pointer ${selectedCategory === k ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400'}`}>{ct[k]}</button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {filteredArticles.map((art) => (
              <div key={art.id} className="bg-gray-900 border border-gray-800 p-6 rounded-3xl space-y-2">
                <h3 className="text-base font-bold text-white">{art.title}</h3>
                <p className="text-xs text-gray-400">{art.summary}</p>
                <div className="bg-gray-950 p-4 rounded-2xl text-xs text-gray-300">{art.content}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'legal' && (
        <section className="py-16 px-6 max-w-4xl mx-auto space-y-6 text-sm text-gray-300">
          <h1 className="text-3xl font-extrabold text-white">{t.legalTitle}</h1>
          <p className="text-xs text-gray-400">{t.legalMeta}</p>
          <p>{t.part1Desc}</p>
          <p>{t.p2Text1}</p>
          <button onClick={() => setActiveTab('landing')} className="px-5 py-3 bg-gray-800 text-white text-xs font-semibold rounded-xl border-none cursor-pointer">{t.backToOverview}</button>
        </section>
      )}

      {activeTab === 'pricing' && (
        <section className="py-16 px-6 max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl space-y-4">
            <h3 className="text-2xl font-bold text-white">{t.starterPlanTitle}</h3>
            <div className="text-4xl font-extrabold text-white">{t.starterPrice}<span className="text-sm text-gray-400">{t.starterPeriod}</span></div>
            <button onClick={() => handleStripeCheckout('starter')} className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl border-none cursor-pointer">{t.getStarted}</button>
          </div>
          <div className="bg-gray-900 border border-blue-600/50 p-8 rounded-3xl space-y-4">
            <h3 className="text-2xl font-bold text-white">{t.proPlanTitle}</h3>
            <div className="text-4xl font-extrabold text-white">{t.proPrice}<span className="text-sm text-gray-400">{t.proPeriod}</span></div>
            <button onClick={() => handleStripeCheckout('pro')} className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl border-none cursor-pointer">{t.getStarted}</button>
          </div>
        </section>
      )}

      {activeTab === 'dashboard' && (
        <section className="py-12 px-6 max-w-7xl mx-auto space-y-8">
          <div className="flex flex-wrap justify-between items-center gap-4 bg-gray-900 border border-gray-800 p-6 rounded-3xl">
            <div>
              <h1 className="text-2xl font-extrabold text-white">Customer Dashboard</h1>
              <p className="text-xs text-gray-400">{currentUser?.email}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setDashboardSubTab('overview')} className={`px-4 py-2 rounded-xl text-xs border-none cursor-pointer ${dashboardSubTab === 'overview' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300'}`}>Overview</button>
              <button onClick={() => setDashboardSubTab('settings')} className={`px-4 py-2 rounded-xl text-xs border-none cursor-pointer ${dashboardSubTab === 'settings' ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-300'}`}>Gateway</button>
            </div>
          </div>

          {trialRecord && (
            <div className="bg-gray-900 border border-amber-500/40 p-5 rounded-3xl flex flex-wrap justify-between items-center gap-4">
              <div className="text-xs text-amber-300">Trial status: <strong>{trialRecord.plan_status}</strong> ({daysRemaining} days left)</div>
              <div className="flex gap-2">
                {trialRecord.extended_days < 3 && trialRecord.plan_status !== 'cancelled' && (
                  <button onClick={handleExtendTrialByThreeDays} disabled={trialActionLoading} className="px-3 py-2 bg-amber-600 text-white text-xs rounded-xl border-none cursor-pointer">+ Extend 3 Days</button>
                )}
                <button onClick={() => setActiveTab('pricing')} className="px-3 py-2 bg-blue-600 text-white text-xs rounded-xl border-none cursor-pointer">Subscribe</button>
                {trialRecord.plan_status === 'trialing' && (
                  <button onClick={handleCancelTrial} disabled={trialActionLoading} className="px-3 py-2 bg-gray-800 text-gray-300 text-xs rounded-xl border-none cursor-pointer">Cancel Trial</button>
                )}
              </div>
            </div>
          )}

          {dashboardSubTab === 'overview' ? (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-gray-900 border border-gray-800 p-5 rounded-2xl">
                <div className="text-xs text-gray-300">Connected Channels: <strong>{connectedPlatformList.length} / {platformMetadata.length}</strong> · Pending Feedback: <strong>{pendingFeedbackCount}</strong></div>
                <button onClick={() => { resetConnectWizard(); setShowConnectModal(true); }} className="px-4 py-2 bg-purple-600 text-white text-xs font-semibold rounded-xl border-none cursor-pointer">Connect Business Pages</button>
              </div>

              {/* Simplified 2-Folder Tabs */}
              <div className="flex flex-wrap gap-2">
                {STATUS_TABS.map((tab) => {
                  const count = feedbackQueue.filter((item) => getFolder(item.rawStatus) === tab.id).length;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setStatusFilter(tab.id)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${statusFilter === tab.id ? 'bg-blue-600 border-blue-500 text-white' : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-gray-200'}`}
                    >
                      {tab.label} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                {filteredFeedbackQueue.length === 0 ? (
                  <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 text-center text-xs text-gray-400">
                    No messages in {statusFilter === 'pending' ? 'Pending' : 'Replied'}.
                  </div>
                ) : (
                  filteredFeedbackQueue.map((item) => {
                    const folder = getFolder(item.rawStatus);
                    const currentDraft = drafts[item.id] ?? item.aiDraft ?? DEFAULT_PUBLIC_HANDOFF;
                    const isBusy = busyQueueId === item.id;

                    return (
                      <div key={item.id} className="bg-gray-900 border border-gray-800 p-5 rounded-2xl space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2 font-bold text-white">
                            <span>{item.platform} · {item.customer}</span>
                            {item.fallbackLabel && (
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                                  item.isNonTrade
                                    ? 'bg-amber-950/60 text-amber-300 border-amber-800'
                                    : 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                                }`}
                              >
                                {item.fallbackLabel}
                              </span>
                            )}
                          </div>
                          <span className="text-gray-400 uppercase">{folder}</span>
                        </div>
                        <p className="text-xs text-gray-200 bg-gray-950 border border-gray-800 p-3 rounded-xl">"{item.text}"</p>
                        <div className="bg-blue-950/20 border border-blue-900/40 p-3 rounded-xl space-y-1.5">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-blue-300">Suggested Response (Editable)</div>
                          <textarea
                            rows={2}
                            value={currentDraft}
                            onChange={(e) => setDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))}
                            disabled={isBusy}
                            className="w-full bg-gray-950 border border-gray-800 rounded-xl p-2.5 text-xs text-gray-100"
                          />
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button onClick={() => handleQueueAction(item, 'dismiss')} disabled={isBusy} className="px-3 py-1.5 bg-gray-800 text-gray-300 text-xs rounded-xl border-none cursor-pointer">Dismiss</button>
                          <button onClick={() => handleQueueAction(item, 'reply')} disabled={isBusy || !currentDraft.trim()} className="px-4 py-1.5 bg-emerald-600 text-white text-xs rounded-xl border-none cursor-pointer">
                            {isBusy ? 'Sending...' : 'Send Reply'}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
              <div className="bg-gray-900 border border-gray-800 p-6 rounded-3xl">
                <h3 className="text-base font-bold text-white mb-3">14-Day Conversion Funnel</h3>
                {funnelLoading ? <div className="text-xs text-gray-400">Loading...</div> : last14DaysFunnel.length === 0 ? <div className="text-xs text-gray-400">No funnel rows yet.</div> : (
                  <table className="w-full text-xs text-left">
                    <thead><tr className="text-gray-400 border-b border-gray-800"><th>Date</th><th>Visitors</th><th>Signups</th><th>Channels</th><th>Reviews</th></tr></thead>
                    <tbody>{last14DaysFunnel.map((r) => <tr key={r.day} className="border-b border-gray-800/50"><td>{r.day}</td><td>{r.unique_visitors}</td><td>{r.new_signups}</td><td>{r.connected_channels}</td><td>{r.reviews_ingested}</td></tr>)}</tbody>
                  </table>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSaveTwilioConfig} className="bg-gray-900 border border-gray-800 p-6 rounded-3xl grid md:grid-cols-3 gap-4">
              <input value={twilioConfig.accountSid} onChange={(e) => setTwilioConfig({ ...twilioConfig, accountSid: e.target.value })} placeholder="Twilio SID" className="bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white" required />
              <input type="password" value={twilioConfig.authToken} onChange={(e) => setTwilioConfig({ ...twilioConfig, authToken: e.target.value })} placeholder="Auth Token" className="bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white" required />
              <input value={twilioConfig.phoneNumber} onChange={(e) => setTwilioConfig({ ...twilioConfig, phoneNumber: e.target.value })} placeholder="+1..." className="bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white" required />
              <button type="submit" className="md:col-span-3 py-3 bg-emerald-600 text-white text-xs font-semibold rounded-xl border-none cursor-pointer">Save Gateway Credentials</button>
            </form>
          )}
        </section>
      )}

      {showAuthModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleAuthSubmit} className="bg-gray-900 border border-blue-500/40 rounded-3xl max-w-md w-full p-8 space-y-4 relative">
            <button type="button" onClick={() => setShowAuthModal(false)} className="absolute top-6 right-6 text-gray-400 bg-transparent border-none cursor-pointer">✕</button>
            <h3 className="text-xl font-bold text-white">{authMode === 'signin' ? 'Sign In' : 'Start 7-Day Free Trial'}</h3>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white" required />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white" required />
            <button type="submit" className="w-full py-3 bg-blue-600 text-white text-xs font-semibold rounded-xl border-none cursor-pointer">{authMode === 'signin' ? 'Sign In' : 'Activate Trial'}</button>
            <button type="button" onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')} className="w-full text-xs text-blue-400 bg-transparent border-none cursor-pointer">{authMode === 'signin' ? 'Need an account?' : 'Already have an account?'}</button>
          </form>
        </div>
      )}

      {showConnectModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-purple-500/40 rounded-3xl max-w-lg w-full p-8 space-y-4 relative">
            <button onClick={() => { setShowConnectModal(false); resetConnectWizard(); }} className="absolute top-6 right-6 text-gray-400 bg-transparent border-none cursor-pointer">✕</button>
            <h3 className="text-xl font-bold text-white">Connect Business Profiles</h3>
            {connectingPlatform && verificationStep === 'enter_id' && (
              <form onSubmit={handleSendVerificationCode} className="space-y-3">
                <input value={credentialInput} onChange={(e) => setCredentialInput(e.target.value)} placeholder={activePlatformMeta?.placeholder} className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white" required />
                {verificationError && <div className="text-xs text-red-300">{verificationError}</div>}
                <div className="flex gap-2">
                  <button type="button" onClick={resetConnectWizard} className="flex-1 py-3 bg-gray-800 text-xs rounded-xl border-none cursor-pointer">Back</button>
                  <button type="submit" disabled={isSendingCode} className="flex-1 py-3 bg-purple-600 text-white text-xs rounded-xl border-none cursor-pointer">{isSendingCode ? 'Sending...' : 'Send Code'}</button>
                </div>
              </form>
            )}
            {connectingPlatform && verificationStep === 'enter_code' && verificationChallenge && (
              <form onSubmit={handleVerifyCodeAndLink} className="space-y-3">
                <div className="text-xs text-emerald-300">Matched: {verificationChallenge.pageName} ({verificationChallenge.details})</div>
                <input value={verificationCodeInput} onChange={(e) => setVerificationCodeInput(e.target.value.replace(/\D/g, ''))} maxLength={6} placeholder="123456" className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-center font-mono text-white" required />
                {verificationError && <div className="text-xs text-red-300">{verificationError}</div>}
                <button type="submit" className="w-full py-3 bg-emerald-600 text-white text-xs rounded-xl border-none cursor-pointer">Confirm & Connect</button>
              </form>
            )}
            {!connectingPlatform && platformMetadata.map((plat) => {
              const st = connectedPlatforms[plat.key];
              return (
                <div key={plat.key} className="flex justify-between items-center p-3 bg-gray-950 border border-gray-800 rounded-2xl">
                  <div className="text-xs"><div className="font-bold text-white">{plat.name}</div><div className="text-gray-400">{st?.connected ? st.pageName : 'Not connected'}</div></div>
                  <div className="flex gap-2">
                    {st?.connected && <button onClick={() => handleDisconnectPlatform(plat.key)} className="px-2.5 py-1 bg-gray-800 text-red-300 text-xs rounded-xl border-none cursor-pointer">Remove</button>}
                    <button onClick={() => handleOpenPlatformConnect(plat.key)} className="px-3 py-1 bg-blue-600 text-white text-xs rounded-xl border-none cursor-pointer">{st?.connected ? 'Edit' : 'Connect'}</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showSituationRoom && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-blue-500/40 rounded-3xl max-w-xl w-full h-[540px] flex flex-col overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-800 flex justify-between items-center"><span className="text-sm font-bold text-white">{t.askKakuTitle}</span><button onClick={() => setShowSituationRoom(false)} className="text-gray-400 bg-transparent border-none cursor-pointer">✕</button></div>
            <div className="flex-1 overflow-y-auto p-5 space-y-3">{chatLogs.map((l, i) => <div key={i} className={`text-xs p-3 rounded-2xl ${l.sender === 'user' ? 'bg-blue-600 ml-auto max-w-[80%]' : 'bg-gray-800 max-w-[80%]'}`}>{l.text}</div>)}</div>
            <form onSubmit={handleSendChatMessage} className="p-3 border-t border-gray-800 flex gap-2"><input value={chatMessage} onChange={(e) => setChatMessage(e.target.value)} className="flex-1 bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-xs text-white" /><button type="submit" className="px-4 py-2 bg-blue-600 text-white text-xs rounded-xl border-none cursor-pointer">Send</button></form>
          </div>
        </div>
      )}

      <button onClick={() => setShowSituationRoom(true)} className="fixed bottom-6 right-6 z-40 bg-blue-600 text-white px-4 py-3 rounded-2xl shadow-xl border-none cursor-pointer text-xs font-bold">{t.askKakuTitle}</button>

      <footer className="border-t border-gray-800/80 py-8 text-center text-xs text-gray-400">{t.footerRights}</footer>
      <Analytics />
    </div>
  );
}