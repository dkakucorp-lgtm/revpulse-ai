import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { supabase } from './components/supabaseClient';
import { trackDailyVisit } from './utils/trackVisit';
import slide1Img from './slide1.png';
import slide2Img from './slide2.png';
import slide3Img from './slide3.png';
import slide4Img from './slide4.png';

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
    footerRights: "© 2026 RevPulse. All rights reserved. Operator: Imran Mateen (support@revpulse.tools)",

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
    proFeature3: "✓ Built-in Testing & Sandbox Lab",
    mostPopular: "Most Popular",

    legalSubtitle: "Legal & Compliance",
    legalTitle: "RevPulse — Terms of Use & Privacy Policy",
    legalMeta: "Effective Date: November 11, 2026 | Operator: Imran Mateen (support@revpulse.tools)",
    part1Title: "Part 1: Privacy Policy",
    part1Desc: "RevPulse is operated by Imran Mateen (“RevPulse,” “we,” “us,” or “our”). This Privacy Policy explains how we collect, use, share, retain, and protect information when you visit www.revpulse.tools, create an account, use the RevPulse workspace, or contact us.",
    p1Heading1: "1. Information We Collect",
    p1Text1: "We collect information you provide directly (name, email, telephone number, business name, credentials, billing info, review text, and support requests). We also collect automatic technical telemetry and integration metadata when you connect business profiles.",
    p1Heading2: "2. How We Use Information",
    p1Text2: "We use information to operate the Service, administer your account and 7-day trial, generate AI-assisted review response drafts, process authorized communication workflows, and send service notices. We do not sell personal information or customer contact lists.",
    p1Heading3: "3. AI-Assisted Features & Human Responsibility",
    p1Text3: "AI-generated suggestions can be imperfect. You are solely responsible for reviewing all drafts before publication, verifying legal compliance, and ensuring no sensitive information is exposed.",
    part2Title: "Part 2: Terms of Use",
    part2Desc: "These Terms of Use govern your access to the RevPulse platform provided by Imran Mateen. By creating an account or starting a trial, you agree to these terms.",
    p2Heading1: "1. Trial, Paid Plans & Billing",
    p2Text1: "RevPulse offers an unrestricted 7-day free trial without requiring a payment card upfront. Paid subscription plans are billed monthly ($29/mo Starter, $79/mo Pro). You may cancel anytime through your account settings or by emailing support@revpulse.tools.",
    p2Heading2: "2. Responsible Communications & Consent",
    p2Text2: "If you use RevPulse for SMS, WhatsApp, or email messaging, you are the sender and are solely responsible for obtaining proper recipient consent, honoring opt-outs, and complying with carrier guidelines and applicable laws.",
    p2Heading3: "3. Contact Information",
    p2Text3: "For any questions regarding these terms or privacy inquiries, contact Imran Mateen directly at",
    backToOverview: "← Back to Overview"
  },
  fr: {
    overview: "Aperçu",
    pricing: "Tarifs",
    dashboard: "Tableau de bord",
    knowledge: "Centre de connaissances",
    legal: "Conditions & Confidentialité",
    signIn: "Connexion",
    signOut: "Déconnexion",
    getStarted: "Commencer l'essai gratuit de 7 jours — Sans carte",
    badge: "Suite IA multi-sectorielle pour la réputation",
    heroTitle: "Gérez les avis clients avant que les petits problèmes ne s'aggravent.",
    subtitle: "Protégez votre réputation dans tous les secteurs (artisanat, santé, juridique, commerce, hôtellerie). Générez des réponses professionnelles et organisez vos suivis avec un contrôle humain total.",
    exploreKnowledge: "📚 Explorer le centre de connaissances",
    howItWorks: "Comment ça marche",
    workflowTitle: "Flux de travail multi-sectoriel simple en 3 étapes",
    workflowSubtitle: "Conçu pour les opérateurs de tous secteurs afin de garder le contrôle absolu sur chaque point de contact.",
    step1Title: "Interception des avis et retours",
    step1Desc: "Les notes reçues, requêtes clients et retours sont centralisés dans votre tableau de bord unifié.",
    step2Title: "Rédaction IA approuvée par l'humain",
    step2Desc: "Kaku rédige des réponses professionnelles adaptées à votre secteur. Vous conservez l'approbation finale.",
    step3Title: "Suivi omnicanal",
    step3Desc: "Acheminez des liens de résolution privée ou des séquences de relance par SMS, WhatsApp ou e-mail.",
    demoTitle: "⚡ Démo interactive multi-sectorielle",
    demoSubtitle: "Sélectionnez votre secteur et testez la rédaction de réponses par Kaku.",
    sampleFeedbackLabel: "Exemple de retour",
    generateBtn: "Générer un projet de résolution privée",
    generatingBtn: "Rédaction en cours...",
    approvedOutput: "Sortie IA approuvée (Révision humaine requise)",
    readyApproval: "Prêt pour approbation",
    knowledgeHeader: "Centre de connaissances RevPulse",
    knowledgeSubtitle: "Recherchez parmi les articles de recherche HVAC, santé, construction, hôtellerie, e-commerce, automobile, finance, juridique, bien-être et vétérinaire.",
    searchPlaceholder: "🔍 Rechercher HVAC, temps d'attente dentaires, permis, vétérinaire...",
    allIndustries: "Toutes les industries",
    askKakuTitle: "Demander à Kaku / Salle de situation",
    askKakuSubtitle: "IA multi-sectorielle prête",
    footerRights: "© 2026 RevPulse. Tous droits réservés. Opérateur : Imran Mateen (support@revpulse.tools)",

    pricingHeader: "Tarifs et Formules Transparents",
    pricingSub: "Sélectionnez votre formule pour initialiser le paiement sécurisé et l'activation instantanée.",
    starterPlanBadge: "Formule Débutant",
    starterPlanTitle: "Emplacement Unique",
    starterPrice: "29 $",
    starterPeriod: " / mois",
    starterFeature1: "✓ Flux de réponse aux avis assisté",
    starterFeature2: "✓ Contrôles stricts d'approbation humaine",
    starterFeature3: "✓ Matrices de suggestions multi-industries",
    proPlanBadge: "Formule Pro",
    proPlanTitle: "Multi-Emplacements & Échelle",
    proPrice: "79 $",
    proPeriod: " / mois",
    proFeature1: "✓ Jusqu'à 3 emplacements actifs",
    proFeature2: "✓ Suite omnicanale SMS, WhatsApp et e-mail",
    proFeature3: "✓ Laboratoire de test et bac à sable intégré",
    mostPopular: "Le Plus Populaire",

    legalSubtitle: "Juridique & Conformité",
    legalTitle: "RevPulse — Conditions d'utilisation & Politique de confidentialité",
    legalMeta: "Date d'effet : 11 novembre 2026 | Opérateur : Imran Mateen (support@revpulse.tools)",
    part1Title: "Partie 1 : Politique de confidentialité",
    part1Desc: "RevPulse est exploité par Imran Mateen (« RevPulse », « nous », « notre »). Cette politique de confidentialité explique comment nous collectons, utilisons, partageons et protégeons vos informations.",
    p1Heading1: "1. Informations que nous collectons",
    p1Text1: "Nous collectons les informations que vous fournissez directement (nom, e-mail, téléphone, nom d'entreprise, identifiants, informations de facturation).",
    p1Heading2: "2. Comment nous utilisons les informations",
    p1Text2: "Nous utilisons les informations pour exploiter le Service, administrer votre compte et votre essai de 7 jours, et générer des projets de réponse.",
    p1Heading3: "3. Fonctionnalités assistées par IA et responsabilité humaine",
    p1Text3: "Les suggestions générées par l'IA peuvent être imparfaites. Vous êtes seul responsable de la révision de tous les projets avant publication.",
    part2Title: "Partie 2 : Conditions d'utilisation",
    part2Desc: "Ces conditions d'utilisation régissent votre accès à la plateforme RevPulse fournie par Imran Mateen.",
    p2Heading1: "1. Essai, abonnements payants et facturation",
    p2Text1: "RevPulse offre un essai gratuit de 7 jours sans carte bancaire requise. Les abonnements payants sont facturés mensuellement (29 $/mois Starter, 79 $/mois Pro).",
    p2Heading2: "2. Communications responsables et consentement",
    p2Text2: "Si vous utilisez RevPulse pour des messages SMS, WhatsApp ou e-mail, vous êtes l'expéditeur et seul responsable de l'obtention du consentement.",
    p2Heading3: "3. Coordonnées",
    p2Text3: "Pour toute question concernant ces conditions ou la confidentialité, contactez directement Imran Mateen à",
    backToOverview: "← Retour à l'aperçu"
  },
  es: {
    overview: "Resumen",
    pricing: "Precios",
    dashboard: "Panel de Cliente",
    knowledge: "Centro de Conocimiento",
    legal: "Términos y Privacidad",
    signIn: "Iniciar Sesión",
    signOut: "Cerrar Sesión",
    getStarted: "Comenzar prueba gratuita de 7 días — Sin tarjeta",
    badge: "Suite de Reputación IA Multiindustria",
    heroTitle: "Gestione los comentarios de los clientes antes de que los problemas escalen.",
    subtitle: "Proteja su reputación en comercios, salud, legal, retail, hostelería y servicios profesionales. Genere borradores profesionales y organice seguimientos con total supervisión humana.",
    exploreKnowledge: "📚 Explorar Centro de Conocimiento",
    howItWorks: "Cómo Funciona",
    workflowTitle: "Flujo de trabajo multiindustria simple de 3 pasos",
    workflowSubtitle: "Diseñado para operadores en todos los sectores para mantener el control absoluto en cada punto de contacto.",
    step1Title: "Intercepción de Reseñas y Feedback",
    step1Desc: "Las calificaciones y consultas entrantes se agrupan en su panel multicanal unificado.",
    step2Title: "Redacción IA con Supervisión Humana",
    step2Desc: "Kaku redacta respuestas profesionales adaptadas a su industria. Usted mantiene la aprobación final.",
    step3Title: "Seguimiento Omnicanal",
    step3Desc: "Envíe enlaces de resolución privada o secuencias de recuperación por SMS, WhatsApp o Email.",
    demoTitle: "⚡ Demostración Interactiva Multiindustria",
    demoSubtitle: "Seleccione su industria y pruebe cómo Kaku redacta respuestas privadas profesionales.",
    sampleFeedbackLabel: "Comentario de Ejemplo",
    generateBtn: "Generar Borrador de Resolución Privada",
    generatingBtn: "Redactando Respuesta...",
    approvedOutput: "Salida de IA Aprobada (Requiere Revisión Humana)",
    readyApproval: "Listo para Aprobar",
    knowledgeHeader: "Centro de Conocimiento RevPulse",
    knowledgeSubtitle: "Busque artículos de investigación en HVAC, salud, construcción, hostelería, e-commerce, automoción, finanzas, legal, bienestar y veterinaria.",
    searchPlaceholder: "🔍 Buscar HVAC, esperas dentales, permisos, multas, veterinaria...",
    allIndustries: "Todas las industrias",
    askKakuTitle: "Preguntar a Kaku / Sala de Situación",
    askKakuSubtitle: "IA Multiindustria Lista",
    footerRights: "© 2026 RevPulse. Todos los derechos reservados. Operador: Imran Mateen (support@revpulse.tools)",

    pricingHeader: "Precios y Planes Transparentes",
    pricingSub: "Seleccione su nivel para iniciar el pago seguro y la activación instantánea.",
    starterPlanBadge: "Plan Inicial",
    starterPlanTitle: "Ubicación Única",
    starterPrice: "$29",
    starterPeriod: " / mes",
    starterFeature1: "✓ Flujo asistido de respuesta a reseñas",
    starterFeature2: "✓ Controles estrictos de aprobación humana",
    starterFeature3: "✓ Matrices de avisos multiindustria",
    proPlanBadge: "Plan Pro",
    proPlanTitle: "Multi-Ubicación y Escala",
    proPrice: "$79",
    proPeriod: " / mes",
    proFeature1: "✓ Hasta 3 ubicaciones activas",
    proFeature2: "✓ Suite omnicanal de SMS, WhatsApp y Email",
    proFeature3: "✓ Laboratorio de pruebas y entorno de pruebas integrado",
    mostPopular: "Más Popular",

    legalSubtitle: "Legal y Cumplimiento",
    legalTitle: "RevPulse — Términos de Uso y Política de Privacidad",
    legalMeta: "Fecha de vigencia: 11 de noviembre de 2026 | Operador: Imran Mateen (support@revpulse.tools)",
    part1Title: "Parte 1: Política de Privacidad",
    part1Desc: "RevPulse es operado por Imran Mateen (“RevPulse”, “nosotros” o “nuestro”). Esta Política de Privacidad explica cómo recopilamos, usamos, compartimos y protegemos la información.",
    p1Heading1: "1. Información que Recopilamos",
    p1Text1: "Recopilamos información que usted proporciona directamente (nombre, correo electrónico, teléfono, nombre de empresa, credenciales, información de facturación).",
    p1Heading2: "2. Cómo Usamos la Información",
    p1Text2: "Utilizamos la información para operar el Servicio, administrar su cuenta y su prueba de 7 días, y generar borradores de respuesta.",
    p1Heading3: "3. Funciones Asistidas por IA y Responsabilidad Humana",
    p1Text3: "Las sugerencias generadas por IA pueden ser imperfectas. Usted es el único responsable de revisar todos los borradores antes de su publicación.",
    part2Title: "Parte 2: Términos de Uso",
    part2Desc: "Estos Términos de Uso rigen su acceso a la plataforma RevPulse proporcionada por Imran Mateen.",
    p2Heading1: "1. Prueba, Planes de Pago y Facturación",
    p2Text1: "RevPulse ofrece una prueba gratuita de 7 días sin requerir tarjeta por adelantado. Los planes de suscripción se cobran mensualmente ($29/mes Starter, $79/mes Pro).",
    p2Heading2: "2. Comunicaciones Responsables y Consentimiento",
    p2Text2: "Si utiliza RevPulse para mensajería SMS, WhatsApp o correo electrónico, usted es el remitente y único responsable de obtener el consentimiento adecuado.",
    p2Heading3: "3. Información de Contacto",
    p2Text3: "Para cualquier pregunta sobre estos términos o consultas de privacidad, contacte directamente a Imran Mateen en",
    backToOverview: "← Volver al Resumen"
  },
  it: {
    overview: "Panoramica",
    pricing: "Prezzi",
    dashboard: "Dashboard",
    knowledge: "Centro Conoscenze",
    legal: "Termini e Privacy",
    signIn: "Accedi",
    signOut: "Esci",
    getStarted: "Inizia prova gratuita di 7 giorni — Nessuna carta richiesta",
    badge: "Suite IA Multi-Settore per la Reputazione",
    heroTitle: "Gestisci i feedback dei clienti prima che i piccoli problemi degenerino.",
    subtitle: "Proteggi la tua reputazione in tutti i settori con bozze di risposta professionali e monitoraggio umano completo.",
    exploreKnowledge: "📚 Esplora il Centro Conoscenze",
    howItWorks: "Come Funziona",
    workflowTitle: "Semplice flusso di lavoro multi-settore in 3 passaggi",
    workflowSubtitle: "Progettato per gli operatori di tutti i settori per mantenere il controllo assoluto su ogni interazione.",
    step1Title: "Intercettazione Feedback",
    step1Desc: "Valutazioni e richieste in arrivo raccolte nella tua dashboard unificata.",
    step2Title: "Bozze IA approvate dall'uomo",
    step2Desc: "Kaku redige risposte professionali su misura. Mantieni l'approvazione finale.",
    step3Title: "Follow-up Omnicanale",
    step3Desc: "Invia link di risoluzione privata o sequenze via SMS, WhatsApp o Email.",
    demoTitle: "⚡ Demo Interattiva Multi-Settore",
    demoSubtitle: "Seleziona il tuo settore e prova le bozze di risposta di Kaku.",
    sampleFeedbackLabel: "Feedback di Esempio",
    generateBtn: "Genera Bozza di Risoluzione Privata",
    generatingBtn: "Generazione...",
    approvedOutput: "Output IA Approvato (Richiede revisione umana)",
    readyApproval: "Pronto per l'approvazione",
    knowledgeHeader: "Centro Conoscenze RevPulse",
    knowledgeSubtitle: "Cerca tra gli articoli di ricerca per HVAC, sanità, costruzioni, ospitalità, e-commerce, automotive, finanza, legale, benessere e veterinaria.",
    searchPlaceholder: "🔍 Cerca HVAC, attese dentistiche, permessi...",
    allIndustries: "Tutte le industrie",
    askKakuTitle: "Chiedi a Kaku / Sala Situazione",
    askKakuSubtitle: "IA Multi-Settore Pronta",
    footerRights: "© 2026 RevPulse. Tutti i diritti riservati. Operatore: Imran Mateen (support@revpulse.tools)",

    pricingHeader: "Prezzi e Piani Trasparenti",
    pricingSub: "Seleziona il tuo piano per avviare il checkout sicuro e l'attivazione immediata.",
    starterPlanBadge: "Piano Base",
    starterPlanTitle: "Sede Singola",
    starterPrice: "$29",
    starterPeriod: " / mese",
    starterFeature1: "✓ Flusso di risposta assistita alle recensioni",
    starterFeature2: "✓ Rigidi controlli di approvazione umana",
    starterFeature3: "✓ Matrici di prompt multi-settore",
    proPlanBadge: "Piano Pro",
    proPlanTitle: "Multi-Sede e Crescita",
    proPrice: "$79",
    proPeriod: " / mese",
    proFeature1: "✓ Fino a 3 sedi attive",
    proFeature2: "✓ Suite omnicanale SMS, WhatsApp ed Email",
    proFeature3: "✓ Laboratorio di test e Sandbox integrato",
    mostPopular: "Più Popolare",

    legalSubtitle: "Legale e Conformità",
    legalTitle: "RevPulse — Termini di Utilizzo e Informativa sulla Privacy",
    legalMeta: "Data di entrata in vigore: 11 novembre 2026 | Operatore: Imran Mateen (support@revpulse.tools)",
    part1Title: "Parte 1: Informativa sulla Privacy",
    part1Desc: "RevPulse è gestito da Imran Mateen (“RevPulse”, “noi”, “nostro”). Questa Informativa sulla Privacy spiega come raccogliamo, utilizziamo, condividiamo e proteggiamo le informazioni.",
    p1Heading1: "1. Informazioni che Raccogliamo",
    p1Text1: "Raccogliamo le informazioni fornite direttamente (nome, email, numero di telefono, nome dell'azienda, credenziali, dati di fatturazione).",
    p1Heading2: "2. Come Utilizziamo le Informazioni",
    p1Text2: "Utilizziamo le informazioni per far funzionare il Servizio, gestire il tuo account e la prova di 7 giorni, e generare bozze di risposta.",
    p1Heading3: "3. Funzionalità Assistite da IA e Responsabilità Umana",
    p1Text3: "I suggerimenti generati dall'intelligenza artificiale possono essere imperfetti. Sei l'unico responsabile della revisione di tutte le bozze prima della pubblicazione.",
    part2Title: "Parte 2: Termini di Utilizzo",
    part2Desc: "I presenti Termini di Utilizzo regolano l'accesso alla piattaforma RevPulse fornita da Imran Mateen.",
    p2Heading1: "1. Prova, Piani a Pagamento e Fatturazione",
    p2Text1: "RevPulse offre una prova gratuita di 7 giorni senza carta di credito richiesta. I piani di abbonamento sono fatturati mensilmente ($29/mese Starter, $79/mese Pro).",
    p2Heading2: "2. Comunicazioni Responsabili e Consenso",
    p2Text2: "Se utilizzi RevPulse per messaggi SMS, WhatsApp o email, sei il mittente e l'unico responsabile dell'ottenimento del consenso.",
    p2Heading3: "3. Informazioni di Contatto",
    p2Text3: "Per qualsiasi domanda sui presenti termini o richieste di privacy, contatta direttamente Imran Mateen all'indirizzo",
    backToOverview: "← Torna alla Panoramica"
  },
  ar: {
    overview: "نظرة عامة",
    pricing: "الأسعار",
    dashboard: "لوحة التحكم",
    knowledge: "مركز المعرفة",
    legal: "الشروط والخصوصية",
    signIn: "تسجيل الدخول",
    signOut: "تسجيل الخروج",
    getStarted: "ابدأ التجربة المجانية لمدة 7 أيام - لا توجد بطاقة مطلوبة",
    badge: "مجموعة الذكاء الاصطناعي للسمعة المتعددة القطاعات",
    heroTitle: "إدارة ملاحظات العملاء قبل تفاقم المشكلات الصغيرة.",
    subtitle: "احمِ سمعتك عبر قطاعات التجارة والرعاية الصحية والخدمات القانونية والتجزئة والضيافة. أنشئ ردود مسودة احترافية ونظم المتابعات بإشراف بشري كامل.",
    exploreKnowledge: "📚 استكشف مركز المعرفة",
    howItWorks: "كيف تعمل المنصة",
    workflowTitle: "سير عمل بسيط متعدد الصناعات من 3 خطوات",
    workflowSubtitle: "مصمم للمشغلين عبر جميع القطاعات للحفاظ على التحكم المطلق في كل نقطة اتصال.",
    step1Title: "اعتراض التقييمات والملاحظات",
    step1Desc: "يتم جمع التقييمات الواردة واستفسارات العملاء في لوحة تحكم موحدة.",
    step2Title: "صياغة بالذكاء الاصطناعي بموافقة بشرية",
    step2Desc: "يقوم كاكو بصياغة ردود احترافية مصممة خصيصاً لإرشادات قطاعك. أنت تحتفظ بالموافقة النهائية.",
    step3Title: "المتابعة عبر القنوات المتعددة",
    step3Desc: "توجيه روابط الحل الخاص أو تسلسلات الاسترداد عبر الرسائل القصيرة أو الواتساب أو البريد الإلكتروني.",
    demoTitle: "⚡ عرض تفاعلي متعدد الصناعات",
    demoSubtitle: "اختر قطاعك واختبر كيف يقوم كاكو بصياغة ردود خاصة احترافية.",
    sampleFeedbackLabel: "نموذج ملاحظات العملاء",
    generateBtn: "إنشاء مسودة حل خاص واحترافي",
    generatingBtn: "جاري صياغة الرد...",
    approvedOutput: "مخرج الذكاء الاصطناعي المعتمد (يتطلب مراجعة بشرية)",
    readyApproval: "جاهز للموافقة",
    knowledgeHeader: "مركز معرفة RevPulse",
    knowledgeSubtitle: "ابحث في مقالات الأبحاث الخاصة بالتكييف، الرعاية الصحية، البناء، الضيافة، التجارة الإلكترونية، السيارات، التمويل، القانون، العناية الشخصية، والطب البيطري.",
    searchPlaceholder: "🔍 ابحث في التكييف، المواعيد الطبية، التصاريح، الفواتير...",
    allIndustries: "جميع الصناعات",
    askKakuTitle: "اسأل كاكو / غرفة العمليات",
    askKakuSubtitle: "الذكاء الاصطناعي جاهز لجميع القطاعات",
    footerRights: "© 2026 RevPulse. جميع الحقوق محفوظة. المشغل: عمران متين (support@revpulse.tools)",

    pricingHeader: "أسعار وخطط شفافة",
    pricingSub: "اختر باقتك لبدء الدفع الآمن والتفعيل الفوري للمساحة.",
    starterPlanBadge: "الباقة الأساسية",
    starterPlanTitle: "موقع واحد",
    starterPrice: "$29",
    starterPeriod: " / شهرياً",
    starterFeature1: "✓ سير عمل الرد على المراجعات المدعوم",
    starterFeature2: "✓ ضوابط صارمة للموافقة البشرية",
    starterFeature3: "✓ مصفوفات توجيه متعددة الصناعات",
    proPlanBadge: "الباقة الاحترافية",
    proPlanTitle: "مواقع متعددة والتوسع",
    proPrice: "$79",
    proPeriod: " / شهرياً",
    proFeature1: "✓ ما يصل إلى 3 مواقع نشطة",
    proFeature2: "✓ مجموعة قنوات الرسائل القصيرة، الواتساب والبريد",
    proFeature3: "✓ معمل اختبار Sandbox مدمج",
    mostPopular: "الأكثر طلباً",

    legalSubtitle: "الشؤون القانونية والامتثال",
    legalTitle: "RevPulse — شروط الاستخدام وسياسة الخصوصية",
    legalMeta: "تاريخ النفاذ: 11 نوفمبر 2026 | المشغل: عمران متين (support@revpulse.tools)",
    part1Title: "الجزء 1: سياسة الخصوصية",
    part1Desc: "يتم تشغيل RevPulse بواسطة عمران متين (“RevPulse”، “نحن”، “لنا”). توضح سياسة الخصوصية هذه كيفية جمعنا للمعلومات واستخدامها ومشاركتها وحمايتها.",
    p1Heading1: "1. المعلومات التي نجمعها",
    p1Text1: "نجمع المعلومات التي تقدمها مباشرة (الاسم، البريد الإلكتروني، رقم الهاتف، اسم الشركة، بيانات الاعتماد، معلومات الفوترة).",
    p1Heading2: "2. كيف نستخدم المعلومات",
    p1Text2: "نستخدم المعلومات لتشغيل الخدمة، وإدارة حسابك والتجربة المجانية لمدة 7 أيام، وإنشاء مسودات الردود.",
    p1Heading3: "3. الميزات المدعومة بالذكاء الاصطناعي والمسؤولية البشرية",
    p1Text3: "قد تكون المقترحات الناتجة عن الذكاء الاصطناعي غير كاملة. أنت وحدك المسؤول عن مراجعة جميع المسودات قبل النشر.",
    part2Title: "الجزء 2: شروط الاستخدام",
    part2Desc: "تخضع شروط الاستخدام هذه لاستخدامك لمنصة RevPulse المقدمة من عمران متين.",
    p2Heading1: "1. التجربة، الخطط المدفوعة والفوترة",
    p2Text1: "توفر RevPulse تجربة مجانية لمدة 7 أيام دون الحاجة لبطاقة دفع مقدماً. يتم فوترة خطط الاشتراك شهرياً ($29/شهرياً للأساسية، $79/شهرياً للاحترافية).",
    p2Heading2: "2. الاتصالات المسؤولة والموافقة",
    p2Text2: "إذا كنت تستخدم RevPulse لإرسال الرسائل القصيرة أو الواتساب أو البريد الإلكتروني، فأنت المرسل والمسؤول الوحيد عن الحصول على الموافقة.",
    p2Heading3: "3. معلومات الاتصال",
    p2Text3: "لأية أسئلة بخصوص هذه الشروط أو استفسارات الخصوصية، تواصل مباشرة مع عمران متين عبر",
    backToOverview: "← العودة إلى نظرة عامة"
  },
  ur: {
    overview: "جائزہ",
    pricing: "قیمتیں",
    dashboard: "کسٹمر ڈیش بورڈ",
    knowledge: "نالج سینٹر",
    legal: "شرائط و ضوابط",
    signIn: "سائن ان",
    signOut: "سائن آؤٹ",
    getStarted: "7 دن کا مفت ٹرائل شروع کریں — کسی کارڈ کی ضرورت نہیں",
    badge: "ملٹی انڈسٹری اے آئی ریپوٹیشن اینڈ اومنی چینل سوٹ",
    heroTitle: "چھوٹی چھوٹی مشکلات بڑھنے سے پہلے کسٹمر کے تاثرات کا انتظام کریں۔",
    subtitle: "تجارت، صحت کی دیکھ بھال، قانونی، خوردہ، مہمان نوازی اور پیشہ ورانہ خدمات میں اپنی ساکھ کی حفاظت کریں۔ پیشہ ورانہ ڈرافٹ جوابات تیار کریں۔",
    exploreKnowledge: "📚 نالج سینٹر دریافت کریں",
    howItWorks: "یہ کیسے کام کرتا ہے",
    workflowTitle: "آسان 3 قدمی ملٹی انڈسٹری ورک فلو",
    workflowSubtitle: "تمام شعبوں کے آپریٹرز کے لیے ڈیزائن کیا گیا ہے تاکہ ہر کسٹمر ٹچ پوائنٹ پر مکمل کنٹرول رکھا جا سکے۔",
    step1Title: "ریویو اور فیڈ بیک انٹرسیپٹ",
    step1Desc: "آنے والی ریٹنگز اور کسٹمر انکوائریز کو آپ کے متحد ملٹی چینل ڈیش بورڈ میں اکٹھا کیا جاتا ہے۔",
    step2Title: "انسانی منظوری سے لیس اے آئی ڈرافٹنگ",
    step2Desc: "کاکو آپ کی صنعت کے رہنما اصولوں کے مطابق پیشہ ورانہ جوابات تیار کرتا ہے۔ حتمی منظوری آپ کی ہوتی ہے۔",
    step3Title: "اومنی چینل فولو اپ",
    step3Desc: "ایس ایم ایس، واٹس ایپ یا ای میل کے ذریعے نجی حل کے لنکس بھیجیں۔",
    demoTitle: "⚡ انٹرایکٹو ملٹی انڈسٹری ڈیمو",
    demoSubtitle: "اپنی صنعت کا انتخاب کریں اور جانچیں کہ کاکو نجی جوابات کیسے تیار کرتا ہے۔",
    sampleFeedbackLabel: "نمونہ فیڈ بیک",
    generateBtn: "پروفیشنل پرائیویٹ ریزولوشن ڈرافٹ بنائیں",
    generatingBtn: "جواب تیار کیا جا رہا ہے...",
    approvedOutput: "منظور شدہ اے آئی آؤٹ پٹ (انسانی جائزے کی ضرورت ہے)",
    readyApproval: "منظوری کے لیے تیار",
    knowledgeHeader: "RevPulse ملٹی انڈسٹری نالج سینٹر",
    knowledgeSubtitle: "HVAC، ہیلتھ کیئر، تعمیرات، مہمان نوازی، ای کامرس، آٹوموٹو، فنانس، قانونی، اور ویٹرنری مضامین تلاش کریں۔",
    searchPlaceholder: "🔍 تلاش کریں HVAC، ڈینٹل انتظار کا وقت، اجازت نامے، ویٹرنری بل...",
    allIndustries: "تمام صنعتیں",
    askKakuTitle: "کاکو سے پوچھیں / سچویشن روم",
    askKakuSubtitle: "ملٹی انڈسٹری اے آئی تیار ہے",
    footerRights: "© 2026 RevPulse. جملہ حقوق محفوظ ہیں۔ آپریٹر: عمران متین (support@revpulse.tools)",

    pricingHeader: "شفاف قیمتیں اور پلانز",
    pricingSub: "محفوظ چیک آؤٹ اور فوری ورک اسپیس ایکٹیویشن کے لیے اپنا ٹیر منتخب کریں۔",
    starterPlanBadge: "اسٹارٹر پلان",
    starterPlanTitle: "سنگل لوکیشن",
    starterPrice: "$29",
    starterPeriod: " / مہینہ",
    starterFeature1: "✓ ریویو رسپانس کا تعاون یافتہ ورک فلو",
    starterFeature2: "✓ انسانی منظوری کے سخت کنٹرولز",
    starterFeature3: "✓ ملٹی انڈسٹری پرامپٹ میٹرکس",
    proPlanBadge: "پرو پلان",
    proPlanTitle: "ملٹی لوکیشن اور اسکیل",
    proPrice: "$79",
    proPeriod: " / مہینہ",
    proFeature1: "✓ 3 فعال مقامات تک",
    proFeature2: "✓ اومنی چینل ایس ایم ایس، واٹس ایپ اور ای میل سوٹ",
    proFeature3: "✓ بلٹ ان ٹیسٹنگ اینڈ سینڈ باکس لیب",
    mostPopular: "سب سے زیادہ مقبول",

    legalSubtitle: "قانونی اور تعمیل",
    legalTitle: "RevPulse — استعمال کی شرائط اور پرائیویسی پالیسی",
    legalMeta: "نافذ العمل تاریخ: 11 نومبر 2026 | آپریٹر: عمران متین (support@revpulse.tools)",
    part1Title: "حصہ 1: پرائیویسی پالیسی",
    part1Desc: "RevPulse عمران متین کے ذریعہ چلایا جاتا ہے۔ یہ پرائیویسی پالیسی بتاتی ہے کہ جب آپ تشریف لاتے ہیں تو ہم معلومات کو کیسے جمع اور محفوظ کرتے ہیں۔",
    p1Heading1: "1. جو معلومات ہم جمع کرتے ہیں",
    p1Text1: "ہم وہ معلومات جمع کرتے ہیں جو آپ براہ راست فراہم کرتے ہیں (نام، ای میل، فون نمبر، کاروبار کا نام، بلنگ کی معلومات)۔",
    p1Heading2: "2. ہم معلومات کا استعمال کیسے کرتے ہیں",
    p1Text2: "ہم اس سروس کو چلانے، آپ کے اکاؤنٹ اور 7 دن کے ٹرائل کا انتظام کرنے، اور ریویو رسپانس کے مسودے تیار کرنے کے لیے معلومات کا استعمال کرتے ہیں۔",
    p1Heading3: "3. اے آئی معاون خصوصیات اور انسانی ذمہ داری",
    p1Text3: "اے آئی کے تیار کردہ مشورے نامکمل ہو سکتے ہیں۔ آپ اشاعت سے پہلے تمام مسودات کا جائزہ لینے کے لیے مکمل طور پر ذمہ دار ہیں۔",
    part2Title: "حصہ 2: استعمال کی شرائط",
    part2Desc: "استعمال کی یہ شرائط RevPulse پلیٹ فارم تک آپ کی رسائی کو کنٹرول کرتی ہیں۔",
    p2Heading1: "1. ٹرائل، پیڈ پلانز اور بلنگ",
    p2Text1: "RevPulse بغیر کسی پیشگی کارڈ کے 7 دن کا مفت ٹرائل پیش کرتا ہے۔ سبسکرپشن پلان ماہانہ بل کیے جاتے ہیں۔",
    p2Heading2: "2. ذمہ دارانہ مواصلات اور رضامندی",
    p2Text2: "اگر آپ SMS، WhatsApp یا ای میل کے لیے RevPulse استعمال کرتے ہیں، تو آپ مرسل ہیں اور رضامندی حاصل کرنے کے ذمہ دار ہیں۔",
    p2Heading3: "3. رابطے کی معلومات",
    p2Text3: "ان شرائط سے متعلق کسی بھی سوال یا پرائیویسی کے استفسار کے لیے، براہ راست عمران متین سے رابطہ کریں",
    backToOverview: "← واپس جائزہ پر"
  }
};

const verticalTranslations = {
  en: {
    hvac: "HVAC & Trades",
    dental: "Dental Practices",
    contractors: "General Contractors",
    hospitality: "Restaurants & Dining",
    hotels: "Hotels & Rentals",
    ecommerce: "E-Commerce Retail",
    automotive: "Auto Repair",
    financial: "Financial Services / CPA",
    legal: "Legal & Consulting",
    wellness: "Health & Beauty",
    veterinary: "Veterinary & Pets"
  },
  fr: {
    hvac: "CVC & Métiers",
    dental: "Cabinets Dentaires",
    contractors: "Entrepreneurs Généraux",
    hospitality: "Restaurants & Gastronomie",
    hotels: "Hôtels & Locations",
    ecommerce: "Vente en Ligne",
    automotive: "Réparation Auto",
    financial: "Services Financiers / Expert-Comptable",
    legal: "Juridique & Conseil",
    wellness: "Santé & Beauté",
    veterinary: "Vétérinaire & Animaux"
  },
  es: {
    hvac: "HVAC y Oficios",
    dental: "Prácticas Dentales",
    contractors: "Contratistas Generales",
    hospitality: "Restaurantes y Cenas",
    hotels: "Hoteles y Alquileres",
    ecommerce: "Comercio Electrónico",
    automotive: "Reparación de Autos",
    financial: "Servicios Financieros / CPA",
    legal: "Legal y Consultoría",
    wellness: "Salud y Belleza",
    veterinary: "Veterinaria y Mascotas"
  },
  it: {
    hvac: "HVAC e Impianti",
    dental: "Studi Dentistici",
    contractors: "Imprese Edili",
    hospitality: "Ristoranti e Bar",
    hotels: "Hotel e Affitti",
    ecommerce: "E-Commerce",
    automotive: "Riparazione Auto",
    financial: "Servizi Finanziari / Commercialista",
    legal: "Legale e Consulenza",
    wellness: "Salute e Bellezza",
    veterinary: "Veterinaria e Animali"
  },
  ar: {
    hvac: "التكييف والمهن",
    dental: "عيادات الأسنان",
    contractors: "المقاولون العامون",
    hospitality: "المطاعم والضيافة",
    hotels: "الفنادق والشقق",
    ecommerce: "التجارة الإلكترونية",
    automotive: "إصلاح السيارات",
    financial: "الخدمات المالية / المحاسب",
    legal: "الشؤون القانونية والاستشارات",
    wellness: "الصحة والجمال",
    veterinary: "الطب البيطري والحيوانات"
  },
  ur: {
    hvac: "ایچ وی اے سی اور ٹریڈز",
    dental: "ڈینٹل پریکٹسز",
    contractors: "جنرل کنٹریکٹرز",
    hospitality: "ریسٹورنٹس اور ڈائننگ",
    hotels: "ہوٹلز اور رینٹلز",
    ecommerce: "ای کامرس ریٹیل",
    automotive: "آٹو مرمت",
    financial: "فنانشل سروسز / سی پی اے",
    legal: "قانونی اور مشاورت",
    wellness: "صحت اور خوبصورتی",
    veterinary: "ویٹرنری اور پیٹس"
  }
};

const categoryTranslations = {
  en: {
    all: "All Industries",
    hvac: "HVAC & Trades",
    dental: "Dental & Healthcare",
    contractors: "Contractors & Permits",
    hospitality: "Restaurants & Dining",
    hotels: "Hotels & Rentals",
    ecommerce: "E-Commerce",
    automotive: "Auto Repair",
    financial: "Finance & CPAs",
    legal: "Legal & Consulting",
    wellness: "Health & Beauty",
    veterinary: "Veterinary & Pets"
  },
  fr: {
    all: "Toutes les industries",
    hvac: "CVC & Métiers",
    dental: "Santé & Dentaire",
    contractors: "Construction & Permis",
    hospitality: "Restaurants",
    hotels: "Hôtels & Locations",
    ecommerce: "E-Commerce",
    automotive: "Réparation Auto",
    financial: "Finance & Compta",
    legal: "Juridique & Conseil",
    wellness: "Santé & Beauté",
    veterinary: "Vétérinaire & Animaux"
  },
  es: {
    all: "Todas las industrias",
    hvac: "HVAC y Oficios",
    dental: "Salud y Dental",
    contractors: "Contratistas y Permisos",
    hospitality: "Restaurantes",
    hotels: "Hoteles y Alquileres",
    ecommerce: "Comercio Electrónico",
    automotive: "Reparación de Autos",
    financial: "Finanzas y CPA",
    legal: "Legal y Consultoría",
    wellness: "Salud y Belleza",
    veterinary: "Veterinaria y Mascotas"
  },
  it: {
    all: "Tutte le industrie",
    hvac: "HVAC e Impianti",
    dental: "Sanità e Dentale",
    contractors: "Edilizia e Permessi",
    hospitality: "Ristoranti",
    hotels: "Hotel e Affitti",
    ecommerce: "E-Commerce",
    automotive: "Riparazione Auto",
    financial: "Finanza e Commercialista",
    legal: "Legale e Consulenza",
    wellness: "Salute e Bellezza",
    veterinary: "Veterinaria e Animali"
  },
  ar: {
    all: "جميع الصناعات",
    hvac: "التكييف والمهن",
    dental: "الرعاية الصحية والأسنان",
    contractors: "المقاولون والتصاريح",
    hospitality: "المطاعم",
    hotels: "الفنادق والشقق",
    ecommerce: "التجارة الإلكترونية",
    automotive: "إصلاح السيارات",
    financial: "التمويل والمحاسبة",
    legal: "الشؤون القانونية والاستشارات",
    wellness: "الصحة والجمال",
    veterinary: "الطب البيطري والحيوانات"
  },
  ur: {
    all: "تمام صنعتیں",
    hvac: "ایچ وی اے سی اور ٹریڈز",
    dental: "صحت اور ڈینٹل",
    contractors: "کنٹریکٹرز اور پرمٹس",
    hospitality: "ریسٹورنٹس",
    hotels: "ہوٹلز اور رینٹلز",
    ecommerce: "ای کامرس",
    automotive: "آٹو مرمت",
    financial: "فنانس اور سی پی اے",
    legal: "قانونی اور مشاورت",
    wellness: "صحت اور خوبصورتی",
    veterinary: "ویٹرنری اور پیٹس"
  }
};

const verticalData = {
  hvac: {
    review: "Called for an AC repair on Tuesday, technician arrived late, and the bill was higher than quoted.",
    response: "Hello. Thank you for sharing your feedback. We regret that your service timing and billing clarity did not meet our standard. Please reach out to our service manager directly so we can review your account."
  },
  dental: {
    review: "Wait time in the lobby was over 45 minutes past my scheduled appointment slot.",
    response: "Hello, thank you for your feedback. We strive to respect your time and apologize for the delay during your visit. Please contact our practice manager so we can assist you."
  },
  contractors: {
    review: "County inspector flagged our project for an unpermitted patio enclosure. Very stressed!",
    response: "Hello. We take building compliance seriously and are coordinating directly with the county office to resolve this permit inspection item immediately. Let's review the paperwork together today."
  },
  hospitality: {
    review: "Ordered takeout online, drove home, and realized two entrees were completely missing.",
    response: "Hello. We apologize for the missing items in your takeout order. Please reach out to our manager directly so we can issue an immediate refund and arrange a complimentary meal for your next visit."
  },
  hotels: {
    review: "Arrived at the rental property and the smart lock code didn't work for 30 minutes in the cold.",
    response: "Hello. We sincerely apologize for the lockbox delay upon your arrival. That is not the seamless experience we strive for. Please contact us directly so we can make this right."
  },
  ecommerce: {
    review: "My package tracking number has been stuck on 'Label Created' for 5 days with no update.",
    response: "Hello. Thank you for bringing this fulfillment delay to our attention. We are investigating with the carrier immediately and will send you a priority replacement or tracking update today."
  },
  automotive: {
    review: "Brought my car in for a squeak, and was told I needed $1,200 in extra unneeded flushes.",
    response: "Hello. We want you to feel completely confident in our recommendations. Let's review the digital inspection photos together so we can clarify what service is truly necessary right now."
  },
  financial: {
    review: "Dropped off my corporate tax documents two months ago and haven't heard a single update.",
    response: "Hello. We apologize for the communication gap during our filing queue. Your return is currently in final review, and our senior partner will call you by 2 PM today with a complete status update."
  },
  legal: {
    review: "My attorney hasn't returned my phone calls in three weeks regarding my case status.",
    response: "Hello. We understand how critical timely communication is for your peace of mind. Our team is pulling your case file right now to provide a comprehensive update before end of business today."
  },
  wellness: {
    review: "Booked a balayage appointment and left with hair that turned out bright orange and damaged.",
    response: "Hello. We take your hair health and satisfaction extremely seriously. Please come back into the salon this week so our master stylist can perform a complimentary corrective treatment."
  },
  veterinary: {
    review: "Was hit with a massive surprise bill at discharge without anyone discussing costs beforehand.",
    response: "Hello. We regret the lack of financial clarity regarding your pet's treatment charges. Please speak with our practice director directly so we can review the itemized statement together."
  }
};

const demoContentTranslations = {
  en: verticalData,
  fr: {
    hvac: {
      review: "Appel pour une réparation de climatisation mardi, le technicien est arrivé en retard et la facture était plus élevée que prévu.",
      response: "Bonjour. Merci d'avoir partagé votre avis. Nous regrettons que le délai et la clarté de la facture n'aient pas répondu à nos normes. Veuillez contacter notre responsable."
    },
    dental: {
      review: "Le temps d'attente dans le hall dépassait 45 minutes par rapport à l'heure prévue.",
      response: "Bonjour, merci pour votre commentaire. Nous nous efforçons de respecter votre temps et vous prions d'excuser ce retard. Contactez notre responsable de cabinet."
    },
    contractors: {
      review: "L'inspecteur du comté a signalé notre projet pour une clôture de patio non autorisée. Très stressant !",
      response: "Bonjour. Nous prenons la conformité au sérieux et coordonnons avec le bureau du comté pour résoudre ce problème de permis. Examinons les documents ensemble."
    },
    hospitality: {
      review: "Commande à emporter en ligne, rentré chez moi, et j'ai réalisé que deux plats principaux manquaient.",
      response: "Bonjour. Nous nous excusons pour les articles manquants. Contactez notre responsable directement pour un remboursement immédiat et un repas offert."
    },
    hotels: {
      review: "Arrivé à la location et le code de la serrure connectée n'a pas fonctionné pendant 30 minutes dans le froid.",
      response: "Bonjour. Nous nous excusons sincèrement pour ce problème de retard à l'arrivée. Contactez-nous directement pour rectifier la situation."
    },
    ecommerce: {
      review: "Mon numéro de suivi de colis est bloqué sur 'Étiquette créée' depuis 5 jours sans mise à jour.",
      response: "Bonjour. Merci d'avoir signalé ce retard. Nous enquêtons immédiatement auprès du transporteur et vous enverrons une mise à jour ou un remplacement."
    },
    automotive: {
      review: "J'ai apporté ma voiture pour un grincement et on m'a dit que j'avais besoin de 1200 $ de purges supplémentaires inutiles.",
      response: "Bonjour. Nous voulons que vous ayez totale confiance en nos recommandations. Examinons ensemble les photos d'inspection numérique."
    },
    financial: {
      review: "J'ai déposé mes documents fiscaux d'entreprise il y a deux mois et je n'ai reçu aucune nouvelle.",
      response: "Bonjour. Nous nous excusons pour cette lacune de communication. Votre déclaration est en cours de révision finale."
    },
    legal: {
      review: "Mon avocat n'a pas répondu à mes appels depuis trois semaines concernant mon dossier.",
      response: "Bonjour. Nous comprenons l'importance d'une communication rapide. Notre équipe consulte votre dossier pour vous donner une mise à jour."
    },
    wellness: {
      review: "Rendez-vous balayage réservé et je suis repartie avec des cheveux orange vif et abîmés.",
      response: "Bonjour. Nous prenons votre satisfaction très au sérieux. Revenez au salon cette semaine pour un soin correctif gracieux."
    },
    veterinary: {
      review: "Facture surprise énorme à la sortie sans que personne n'en discute au préalable.",
      response: "Bonjour. Nous regrettons le manque de clarté financière. Veuillez parler directement à notre directeur de pratique."
    }
  },
  es: {
    hvac: {
      review: "Llamé para reparar el aire acondicionado el martes, el técnico llegó tarde y la factura fue mayor a la cotizada.",
      response: "Hola. Gracias por compartir sus comentarios. Lamentamos que el tiempo y la claridad de la factura no cumplieran con nuestro estándar. Comuníquese con nuestro gerente."
    },
    dental: {
      review: "El tiempo de espera en el vestíbulo fue de más de 45 minutos pasada mi cita programada.",
      response: "Hola, gracias por sus comentarios. Nos esforzamos por respetar su tiempo y nos disculpamos por la demora. Contacte al gerente de la práctica."
    },
    contractors: {
      review: "El inspector del condado marcó nuestro proyecto por un cierre de patio sin permiso. ¡Muy estresante!",
      response: "Hola. Tomamos el cumplimiento de códigos muy en serio y estamos coordinando con la oficina del condado para resolver esto. Revisemos los documentos hoy."
    },
    hospitality: {
      review: "Pedí comida para llevar en línea, llegué a casa y me di cuenta de que faltaban dos platos principales.",
      response: "Hola. Nos disculpamos por los artículos faltantes en su pedido. Comuníquese con nuestro gerente para emitir un reembolso inmediato y una comida de cortesía."
    },
    hotels: {
      review: "Llegué a la propiedad de alquiler y el código de la cerradura inteligente no funcionó durante 30 minutos en el frío.",
      response: "Hola. Nos disculpamos sinceramente por el retraso en la caja de seguridad. Contáctenos directamente para solucionar esto."
    },
    ecommerce: {
      review: "Mi número de seguimiento de paquete lleva 5 días atascado en 'Etiqueta creada' sin actualizaciones.",
      response: "Hola. Gracias por informarnos sobre este retraso. Estamos investigando con la empresa de transporte inmediatamente y le enviaremos un reemplazo."
    },
    automotive: {
      review: "Llevé mi auto por un chirrido y me dijeron que necesitaba $1,200 en lavados adicionales innecesarios.",
      response: "Hola. Queremos que se sienta completamente seguro en nuestras recomendaciones. Revisemos juntos las fotos de inspección digital."
    },
    financial: {
      review: "Dejé mis documentos de impuestos corporativos hace dos meses y no he recibido ninguna actualización.",
      response: "Hola. Nos disculpamos por la brecha de comunicación. Su declaración está en revisión final y nuestro socio principal lo llamará hoy."
    },
    legal: {
      review: "Mi abogado no ha devuelto mis llamadas en tres semanas sobre el estado de mi caso.",
      response: "Hola. Entendemos lo crucial que es la comunicación oportuna. Nuestro equipo está revisando su expediente para darle una actualización."
    },
    wellness: {
      review: "Reservé una cita de balayage y salí con el cabello naranja brillante y dañado.",
      response: "Hola. Tomamos la salud de su cabello muy en serio. Vuelva al salón esta semana para que nuestro estilista realice un tratamiento corrector."
    },
    veterinary: {
      review: "Recibí una factura sorpresa enorme al dar de alta a mi mascota sin que nadie discutiera los costos antes.",
      response: "Hola. Lamentamos la falta de claridad financiera sobre los cargos. Hable directamente con nuestro director de práctica."
    }
  },
  it: {
    hvac: {
      review: "Chiamato per riparazione AC martedì, tecnico arrivato in ritardo e conto più alto del preventivo.",
      response: "Salve. Grazie per il feedback. Ci dispiace che i tempi e la fatturazione non siano stati chiari. Contatti il nostro responsabile."
    },
    dental: {
      review: "Tempo di attesa in sala d'attesa oltre 45 minuti rispetto all'orario fissato.",
      response: "Salve, grazie per il feedback. Ci scusiamo per il ritardo. Contatti il nostro responsabile dello studio."
    },
    contractors: {
      review: "L'ispettore ha bloccato il nostro cantiere per un patio senza permessi. Molto stressante!",
      response: "Salve. Prendiamo sul serio la conformità edilizia e stiamo coordinando con gli uffici comunali per risolvere."
    },
    hospitality: {
      review: "Ordinato d'asporto online, arrivato a casa mancavano due piatti principali.",
      response: "Salve. Ci scusiamo per gli articoli mancanti nel vostro ordine. Contattate il nostro gestore per un rimborso immediato."
    },
    hotels: {
      review: "Arrivato all'alloggio e il codice della serratura smart non ha funzionato per 30 minuti al freddo.",
      response: "Salve. Ci scusiamo sinceramente per il disagio all'arrivo. Contattateci direttamente per rimediare."
    },
    ecommerce: {
      review: "Il mio numero di tracciamento è bloccato su 'Etichetta creata' da 5 giorni.",
      response: "Salve. Grazie per aver segnalato il ritardo. Stiamo verificando con il corriere e invieremo un aggiornamento."
    },
    automotive: {
      review: "Portato l'auto per un cigolio, mi è stato detto che servivano 1.200$ di lavaggi non necessari.",
      response: "Salve. Vogliamo che si fidi delle nostre raccomandazioni. Rivediamo insieme le foto dell'ispezione digitale."
    },
    financial: {
      review: "Consegnato i documenti fiscali due mesi fa e non ho ricevuto alcuna notizia.",
      response: "Salve. Ci scusiamo per la mancanza di comunicazione. La vostra dichiarazione è in fase di revisione finale."
    },
    legal: {
      review: "Il mio avvocato non risponde alle chiamate da tre settimane sullo stato del caso.",
      response: "Salve. Comprendiamo l'importanza della comunicazione tempestiva. Il nostro team sta esaminando la pratica."
    },
    wellness: {
      review: "Prenotato appuntamento balayage, capelli usciti arancioni accesi e rovinati.",
      response: "Salve. Prendiamo molto sul serio la vostra soddisfazione. Tornate in salone per un trattamento correttivo gratuito."
    },
    veterinary: {
      review: "Maxi bolletta a sorpresa al momento delle dimissioni senza previa discussione dei costi.",
      response: "Salve. Ci dispiace per la mancanza di trasparenza finanziaria. Parlate direttamente con il direttore."
    }
  },
  ar: {
    hvac: {
      review: "اتصلت لإصلاح المكيف يوم الثلاثاء، وصل الفني متأخراً وكانت الفاتورة أعلى من المتوقع.",
      response: "مرحباً. شكراً لمشاركتك ملاحظاتك. نأسف لأن توقيت الخدمة ووضوح الفواتير لم يرقيا إلى مستوانا. يرجى التواصل مع مدير الخدمة مباشرة لمراجعة حسابك."
    },
    dental: {
      review: "وقت الانتظار في الاستقبال تجاوز 45 دقيقة بعد موعدي المحدد.",
      response: "مرحباً، شكراً لملاحظاتك. نساهم في احترام وقتك ونعتذر عن التأخير. يرجى الاتصال بمدير عيادتنا لمساعدتك."
    },
    contractors: {
      review: "مفتش المقاطعة قام بمخالفة مشروعنا بسبب بناء فناء غير مرخص. أمر مزعج للغاية!",
      response: "مرحباً. نحن نأخذ الامتثال البناء على محمل الجد ونسق مع مكتب المقاطعة لحل هذه المشكلة فوراً."
    },
    hospitality: {
      review: "طلبت طعاماً عبر الإنترنت، وعندما وصلت إلى المنزل وجدت وجبتين مفقودتين تماماً.",
      response: "مرحباً. نعتذر عن العناصر المفقودة في طلبك. يرجى التواصل مع مديرنا مباشرة لنتمكن من إصدار استرداد فوري."
    },
    hotels: {
      review: "وصلت إلى مكان الإقامة ولم يعمل رمز القفل الذكي لمدة 30 دقيقة في البرد.",
      response: "مرحباً. نعتذر بصدق عن تأخير صندوق المفاتيح عند وصولك. يرجى الاتصال بنا مباشرة لنصلح هذا الأمر."
    },
    ecommerce: {
      review: "رقم تتبع الشحنة الخاص بي عالق في حالة 'تم إنشاء الملصق' منذ 5 أيام دون تحديث.",
      response: "مرحباً. شكراً لتنبيهنا بتأخير الشحن هذا. نحن نحقق مع شركة الشحن فوراً وسنرسل لك تحديثاً أو بديلاً."
    },
    automotive: {
      review: "أحضفت سيارتي بسبب صوت صرير، وأخبروني أنني بحاجة إلى 1200 دولار كخدمات إضافية غير ضرورية.",
      response: "مرحباً. نريد أن تشعر بالثقة الكاملة في توصياتنا. دعنا نراجع صور الفحص الرقمي معاً لنوضح الخدمات الضرورية حقاً."
    },
    financial: {
      review: "سلمت مستندات ضرائب الشركات الخاصة بي قبل شهرين ولم أسمع أي تحديث.",
      response: "مرحباً. نعتذر عن الفجوة في الاتصالات أثناء صف الانتظار. إقرارك حالياً في المراجعة النهائية وسيتصل بك شريكنا."
    },
    legal: {
      review: "محامي لم يرد على مكالماتي الهاتفية منذ ثلاثة أسابيع بخصوص حالة قضيتي.",
      response: "مرحباً. نحن نتفهم مدى أهمية التواصل في الوقت المناسب لراحة بالك. يقوم فريقنا بسحب ملف قضيتك الآن."
    },
    wellness: {
      review: "حجزت موعداً لصبغة الشعر وخرجت بشعر برتقالي فاقع وتالف.",
      response: "مرحباً. نحن نأخذ صحة شعرك ورضاك على محمل الجد. يرجى العودة إلى الصالون هذا الأسبوع ليقوم خبيرنا بالعلاج."
    },
    veterinary: {
      review: "فاجأوني بفاتورة ضخمة للغاية عند الخروج دون مناقشة التكاليف مسبقاً.",
      response: "مرحباً. نأسف لعدم الوضوح المالي فيما يتعلق برسوم علاج حيوانك الأليف. يرجى التحدث مع مدير العيادة مباشرة."
    }
  },
  ur: {
    hvac: {
      review: "منگل کو اے سی کی مرمت کے لیے کال کی، ٹیکنیشین دیر سے آیا اور بل بتائے گئے تخمینے سے زیادہ تھا۔",
      response: "ہیلو۔ آپ کے تاثرات کا شکریہ۔ ہمیں افسوس ہے کہ سروس کا وقت اور بلنگ کا معیار ہمارے مطابق نہیں تھا۔ براہ کرم ہمارے سروس مینیجر سے رابطہ کریں۔"
    },
    dental: {
      review: "لاؤنج میں انتظار کا وقت میرے مقررہ وقت سے 45 منٹ زیادہ تھا۔",
      response: "ہیلو، آپ کے تاثرات کا شکریہ۔ ہم آپ کے وقت کا احترام کرنے کی کوشش کرتے ہیں اور تاخیر پر معذرت خواہ ہیں۔ براہ کرم ہمارے مینیجر سے رابطہ کریں۔"
    },
    contractors: {
      review: "کاؤنٹی انسپکٹر نے بغیر اجازت نامے کے پیٹیو انکلوزر پر ہمارے پروجیکٹ پر اعتراض کیا۔ بہت پریشانی ہوئی!",
      response: "ہیلو۔ ہم عمارت کے ضوابط کو سنجیدگی سے لیتے ہیں اور پرمٹ کے اس مسئلے کو حل کرنے کے لیے کاؤنٹی کے دفتر سے رابطہ کر رہے ہیں۔"
    },
    hospitality: {
      review: "آن لائن کھانا آرڈر کیا، گھر پہنچے تو معلوم ہوا کہ دو مین کورس غائب ہیں۔",
      response: "ہیلو۔ ہم آپ کے آرڈر میں غائب اشیاء پر معذرت خواہ ہیں۔ براہ کرم ہمارے مینیجر سے رابطہ کریں تاکہ فوری ریفنڈ جاری کیا جا سکے۔"
    },
    hotels: {
      review: "رینٹل پراپرٹی پر پہنچے تو سمارٹ لاک کا کوڈ سردی میں 30 منٹ تک کام نہیں کرتا رہا۔",
      response: "ہیلو۔ آمد پر لاک باکس میں تاخیر پر ہمیں مخلصانہ معذرت ہے۔ براہ کرم ہم سے براہ راست رابطہ کریں تاکہ ہم اس کو درست کر سکیں۔"
    },
    ecommerce: {
      review: "میرے پیکیج کا ٹریکنگ نمبر 5 دن سے 'لیبل تخلیق' پر پھنسا ہوا ہے۔",
      response: "ہیلو۔ اس تاخیر کی طرف ہماری توجہ مبذول کرانے کا شکریہ۔ ہم فوری طور پر کورئیر کے ساتھ تحقیقات کر رہے ہیں۔"
    },
    automotive: {
      review: "گاڑی ایک آواز پر لایا، اور کہا گیا کہ مجھے 1200 ڈالر کے اضافی فالتو فلاشز کی ضرورت ہے۔",
      response: "ہیلو۔ ہم چاہتے ہیں کہ آپ ہماری سفارشات پر مکمل اعتماد کریں۔ آئیے ڈیجیٹل انسپیکشن کی تصاویر کا جائزہ لیں۔"
    },
    financial: {
      review: "دو ماہ پہلے کارپوریٹ ٹیکس کے کاغذات جمع کرائے تھے اور کوئی اپ ڈیٹ نہیں ملی۔",
      response: "ہیلو۔ فائلنگ کی قطار کے دوران مواصلاتی وقفے پر معذرت خواہ ہیں۔ آپ کا ریٹرن حتمی مرحلے میں ہے۔"
    },
    legal: {
      review: "میرے وکیل نے میرے کیس کے بارے میں تین ہفتوں سے میری کالز کا جواب نہیں دیا۔",
      response: "ہیلو۔ آپ کے سکون کے لیے وقت پر مواصلات کی اہمیت کو سمجھتے ہیں۔ ہماری ٹیم آپ کی فائل کا جائزہ لے رہی ہے۔"
    },
    wellness: {
      review: "بالوں کے رنگ کی بکنگ کی اور جب باہر آئے تو بال چمکدار نارنجی اور خراب ہو چکے تھے۔",
      response: "ہیلو۔ ہم آپ کے بالوں کی صحت اور اطمینان کو بہت سنجیدگی سے لیتے ہیں۔ براہ کرم اس ہفتے سلون واپس آئیں۔"
    },
    veterinary: {
      review: "ڈسچارج کے وقت بغیر کسی پیشگی بحث کے بھاری بھرکم بل تھما دیا گیا۔",
      response: "ہیلو۔ ہمیں آپ کے پالتو جانوروں کے علاج کے اخراجات میں مالی وضاحت کی کمی پر افسوس ہے۔ براہ کرم ڈائریکٹر سے بات کریں۔"
    }
  }
};

const knowledgeArticlesTranslations = {
  en: [
    {
      id: 1,
      category: 'hvac',
      title: 'Handling Severe 1-Star Billing & Delay Disputes (HVAC)',
      summary: 'Framework for intercepting arrival delays and invoice disputes before they impact local search rankings.',
      content: 'When an HVAC customer leaves a low rating regarding arrival timing or pricing, Kaku instantly intercepts the public post. Acknowledge friction privately, offer a manager callback within 15 minutes, and provide a direct secure resolution link via SMS.'
    },
    {
      id: 2,
      category: 'hvac',
      title: 'Extreme Weather Dispatch & Safety Hazard Triage',
      summary: 'Managing high-panic heatwave/freeze breakdowns and communicating safety findings transparently.',
      content: 'During weather extremes, homeowners face high vulnerability. Frame safety discoveries (like cracked heat exchangers) with transparent documentation, photos, and clear explanation to avoid accusations of manufactured sales.'
    },
    {
      id: 3,
      category: 'dental',
      title: 'Managing Lobby Wait Times & Patient Sentiment (Dental)',
      summary: 'Automating apology workflows and re-booking appointments when clinical delays exceed 30 minutes.',
      content: 'When lobby wait times exceed 30 minutes, automated SMS notifications should offer complimentary parking vouchers or priority scheduling while maintaining a calm, empathetic tone.'
    },
    {
      id: 4,
      category: 'dental',
      title: 'Surprise Billing & Insurance Opacity Resolution',
      summary: 'Providing transparent, plain-language financial estimates prior to major procedures to prevent chargebacks.',
      content: 'Proactively clarify out-of-network costs and coding breakdowns. Transparent communication before treatment drastically reduces patient anxiety and post-procedure billing disputes.'
    },
    {
      id: 5,
      category: 'contractors',
      title: 'Navigating Red-Tag Stop-Work Orders & Permitting',
      summary: 'Immediate action plan when code enforcement halts construction due to permit or setback issues.',
      content: 'Address red tags immediately by coordinating directly with county plan reviewers, pulling required permits as the licensed contractor (avoiding owner-builder liability), and communicating timelines transparently to the property owner.'
    },
    {
      id: 6,
      category: 'contractors',
      title: 'Managing Hidden Condition Code Upgrades & Change Orders',
      summary: 'Handling unexpected structural rot, outdated wiring, or plumbing code traps mid-project.',
      content: 'Use digital change-order documentation with photo evidence before opening walls or performing code-mandated upgrades, ensuring the homeowner approves costs before work proceeds.'
    },
    {
      id: 7,
      category: 'hospitality',
      title: 'Preventing the Silent Churn & Off-Premise Order Errors',
      summary: 'Resolving missing takeout items and long table wait times before guests quietly stop returning.',
      content: 'Implement double-check packing protocols for delivery/takeout and rapid manager table visits when wait times exceed quotes to salvage guest retention.'
    },
    {
      id: 8,
      category: 'hospitality',
      title: 'Severe Allergy Protocols & Dietary Mishap Recovery',
      summary: 'Immediate crisis response when cross-contamination or allergen oversights occur during service.',
      content: 'Mandate immediate kitchen accountability, direct general manager involvement, and immediate medical assistance if necessary. Follow up within 2 hours with a sincere, documented apology.'
    },
    {
      id: 9,
      category: 'hotels',
      title: 'Short-Term Rental Midnight Lockouts & Cleanliness Recovery',
      summary: 'Resolving smart-lock failures and cleaning discrepancies within the critical 15-minute window.',
      content: 'Keep emergency locksmith contacts on standby, maintain backup key lockboxes, and provide instant partial refunds or amenity credits within 15 minutes of reported cleaning lapses to secure 5-star reviews.'
    },
    {
      id: 10,
      category: 'hotels',
      title: 'Transparency in Resort Fees & Direct Booking Retention',
      summary: 'Eliminating hidden fee shock through upfront disclosure across all digital booking channels.',
      content: 'Disclose all parking, resort, and cleaning fees transparently prior to checkout to eliminate negative reviews driven by fee shock and increase direct repeat bookings.'
    },
    {
      id: 11,
      category: 'ecommerce',
      title: 'Proactive Fulfillment Communication & Return Fee Management',
      summary: 'Mitigating ghost tracking, delivery delays, and return friction to protect customer lifetime value.',
      content: 'Notify customers proactively via automated SMS/email when carriers experience transit bottlenecks. Offer transparent, effortless return portals to drive long-term brand loyalty.'
    },
    {
      id: 12,
      category: 'automotive',
      title: 'Digital Inspections & Eliminating the "Ghost Repair" Stigma',
      summary: 'Using high-resolution photo and video text links to build absolute transparency in auto repair.',
      content: 'Send visual inspection links of worn brake pads or leaking gaskets directly to customers before beginning repairs. Complete transparency eliminates customer skepticism and boosts approval rates.'
    },
    {
      id: 13,
      category: 'financial',
      title: 'Tax Season Communication Cadence & Loan Underwriting Updates',
      summary: 'Preventing the black-hole client experience through structured weekly status reporting.',
      content: 'Implement automated weekly progress updates during loan underwriting or tax filing season so clients never experience radio silence regarding their capital or filings.'
    },
    {
      id: 14,
      category: 'legal',
      title: 'Billable Hour Transparency & Proactive Client Check-Ins',
      summary: 'Eliminating cryptic invoices and communication blackouts in law firms and advisory consultancies.',
      content: 'Send detailed, value-focused itemized invoices alongside a brief Friday afternoon status summary email, ensuring clients understand the tangible progress being delivered.'
    },
    {
      id: 15,
      category: 'wellness',
      title: 'Managing Result Discrepancies & Cancellation Fee Disputes',
      summary: 'Handling color corrections, med-spa skin reactions, and strict cancellation policies professionally.',
      content: 'Maintain signed pre-treatment consent forms, clear patch-testing protocols, and compassionate, flexible conflict resolution for genuine personal emergencies.'
    },
    {
      id: 16,
      category: 'veterinary',
      title: 'Itemized Treatment Estimates & ER Triage Empathy',
      summary: 'Eliminating veterinary bill shock and soothing panicked pet owners during emergency visits.',
      content: 'Always provide written, itemized treatment estimates and obtain explicit approval before running diagnostic tests. Pair medical care with profound emotional validation.'
    }
  ],
  fr: [
    {
      id: 1,
      category: 'hvac',
      title: 'Gestion des litiges graves de facturation et de retard (CVC)',
      summary: 'Cadre pour intercepter les retards d’intervention et litiges de facturation avant qu’ils n’impactent le référencement.',
      content: 'Lorsqu’un client CVC laisse une mauvaise note concernant le timing ou les prix, Kaku intercepte instantanément le message public. Reconnaissez la friction en privé, proposez un rappel de responsable sous 15 minutes et fournissez un lien de résolution sécurisé par SMS.'
    },
    {
      id: 2,
      category: 'hvac',
      title: 'Intervention météo extrême et triage des risques de sécurité',
      summary: 'Gestion des pannes de canicule/gel de forte intensité et communication transparente des conclusions de sécurité.',
      content: 'Pendant les extrêmes climatiques, les propriétaires sont vulnérables. Présentez les découvertes de sécurité avec une documentation transparente et des photos pour éviter toute accusation de vente forcée.'
    },
    {
      id: 3,
      category: 'dental',
      title: 'Gestion des temps d’attente en salle et du sentiment patient',
      summary: 'Automatisation des flux d’excuses et de reprogrammation lorsque les retards cliniques dépassent 30 minutes.',
      content: 'Lorsque l’attente dépasse 30 minutes, des notifications SMS automatisées doivent offrir des bons de stationnement ou une planification prioritaire tout en conservant un ton calme et empathique.'
    },
    {
      id: 4,
      category: 'dental',
      title: 'Facturation surprise et résolution de l’opacité des assurances',
      summary: 'Fourniture d’estimations financières claires et transparentes avant les interventions majeures pour éviter les litiges.',
      content: 'Clarifiez proactivement les coûts hors réseau et le codage. Une communication transparente avant le traitement réduit considérablement l’anxiété des patients.'
    },
    {
      id: 5,
      category: 'contractors',
      title: 'Navigation face aux ordres d’arrêt de chantier et permis (Red-Tag)',
      summary: 'Plan d’action immédiat lorsque le contrôle du code bloque la construction en raison de permis ou de marges de recul.',
      content: 'Traitez immédiatement les étiquettes rouges en coordonnant directement avec les examinateurs du comté et en obtenant les permis requis.'
    },
    {
      id: 6,
      category: 'contractors',
      title: 'Gestion des mises à niveau de codes et ordres de modification cachés',
      summary: 'Gestion de la pourriture structurelle imprévue, câblage obsolète ou pièges de code de plomberie en cours de projet.',
      content: 'Utilisez une documentation numérique de modification avec photos avant d’ouvrir les murs ou d’effectuer des mises à niveau.'
    },
    {
      id: 7,
      category: 'hospitality',
      title: 'Prévention de l’attrition silencieuse et des erreurs de commande à emporter',
      summary: 'Résolution des articles manquants et des longs temps d’attente avant que les clients ne reviennent plus.',
      content: 'Mettez en œuvre des protocoles de double vérification pour la livraison/vente à emporter et des visites de direction en salle.'
    },
    {
      id: 8,
      category: 'hospitality',
      title: 'Protocoles d’allergie grave et récupération des incidents alimentaires',
      summary: 'Réponse de crise immédiate en cas de contamination croisée ou d’oubli d’allergène pendant le service.',
      content: 'Exigez la responsabilité immédiate de la cuisine, l’implication directe du directeur général et une assistance médicale si nécessaire.'
    },
    {
      id: 9,
      category: 'hotels',
      title: 'Verrouillages de minuit en location courte durée et récupération de propreté',
      summary: 'Résolution des pannes de serrure connectée et des écarts de propreté dans la fenêtre critique de 15 minutes.',
      content: 'Gardez des contacts de serrurier d’urgence en veille et offrez des remboursements partiels instantanés sous 15 minutes.'
    },
    {
      id: 10,
      category: 'hotels',
      title: 'Transparence des frais de séjour et fidélisation par réservation directe',
      summary: 'Élimination du choc des frais cachés grâce à une divulgation préalable sur tous les canaux de réservation.',
      content: 'Divulguez tous les frais de stationnement, de séjour et de nettoyage de manière transparente avant le paiement.'
    },
    {
      id: 11,
      category: 'ecommerce',
      title: 'Communication proactive d’exécution et gestion des frais de retour',
      summary: 'Atténuation du suivi fantôme, des retards de livraison et des frictions de retour pour protéger la valeur client.',
      content: 'Informez proactivement les clients par SMS/e-mail lorsque les transporteurs rencontrent des goulets d’étranglement.'
    },
    {
      id: 12,
      category: 'automotive',
      title: 'Inspections numériques et élimination du stigmate de réparation fantôme',
      summary: 'Utilisation de liens photo et vidéo haute résolution pour instaurer une transparence absolue en réparation auto.',
      content: 'Envoyez des liens d’inspection visuelle des plaquettes de frein usées directement aux clients avant de commencer les réparations.'
    },
    {
      id: 13,
      category: 'financial',
      title: 'Cadence de communication en saison fiscale et mises à jour de prêts',
      summary: 'Prévention de l’expérience client en trou noir grâce à un reporting d’état hebdomadaire structuré.',
      content: 'Mettez en œuvre des mises à jour de progrès hebdomadaires automatisées pendant la saison de déclaration fiscale.'
    },
    {
      id: 14,
      category: 'legal',
      title: 'Transparence des heures facturables et points de contact clients',
      summary: 'Élimination des factures énigmatiques et des pannes de communication dans les cabinets d’avocats.',
      content: 'Envoyez des factures détaillées axées sur la valeur accompagnées d’un bref e-mail récapitulatif le vendredi après-midi.'
    },
    {
      id: 15,
      category: 'wellness',
      title: 'Gestion des écarts de résultats et des litiges de frais d’annulation',
      summary: 'Traitement professionnel des corrections de couleur, réactions cutanées et politiques d’annulation strictes.',
      content: 'Maintenez des formulaires de consentement pré-traitement signés et une résolution de conflit flexible et compatissante.'
    },
    {
      id: 16,
      category: 'veterinary',
      title: 'Estimations de traitement détaillées et empathie de triage d’urgence',
      summary: 'Élimination du choc des factures vétérinaires et réconfort des propriétaires d’animaux paniqués.',
      content: 'Fournissez toujours des estimations de traitement écrites et détaillées et obtenez une approbation explicite avant les tests.'
    }
  ],
  es: [
    {
      id: 1,
      category: 'hvac',
      title: 'Manejo de disputas graves de facturación y retrasos de 1 estrella (HVAC)',
      summary: 'Marco para interceptar retrasos de llegada y disputas de facturas antes de que afecten las clasificaciones de búsqueda local.',
      content: 'Cuando un cliente de HVAC deja una calificación baja sobre el tiempo de llegada o los precios, Kaku intercepta instantáneamente la publicación pública. Reconozca la fricción en privado, ofrezca una devolución de llamada del gerente en 15 minutos y proporcione un enlace de resolución seguro por SMS.'
    },
    {
      id: 2,
      category: 'hvac',
      title: 'Despacho en clima extremo y triaje de riesgos de seguridad',
      summary: 'Gestión de averías por olas de calor/heladas de alto pánico y comunicación transparente de hallazgos de seguridad.',
      content: 'Durante climas extremos, los propietarios enfrentan una alta vulnerabilidad. Presente los descubrimientos de seguridad con documentación transparente y fotos para evitar acusaciones de ventas fabricadas.'
    },
    {
      id: 3,
      category: 'dental',
      title: 'Gestión de tiempos de espera en vestíbulo y sentimiento del paciente',
      summary: 'Automatización de flujos de disculpas y reasignación de citas cuando los retrasos clínicos superan los 30 minutos.',
      content: 'Cuando los tiempos de espera superen los 30 minutos, las notificaciones SMS automatizadas deben ofrecer vales de estacionamiento o programación prioritaria manteniendo un tono empático.'
    },
    {
      id: 4,
      category: 'dental',
      title: 'Facturación sorpresa y resolución de opacidad de seguros',
      summary: 'Provisión de estimaciones financieras transparentes y en lenguaje sencillo antes de procedimientos mayores.',
      content: 'Aclare de forma proactiva los costos fuera de la red y los desgloses de códigos. La comunicación transparente antes del tratamiento reduce drásticamente la ansiedad del paciente.'
    },
    {
      id: 5,
      category: 'contractors',
      title: 'Navegación de órdenes de suspensión de obra (Red-Tag) y permisos',
      summary: 'Plan de acción inmediato cuando el código de cumplimiento detiene la construcción debido a problemas de permisos.',
      content: 'Aborde las etiquetas rojas inmediatamente coordinando directamente con los revisores del condado y obteniendo los permisos requeridos.'
    },
    {
      id: 6,
      category: 'contractors',
      title: 'Gestión de actualizaciones de códigos de condiciones ocultas y órdenes de cambio',
      summary: 'Manejo de podredumbre estructural inesperada, cableado obsoleto o trampas de código de plomería a mitad de proyecto.',
      content: 'Utilice documentación digital de órdenes de cambio con evidencia fotográfica antes de abrir paredes o realizar actualizaciones.'
    },
    {
      id: 7,
      category: 'hospitality',
      title: 'Prevención de la deserción silenciosa y errores de pedidos para llevar',
      summary: 'Resolución de artículos faltantes para llevar y largos tiempos de espera antes de que los clientes dejen de regresar.',
      content: 'Implemente protocolos de doble verificación para empaque de entrega/llevar y visitas rápidas de gerentes a las mesas.'
    },
    {
      id: 8,
      category: 'hospitality',
      title: 'Protocolos de alergia severa y recuperación de incidentes dietéticos',
      summary: 'Respuesta inmediata ante crisis cuando ocurre contaminación cruzada u omisión de alérgenos durante el servicio.',
      content: 'Exija responsabilidad inmediata de cocina, participación directa del gerente general y asistencia médica inmediata si es necesario.'
    },
    {
      id: 9,
      category: 'hotels',
      title: 'Bloqueos de medianoche en alquiler vacacional y recuperación de limpieza',
      summary: 'Resolución de fallas en cerraduras inteligentes y discrepancias de limpieza en la ventana crítica de 15 minutos.',
      content: 'Mantenga contactos de cerrajero de emergencia en espera y proporcione reembolsos parciales instantáneos en 15 minutos.'
    },
    {
      id: 10,
      category: 'hotels',
      title: 'Transparencia en tarifas de resort y retención de reservas directas',
      summary: 'Eliminación del impacto de tarifas ocultas mediante divulgación previa en todos los canales de reserva digital.',
      content: 'Divulgue todas las tarifas de estacionamiento, resort y limpieza de manera transparente antes de pagar.'
    },
    {
      id: 11,
      category: 'ecommerce',
      title: 'Comunicación proactiva de cumplimiento y gestión de tarifas de devolución',
      summary: 'Mitigación de rastreo fantasma, retrasos de entrega y fricción de devoluciones para proteger el valor del cliente.',
      content: 'Notifique a los clientes de forma proactiva mediante SMS/correo electrónico cuando los transportistas experimenten cuellos de botella.'
    },
    {
      id: 12,
      category: 'automotive',
      title: 'Inspecciones digitales y eliminación del estigma de "reparación fantasma"',
      summary: 'Uso de enlaces de texto de fotos y videos de alta resolución para construir transparencia absoluta en reparación de autos.',
      content: 'Envíe enlaces de inspección visual de pastillas de freno desgastadas directamente a los clientes antes de comenzar las reparaciones.'
    },
    {
      id: 13,
      category: 'financial',
      title: 'Cadencia de comunicación en temporada de impuestos y actualizaciones de préstamos',
      summary: 'Prevención de la experiencia de caja negra del cliente mediante informes de estado semanales estructurados.',
      content: 'Implemente actualizaciones de progreso semanales automatizadas durante la suscripción de préstamos o la temporada de impuestos.'
    },
    {
      id: 14,
      category: 'legal',
      title: 'Transparencia de horas facturables y revisiones proactivas con clientes',
      summary: 'Eliminación de facturas crípticas y apagones de comunicación en firmas de abogados y consultorías.',
      content: 'Envíe facturas detalladas centradas en el valor junto con un breve correo electrónico resumen el viernes por la tarde.'
    },
    {
      id: 15,
      category: 'wellness',
      title: 'Gestión de discrepancias de resultados y disputas de tarifas de cancelación',
      summary: 'Manejo profesional de correcciones de color, reacciones cutáneas en spa médico y políticas de cancelación estrictas.',
      content: 'Mantenga formularios de consentimiento firmados y resolución de conflictos compasiva y flexible para emergencias.'
    },
    {
      id: 16,
      category: 'veterinary',
      title: 'Estimaciones de tratamiento detalladas y empatía en triaje de urgencias',
      summary: 'Eliminación del impacto de facturas veterinarias y calmar a los dueños de mascotas aterrorizados en visitas de emergencia.',
      content: 'Proporcione siempre estimaciones de tratamiento escritas y detalladas y obtenga aprobación explícita antes de las pruebas.'
    }
  ],
  it: [
    {
      id: 1,
      category: 'hvac',
      title: 'Gestione di gravi controversie su fatturazione e ritardi (HVAC)',
      summary: 'Quadro per intercettare ritardi di arrivo e controversie sulle fatture prima che incidano sul posizionamento.',
      content: 'Quando un cliente HVAC lascia una valutazione bassa sui tempi o sui prezzi, Kaku intercetta istantaneamente il post. Riconosci la frizione in privato e offri un richiamo.'
    },
    {
      id: 2,
      category: 'hvac',
      title: 'Gestione emergenze climatiche e triage dei rischi di sicurezza',
      summary: 'Gestione di guasti da ondate di calore/gelo e comunicazione trasparente dei risultati di sicurezza.',
      content: 'Durante i climi estremi, i proprietari di casa sono vulnerabili. Inquadra le scoperte sulla sicurezza con documentazione trasparente e foto.'
    },
    {
      id: 3,
      category: 'dental',
      title: 'Gestione dei tempi di attesa in sala d’attesa e sentiment dei pazienti',
      summary: 'Automazione dei flussi di scuse e riprenotazione quando i ritardi clinici superano i 30 minuti.',
      content: 'Quando i tempi di attesa superano i 30 minuti, le notifiche SMS automatizzate dovrebbero offrire voucher di parcheggio o priorità.'
    },
    {
      id: 4,
      category: 'dental',
      title: 'Fatturazione a sorpresa e risoluzione dell’opacità assicurativa',
      summary: 'Fornitura di stime finanziarie trasparenti e in linguaggio semplice prima di procedure maggiori.',
      content: 'Chiarisci in modo proattivo i costi fuori rete e la soddisfazione del paziente.'
    },
    {
      id: 5,
      category: 'contractors',
      title: 'Gestione ordini di blocco lavori (Red-Tag) e permessi',
      summary: 'Piano d’azione immediato quando il controllo edilizio blocca i lavori per problemi di permessi.',
      content: 'Affronta immediatamente i cartellini rossi coordinandoti con i revisori della contea e ottenendo i permessi richiesti.'
    },
    {
      id: 6,
      category: 'contractors',
      title: 'Gestione aggiornamenti di codice e ordini di modifica nascosti',
      summary: 'Gestione di marciume strutturale inatteso, cablaggi obsoleti o problemi idraulici a metà progetto.',
      content: 'Usa la documentazione digitale degli ordini di modifica con prove fotografiche prima di aprire le pareti.'
    },
    {
      id: 7,
      category: 'hospitality',
      title: 'Prevenzione del churn silenzioso ed errori negli ordini d’asporto',
      summary: 'Risoluzione di articoli d’asporto mancanti e lunghe attese prima che i clienti smettano di tornare.',
      content: 'Implementa protocolli di doppio controllo per l’imballaggio e visite rapide del gestore ai tavoli.'
    },
    {
      id: 8,
      category: 'hospitality',
      title: 'Protocolli per allergie gravi e recupero incidenti alimentari',
      summary: 'Risposta immediata alle crisi in caso di contaminazione crociata o errori di allergeni durante il servizio.',
      content: 'Richiedi responsabilità immediata della cucina e assistenza medica se necessario.'
    },
    {
      id: 9,
      category: 'hotels',
      title: 'Blocchi di mezzanotte in affitti brevi e recupero pulizie',
      summary: 'Risoluzione guasti serrature smart e problemi di pulizia nella finestra critica di 15 minuti.',
      content: 'Tieni contatti di fabbri di emergenza in standby e offri rimborsi parziali immediati entro 15 minuti.'
    },
    {
      id: 10,
      category: 'hotels',
      title: 'Trasparenza delle spese di soggiorno e retention prenotazioni dirette',
      summary: 'Eliminazione dello shock da costi nascosti tramite informativa anticipata su tutti i canali digitali.',
      content: 'Rivela tutte le spese di parcheggio, resort e pulizie in modo trasparente prima del pagamento.'
    },
    {
      id: 11,
      category: 'ecommerce',
      title: 'Comunicazione proattiva di evasione ordini e gestione resi',
      summary: 'Mitigazione del tracciamento fantasma e dei ritardi di consegna per proteggere il valore del cliente.',
      content: 'Notifica i clienti in modo proattivo tramite SMS/email quando i corrieri subiscono colli di bottiglia.'
    },
    {
      id: 12,
      category: 'automotive',
      title: 'Ispezioni digitali ed eliminazione dello stigma di "riparazione fantasma"',
      summary: 'Uso di collegamenti foto e video ad alta risoluzione per stabilire trasparenza assoluta.',
      content: 'Invia link di ispezione visiva di pastiglie freni usurate direttamente ai clienti prima di iniziare.'
    },
    {
      id: 13,
      category: 'financial',
      title: 'Cadenza di comunicazione nella stagione fiscale e aggiornamenti prestiti',
      summary: 'Prevenzione dell’esperienza cliente "black hole" tramite report di stato settimanali.',
      content: 'Implementa aggiornamenti settimanali automatizzati durante la stagione di dichiarazione dei redditi.'
    },
    {
      id: 14,
      category: 'legal',
      title: 'Trasparenza ore fatturabili e check-in proattivi con i clienti',
      summary: 'Eliminazione di fatture criptiche e blackout di comunicazione negli studi legali.',
      content: 'Invia fatture dettagliate incentrate sul valore insieme a una breve email di riepilogo il venerdì.'
    },
    {
      id: 15,
      category: 'wellness',
      title: 'Gestione discrepanze di risultato e controversie sulle cancellazioni',
      summary: 'Gestione professionale di correzioni colore, reazioni cutanées e rigide politiche di cancellazione.',
      content: 'Mantieni moduli di consenso firmati e una risoluzione dei conflitti flessibile.'
    },
    {
      id: 16,
      category: 'veterinary',
      title: 'Preventivi di trattamento dettagliati ed empatia nel triage di pronto soccorso',
      summary: 'Eliminazione dello shock da bolletta veterinaria e rassicurazione dei proprietari in visita d’emergenza.',
      content: 'Fornisci sempre preventivi scritti e dettagliati e ottieni l’approvazione esplicita prima dei test.'
    }
  ],
  ar: [
    {
      id: 1,
      category: 'hvac',
      title: 'التعامل مع نزاعات الفواتير والتأخير الخطيرة (التكييف)',
      summary: 'إطار عمل لاعتراض تأخيرات الوصول ونزاعات الفواتير قبل أن تؤثر على تصنيفات البحث المحلي.',
      content: 'عندما يترك عميل التكييف تقييماً منخفضاً، يقوم كاكو باعتراض المنشور العام فوراً. اعترف بالاحتكاك على حدة.'
    },
    {
      id: 2,
      category: 'hvac',
      title: 'إرسال الطقس المتطرف وفرز المخاطر الأمنية',
      summary: 'إدارة أعطال موجات الحر/الصقيع عالية الذعر وإرسال نتائج السلامة بشفافية.',
      content: 'أثناء الطقس القاسي، يواجه أصحاب المنازل ضعفاً كبيراً. قم بتأطير اكتشافات السلامة بتوثيق شفاف.'
    },
    {
      id: 3,
      category: 'dental',
      title: 'إدارة أوقات الانتظار في الاستقبال ومشاعر المرضى (الأسنان)',
      summary: 'أتمتة سير عمل الاعتذار وإعادة حجز المواعيد عندما تتجاوز التأخيرات السريرية 30 دقيقة.',
      content: 'عندما يتجاوز وقت الانتظار 30 دقيقة، يجب أن تقدم إشعارات الرسائل القصيرة قسائم وقوف السيارات.'
    },
    {
      id: 4,
      category: 'dental',
      title: 'الفواتير المفاجئة وحل غموض التأمين',
      summary: 'توفير تقديرات مالية واضحة وشفافة بلغة بسيطة قبل الإجراءات الكبرى لمنع الاعتراضات.',
      content: 'توضيح تكاليف شبكة الاتصال وتفاصيل الترميز بشكل استباقي لتقليل قلق المريض.'
    },
    {
      id: 5,
      category: 'contractors',
      title: 'التنقل في أوامر وقف العمل ذات العلامة الحمراء والتصاريح',
      summary: 'خطة عمل فورية عندما يوقف إنفاذ القانون البناء بسبب مشكلات التصاريح.',
      content: 'معالجة العلامات الحمراء فوراً من خلال التنسيق المباشر مع مراجعي خطط المقاطعة.'
    },
    {
      id: 6,
      category: 'contractors',
      title: 'إدارة ترقيات كود الظروف الخفية وأوامر التغيير',
      summary: 'التعامل مع التعفن الهيكلي غير المتوقع، الأسلاك القديمة، أو فخاخ كود السباكة في منتصف المشروع.',
      content: 'استخدم توثيق أمر التغيير الرقمي مع الأدلة الفوتوغرافية قبل فتح الجدران.'
    },
    {
      id: 7,
      category: 'hospitality',
      title: 'منع التسرب الصامت وأخطاء الطلبات الخارجية',
      summary: 'حل عناصر الوجبات الجاهزة المفقودة وأوقات انتظار الطاولات الطويلة قبل توقف العملاء عن العودة.',
      content: 'تنفيذ بروتوكولات التعبئة المزدوجة للتسليم/الخارج وزيارات المدير السريعة للطاولات.'
    },
    {
      id: 8,
      category: 'hospitality',
      title: 'بروتوكولات الحساسية الشديدة واستعادة الحوادث الغذائية',
      summary: 'استجابة الأزمات الفورية عند حدوث تلوث متبادل أو إغفال مسببات الحساسية أثناء الخدمة.',
      content: 'فرض المسؤولية الفورية للمطبخ، ومشاركة المدير العام المباشرة، والمساعدة الطبية إذا لزم الأمر.'
    },
    {
      id: 9,
      category: 'hotels',
      title: 'إغلاق منتصف الليل للإيجارات قصيرة الأجل واستعادة النظافة',
      summary: 'حل إخفاقات القفل الذكي وتناقضات التنظيف خلال النافذة الحرجة البالغة 15 دقيقة.',
      content: 'الاحتفاظ بجهات اتصال صانع الأقفال في حالات الطوارئ وتوفير استرداد جزئي فوري خلال 15 دقيقة.'
    },
    {
      id: 10,
      category: 'hotels',
      title: 'الشفافية في رسوم المنتجع والاحتفاظ بالحجز المباشر',
      summary: 'القضاء على صدمة الرسوم الخفية من خلال الإفصاح المسبق عبر قنوات الحجز الرقمية.',
      content: 'الإفصاح عن جميع رسوم وقوف السيارات والمنتجع والتنظيف بشفافية قبل الدفع.'
    },
    {
      id: 11,
      category: 'ecommerce',
      title: 'التواصل الاستباقي للتنفيذ وإدارة رسوم الإرجاع',
      summary: 'تخفيف تتبع الأشباح، وتأخير التسليم، واحتكاك الإرجاع لحماية قيمة العميل.',
      content: 'إخطار العملاء استباقياً عبر الرسائل القصيرة/البريد الإلكتروني عندما تواجه شركات النقل اختناقات.'
    },
    {
      id: 12,
      category: 'automotive',
      title: 'الفحوصات الرقمية والقضاء على وصمة "الإصلاح الوهمي"',
      summary: 'استخدام روابط النصوص الخاصة بالصور والفيديو عالية الدقة لبناء شفافية مطلقة.',
      content: 'إرسال روابط الفحص البصري لتوسادات الفرامل البالية مباشرة للعملاء قبل بدء الإصلاحات.'
    },
    {
      id: 13,
      category: 'financial',
      title: 'إيقاعات التواصل في موسم الضرائب وتحديثات اكتتاب القروض',
      summary: 'منع تجربة العملاء المظلمة من خلال تقارير الحالة الأسبوعية المنظمة.',
      content: 'تنفيذ تحديثات التقدم الأسبوعية الآلية خلال موسم تقديم الضرائب أو اكتتاب القروض.'
    },
    {
      id: 14,
      category: 'legal',
      title: 'شفافية ساعات العمل القابلة للفوترة ومتابعة العملاء الاستباقية',
      summary: 'القضاء على الفواتير الغامضة وانقطاع الاتصالات في شركات المحاماة والاستشارات.',
      content: 'إرسال فواتير مفصلة تركز على القيمة إلى جانب بريد إلكتروني موجز يوم الجمعة.'
    },
    {
      id: 15,
      category: 'wellness',
      title: 'إدارة تناقضات النتائج ونزاعات رسوم الإلغاء',
      summary: 'التعامل مع تصحيحات اللون، تفاعلات الجلد، وسياسات الإلغاء الصارمة بشكل احترافي.',
      content: 'الحفاظ على نماذج الموافقة الموقعة مسبقاً وبروتوكولات واضحة وحل نزاعات مرن.'
    },
    {
      id: 16,
      category: 'veterinary',
      title: 'تقديرات العلاج المفصلة وتعاطف فرز الطوارئ البيطرية',
      summary: 'القضاء على صدمة الفواتير البيطرية وتهدئة أصحاب الحيوانات الأليفة أثناء زيارات الطوارئ.',
      content: 'دائماً توفير تقديرات علاج مكتوبة ومفصلة والحصول على موافقة صريحة قبل الفحوصات.'
    }
  ],
  ur: [
    {
      id: 1,
      category: 'hvac',
      title: 'سنگین بلنگ اور تاخیر کے تنازعات سے نمٹنا (HVAC)',
      summary: 'مقامی سرچ رینکنگ کو متاثر کرنے سے پہلے آمد کی تاخیر اور بل کے تنازعات کو روکنے کا فریم ورک۔',
      content: 'جب کوئی HVAC کسٹمر کم ریٹنگ چھوڑتا ہے، تو کاکو عوامی پوسٹ کو فوری طور پر روک لیتا ہے۔ رگڑ کو نجی طور پر تسلیم کریں۔'
    },
    {
      id: 2,
      category: 'hvac',
      title: 'شدید موسم کی ترسیل اور حفاظتی خطرات کا ٹریج',
      summary: 'زیادہ گھبراہٹ والی ہیٹ ویو/فریز خرابیوں کا انتظام اور حفاظتی نتائج کو شفاف طریقے سے بتانا۔',
      content: 'انتہائی موسم کے دوران، گھر کے مالکان کو شدید خطرہ لاحق ہوتا ہے۔ شفاف دستاویزات کے ساتھ حفاظتی نتائج تیار کریں۔'
    },
    {
      id: 3,
      category: 'dental',
      title: 'لابی میں انتظار کے وقت اور مریضوں کے جذبات کا انتظام (ڈینٹل)',
      summary: 'معذرت کے ورک فلو کو خودکار بنانا اور کلینیکل تاخیر 30 منٹ سے زیادہ ہونے پر دوبارہ بکنگ کرنا۔',
      content: 'جب لابی کے انتظار کا وقت 30 منٹ سے زیادہ ہو جائے، تو خودکار SMS اطلاعات پارکنگ واؤچر پیش کریں۔'
    },
    {
      id: 4,
      category: 'dental',
      title: 'سرپرائز بلنگ اور انشورنس کی دھندلاہٹ کا حل',
      summary: 'بڑے طریقہ کار سے پہلے شفاف، سادہ زبان میں مالی تخمینے فراہم کرنا۔',
      content: 'نیٹ ورک سے باہر کے اخراجات کو فعال طور پر واضح کریں۔ علاج سے پہلے شفاف مواصلات مریض کی پریشانی کو کم کرتی ہے۔'
    },
    {
      id: 5,
      category: 'contractors',
      title: 'ریڈ ٹیگ اسٹاپ ورک آرڈرز اور پرمٹنگ کو نیویگیٹ کرنا',
      summary: 'جب کوڈ نافذ کرنے والا پرمٹ کے مسائل کی وجہ سے تعمیرات کو روکتا ہے تو فوری لائحہ عمل۔',
      content: 'کاؤنٹی پلان کے جائزہ لینے والوں کے ساتھ براہ راست رابطہ کرکے ریڈ ٹیگ کو فوری طور پر حل کریں۔'
    },
    {
      id: 6,
      category: 'contractors',
      title: 'پوشیدہ حالات کے کوڈ اپ گریڈ اور تبدیلی کے احکام کا انتظام',
      summary: 'غیر متوقع ساختی سڑن، پرانی وائرنگ، یا پلمبنگ کوڈ کے جال سے نمٹنا۔',
      content: 'دیواریں کھولنے سے پہلے فوٹو گرافی کے ثبوت کے ساتھ ڈیجیٹل تبدیلی کے آرڈر کی دستاویزات کا استعمال کریں۔'
    },
    {
      id: 7,
      category: 'hospitality',
      title: 'خاموش چرن اور ٹیک آؤٹ آرڈر کی غلطیوں کو روکنا',
      summary: 'مہمانوں کے واپس نہ آنے سے پہلے غائب ٹیک آؤٹ اشیاء اور طویل میز کے انتظار کے اوقات کو حل کرنا۔',
      content: 'ترسیل/ٹیک آؤٹ کے لیے ڈبل چیک پیکنگ پروٹوکول نافذ کریں اور مینیجر کے دورے۔'
    },
    {
      id: 8,
      category: 'hospitality',
      title: 'شدید الرجی پروٹوکول اور غذائی حادثے کی بحالی',
      summary: 'سروس کے دوران آلودگی یا الرجن کی کوتاہی ہونے پر فوری بحران کا ردعمل۔',
      content: 'فوری باورچی خانے کی جوابدہی، جنرل مینیجر کی براہ راست شمولیت، اور طبی مدد لازمی کریں۔'
    },
    {
      id: 9,
      category: 'hotels',
      title: 'مختصر مدت کے رینٹل آدھی رات کے لاک آؤٹ اور صفائی کی بحالی',
      summary: 'سمارٹ لاک کی خرابیوں کو حل کرنا اور اہم 15 منٹ کی ونڈو میں صفائی کے تضادات کو دور کرنا۔',
      content: 'ہنگامی تالا بنانے والے کے رابطوں کو اسٹینڈ بائی پر رکھیں اور 15 منٹ کے اندر فوری جزوی ریفنڈز فراہم کریں۔'
    },
    {
      id: 10,
      category: 'hotels',
      title: 'ریزورٹ فیس میں شفافیت اور براہ راست بکنگ برقرار رکھنا',
      summary: 'تمام ڈیجیٹل بکنگ چینلز میں پیشگی انکشاف کے ذریعے پوشیدہ فیس کے جھٹکے کو ختم کرنا۔',
      content: 'چیک آؤٹ سے پہلے تمام پارکنگ، ریزورٹ اور صفائی فیس کا شفاف طریقے سے انکشاف کریں۔'
    },
    {
      id: 11,
      category: 'ecommerce',
      title: 'فعال تکمیل مواصلات اور واپسی فیس کا انتظام',
      summary: 'کسٹمر لائف ٹائم ویلیو کی حفاظت کے لیے گھوسٹ ٹریکنگ، ترسیل میں تاخیر، اور واپسی کے رگڑ کو کم کرنا۔',
      content: 'جب کیریئرز کو ٹرانزٹ رکاوٹوں کا سامنا کرنا پڑے تو SMS/ای میل کے ذریعے صارفین کو فعال طور پر مطلع کریں۔'
    },
    {
      id: 12,
      category: 'automotive',
      title: 'ڈیجیٹل انسپیکشن اور "گھوسٹ ریپئر" کے داغ کا خاتمہ',
      summary: 'آٹو ریپئر میں مطلق شفافیت پیدا کرنے کے لیے ہائی ریزولوشن فوٹو اور ویڈیو ٹیکسٹ لنکس کا استعمال۔',
      content: 'مرمت شروع کرنے سے پہلے پہنے ہوئے بریک پیڈ کے بصری معائنہ کے لنکس براہ راست صارفین کو بھیجیں۔'
    },
    {
      id: 13,
      category: 'financial',
      title: 'ٹیکس سیزن مواصلات کی رفتار اور لون انڈر رائٹنگ اپ ڈیٹس',
      summary: 'ساختہ ہفتہ وار اسٹیٹ رپورٹنگ کے ذریعے بلیک ہول کلائنٹ کے تجربے کو روکنا۔',
      content: 'لون انڈر رائٹنگ یا ٹیکس فائلنگ سیزن کے دوران خودکار ہفتہ وار پیش رفت اپ ڈیٹس کو نافذ کریں۔'
    },
    {
      id: 14,
      category: 'legal',
      title: 'بل کے لحاظ گھنٹوں کی شفافیت اور فعال کلائنٹ چیک ان',
      summary: 'قانون کی فرموں اور مشاورتی مشاورت میں خفیہ بلوں اور مواصلاتی بلیک آؤٹ کا خاتمہ۔',
      content: 'جمعہ کی دوپہر کو ایک مختصر اسٹیٹ سمری ای میل کے ساتھ تفصیلی، قدر پر مبنی آئٹمائزڈ انوائسز بھیجیں۔'
    },
    {
      id: 15,
      category: 'wellness',
      title: 'نتیجے کے تضادات اور منسوخی فیس کے تنازعات کا انتظام',
      summary: 'رنگوں کی اصلاح، میڈ-اسپا جلد کے رد عمل، اور منسوخی کی سخت پالیسیوں کو پیشہ ورانہ طور پر سنبھالنا۔',
      content: 'دستخط شدہ پری ٹریٹمنٹ رضامندی کے فارم اور ہمدردانہ تنازعات کے حل کو برقرار رکھیں۔'
    },
    {
      id: 16,
      category: 'veterinary',
      title: 'آئٹمائزڈ علاج کے تخمینے اور ER ٹریج ہمدردی',
      summary: 'ویٹرنری بل کے جھٹکے کو ختم کرنا اور ہنگامی دوروں کے دوران گھبرائے ہوئے پالتو جانوروں کے مالکان کو پرسکون کرنا۔',
      content: 'تشخیصی ٹیسٹ چلانے سے پہلے ہمیشہ تحریری، آئٹمائزڈ علاج کے تخمینے فراہم کریں۔'
    }
  ]
};

const platformMetadata = [
  {
    key: 'google',
    name: 'Google Business Profile',
    badge: 'G',
    badgeBg: 'bg-blue-600/20 text-blue-400 border-blue-500/40',
    placeholder: 'Place ID or https://g.page/r/your-business-id'
  },
  {
    key: 'yelp',
    name: 'Yelp Business Page',
    badge: 'Y',
    badgeBg: 'bg-red-600/20 text-red-400 border-red-500/40',
    placeholder: 'Business ID or https://www.yelp.com/biz/your-business-name'
  },
  {
    key: 'facebook',
    name: 'Facebook Business Page',
    badge: 'f',
    badgeBg: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/40',
    placeholder: 'Page ID (e.g. 10482910492) or https://www.facebook.com/yourpage'
  },
  {
    key: 'instagram',
    name: 'Instagram Business',
    badge: 'IG',
    badgeBg: 'bg-pink-600/20 text-pink-400 border-pink-500/40',
    placeholder: '@yourbusinesshandle or Instagram Business Account ID'
  },
  {
    key: 'trustpilot',
    name: 'Trustpilot Business Profile',
    badge: '★',
    badgeBg: 'bg-emerald-600/20 text-emerald-400 border-emerald-500/40',
    placeholder: 'yourdomain.com or https://www.trustpilot.com/review/yourdomain.com'
  }
];

const EMPTY_PLATFORMS = {
  google: { connected: false, details: '', verifiedAt: null },
  yelp: { connected: false, details: '', verifiedAt: null },
  facebook: { connected: false, details: '', verifiedAt: null },
  instagram: { connected: false, details: '', verifiedAt: null },
  trustpilot: { connected: false, details: '', verifiedAt: null }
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
    return { connected: false, details: '', verifiedAt: null };
  }
  const details = typeof entry.details === 'string' ? entry.details.trim() : '';
  if (!entry.connected || isLegacyPlaceholderDetail(details)) {
    return { connected: false, details: '', verifiedAt: null };
  }
  return {
    connected: true,
    details,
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
        if (parsed?.[key]?.connected && isLegacyPlaceholderDetail(parsed[key]?.details)) {
          hadLegacyData = true;
        }
        base[key] = sanitizePlatformEntry(parsed?.[key]);
      }
    }
  } catch (_e) {}

  const meta = user?.user_metadata?.connected_platforms;
  if (meta && typeof meta === 'object') {
    for (const key of Object.keys(base)) {
      if (meta?.[key]?.connected && isLegacyPlaceholderDetail(meta[key]?.details)) {
        hadLegacyData = true;
      }
      const sanitized = sanitizePlatformEntry(meta[key]);
      if (sanitized.connected) {
        base[key] = sanitized;
      }
    }
  }

  return { platforms: base, hadLegacyData };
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
  const [funnelData, setFunnelData] = useState([]);
  const [funnelLoading, setFunnelLoading] = useState(false);

  const [currentUser, setCurrentUser] = useState(null);
  const [trialRecord, setTrialRecord] = useState(null);
  const [trialActionLoading, setTrialActionLoading] = useState(false);

  useEffect(() => {
    trackDailyVisit();
    try {
      localStorage.removeItem("revpulse_connected_platforms");
      localStorage.removeItem("revpulse_connected_platforms_guest");
    } catch (_e) {}
  }, []);

  useEffect(() => {
    if (activeTab !== 'dashboard' || !currentUser?.id) {
      setFunnelData([]);
      return;
    }

    let isMounted = true;
    setFunnelLoading(true);

    const cutoffDate = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);

    const fetchUserLast14DaysFunnel = async () => {
      try {
        const { data, error } = await supabase
          .from('daily_conversion_funnel')
          .select('*')
          .eq('user_id', currentUser.id)
          .gte('day', cutoffDate)
          .order('day', { ascending: false })
          .limit(14);

        if (!error && Array.isArray(data) && isMounted) {
          setFunnelData(data.slice(0, 14));
        } else if (isMounted) {
          setFunnelData([]);
        }
      } catch (_e) {
        if (isMounted) setFunnelData([]);
      } finally {
        if (isMounted) setFunnelLoading(false);
      }
    };

    fetchUserLast14DaysFunnel();
    return () => {
      isMounted = false;
    };
  }, [activeTab, currentUser?.id]);

  const [currentSlide, setCurrentSlide] = useState(0);
  const heroSlides = [
    {
      image: slide1Img,
      badge: "AI-POWERED CUSTOMER FEEDBACK & REPUTATION",
      title: "Manage Customer Feedback Before Small Issues Escalate.",
      subtitle: "Identify concerns, generate professional draft responses, and keep every customer conversation on track — with full human oversight."
    },
    {
      image: slide2Img,
      badge: "MEET KAKU — YOUR AI BUSINESS ASSISTANT",
      title: "Better Decisions Begin With Better Guidance.",
      subtitle: "Ask Kaku for help with customer issues, response suggestions, and actionable next steps — across industries."
    },
    {
      image: slide3Img,
      badge: "OMNICHANNEL CUSTOMER CONVERSATIONS",
      title: "Bring Customer Conversations Into Focus.",
      subtitle: "Unify reviews, messages, and inquiries from multiple channels in one workspace, so your team can respond faster and stay in control."
    },
    {
      image: slide4Img,
      badge: "MULTI-INDUSTRY AI SOLUTION",
      title: "One Intelligent Platform. Multiple Industries.",
      subtitle: "Flexible customer experience management for businesses across different sectors."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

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
          supabase.functions.invoke('trial-email-scheduler', {
            body: { user_id: user.id },
          }).catch(() => {});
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
        supabase.functions.invoke('trial-email-scheduler', {
          body: { user_id: user.id },
        }).catch(() => {});
      }
      return inserted;
    } catch (_e) {
      return null;
    }
  };

  useEffect(() => {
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
        setFunnelData([]);
        setConnectedPlatforms(createEmptyPlatforms());
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleExtendTrialByThreeDays = async () => {
    if (!currentUser || !trialRecord || trialRecord.extended_days >= 3) return;
    setTrialActionLoading(true);
    const currentEnd = new Date(trialRecord.trial_ends_at);
    const baseTime = currentEnd > new Date() ? currentEnd : new Date();
    const newEnd = new Date(baseTime.getTime() + 3 * 24 * 60 * 60 * 1000);

    const { data, error } = await supabase
      .from('trial_subscriptions')
      .update({
        plan_status: 'trialing',
        trial_ends_at: newEnd.toISOString(),
        extended_days: (trialRecord.extended_days || 0) + 3,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', currentUser.id)
      .select()
      .single();

    setTrialActionLoading(false);
    if (!error && data) {
      setTrialRecord(data);
      alert(`Your RevPulse trial has been extended by 3 days! New end date: ${newEnd.toLocaleDateString()}.`);
    }
  };

  const handleCancelTrial = async () => {
    if (!currentUser || !trialRecord) return;
    setTrialActionLoading(true);
    const { data, error } = await supabase
      .from('trial_subscriptions')
      .update({
        plan_status: 'cancelled',
        trial_ends_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', currentUser.id)
      .select()
      .single();

    setTrialActionLoading(false);
    if (!error && data) {
      setTrialRecord(data);
      alert('Your free trial has been cancelled. No payment card was charged.');
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const action = params.get('trial_action');
    if (!action) return;

    if (action === 'subscribe') {
      setActiveTab('pricing');
    } else if (action === 'extend' && currentUser && trialRecord) {
      handleExtendTrialByThreeDays();
    }
  }, [currentUser, trialRecord]);

  const t = translations[selectedLanguage] || translations.en;
  const vt = verticalTranslations[selectedLanguage] || verticalTranslations.en;
  const ct = categoryTranslations[selectedLanguage] || categoryTranslations.en;
  const dt = (demoContentTranslations[selectedLanguage] || demoContentTranslations.en)[selectedVertical] || verticalData[selectedVertical];
  const knowledgeArticles = knowledgeArticlesTranslations[selectedLanguage] || knowledgeArticlesTranslations.en;

  const [knowledgeSearch, setKnowledgeSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredArticles = knowledgeArticles.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(knowledgeSearch.toLowerCase()) || art.summary.toLowerCase().includes(knowledgeSearch.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const [sandboxChannel, setSandboxChannel] = useState('sms');
  const [sandboxPhone, setSandboxPhone] = useState('+13212763473');
  const [sandboxReviewRating, setSandboxReviewRating] = useState('1');
  const [sandboxLog, setSandboxLog] = useState(null);
  const [isSandboxRunning, setIsSandboxRunning] = useState(false);

  const [twilioConfig, setTwilioConfig] = useState({
    accountSid: '',
    authToken: '',
    phoneNumber: '',
    isLive: false
  });

  // Two-step Page ID -> 6-digit Email Verification Code state
  const [connectingPlatform, setConnectingPlatform] = useState(null);
  const [credentialInput, setCredentialInput] = useState('');
  const [verificationStep, setVerificationStep] = useState('enter_id'); // 'enter_id' | 'enter_code'
  const [verificationChallenge, setVerificationChallenge] = useState(null); // { code, expiresAt, platformKey, details, emailSent }
  const [verificationCodeInput, setVerificationCodeInput] = useState('');
  const [verificationError, setVerificationError] = useState('');
  const [isSendingCode, setIsSendingCode] = useState(false);

  const [connectedPlatforms, setConnectedPlatforms] = useState(() => createEmptyPlatforms());

  const [feedbackQueue, setFeedbackQueue] = useState([]);

  useEffect(() => {
    if (!currentUser?.id) {
      setFeedbackQueue([]);
      return;
    }

    let isMounted = true;
    const mapRow = (row) => ({
      id: row.id,
      platform: row.platform || "Facebook Business Page",
      customer: row.reviewer_name || "Customer",
      rating: row.rating || 3,
      vertical: row.location_id || "General Inquiry",
      time: row.created_at
        ? new Date(row.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        : "Live",
      text: row.review_text || "",
      aiDraft:
        row.ai_private_draft ||
        "Hello! Thank you for reaching out. Our team is reviewing your inquiry and will follow up shortly.",
      status: row.status || "pending",
      isLiveDb: true
    });

    const loadLiveReviews = async () => {
      try {
        const { data, error } = await supabase
          .from("reviews")
          .select("*")
          .eq("user_id", currentUser.id)
          .order("created_at", { ascending: false })
          .limit(25);

        if (!error && Array.isArray(data) && isMounted) {
          setFeedbackQueue(data.map(mapRow));
        }
      } catch (_e) {}
    };

    loadLiveReviews();

    const channel = supabase
      .channel(`public:reviews:user:${currentUser.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "reviews",
          filter: `user_id=eq.${currentUser.id}`
        },
        (payload) => {
          if (payload?.new && isMounted) {
            setFeedbackQueue((prev) => [mapRow(payload.new), ...prev]);
          }
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, [currentUser?.id]);

  const [chatMessage, setChatMessage] = useState('');
  const [chatLogs, setChatLogs] = useState([
    { sender: 'kaku', text: 'Hello! I am Kaku, your AI reputation and multi-industry assistant. Ask me anything across HVAC, Medical, Legal, Veterinary, Restaurant, or E-Commerce operations!' }
  ]);

  const [aiResponse, setAiResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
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
    (async () => {
      try {
        const { data, error } = await supabase
          .from('channel_connections')
          .select('platform, page_id, verified_at, status')
          .eq('user_id', currentUser.id);

        if (!error && Array.isArray(data) && isMounted && data.length > 0) {
          setConnectedPlatforms((prev) => {
            const merged = { ...prev };
            for (const row of data) {
              if (row?.platform && merged[row.platform] !== undefined) {
                const isActive = row.status !== 'disconnected' && Boolean(row.page_id);
                merged[row.platform] = isActive
                  ? {
                      connected: true,
                      details: row.page_id,
                      verifiedAt: row.verified_at || prev[row.platform]?.verifiedAt || null
                    }
                  : { connected: false, details: '', verifiedAt: null };
              }
            }
            try {
              localStorage.setItem(getPlatformStorageKey(currentUser.id), JSON.stringify(merged));
            } catch (_e) {}
            return merged;
          });
        }
      } catch (_e) {}
    })();

    return () => {
      isMounted = false;
    };
  }, [currentUser?.id, currentUser?.user_metadata?.connected_platforms]);

  const persistPlatforms = (updater) => {
    setConnectedPlatforms((prev) => {
      const next = updater(prev);
      if (currentUser?.id) {
        try {
          localStorage.setItem(getPlatformStorageKey(currentUser.id), JSON.stringify(next));
        } catch (_e) {}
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
    try {
      await supabase.auth.signOut();
    } catch (_e) {}
    setCurrentUser(null);
    setTrialRecord(null);
    setFeedbackQueue([]);
    setFunnelData([]);
    setConnectedPlatforms(createEmptyPlatforms());
    resetConnectWizard();
    setActiveTab('landing');
  };

  const connectedPlatformList = platformMetadata.filter(p => connectedPlatforms[p.key]?.connected);
  const pendingFeedbackCount = feedbackQueue.filter(item => item.status === 'pending').length;

  const daysRemaining = trialRecord?.trial_ends_at
    ? Math.max(0, Math.ceil((new Date(trialRecord.trial_ends_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : 7;

  const handleGenerateResponse = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setAiResponse(dt.response);
      setIsGenerating(false);
    }, 800);
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    try {
      if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data?.user && data?.session) {
          setCurrentUser(data.user);
          await loadOrCreateTrialRecord(data.user, true);
          setShowAuthModal(false);
          setActiveTab('dashboard');
          alert(`Welcome to RevPulse! Your 7-Day Free Trial is now active and your setup email is on its way to ${email}.`);
        } else {
          alert(`Account created successfully! 📧 Check ${email} to confirm your address, or sign in now to access your 7-Day Free Trial.`);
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
    } catch (error) {
      alert(`Authentication Error: ${error.message}`);
    }
  };

  const handleStripeCheckout = (planType) => {
    const stripeLinks = {
      starter: "https://buy.stripe.com/test_starter_29",
      pro: "https://buy.stripe.com/test_pro_79"
    };
    window.location.href = stripeLinks[planType] || "https://stripe.com";
  };

  const handleOpenPlatformConnect = (platformKey) => {
    setConnectingPlatform(platformKey);
    setCredentialInput(connectedPlatforms[platformKey]?.details || '');
    setVerificationStep('enter_id');
    setVerificationChallenge(null);
    setVerificationCodeInput('');
    setVerificationError('');
  };

  const handleSendVerificationCode = async (e) => {
    e.preventDefault();
    setVerificationError('');
    const cleaned = credentialInput.trim();
    if (!cleaned || isLegacyPlaceholderDetail(cleaned)) {
      setVerificationError("Please enter a valid Business Page ID or URL.");
      return;
    }

    if (!currentUser?.email) {
      setVerificationError("Please sign in first so we can email your verification code.");
      return;
    }

    setIsSendingCode(true);
    const generatedCode = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = Date.now() + 10 * 60 * 1000;
    const platMeta = platformMetadata.find((p) => p.key === connectingPlatform);

    let emailSent = false;
    try {
      const { data, error } = await supabase.functions.invoke('send-channel-code', {
        body: {
          email: currentUser.email,
          platformKey: connectingPlatform,
          platformName: platMeta?.name || connectingPlatform,
          pageIdentifier: cleaned,
          code: generatedCode
        }
      });
      if (!error && data?.sent) {
        emailSent = true;
      }
    } catch (_e) {
      emailSent = false;
    }

    setIsSendingCode(false);
    setVerificationChallenge({
      code: generatedCode,
      expiresAt,
      platformKey: connectingPlatform,
      details: cleaned,
      emailSent
    });
    setVerificationCodeInput('');
    setVerificationStep('enter_code');
  };

  const handleVerifyCodeAndLink = async (e) => {
    e.preventDefault();
    setVerificationError('');
    if (!verificationChallenge) {
      setVerificationError("Session expired. Please request a new code.");
      return;
    }

    if (Date.now() > verificationChallenge.expiresAt) {
      setVerificationError("That 6-digit code expired. Click Resend Code to get a fresh one.");
      return;
    }

    const entered = verificationCodeInput.replace(/\s+/g, '');
    if (entered !== verificationChallenge.code) {
      setVerificationError("Incorrect verification code. Please check your email and try again.");
      return;
    }

    const verifiedAt = new Date().toISOString();
    const platformKey = verificationChallenge.platformKey;
    const pageId = verificationChallenge.details;

    if (currentUser?.id) {
      try {
        const { error } = await supabase
          .from('channel_connections')
          .upsert(
            {
              user_id: currentUser.id,
              platform: platformKey,
              page_id: pageId,
              status: 'connected',
              verified_at: verifiedAt,
              updated_at: verifiedAt
            },
            { onConflict: 'user_id,platform' }
          );
        if (error) {
          console.error('Failed to save channel_connections:', error);
        }
      } catch (err) {
        console.error('Error saving channel_connections:', err);
      }
    }

    persistPlatforms((prev) => ({
      ...prev,
      [platformKey]: {
        connected: true,
        details: pageId,
        verifiedAt
      }
    }));

    resetConnectWizard();
  };

  const handleDisconnectPlatform = async (platformKey) => {
    if (currentUser?.id) {
      try {
        const { error } = await supabase
          .from('channel_connections')
          .delete()
          .eq('user_id', currentUser.id)
          .eq('platform', platformKey);
        if (error) {
          console.error('Failed to delete channel_connections row:', error);
        }
      } catch (err) {
        console.error('Error deleting channel_connections row:', err);
      }
    }

    persistPlatforms((prev) => ({
      ...prev,
      [platformKey]: { connected: false, details: '', verifiedAt: null }
    }));
  };

  const handleQueueAction = async (id, actionType) => {
    const nextStatus = actionType === "approve" ? "approved" : "recovered";
    setFeedbackQueue(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    );
    if (typeof id === "number" || (typeof id === "string" && !id.startsWith("rev-"))) {
      try {
        await supabase.from("reviews").update({ status: nextStatus }).eq("id", id);
      } catch (_e) {}
    }
  };

  const handleRunSandboxTest = (e) => {
    e.preventDefault();
    setIsSandboxRunning(true);
    setSandboxLog(null);

    setTimeout(() => {
      setIsSandboxRunning(false);
      const isNegative = Number(sandboxReviewRating) <= 3;
      setSandboxLog({
        status: "SUCCESS (LIVE DISPATCH)",
        channel: sandboxChannel.toUpperCase(),
        recipient: sandboxPhone,
        ratingSimulated: `${sandboxReviewRating} Stars`,
        timestamp: new Date().toLocaleTimeString(),
        payload: isNegative
          ? sandboxChannel === 'sms'
            ? `[Twilio Sandbox] Intercepted ${sandboxReviewRating}-star feedback → Sent private recovery SMS to ${sandboxPhone}: "Hi! We saw your ${sandboxReviewRating}-star feedback. Our manager wants to resolve this privately. Tap to connect: https://revpulse.tools/resolve/sandbox-token"`
            : `[WhatsApp Sandbox Template] Intercepted ${sandboxReviewRating}-star feedback → Dispatched #REV_RECOVERY_V2 to ${sandboxPhone} with private manager escalation link.`
          : `[${sandboxChannel.toUpperCase()} Sandbox] Detected ${sandboxReviewRating}-star positive review → Dispatched thank-you & referral invite to ${sandboxPhone}.`
      });
    }, 900);
  };

  const handleSaveTwilioConfig = (e) => {
    e.preventDefault();
    setTwilioConfig(prev => ({ ...prev, isLive: true }));
    alert("Twilio & WhatsApp API credentials saved! Your workspace is now operating in Live Production Mode.");
  };

  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    const userText = chatMessage;
    setChatLogs(prev => [...prev, { sender: 'user', text: userText }]);
    setChatMessage('');

    setTimeout(() => {
      setChatLogs(prev => [...prev, {
        sender: 'kaku',
        text: `I've cross-referenced "${userText}" across our multi-industry Knowledge Center. Recommended next step: acknowledge the customer privately within 15 minutes, share transparent documentation, and route a direct resolution link via SMS or WhatsApp.`
      }]);
    }, 700);
  };

  const activePlatformMeta = platformMetadata.find(p => p.key === connectingPlatform);
  const last14DaysFunnel = funnelData.slice(0, 14);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans relative selection:bg-blue-600 selection:text-white overflow-x-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-blue-600/10 blur-[140px] pointer-events-none rounded-full"></div>

      <header className="border-b border-gray-800/80 bg-gray-900/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4 sm:space-x-6">
            <button onClick={() => { setActiveTab('landing'); setMobileMenuOpen(false); }} className="flex items-center space-x-2.5 group py-2 text-left bg-transparent border-none cursor-pointer">
              <img
                src="/logo.png"
                alt="RevPulse Logo"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-contain shadow-lg border border-purple-500/30 bg-purple-950/40"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                  if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="w-10 h-10 rounded-xl bg-purple-600 border border-purple-400/40 items-center justify-center text-white font-bold hidden shadow-md">✨</div>
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white group-hover:text-blue-400 transition">RevPulse</span>
            </button>
            <nav className="hidden lg:flex space-x-5 text-sm text-gray-300 font-medium">
              <button onClick={() => setActiveTab('landing')} className={`hover:text-white transition bg-transparent border-none cursor-pointer ${activeTab === 'landing' ? 'text-blue-400 font-semibold' : ''}`}>{t.overview}</button>
              <button onClick={() => setActiveTab('pricing')} className={`hover:text-white transition bg-transparent border-none cursor-pointer ${activeTab === 'pricing' ? 'text-blue-400 font-semibold' : ''}`}>{t.pricing}</button>
              {currentUser && (
                <button onClick={() => setActiveTab('dashboard')} className={`hover:text-white transition bg-transparent border-none cursor-pointer ${activeTab === 'dashboard' ? 'text-blue-400 font-semibold' : ''}`}>{t.dashboard}</button>
              )}
              <button onClick={() => setActiveTab('knowledge')} className={`hover:text-white transition bg-transparent border-none cursor-pointer ${activeTab === 'knowledge' ? 'text-blue-400 font-semibold' : ''}`}>{t.knowledge}</button>
              <button onClick={() => setActiveTab('legal')} className={`hover:text-white transition bg-transparent border-none cursor-pointer ${activeTab === 'legal' ? 'text-blue-400 font-semibold' : ''}`}>{t.legal}</button>
            </nav>
          </div>

          <div className="flex items-center space-x-2.5 sm:space-x-4">
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-gray-900 text-gray-300 text-xs rounded-xl px-2.5 py-2 border border-gray-800 focus:outline-none focus:border-blue-500 cursor-pointer">
              <option value="en">🌐 English</option>
              <option value="fr">🇫🇷 Français</option>
              <option value="it">🇮🇹 Italiano</option>
              <option value="es">🇪🇸 Español</option>
              <option value="ar">🇦🇪 العربية</option>
              <option value="ur">🇵🇰 اردو</option>
            </select>

            <div className="hidden lg:flex items-center space-x-3">
              {currentUser ? (
                <button
                  onClick={handleSignOutUser}
                  className="text-xs sm:text-sm text-red-400 hover:text-red-300 transition font-medium px-2.5 py-2 bg-transparent border-none cursor-pointer">
                  {t.signOut} ({currentUser.email})
                </button>
              ) : (
                <>
                  <button
                    onClick={() => { setAuthMode('signin'); setShowAuthModal(true); }}
                    className="text-xs sm:text-sm text-gray-300 hover:text-white transition font-medium px-2.5 py-2 whitespace-nowrap bg-transparent border-none cursor-pointer">
                    {t.signIn}
                  </button>
                  <button
                    onClick={() => { setAuthMode('signup'); setShowAuthModal(true); }}
                    className="px-3.5 py-2 sm:px-4.5 sm:py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold rounded-xl transition shadow-lg shadow-blue-600/25 whitespace-nowrap border-none cursor-pointer">
                    {t.getStarted}
                  </button>
                </>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-300 hover:text-white focus:outline-none bg-gray-900 border border-gray-800 rounded-xl cursor-pointer">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-gray-900/95 backdrop-blur-xl border-b border-gray-800 px-6 py-6 space-y-4 animate-fadeIn">
            <div className="flex flex-col space-y-3 font-medium text-sm">
              <button onClick={() => { setActiveTab('landing'); setMobileMenuOpen(false); }} className="text-left py-2 text-gray-300 hover:text-white bg-transparent border-none cursor-pointer">{t.overview}</button>
              <button onClick={() => { setActiveTab('pricing'); setMobileMenuOpen(false); }} className="text-left py-2 text-gray-300 hover:text-white bg-transparent border-none cursor-pointer">{t.pricing}</button>
              {currentUser && (
                <button onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }} className="text-left py-2 text-gray-300 hover:text-white bg-transparent border-none cursor-pointer">{t.dashboard}</button>
              )}
              <button onClick={() => { setActiveTab('knowledge'); setMobileMenuOpen(false); }} className="text-left py-2 text-gray-300 hover:text-white bg-transparent border-none cursor-pointer">{t.knowledge}</button>
              <button onClick={() => { setActiveTab('legal'); setMobileMenuOpen(false); }} className="text-left py-2 text-gray-300 hover:text-white bg-transparent border-none cursor-pointer">{t.legal}</button>
            </div>

            <div className="pt-4 border-t border-gray-800 flex flex-col space-y-3">
              {currentUser ? (
                <button
                  onClick={() => { handleSignOutUser(); setMobileMenuOpen(false); }}
                  className="text-left text-red-400 hover:text-red-300 font-medium py-2 bg-transparent border-none cursor-pointer">
                  {t.signOut} ({currentUser.email})
                </button>
              ) : (
                <>
                  <button
                    onClick={() => { setAuthMode('signin'); setShowAuthModal(true); setMobileMenuOpen(false); }}
                    className="text-left text-gray-300 hover:text-white font-medium py-2 bg-transparent border-none cursor-pointer">
                    {t.signIn}
                  </button>
                  <button
                    onClick={() => { setAuthMode('signup'); setShowAuthModal(true); setMobileMenuOpen(false); }}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-center shadow-lg border-none cursor-pointer">
                    {t.getStarted}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {activeTab === 'landing' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-20 space-y-16">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-blue-500/30 bg-gray-900">
            <div className="relative w-full aspect-[4/3] sm:aspect-[21/9] min-h-[350px] sm:min-h-[500px] bg-gradient-to-br from-gray-900 via-gray-950 to-blue-950">
              {heroSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out flex items-center ${index === currentSlide ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'}`}
                >
                  <img
                    src={slide.image}
                    alt={`RevPulse Hero Slide ${index + 1}`}
                    className="absolute inset-0 w-full h-full object-cover opacity-70"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/85 to-transparent z-10"></div>

                  <div className="relative z-20 max-w-2xl px-6 sm:px-12 py-8 sm:py-12 space-y-4 sm:space-y-6">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-950/80 border border-blue-800/50 text-blue-300 text-[11px] sm:text-xs font-semibold rounded-full uppercase tracking-wider backdrop-blur-md">
                      <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                      <span>{slide.badge}</span>
                    </div>

                    <h1 className="text-2xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
                      {slide.title}
                    </h1>

                    <p className="text-xs sm:text-base text-gray-300 leading-relaxed max-w-xl">
                      {slide.subtitle}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <button
                        onClick={() => { setAuthMode('signup'); setShowAuthModal(true); }}
                        className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition shadow-xl shadow-blue-600/30 flex items-center justify-center space-x-2 text-xs sm:text-sm border-none cursor-pointer">
                        <span>{t.getStarted}</span>
                        <span>→</span>
                      </button>
                      <button
                        onClick={() => setActiveTab('knowledge')}
                        className="px-5 py-3 bg-gray-900/80 hover:bg-gray-800 border border-gray-700 backdrop-blur-md text-gray-200 font-semibold rounded-xl transition flex items-center justify-center space-x-2 text-xs sm:text-sm cursor-pointer">
                        <span>{t.exploreKnowledge}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex space-x-2 bg-gray-950/60 backdrop-blur-md px-4 py-2 rounded-full border border-gray-800">
              {heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all border-none cursor-pointer ${idx === currentSlide ? 'bg-blue-500 w-6' : 'bg-gray-600 hover:bg-gray-400'}`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <section className="space-y-8 pt-6 border-t border-gray-800/80">
            <div className="text-center space-y-2">
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">{t.howItWorks}</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{t.workflowTitle}</h2>
              <p className="text-xs text-gray-400 max-w-lg mx-auto">{t.workflowSubtitle}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl space-y-4 relative">
                <div className="w-10 h-10 rounded-2xl bg-blue-600/20 border border-blue-500/40 text-blue-400 font-extrabold flex items-center justify-center text-sm">1</div>
                <h3 className="text-lg font-bold text-white">{t.step1Title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{t.step1Desc}</p>
              </div>

              <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl space-y-4 relative">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400 font-extrabold flex items-center justify-center text-sm">2</div>
                <h3 className="text-lg font-bold text-white">{t.step2Title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{t.step2Desc}</p>
              </div>

              <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl space-y-4 relative">
                <div className="w-10 h-10 rounded-2xl bg-purple-600/20 border border-purple-500/40 text-purple-400 font-extrabold flex items-center justify-center text-sm">3</div>
                <h3 className="text-lg font-bold text-white">{t.step3Title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{t.step3Desc}</p>
              </div>
            </div>
          </section>

          <section id="sandbox-demo" className="max-w-4xl mx-auto pt-4">
            <div className="bg-gray-900/90 border border-gray-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative mt-8">
              <div className="absolute -top-10 left-6 flex items-center space-x-3 bg-gray-900 border border-blue-500/50 px-4 py-2.5 rounded-2xl shadow-2xl z-20">
                <img
                  src="/kaku-mascot.png"
                  alt="Kaku AI Mascot"
                  className="w-10 h-10 rounded-xl object-cover shadow-md border border-blue-400/40 bg-gray-950"
                  onError={(e) => { e.target.onerror = null; e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%239333ea'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E"; }}
                />
                <div>
                  <div className="text-xs font-bold text-white flex items-center space-x-1.5">
                    <span>Kaku Assistant</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  </div>
                  <div className="text-[11px] text-gray-400">Test industry response templates</div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4 pt-6">
                <div>
                  <h3 className="text-lg font-bold text-white">{t.demoTitle}</h3>
                  <p className="text-xs text-gray-400">{t.demoSubtitle}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 max-w-full justify-start md:justify-end">
                  {Object.keys(verticalData).map((key) => (
                    <button
                      key={key}
                      onClick={() => {
                        setSelectedVertical(key);
                        setAiResponse('');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold transition cursor-pointer ${
                        selectedVertical === key
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                          : 'bg-gray-800 text-gray-400 hover:text-white'
                      }`}
                    >
                      {vt[key]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                    {t.sampleFeedbackLabel} ({vt[selectedVertical]})
                  </label>
                  <div className="w-full bg-gray-950 border border-gray-800 rounded-2xl p-4 text-sm text-gray-200 h-28 overflow-y-auto shadow-inner">
                    {dt.review}
                  </div>
                </div>

                <button
                  onClick={handleGenerateResponse}
                  disabled={isGenerating}
                  className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition flex items-center justify-center space-x-2 shadow-lg shadow-indigo-600/20 text-xs sm:text-sm border-none cursor-pointer">
                  {isGenerating ? <span>{t.generatingBtn}</span> : <span>{t.generateBtn}</span>}
                </button>
              </div>

              {aiResponse && (
                <div className="bg-gray-950 border border-blue-900/50 rounded-2xl p-5 animate-fadeIn">
                  <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                    <span>{t.approvedOutput}</span>
                    <span className="text-emerald-400 text-[11px]">{t.readyApproval}</span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">{aiResponse}</p>
                </div>
              )}
            </div>
          </section>
        </main>
      )}

      {activeTab === 'knowledge' && (
        <section className="py-20 px-4 sm:px-6 max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Comprehensive Enterprise Hub</span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">{t.knowledgeHeader}</h1>
            <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto">{t.knowledgeSubtitle}</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 p-6 rounded-3xl space-y-4 shadow-xl">
            <input
              type="text"
              value={knowledgeSearch}
              onChange={(e) => setKnowledgeSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-gray-950 border border-gray-800 rounded-2xl px-5 py-4 text-xs text-white focus:outline-none focus:border-blue-500 shadow-inner"
            />

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { id: 'all', label: ct.all },
                { id: 'hvac', label: ct.hvac },
                { id: 'dental', label: ct.dental },
                { id: 'contractors', label: ct.contractors },
                { id: 'hospitality', label: ct.hospitality },
                { id: 'hotels', label: ct.hotels },
                { id: 'ecommerce', label: ct.ecommerce },
                { id: 'automotive', label: ct.automotive },
                { id: 'financial', label: ct.financial },
                { id: 'legal', label: ct.legal },
                { id: 'wellness', label: ct.wellness },
                { id: 'veterinary', label: ct.veterinary }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold transition cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredArticles.length > 0 ? (
              filteredArticles.map(article => (
                <div key={article.id} className="bg-gray-900 border border-gray-800 p-6 rounded-3xl space-y-3 hover:border-blue-500/50 transition">
                  <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2.5 py-1 rounded-full uppercase font-bold tracking-wider">{article.category}</span>
                  <h3 className="text-base font-bold text-white">{article.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{article.summary}</p>
                  <div className="pt-3 border-t border-gray-800 text-xs text-gray-300 leading-relaxed bg-gray-950 p-4 rounded-2xl">
                    {article.content}
                  </div>
                </div>
              ))
            ) : (
              <div className="md:col-span-2 text-center py-16 text-gray-500 text-xs bg-gray-900 border border-gray-800 rounded-3xl">
                No matching articles found. Try searching with different keywords or ask Kaku in the Situation Room!
              </div>
            )}
          </div>
        </section>
      )}

      {activeTab === 'legal' && (
        <section className="py-20 px-6 max-w-4xl mx-auto space-y-12 text-sm text-gray-300 leading-relaxed">
          <div className="border-b border-gray-800 pb-6">
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">{t.legalSubtitle}</span>
            <h1 className="text-3xl font-extrabold text-white mt-1">{t.legalTitle}</h1>
            <p className="text-xs text-gray-400 mt-2">{t.legalMeta}</p>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white">{t.part1Title}</h2>
            <p className="text-gray-400">{t.part1Desc}</p>
            <h3 className="text-base font-bold text-white">{t.p1Heading1}</h3>
            <p className="text-gray-400">{t.p1Text1}</p>
            <h3 className="text-base font-bold text-white">{t.p1Heading2}</h3>
            <p className="text-gray-400">{t.p1Text2}</p>
            <h3 className="text-base font-bold text-white">{t.p1Heading3}</h3>
            <p className="text-gray-400">{t.p1Text3}</p>
          </div>

          <div className="space-y-6 pt-6 border-t border-gray-800">
            <h2 className="text-xl font-bold text-white">{t.part2Title}</h2>
            <p className="text-gray-400">{t.part2Desc}</p>
            <h3 className="text-base font-bold text-white">{t.p2Heading1}</h3>
            <p className="text-gray-400">{t.p2Text1}</p>
            <h3 className="text-base font-bold text-white">{t.p2Heading2}</h3>
            <p className="text-gray-400">{t.p2Text2}</p>
            <h3 className="text-base font-bold text-white">{t.p2Heading3}</h3>
            <p className="text-gray-400">
              {t.p2Text3} <strong>support@revpulse.tools</strong>.
            </p>
          </div>

          <button onClick={() => setActiveTab('landing')} className="px-5 py-3 bg-gray-800 hover:bg-gray-700 text-white text-xs font-semibold rounded-xl transition border-none cursor-pointer">
            {t.backToOverview}
          </button>
        </section>
      )}

      {activeTab === 'dashboard' && (
        <section className="py-12 px-6 max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-gray-900 border border-gray-800 p-8 rounded-3xl">
            <div>
              <div className="flex items-center space-x-3 mb-1">
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  {trialRecord?.plan_status === 'cancelled'
                    ? 'Trial Cancelled — $0 Charged'
                    : trialRecord?.plan_status === 'expired'
                    ? '7-Day Free Trial Ended'
                    : `Active Free Trial (${daysRemaining} ${daysRemaining === 1 ? 'Day' : 'Days'} Left) — No Card Required`}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${twilioConfig.isLive ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
                  {twilioConfig.isLive ? '🟢 Live Production Mode' : '🟡 Sandbox Testing Mode'}
                </span>
              </div>
              <h1 className="text-3xl font-extrabold text-white">Customer & Admin Dashboard</h1>
              <p className="text-sm text-gray-400 mt-1">Welcome back, {currentUser ? currentUser.email : 'Operator'}.</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setDashboardSubTab('overview')}
                className={`px-4 py-2.5 text-xs font-semibold rounded-xl transition border-none cursor-pointer ${dashboardSubTab === 'overview' ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-800 text-gray-300 hover:text-white'}`}>
                📊 Overview
              </button>
              <button
                onClick={() => setDashboardSubTab('sandbox')}
                className={`px-4 py-2.5 text-xs font-semibold rounded-xl transition border-none cursor-pointer ${dashboardSubTab === 'sandbox' ? 'bg-purple-600 text-white shadow-lg' : 'bg-gray-800 text-gray-300 hover:text-white'}`}>
                🧪 Testing & Sandbox Lab
              </button>
              <button
                onClick={() => setDashboardSubTab('trial-lifecycle')}
                className={`px-4 py-2.5 text-xs font-semibold rounded-xl transition border-none cursor-pointer ${dashboardSubTab === 'trial-lifecycle' ? 'bg-amber-600 text-white shadow-lg' : 'bg-gray-800 text-gray-300 hover:text-white'}`}>
                📧 Trial & Email Lifecycle
              </button>
              <button
                onClick={() => setDashboardSubTab('settings')}
                className={`px-4 py-2.5 text-xs font-semibold rounded-xl transition border-none cursor-pointer ${dashboardSubTab === 'settings' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-800 text-gray-300 hover:text-white'}`}>
                ⚙️ Integrations & Gateway
              </button>
            </div>
          </div>

          {trialRecord && (
            <div className="bg-gradient-to-r from-amber-950/40 via-gray-900 to-blue-950/40 border border-amber-500/40 p-6 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {trialRecord.plan_status === 'cancelled'
                    ? 'Trial Cancelled ($0 Charged)'
                    : trialRecord.plan_status === 'expired'
                    ? '7-Day Free Trial Ended'
                    : `Free Trial Active — Ends ${new Date(trialRecord.trial_ends_at).toLocaleDateString()}`}
                </div>
                <p className="text-xs text-gray-300">
                  {trialRecord.extended_days > 0
                    ? `Includes your +${trialRecord.extended_days}-day extension. Need help? Contact support@revpulse.tools.`
                    : 'No card required during trial. Extend by 3 days if you need more testing time, or choose a plan anytime.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                {trialRecord.extended_days < 3 && trialRecord.plan_status !== 'cancelled' && (
                  <button
                    onClick={handleExtendTrialByThreeDays}
                    disabled={trialActionLoading}
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl border-none cursor-pointer transition">
                    + Extend Trial 3 Days
                  </button>
                )}
                <button
                  onClick={() => setActiveTab('pricing')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl border-none cursor-pointer transition">
                  Subscribe Now ($29 / $79)
                </button>
                {trialRecord.plan_status === 'trialing' && (
                  <button
                    onClick={handleCancelTrial}
                    disabled={trialActionLoading}
                    className="px-3.5 py-2 bg-gray-800 hover:bg-red-950/70 text-gray-300 hover:text-red-300 text-xs font-semibold rounded-xl border-none cursor-pointer transition">
                    Cancel Trial
                  </button>
                )}
              </div>
            </div>
          )}

          {dashboardSubTab === 'overview' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-900 border border-gray-800 px-6 py-4 rounded-2xl">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-white">Connected Review Channels</div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {platformMetadata.map((plat) => {
                      const isLinked = connectedPlatforms[plat.key]?.connected;
                      return (
                        <span
                          key={plat.key}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
                            isLinked
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                              : 'bg-gray-950 text-gray-500 border-gray-800'
                          }`}
                        >
                          {isLinked ? '✓' : '○'} {plat.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <div className="flex space-x-3 shrink-0">
                  <button
                    onClick={() => { resetConnectWizard(); setShowConnectModal(true); }}
                    className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-xl border-none cursor-pointer shadow-lg transition">
                    🔗 Connect Business Pages
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
                  <div className="text-xs font-semibold text-gray-400 uppercase">Monitored Channels</div>
                  <div className="text-3xl font-extrabold text-white mt-2">
                    {connectedPlatformList.length} / {platformMetadata.length} Active
                  </div>
                  <div className="text-xs text-blue-400 mt-2">
                    {connectedPlatformList.length > 0
                      ? connectedPlatformList.map(p => p.name.split(' ')[0]).join(', ') + ' Linked'
                      : 'No channels linked yet'}
                  </div>
                </div>
                <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
                  <div className="text-xs font-semibold text-gray-400 uppercase">Feedback Items Pending</div>
                  <div className="text-3xl font-extrabold text-white mt-2">{pendingFeedbackCount} Pending</div>
                  <div className="text-xs text-emerald-400 mt-2">
                    {pendingFeedbackCount === 0 ? 'All pipelines protected' : 'AI drafts ready for human approval'}
                  </div>
                </div>
                <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
                  <div className="text-xs font-semibold text-gray-400 uppercase">Trial Status</div>
                  <div className="text-3xl font-extrabold text-white mt-2">
                    {trialRecord?.plan_status === 'cancelled'
                      ? 'Cancelled'
                      : trialRecord?.plan_status === 'expired'
                      ? 'Ended'
                      : `${daysRemaining} ${daysRemaining === 1 ? 'Day' : 'Days'} Free`}
                  </div>
                  <div className="text-xs text-amber-400 mt-2">Automated email nudges active</div>
                </div>
              </div>

              <div className="bg-gray-900 border border-gray-800 p-6 sm:p-8 rounded-3xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">Human-in-the-Loop Command Desk</span>
                    <h3 className="text-lg font-bold text-white mt-0.5">Live Feedback Intercept & Recovery Queue</h3>
                  </div>
                </div>

                {feedbackQueue.length === 0 ? (
                  <div className="text-xs text-gray-400 py-8 text-center bg-gray-950 border border-gray-800 rounded-2xl">
                    No customer reviews or feedback items for this account yet. Connect a business page above to start intercepting reviews.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {feedbackQueue.map((item) => (
                      <div key={item.id} className="bg-gray-950 border border-gray-800 rounded-2xl p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center space-x-2.5">
                            <span className="px-2.5 py-1 rounded-lg bg-purple-600/20 text-purple-300 border border-purple-500/30 text-[11px] font-bold">
                              {item.platform}
                            </span>
                            <span className="text-xs font-bold text-white">{item.customer}</span>
                            <span className="text-xs text-amber-400">{'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}</span>
                            <span className="text-[11px] text-gray-500">• {item.vertical} • {item.time}</span>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                              item.status === 'pending'
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                : item.status === 'approved'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                            }`}
                          >
                            {item.status === 'pending'
                              ? 'Awaiting Human Approval'
                              : item.status === 'approved'
                              ? '✓ Public Reply Published'
                              : '📲 Private Recovery Dispatched'}
                          </span>
                        </div>

                        <p className="text-xs text-gray-300 bg-gray-900/90 p-3.5 rounded-xl border border-gray-800/80">
                          “{item.text}”
                        </p>

                        <div className="bg-blue-950/20 border border-blue-800/40 rounded-xl p-4 space-y-2">
                          <div className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">REVPULSE SUGGESTED RESPONSE</div>
                          <p className="text-xs text-gray-200 leading-relaxed">{item.aiDraft}</p>
                        </div>

                        {item.status === 'pending' && (
                          <div className="flex flex-wrap gap-2.5 pt-1">
                            <button
                              onClick={() => handleQueueAction(item.id, 'approve')}
                              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl border-none cursor-pointer transition">
                              ✓ Approve & Publish Reply
                            </button>
                            {item.rating <= 3 && (
                              <button
                                onClick={() => handleQueueAction(item.id, 'recover')}
                                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-xl border-none cursor-pointer transition">
                                📲 Trigger Private SMS/WhatsApp Recovery
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-gray-900 border border-gray-800 p-6 sm:p-8 rounded-3xl space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Growth &amp; Conversion Analytics</span>
                    <h3 className="text-lg font-bold text-white mt-0.5">14-Day Traffic → Signup → Channel Funnel</h3>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs">
                    {(() => {
                      const totVisitors = last14DaysFunnel.reduce((acc, r) => acc + (r.unique_visitors || 0), 0);
                      const totSignups = last14DaysFunnel.reduce((acc, r) => acc + (r.new_signups || 0), 0);
                      const totChannels = last14DaysFunnel.reduce((acc, r) => acc + (r.connected_channels || 0), 0);
                      const v2s = totVisitors > 0 ? ((totSignups / totVisitors) * 100).toFixed(1) : '0.0';
                      const s2c = totSignups > 0 ? ((totChannels / totSignups) * 100).toFixed(1) : '0.0';
                      return (
                        <>
                          <span className="px-3 py-1.5 rounded-xl bg-gray-950 border border-gray-800 text-gray-300">
                            Visitors: <strong className="text-white">{totVisitors}</strong>
                          </span>
                          <span className="px-3 py-1.5 rounded-xl bg-gray-950 border border-gray-800 text-gray-300">
                            Signups: <strong className="text-emerald-400">{totSignups}</strong> ({v2s}%)
                          </span>
                          <span className="px-3 py-1.5 rounded-xl bg-gray-950 border border-gray-800 text-gray-300">
                            Channels: <strong className="text-purple-400">{totChannels}</strong> ({s2c}%)
                          </span>
                        </>
                      );
                    })()}
                  </div>
                </div>

                {funnelLoading ? (
                  <div className="text-xs text-gray-400 py-6 text-center">Loading 14-day conversion data...</div>
                ) : last14DaysFunnel.length === 0 ? (
                  <div className="text-xs text-gray-400 py-6 text-center">No 14-day funnel records for this account yet.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-gray-800 text-gray-400 uppercase text-[11px]">
                          <th className="py-3 pr-4">Date (UTC)</th>
                          <th className="py-3 px-3">Unique Visitors</th>
                          <th className="py-3 px-3">New Signups</th>
                          <th className="py-3 px-3">Visitor → Signup</th>
                          <th className="py-3 px-3">Connected Channels</th>
                          <th className="py-3 px-3">Signup → Channel</th>
                          <th className="py-3 pl-3">Reviews Ingested</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-800/70">
                        {last14DaysFunnel.map((row) => (
                          <tr key={row.day} className="hover:bg-gray-950/60">
                            <td className="py-2.5 pr-4 font-medium text-white">{row.day}</td>
                            <td className="py-2.5 px-3 text-gray-200">{row.unique_visitors}</td>
                            <td className="py-2.5 px-3 text-emerald-400 font-semibold">{row.new_signups}</td>
                            <td className="py-2.5 px-3 text-blue-300">{row.visitor_to_signup_pct}%</td>
                            <td className="py-2.5 px-3 text-purple-300 font-semibold">{row.connected_channels}</td>
                            <td className="py-2.5 px-3 text-amber-300">{row.signup_to_channel_pct}%</td>
                            <td className="py-2.5 pl-3 text-gray-300">{row.reviews_ingested}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {dashboardSubTab === 'sandbox' && (
            <div className="bg-gray-900 border border-purple-500/40 p-8 rounded-3xl space-y-6">
              <div>
                <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">Safe Testing Window</span>
                <h3 className="text-xl font-bold text-white mt-1">Omnichannel Sandbox & Simulation Lab</h3>
                <p className="text-xs text-gray-400 mt-1">Test your SMS recovery texts and WhatsApp templates in a sandbox environment.</p>
              </div>

              <form onSubmit={handleRunSandboxTest} className="grid md:grid-cols-2 gap-6 bg-gray-950 p-6 rounded-2xl border border-gray-800">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Select Channel to Test</label>
                    <select
                      value={sandboxChannel}
                      onChange={(e) => setSandboxChannel(e.target.value)}
                      className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-purple-500 cursor-pointer">
                      <option value="sms">💬 Twilio SMS Recovery Text</option>
                      <option value="whatsapp">📗 WhatsApp Business Template</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Simulated Review Rating</label>
                    <select
                      value={sandboxReviewRating}
                      onChange={(e) => setSandboxReviewRating(e.target.value)}
                      className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-purple-500 cursor-pointer">
                      <option value="1">★☆☆☆☆ (1 Star — Urgent Recovery)</option>
                      <option value="2">★★☆☆☆ (2 Stars — Service Friction)</option>
                      <option value="3">★★★☆☆ (3 Stars — Mixed Feedback)</option>
                      <option value="5">★★★★★ (5 Stars — Positive Thank-You)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Test Recipient Phone / SIM</label>
                    <input
                      type="text"
                      value={sandboxPhone}
                      onChange={(e) => setSandboxPhone(e.target.value)}
                      className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-purple-500"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSandboxRunning}
                    className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-xl transition shadow-lg border-none cursor-pointer">
                    {isSandboxRunning ? 'Simulating Dispatch...' : '🧪 Run Sandbox Simulation'}
                  </button>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-gray-300 mb-3 uppercase tracking-wider">Sandbox Terminal Log</div>
                    {sandboxLog ? (
                      <div className="space-y-3 text-xs font-mono">
                        <div className="text-emerald-400 font-bold">{sandboxLog.status}</div>
                        <div className="text-[11px] text-gray-400">
                          {sandboxLog.channel} • {sandboxLog.ratingSimulated} • {sandboxLog.timestamp}
                        </div>
                        <div className="p-3 bg-gray-950 border border-gray-800 rounded-xl text-gray-300 mt-2">
                          {sandboxLog.payload}
                        </div>
                      </div>
                    ) : (
                      <div className="text-xs text-gray-500 italic py-12 text-center">
                        Configure your test parameters on the left and click "Run Sandbox Simulation".
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>
          )}

          {dashboardSubTab === 'trial-lifecycle' && (
            <div className="bg-gray-900 border border-amber-500/40 p-8 rounded-3xl space-y-6">
              <div>
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Automated Conversion Funnel</span>
                <h3 className="text-xl font-bold text-white mt-1">7-Day Free Trial & Email Lifecycle Automation</h3>
                <p className="text-xs text-gray-400 mt-1">Live delivery status for your automated Day 0 welcome, Day 3 check-in, Day 6 extension/subscribe prompt, and Day 7 closure notice.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-950 p-6 rounded-2xl border border-gray-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">📧 Day 0: Welcome & Setup Checklist</span>
                    <span className={`text-[11px] font-semibold ${trialRecord?.day_0_sent_at ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {trialRecord?.day_0_sent_at ? `Sent ${new Date(trialRecord.day_0_sent_at).toLocaleDateString()}` : 'Scheduled'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">Confirms 7-day free trial and walks through connecting Google, Facebook, Instagram, Yelp, and Trustpilot pages.</p>
                </div>

                <div className="bg-gray-950 p-6 rounded-2xl border border-gray-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">📧 Day 3: Single-Objective Check-In</span>
                    <span className={`text-[11px] font-semibold ${trialRecord?.day_3_sent_at ? 'text-emerald-400' : 'text-gray-400'}`}>
                      {trialRecord?.day_3_sent_at ? `Sent ${new Date(trialRecord.day_3_sent_at).toLocaleDateString()}` : 'Sends on Day 3'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">Asks how they are getting along and if anything is unclear, with a direct link to support@revpulse.tools.</p>
                </div>

                <div className="bg-gray-950 p-6 rounded-2xl border border-gray-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">📧 Day 6: 1-Day Warning + Extend / Subscribe</span>
                    <span className={`text-[11px] font-semibold ${trialRecord?.day_6_sent_at ? 'text-emerald-400' : 'text-gray-400'}`}>
                      {trialRecord?.day_6_sent_at ? `Sent ${new Date(trialRecord.day_6_sent_at).toLocaleDateString()}` : 'Sends 24h before end'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">Notifies that 1 day remains and offers a 1-click 3-day extension or immediate plan subscription.</p>
                </div>

                <div className="bg-gray-950 p-6 rounded-2xl border border-gray-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">📧 Day 7: Trial Closed ($0 Charged)</span>
                    <span className={`text-[11px] font-semibold ${trialRecord?.day_7_sent_at ? 'text-emerald-400' : 'text-gray-400'}`}>
                      {trialRecord?.day_7_sent_at ? `Sent ${new Date(trialRecord.day_7_sent_at).toLocaleDateString()}` : 'Sends at trial end'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">Confirms trial closure with $0 billed and provides a 1-click reactivation link.</p>
                </div>
              </div>
            </div>
          )}

          {dashboardSubTab === 'settings' && (
            <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl space-y-6">
              <div>
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Production Setup</span>
                <h3 className="text-xl font-bold text-white mt-1">Twilio & WhatsApp API Gateway Credentials</h3>
              </div>

              <form onSubmit={handleSaveTwilioConfig} className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Twilio Account SID</label>
                  <input
                    type="text"
                    value={twilioConfig.accountSid}
                    onChange={(e) => setTwilioConfig({ ...twilioConfig, accountSid: e.target.value })}
                    placeholder="ACxxxxxxxxxxxxxxxx"
                    className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Twilio Auth Token</label>
                  <input
                    type="password"
                    value={twilioConfig.authToken}
                    onChange={(e) => setTwilioConfig({ ...twilioConfig, authToken: e.target.value })}
                    placeholder="••••••••••••••••"
                    className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Twilio Phone Number</label>
                  <input
                    type="text"
                    value={twilioConfig.phoneNumber}
                    onChange={(e) => setTwilioConfig({ ...twilioConfig, phoneNumber: e.target.value })}
                    placeholder="+1 (321) 000-0000"
                    className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div className="md:col-span-3 flex justify-end">
                  <button type="submit" className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl transition shadow-lg border-none cursor-pointer">
                    Save Gateway Credentials
                  </button>
                </div>
              </form>
            </div>
          )}
        </section>
      )}

      {activeTab === 'pricing' && (
        <section className="py-20 px-6 max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-extrabold text-white mb-4">{t.pricingHeader}</h1>
            <p className="text-gray-400">{t.pricingSub}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-16">
            <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">{t.starterPlanBadge}</span>
                <h3 className="text-2xl font-bold text-white mt-1 mb-4">{t.starterPlanTitle}</h3>
                <div className="text-4xl font-extrabold text-white mb-6">{t.starterPrice}<span className="text-sm text-gray-400 font-normal">{t.starterPeriod}</span></div>
                <ul className="space-y-3 text-sm text-gray-300 mb-8">
                  <li className="flex items-center">{t.starterFeature1}</li>
                  <li className="flex items-center">{t.starterFeature2}</li>
                  <li className="flex items-center">{t.starterFeature3}</li>
                </ul>
              </div>
              <button onClick={() => handleStripeCheckout('starter')} className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition shadow-lg border-none cursor-pointer">
                {t.getStarted}
              </button>
            </div>

            <div className="bg-gradient-to-b from-blue-950/50 to-gray-900 border border-blue-600/50 p-8 rounded-3xl flex flex-col justify-between relative shadow-2xl">
              <div className="absolute -top-3 right-6 bg-blue-600 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full">{t.mostPopular}</div>
              <div>
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">{t.proPlanBadge}</span>
                <h3 className="text-2xl font-bold text-white mt-1 mb-4">{t.proPlanTitle}</h3>
                <div className="text-4xl font-extrabold text-white mb-6">{t.proPrice}<span className="text-sm text-gray-400 font-normal">{t.proPeriod}</span></div>
                <ul className="space-y-3 text-sm text-gray-300 mb-8">
                  <li className="flex items-center">{t.proFeature1}</li>
                  <li className="flex items-center">{t.proFeature2}</li>
                  <li className="flex items-center">{t.proFeature3}</li>
                </ul>
              </div>
              <button onClick={() => handleStripeCheckout('pro')} className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition shadow-lg border-none cursor-pointer">
                {t.getStarted}
              </button>
            </div>
          </div>
        </section>
      )}

      {showAuthModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-blue-500/40 rounded-3xl max-w-md w-full p-8 shadow-2xl relative">
            <button onClick={() => setShowAuthModal(false)} className="absolute top-6 right-6 text-gray-400 hover:text-white text-sm font-bold bg-transparent border-none cursor-pointer">✕</button>
            <h3 className="text-xl font-bold text-white mb-2">{authMode === 'signin' ? 'Sign In to RevPulse' : 'Start 7-Day Free Trial — No Card Required'}</h3>
            <p className="text-xs text-gray-400 mb-6">Unrestricted workspace access. No payment card required upfront.</p>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              <button type="submit" className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition shadow-lg text-xs border-none cursor-pointer">
                {authMode === 'signin' ? 'Sign In' : 'Activate 7-Day Free Trial'}
              </button>
            </form>

            <div className="mt-5 text-center text-xs text-gray-400">
              {authMode === 'signin' ? (
                <>
                  Need an account?{' '}
                  <button onClick={() => setAuthMode('signup')} className="text-blue-400 hover:text-blue-300 font-semibold bg-transparent border-none cursor-pointer">
                    Start 7-Day Free Trial
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button onClick={() => setAuthMode('signin')} className="text-blue-400 hover:text-blue-300 font-semibold bg-transparent border-none cursor-pointer">
                    Sign In
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {showConnectModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-purple-500/40 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative space-y-6">
            <button onClick={() => { setShowConnectModal(false); resetConnectWizard(); }} className="absolute top-6 right-6 text-gray-400 hover:text-white text-sm font-bold bg-transparent border-none cursor-pointer">✕</button>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Connect Business Profiles</h3>
              <p className="text-xs text-gray-400">
                Enter your Page ID or business profile URL, then verify with the 6-digit code sent to{' '}
                <strong className="text-gray-200">{currentUser?.email || 'your email'}</strong>.
              </p>
            </div>

            {connectingPlatform && verificationStep === 'enter_id' && (
              <form onSubmit={handleSendVerificationCode} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Step 1 of 2 — {activePlatformMeta?.name} Page ID or URL
                  </label>
                  <input
                    type="text"
                    value={credentialInput}
                    onChange={(e) => setCredentialInput(e.target.value)}
                    placeholder={activePlatformMeta?.placeholder || `https://${connectingPlatform}.com/your-business`}
                    className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                {verificationError && (
                  <div className="text-xs text-red-300 bg-red-950/60 border border-red-500/40 rounded-xl px-3.5 py-2.5">
                    {verificationError}
                  </div>
                )}

                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={resetConnectWizard}
                    className="flex-1 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-semibold rounded-xl border-none cursor-pointer">
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSendingCode}
                    className="flex-1 py-3 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-xl border-none cursor-pointer shadow-lg">
                    {isSendingCode ? 'Sending Code...' : 'Send Email Verification Code →'}
                  </button>
                </div>
              </form>
            )}

            {connectingPlatform && verificationStep === 'enter_code' && verificationChallenge && (
              <form onSubmit={handleVerifyCodeAndLink} className="space-y-4">
                <div className="bg-blue-950/30 border border-blue-500/30 rounded-2xl p-4 space-y-1.5">
                  <div className="text-xs font-bold text-blue-300">
                    Step 2 of 2 — Check {currentUser?.email}
                  </div>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    {verificationChallenge.emailSent
                      ? `We emailed a 6-digit verification code to ${currentUser?.email} to confirm ownership of ${verificationChallenge.details}.`
                      : `Email delivery fallback active — use verification code ${verificationChallenge.code} below to complete linking ${verificationChallenge.details}.`}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Enter 6-Digit Verification Code
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={verificationCodeInput}
                    onChange={(e) => setVerificationCodeInput(e.target.value.replace(/\D/g, ''))}
                    placeholder="123456"
                    className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-center tracking-[0.4em] font-mono text-base font-bold text-white focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                {verificationError && (
                  <div className="text-xs text-red-300 bg-red-950/60 border border-red-500/40 rounded-xl px-3.5 py-2.5">
                    {verificationError}
                  </div>
                )}

                <div className="flex items-center justify-between text-[11px] text-gray-400">
                  <button
                    type="button"
                    onClick={() => { setVerificationStep('enter_id'); setVerificationError(''); }}
                    className="text-gray-300 hover:text-white bg-transparent border-none cursor-pointer underline">
                    Change Page ID
                  </button>
                  <button
                    type="button"
                    onClick={handleSendVerificationCode}
                    disabled={isSendingCode}
                    className="text-blue-400 hover:text-blue-300 bg-transparent border-none cursor-pointer underline">
                    {isSendingCode ? 'Resending...' : 'Resend 6-Digit Code'}
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl border-none cursor-pointer shadow-lg">
                  ✓ Confirm Code & Connect {activePlatformMeta?.name}
                </button>
              </form>
            )}

            {!connectingPlatform && (
              <div className="space-y-3">
                {platformMetadata.map((platform) => {
                  const status = connectedPlatforms[platform.key];
                  return (
                    <div key={platform.key} className="flex items-center justify-between p-4 bg-gray-950 border border-gray-800 rounded-2xl gap-3">
                      <div className="flex items-center space-x-3 min-w-0">
                        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center font-extrabold text-sm shrink-0 ${platform.badgeBg}`}>
                          {platform.badge}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white flex items-center space-x-2">
                            <span>{platform.name}</span>
                            {status?.connected && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                                Verified
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-gray-400 truncate">
                            {status?.connected ? status.details : 'Not connected yet'}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        {status?.connected && (
                          <button
                            onClick={() => handleDisconnectPlatform(platform.key)}
                            className="px-2.5 py-1.5 text-[11px] bg-gray-800 hover:bg-red-950/60 text-gray-400 hover:text-red-300 rounded-xl border-none cursor-pointer transition">
                            Remove
                          </button>
                        )}
                        <button
                          onClick={() => handleOpenPlatformConnect(platform.key)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-xl border-none cursor-pointer transition ${
                            status?.connected
                              ? 'bg-gray-800 hover:bg-gray-700 text-blue-300'
                              : 'bg-blue-600 hover:bg-blue-500 text-white'
                          }`}>
                          {status?.connected ? 'Edit' : 'Connect'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {showSituationRoom && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-blue-500/40 rounded-3xl max-w-2xl w-full h-[650px] flex flex-col shadow-2xl relative overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between bg-gray-950/60">
              <div className="flex items-center space-x-3">
                <img
                  src="/kaku-mascot.png"
                  alt="Kaku"
                  className="w-8 h-8 rounded-lg object-cover border border-blue-400/40 bg-gray-950"
                  onError={(e) => { e.target.onerror = null; e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%239333ea'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E"; }}
                />
                <span className="text-sm font-bold text-white">Kaku Assistant & Situation Room</span>
              </div>
              <button onClick={() => setShowSituationRoom(false)} className="text-gray-400 hover:text-white text-sm font-bold px-2.5 py-1 bg-gray-800 rounded-lg border-none cursor-pointer">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatLogs.map((log, idx) => (
                <div key={idx} className={`flex ${log.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed ${log.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-200 border border-gray-700'}`}>
                    {log.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-gray-800 bg-gray-950/80">
              <form onSubmit={handleSendChatMessage} className="flex space-x-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Ask Kaku anything across HVAC, Dental, Legal, Retail, Veterinary..."
                  className="flex-1 bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none focus:border-blue-500"
                />
                <button type="submit" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl transition border-none cursor-pointer">Send</button>
              </form>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowSituationRoom(true)}
          className="flex items-center space-x-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-5 py-3.5 rounded-2xl shadow-2xl transition transform hover:scale-105 border border-blue-400/40 group cursor-pointer">
          <img
            src="/kaku-mascot.png"
            alt="Kaku"
            className="w-10 h-10 rounded-xl object-cover border border-white/30 bg-gray-950 shadow-md"
            onError={(e) => { e.target.onerror = null; e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%239333ea'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E"; }}
          />
          <div className="text-left">
            <div className="text-xs font-extrabold flex items-center space-x-1.5">
              <span>{t.askKakuTitle}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
            </div>
            <div className="text-[11px] text-blue-100 font-medium">{t.askKakuSubtitle}</div>
          </div>
        </button>
      </div>

      <footer className="border-t border-gray-800/80 py-10 px-6 mt-28 text-center text-xs text-gray-400 space-y-3 bg-gray-950">
        <div className="flex justify-center space-x-6 font-medium pb-2">
          <button onClick={() => setActiveTab('landing')} className="hover:text-white transition bg-transparent border-none cursor-pointer">{t.overview}</button>
          <button onClick={() => setActiveTab('pricing')} className="hover:text-white transition bg-transparent border-none cursor-pointer">{t.pricing}</button>
          <button onClick={() => setActiveTab('knowledge')} className="hover:text-white transition bg-transparent border-none cursor-pointer">{t.knowledge}</button>
          <button onClick={() => setActiveTab('legal')} className="hover:text-white transition bg-transparent border-none cursor-pointer">{t.legal}</button>
        </div>
        <p>{t.footerRights}</p>
      </footer>

      <Analytics />
    </div>
  );
}