/* Fundly — i18n: language dictionary + switcher + geo-based auto-detect.
   Load BEFORE page-specific scripts. Static HTML text is translated via
   [data-i18n="key.path"] (textContent) / [data-i18n-html="key.path"]
   (innerHTML, for strings needing inline tags like <strong>) /
   [data-i18n-placeholder="key.path"] / [data-i18n-aria-label="key.path"].
   JS-rendered strings (packages picker, etc.) call window.t("key.path").
   Legal pages (terms/privacy/rules/refund/disclaimer) are intentionally
   NOT translated yet — those need a legal/compliance review pass before
   shipping a non-English version of binding text. */

const FUNDLY_I18N = (() => {
  const DICT = {
    en: {
      nav: {
        howItWorks: "How it works", packages: "Packages", whyFundly: "Why Fundly", faq: "FAQ", contact: "Contact",
        preview: "Preview", login: "Log in", startChallenge: "Start the Challenge",
      },
      hero: {
        titleDim: "Get Simulated Capital", titleRest: "for Your Sports Analytics.",
        sub: "Test your analytical skills in a simulated environment — no personal bankroll required. Complete our 2-phase evaluation, become a B2B partner, and receive up to an <strong>80%</strong> reward for your performance data.",
        start: "Start Challenge", howItWorks: "How it works",
      },
      stats: { phases: "Evaluation phases", maxCapital: "Max. capital", daysPerPhase: "Days per phase", split: "Performance split" },
      how: {
        fan1: "Challenge", fan2: "Verification", fan3: "Rewards",
        s1h: "Evaluation (Testing Phase)",
        s1p: "Purchase access to our analytical simulation software and demonstrate your risk management strategy within a 30-day window, from $2,000 up to $100,000 in simulated capital.",
        s2h: "Verification (Risk Control)",
        s2p: "Confirm your consistency and data discipline under a lower profit target in a simulated environment. You know the rules upfront and they never change.",
        s3h: "Partner Status &amp; Performance Rewards",
        s3p: "Sign an Independent Contractor Agreement (B2B), provide your simulation data, and receive up to 80% performance rewards against valid invoices, for as long as you want.",
      },
      packages: {
        heading: "Choose your capital", sub: "From $2,000 up to $100,000. The larger the simulated capital, the higher the performance reward potential.",
        accountSize: "Account size",
        phase1Tag: "Phase 1", phase1Name: "Fundly Challenge",
        phase2Tag: "Phase 2", phase2Name: "Verification",
        phase3Tag: "Partner Account", phase3Name: "Fundly Partner",
        profitTarget: "Profit target", maxLossStatic: "Max. loss (static)", maxLossTrailing: "Max. loss (trailing)",
        maxDailyLoss: "Max. daily loss", timeLimit: "Time limit", days30: "30 days", unlimited: "Unlimited",
        qualifyingEntries: "Qualifying entries", yourShare: "Your share", permissibleOdds: "Permissible odds ratio", oddsRange: "1.00 to 8.00",
        pkgSuffix: "package", simCapital: "simulated capital at your disposal", mostPopular: "Most popular",
        f1: "2 evaluation phases", f2: "80 % performance split", f3: "Max. entry size", f4: "Unlimited time in the partner phase", f5: "Daily loss limit −4 % of capital",
        oneTime: "one-time", buy: "Buy the Challenge",
        note: "One-time fee · 30 days per phase · no subscription",
        promoTag: "-{pct}% with code {code}",
      },
      dashPreview: {
        heading: "Your dashboard, built for clarity", sub: "Real-time balance, live entries and performance stats — everything in one place, no spreadsheets.",
        overview: "Overview", liveEntries: "Live entries", performance: "Performance",
        previewCta: "Try it yourself — Preview →",
      },
      why: {
        heading: "Why Fundly?", sub: "Up to $100,000 in simulated capital, fair rules and contractor payouts on time.",
        h1: "Every sport. One account.", p1: "Football, hockey, tennis and esports. Simulation coefficients from 1.00 to 8.00 on any sport you know best.",
        h2: "Fair and clear rules", p2: "You know the targets, drawdown and limits before you pay. A clear −4 % daily loss limit, no fine print.",
        h3: "Real-time overview", p3: "Track your challenge progress, limits and rewards in one place, without spreadsheets and guesswork.",
        h4: "Fast support and rewards", p4: "Support replies within hours and approved contractor rewards are disbursed within 7 days.",
        bigLbl: "simulated capital up to — you bring the judgment, we provide the platform",
        splitLbl: "performance split, fixed forever", speedLbl: "reward approval",
      },
      comparison: {
        heading: "Learn on simulated capital", sub: "It's a simulation — you analyze real sports data, but your tips use simulated capital — never your own money.",
        tagA: "Risking your own capital", entityA: "On your own", subA: "Real money · real risk",
        tagB: "The Fundly way", entityB: "Fundly", subB: "Simulated capital · no personal bankroll required",
        r1a: "Your own money", r1pill: "Personal Capital", r1b: "Up to <b>$100,000</b> of simulated capital",
        r2a: "Unlimited risk", r2pill: "Risk", r2b: "<b>One-time fee</b>, nothing more",
        r3a: "Limited capital", r3pill: "Upside", r3b: "<b>80 %</b> performance split",
        r4a: "Tilt &amp; guesswork", r4pill: "Discipline", r4b: "Clear phases &amp; rules",
        r5a: "Alone", r5pill: "Support", r5b: "Community &amp; support",
      },
      discount: {
        title: "Get 30% off", sub: "Enter your email and we'll send you the code right away.", cta: "Send me the code", success: "Code sent — check your inbox.", off: "OFF", consent: "By requesting the code you agree to receive a few emails with offers from Fundly. Unsubscribe anytime.",
      },
      preview: {
        title: "Preview the dashboard", sub: "Create a free account — no payment, no package. Just look around.", cta: "Create my preview account", legal: "By continuing you agree to our <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">terms</a> and <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">privacy policy</a>.", exists: "An account with this email already exists — log in instead.",
      },
      vsl: { heading: "See how Fundly works", sub: "Everything important in one short video — from the challenge to a reward of up to 80% of your performance." },
      faq: {
        heading: "Frequently asked questions",
        q1: "Is Fundly Games a bookmaker or gambling platform?",
        a1: "No. Fundly Games is strictly an educational and analytical simulation platform. We do not accept wagers, bets, or deposits for gambling. All accounts operate exclusively within a 100% simulated environment using virtual credits with zero real-world value.",
        q2: "How does the Challenge work?",
        a2: "The Challenge has two phases. In the first you must reach a profit target of 10 % of capital, in the second 5 %, both within 30 days while respecting the static max. loss limit of 10 % of capital and the daily loss limit of 4 % of capital. In each phase you also need at least 5 winning simulation entries with a net profit of at least 0.5 % of capital. After passing both phases you transition to the Phase 3 Fundly Partner account with no time limit and a trailing max. loss of 10 % from your highest balance.",
        q3: "What are the simulation entry rules?",
        a3: "You can submit simulated entries on all sports with a permissible coefficient range of 1.00 to 8.00. The maximum simulated risk per entry is 1.5 % of account capital and in each phase you must have at least 5 winning entries with a net profit of at least 0.5 % of capital, so the result never comes down to a single entry.",
        q4: "How are performance rewards disbursed?",
        a4: "Successful analysts in Phase 3 operate as independent B2B contractors. Based on verified performance data and challenge rules — a profit buffer of +5 % of capital and 5 qualifying entries, up to $4,000 per request — contractors submit invoices to Fundly s.r.o., which are settled via bank transfer, crypto assets, or electronic wallets within 7 days of approval.",
        q5: "What if I fail the Challenge?",
        a5: "You only lose the one-time evaluation fee, nothing more. You can buy a new Challenge anytime and try again — or restart cheaper: the reset fee is just 40 % of the package price.",
      },
      cta: {
        heading: "Ready to put your analytics to the test?", sub: "Put your analytical skills to the test. No personal bankroll required, only your skill.",
        start: "Start the Challenge", from: "From $49", oneTime: "One-time fee", support: "24/7 support",
      },
      contact: {
        heading: "Get in touch", sub: "Questions about a package, payout, or your account? Send us a message.",
        email: "Email", subject: "Subject", subjectPh: "What's this about?", message: "Message", messagePh: "How can we help?", send: "Send message",
      },
      footer: {
        tagline: "A professional evaluation platform for sports analysts. Up to $100,000 in simulated capital and an 80 % performance split.",
        packages: "Packages", information: "Information", support: "Support",
        contactUs: "Contact us", telegram: "Chat on Telegram", status: "Service status",
        legal: "Legal Disclaimer: Fundly.games is operated by Fundly s.r.o. (Čenětická 2413/1a, 149 00 Praha 4, Czech Republic, Company ID 30237246). Fundly Games is not a bookmaker, gambling operator, or financial institution. All services, evaluation challenges, and metrics provided on this platform are strictly for educational and analytical simulation purposes, utilizing virtual credits with zero monetary value. Challenge fees cover software licensing, data evaluation, and analytical platform access.",
        rights: "© 2026 Fundly. All rights reserved.",
        privacy: "Privacy", terms: "Terms", rules: "Rules", disclaimer: "Disclaimer", refund: "Refund", aml: "AML Policy", restrictedCountries: "Restricted Countries",
      },
      auth: {
        login: "Log in", loginSub: "Log in to your account", email: "E-mail", password: "Password",
        forgot: "Forgot password?", noAccount: "No account yet?", signUp: "Sign up",
      },
      shared: { companyLine: "Operated by Fundly s.r.o. · Company ID 30237246, Prague, Czech Republic" },
      gs: {
        backToHome: "Back to home",
        previewCtaText: "Look inside for free", previewCtaBtn: "Enter →",
        accountSize: "Account size",
        bannerHtml: "<b>90 people</b> claimed a spot this week — first 20 buyers get priority KYC review",
        heroH: "The first sports prop firm. Prove your analytical discipline, earn a real performance reward.",
        heroSub: "Fundly is an evaluation platform for sports analysts — test your risk-management strategy in a simulated environment, become a paid B2B partner, and receive rewards within 7 days, 80% share. No wagers with your own money — just your discipline.",
        offerTag: "Limited launch offer", saveLine: "One-time fee · no subscription", cta: "Claim your capital →",
        f2: "Unlimited time as a Fundly Partner", f3: "Reset for 40% if you fail", f4: "Data export & full ticket history",
        badgeSecure: "Secure payment", badgeInstant: "Instant access", badgeSupport: "24/7 support",
        compareUs: "Fundly", compareThem: "Others",
        compareSplit: "Performance split", compareSplitThem: "up to 90%*",
        compareSpeed: "Reward speed", compareSpeedUs: "7 days", compareSpeedThem: "days–weeks",
        compareReset: "Reset fee", compareResetUs: "40%", compareResetThem: "40–60%",
        mathHeading: "The math is short.", mathLabel: "On a $10,000 simulated profit",
        youKeep: "You keep", weKeep: "We keep",
        mathNote: "That fixed 80/20 split plus the one-time evaluation fee is the whole business — it's the same split from your first dollar to your ten-thousandth.",
        stepsHeading: "Buy it now. Start in minutes.",
        step1Name: "Pay", step1Desc: "One-time fee. No subscription, no monthly charge.",
        step2Name: "Get your login", step2Desc: "Your account is set up and your simulation login details are sent to you.",
        step3Name: "Play", step3Desc: "Log in and submit your first simulated entry within minutes.",
        previewHeading: "Your dashboard, built for clarity.",
        previewSub: "Real-time balance, live entries and performance stats — this is what you're actually getting.",
        claimNow: "Claim now",
        phaseTargets: "Phase targets", limits: "Limits",
        chipOdds: "Odds 1.00–8.00, all sports", chipDays: "30 days per phase",
        chipSplitSuffix: "performance split", chipRewards: "Rewards in 7 days",
        previewExplain: "Every sport, one account — football, hockey, tennis, esports and more, with simulation coefficients from 1.00 to 8.00. Pick a match, submit a simulated entry within your risk limit, and watch it settle live in the dashboard below.",
       
      },
      co: {
        heroTitleHtml: "Start your <span class=\"acc\">journey</span>", heroSub: "Pick a package and create an account",
        waitlistH: "Launch spots are full",
        waitlistP: "All spots in this launch batch are claimed. Leave your e-mail and we'll invite you as soon as a spot opens up.",
        waitlistBtn: "Join the waitlist", waitlistDone: "You're on the list — we'll e-mail you when a spot opens up.",
        stepPkg: "Package selection", stepSignup: "Sign up", stepPayment: "Payment",
        capitalSelection: "Capital selection", continueBtn: "Continue",
        createAccount: "Create your account", confirmPassword: "Confirm password",
        pwNote: "No password needed now — you'll get a secure sign-in link by e-mail right after payment.",
        agreeTermsHtml: "I am 18 or older and I agree to the <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">terms and conditions</a> and the <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">privacy policy</a>.",
        agreeRulesHtml: "I confirm that I have read and understood the <a href=\"rules\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">Challenge rules</a>.",
        agreeCoolingHtml: "I request immediate access to the digital simulation software and understand that this waives my 14-day statutory cooling-off right once I log in or submit my first entry (see <a href=\"refund\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">Refund &amp; cancellation</a>).",
        back: "Back", completeSignup: "Complete sign up",
        alreadyAccountHtml: "Already have an account? <a href=\"./\" class=\"lnk\">Log in</a>",
        payment: "Payment", preparingGateway: "Preparing the payment gateway…",
        gatewayError: "The payment gateway could not be loaded.", openWhop: "Open payment on Whop",
        gatewayErrorRetry: "The payment gateway could not be loaded. Please try again, or pay directly on Whop.",
        inAppNotice: "Paying inside the Facebook or Instagram app? Card payments (3-D Secure) work best in your normal browser: tap ⋯ and choose “Open in browser”.",
        payTakingLong: "Taking longer than usual…", payRetry: "Try again",
        fallbackCodeHint: "On the payment page enter code {code} to get {pct}% off.",
        errJoinWaitlist: "Could not join the waitlist.", errRateLimited: "Too many attempts from this network. Please try again in an hour.", errInvalidGatewayResponse: "The payment gateway returned an invalid response.",
        backToSignup: "← Back to sign up",
        summary: "Summary", package: "Package", capital: "Capital", oneTimeFee: "One-time fee",
        recurLine: "No subscription. No recurring charges. You will never be charged again unless you purchase another Challenge.",
        featPhases: "2 evaluation phases, 30 days each", featPartner: "Unlimited time as a Fundly Partner in Phase 3",
        featWithdraw: "Performance rewards once you reach Phase 3", featSports: "All sports",
        featResetPrefix: "Reset for just", featResetSuffix: "if you fail",
        oneTimeNoSub: "One-time payment • No subscription",
        simDisclosure: "This is a simulated sports analytics environment. No real-money bets are placed through Fundly.",
        whatHappens: "What happens after you pay",
        whStep1: "Your Fundly account is created and login details are ready instantly",
        whStep2: "Log in and submit your first simulated entry within minutes",
        whStep3: "Pass Phase 1 and Phase 2, then become a Fundly Partner",
        secureCheckout: "Secure checkout", instantAccess: "Instant account access", refundPolicy: "Refund policy",
        howMoneyWorks: "How does the money work?",
        moneyExplainer: "You never put your own money on tips — your only cost is the platform access fee. Fundly provides a simulated account for evaluation — successful partners can qualify for performance rewards according to our rules.",
        onProfitKeep: "On $10,000 profit (paid in rewards of max. $4,000 each), you keep",
        errInvalidEmail: "Enter a valid e-mail address.", errPasswordLength: "Password must be at least 8 characters long.",
        errPasswordMismatch: "Passwords do not match.", errConsent: "Please confirm all three consents to continue.",
        creatingAccount: "Creating account…",
        capSoldOut: "Launch spots are full — join the waitlist below, or continue below if you already have an invite.",
        capSpotsLeftOne: "Only 1 launch spot left in this batch.", capSpotsLeftMany: "Only {n} launch spots left in this batch.",
        limitsNote: "Static overall floor in the Challenge phases (trailing in Phase 3), plus a −4 % daily loss limit that resets at midnight UTC.",
        chipOddsShort: "Odds 1.00–8.00", chipDaysShort: "30 days/phase", chipProfitSuffix: "performance reward",
        maxEntrySize: "Max. entry size", todaySuffix: "today.",
        totalDueToday: "Total due today", yours: "yours",
      },
      forms: {
        magicBtn: "Send me a login link (no password)", magicSent: "Check your e-mail and tap the link — you\u2019ll be signed in on this device. No password needed.", loginTitle: "Log in", loginSub: "Log in to your account", loginSubmit: "Log in", noAccount: "No account yet?", signUp: "Sign up", regTitle: "Sign up", regSub: "Create an account and start the Challenge",
        regSubmit: "Create account", haveAccount: "Already have an account?", logIn: "Log in", loggingIn: "Logging in…", creating: "Creating account…", badLogin: "Incorrect e-mail or password.",
        loginFailed: "Login failed.", loginLinkSent: "We sent a login link to your e-mail.", forgotNeedEmail: "Enter your e-mail above first, then tap “Forgot password?” again.",
        forgotDemo: "Password reset is unavailable in demo mode.", forgotError: "Could not send the reset e-mail. Please try again.", forgotSent: "If that e-mail has an account, we sent a password reset link to it.",
        mfaTitle: "Verification code", mfaSub: "Two-factor authentication is enabled on this account", mfaPrompt: "Enter the 6-digit code from your authenticator app.",
        mfaLabel: "Authentication code", mfaVerify: "Verify", mfaVerifying: "Verifying…", mfaBad: "Incorrect code. Please try again.", contactSent: "Message sent — we'll get back to you by email.",
        contactUnavailable: "Support is temporarily unavailable — please email us directly.", contactFailed: "The message could not be sent.", discountFailed: "Could not send the code.",
        previewFailed: "Could not create the account.", previewExisting: "This e-mail already has an account — we've sent you a sign-in link, check your inbox.",
        showPassword: "Show password", hidePassword: "Hide password", errRate: "Too many attempts. Please wait a moment and try again.", errSamePassword: "The new password must be different from your current one.",
        errWeakPassword: "The password must be at least 8 characters long.", errNetwork: "We couldn't reach our server. Check your internet connection and try again in a minute.", signInFirst: "Please sign in first.",
        wdTitle: "New withdrawal request", wdNotice: "Withdrawals are only available on a Partner account. Complete Phase 1 and Phase 2 first.", wdAmount: "Amount to withdraw ($)",
        wdMeta: "Min. $10 · Max. $4,000 per request", wdMethod: "Payout method", wdChoose: "Choose a method", wdBank: "Bank transfer", wdCrypto: "Crypto", wdSubmit: "Submit for approval",
        wdMin: "The minimum withdrawal is $10.", wdMax: "The maximum withdrawal per request is $4,000.", wdPick: "Choose a payout method.", wdSubmitted: "Your withdrawal request was submitted for approval.",
        wdFailed: "The request could not be submitted.", wdLocked: "Withdrawals unlock with a Partner account after completing both phases.", supTitle: "Contact support",
        supMessage: "Message", supPh: "How can we help?", supSend: "Send message", setTitle: "Account settings", newPassword: "New password", changePassword: "Change password",
        passChanged: "Password changed.", passFailed: "Could not change the password.", payoutLabel: "Preferred payout method", payoutPh: "e.g. PayPal, bank transfer, crypto wallet",
        save: "Save", saved: "Saved", failed: "Failed", payoutMeta: "Pre-fills your withdrawal requests — the actual payout account is verified through Whop KYC.",
        mfaHeading: "Two-factor authentication", mfaChecking: "Checking status…", mfaEnabled: "Two-factor authentication is enabled", mfaDisable: "Disable", mfaDisableAal: "Log out and back in (entering your 2FA code) before disabling it.",
        mfaDisableFail: "Could not disable two-factor authentication.", mfaEnable: "Enable two-factor authentication", mfaScan: "Scan this QR code with your authenticator app, then enter the 6-digit code.",
        mfaQrAlt: "TOTP QR code", mfaVerifyEnable: "Verify & enable", mfaInvalid: "Invalid code.", mfaNa1: "Two-factor authentication is not available on this account yet.",
        mfaNa2: "Two-factor authentication is not available yet.", nickLabel: "Leaderboard nickname", nickPh: "Player #xxxx (anonymous)",
        supIntro: "Question about a payout, your account, or a rule? We'll reply by email — or <a href=\"https://t.me/+420608187811\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent);font-weight:600\">chat with us on Telegram</a> for a faster reply.", wdCondsLocked: "Withdrawals unlock with a Partner account. Once in Phase 3, build a one-time profit buffer of +5 % of capital; before every payout you then need 5 winning tickets with a net profit of at least +0.5 % of capital (the counter resets after each payout). Payouts open every 14 days. Payout is 80 % of your profit, max. $4,000.",
        wdCondBuffer: "Profit buffer (one-time, +{pct} % of capital)", wdDone: "Done",
        wdCondQual: "Qualifying tickets (reset each payout)", wdCondCool: "Payout cooldown (14 days between payouts)",
        wdOpenNow: "Open now", wdOpens: "Opens {date}",
        wdCondPayout: "Payout", wdCondPayoutVal: "80 % of simulated result · max $4,000",
        alreadyActive: "You already have an active Challenge on this e-mail. Finish it, wait for a breach, or reset it before starting a new one.",
      },
    },

    cs: {
      nav: {
        howItWorks: "Jak to funguje", packages: "Balíčky", whyFundly: "Proč Fundly", faq: "FAQ", contact: "Kontakt",
        preview: "Náhled", login: "Přihlásit se", startChallenge: "Spustit Challenge",
      },
      hero: {
        titleDim: "Získejte simulovaný kapitál", titleRest: "pro vaši sportovní analytiku.",
        sub: "Otestujte své analytické schopnosti v simulovaném prostředí — tipujete se simulovaným kapitálem, ne s vlastními penězi. Absolvujte naše dvoufázové hodnocení, staňte se B2B partnerem a získejte až <strong>80%</strong> odměnu za svůj výkon.",
        start: "Spustit Challenge", howItWorks: "Jak to funguje",
      },
      stats: { phases: "Hodnoticí fáze", maxCapital: "Max. kapitál", daysPerPhase: "Dní na fázi", split: "Výkonnostní odměna" },
      how: {
        fan1: "Challenge", fan2: "Verifikace", fan3: "Odměny",
        s1h: "Hodnocení (testovací fáze)",
        s1p: "Zakupte si přístup k naší analytické simulační platformě a prokažte svou strategii řízení rizika v 30denním okně, od $2 000 do $100 000 simulovaného kapitálu.",
        s2h: "Verifikace (kontrola rizika)",
        s2p: "Potvrďte svou konzistenci a disciplínu při nižším cílovém zisku v simulovaném prostředí. Pravidla znáte předem a nikdy se nemění.",
        s3h: "Status partnera a výkonnostní odměny",
        s3p: "Podepište smlouvu nezávislého dodavatele (B2B), poskytněte svá simulační data a získávejte až 80% výkonnostní odměny na základě platných faktur, jak dlouho budete chtít.",
      },
      packages: {
        heading: "Vyberte si kapitál", sub: "Od $2 000 do $100 000. Čím větší simulovaný kapitál, tím vyšší potenciál výkonnostní odměny.",
        accountSize: "Velikost účtu",
        phase1Tag: "Fáze 1", phase1Name: "Fundly Challenge",
        phase2Tag: "Fáze 2", phase2Name: "Verifikace",
        phase3Tag: "Partnerský účet", phase3Name: "Fundly Partner",
        profitTarget: "Cílový zisk", maxLossStatic: "Max. ztráta (statická)", maxLossTrailing: "Max. ztráta (klouzavá)",
        maxDailyLoss: "Max. denní ztráta", timeLimit: "Časový limit", days30: "30 dní", unlimited: "Bez limitu",
        qualifyingEntries: "Kvalifikační tipy", yourShare: "Váš podíl", permissibleOdds: "Povolený kurzový rozsah", oddsRange: "1.00 až 8.00",
        pkgSuffix: "balíček", simCapital: "simulovaného kapitálu k dispozici", mostPopular: "Nejoblíbenější",
        f1: "2 hodnoticí fáze", f2: "80% výkonnostní odměna", f3: "Max. velikost tipu", f4: "Neomezený čas v partnerské fázi", f5: "Denní limit ztráty −4 % kapitálu",
        oneTime: "jednorázově", buy: "Koupit Challenge",
        note: "Jednorázový poplatek · 30 dní na fázi · žádné předplatné",
        promoTag: "-{pct}% s kódem {code}",
      },
      dashPreview: {
        heading: "Váš dashboard, postavený pro přehlednost", sub: "Zůstatek v reálném čase, živé tipy a výkonnostní statistiky — vše na jednom místě, žádné tabulky.",
        overview: "Přehled", liveEntries: "Živé tipy", performance: "Výkon",
        previewCta: "Vyzkoušej to sám — Náhled →",
      },
      why: {
        heading: "Proč Fundly?", sub: "Až $100 000 simulovaného kapitálu, fair pravidla a dodavatelské odměny včas.",
        h1: "Každý sport. Jeden účet.", p1: "Fotbal, hokej, tenis i esporty. Simulační kurzy od 1.00 do 8.00 na jakémkoliv sportu, kterému rozumíte nejlépe.",
        h2: "Fair a jasná pravidla", p2: "Cíle, drawdown i limity znáte ještě před zaplacením. Jasný −4% denní limit ztráty, žádné drobné písmo.",
        h3: "Přehled v reálném čase", p3: "Sledujte postup ve výzvě, limity i odměny na jednom místě, bez tabulek a odhadování.",
        h4: "Rychlá podpora a odměny", p4: "Podpora odpovídá do hodin a schválené dodavatelské odměny jsou vyplaceny do 7 dnů.",
        bigLbl: "simulovaného kapitálu až — vy přinášíte úsudek, my platformu",
        splitLbl: "výkonnostní odměna, napevno navždy", speedLbl: "schválení odměny",
      },
      comparison: {
        heading: "Učte se na simulovaném kapitálu", sub: "Je to simulace — analyzujete reálná sportovní data, ale do tipů nevkládáte vlastní peníze.",
        tagA: "Riskujete vlastní kapitál", entityA: "Na vlastní pěst", subA: "Skutečné peníze · skutečné riziko",
        tagB: "Cesta Fundly", entityB: "Fundly", subB: "Simulovaný kapitál · bez vlastního bankrollu",
        r1a: "Vaše vlastní peníze", r1pill: "Vlastní kapitál", r1b: "Až <b>$100 000</b> simulovaného kapitálu",
        r2a: "Neomezené riziko", r2pill: "Riziko", r2b: "Jen <b>jednorázový poplatek</b>, nic víc",
        r3a: "Omezený kapitál", r3pill: "Potenciál", r3b: "<b>80%</b> výkonnostní odměna",
        r4a: "Tilt a odhady", r4pill: "Disciplína", r4b: "Jasné fáze a pravidla",
        r5a: "Sami", r5pill: "Podpora", r5b: "Komunita a podpora",
      },
      discount: {
        title: "Získej 30% slevu", sub: "Zadej svůj e-mail a hned ti pošleme kód.", cta: "Poslat mi kód", success: "Kód odeslán — zkontroluj si schránku.", off: "SLEVA", consent: "Vyžádáním kódu souhlasíš s několika e-maily s nabídkami od Fundly. Odhlásit se můžeš kdykoli.",
      },
      preview: {
        title: "Podívej se dovnitř", sub: "Vytvoř si účet zdarma — žádná platba, žádný balíček. Jen se podívej.", cta: "Vytvořit účet na náhled", legal: "Pokračováním souhlasíš s <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">podmínkami</a> a <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">zásadami ochrany soukromí</a>.", exists: "Účet s tímto e-mailem už existuje — přihlas se.",
      },
      vsl: { heading: "Podívej se, jak Fundly funguje", sub: "Vše podstatné v jednom krátkém videu — od výzvy až po odměnu až 80 % z výkonu." },
      faq: {
        heading: "Často kladené otázky",
        q1: "Je Fundly Games sázková kancelář nebo hazardní platforma?",
        a1: "Ne. Fundly Games je výhradně vzdělávací a analytická simulační platforma. Nepřijímáme sázky, vklady ani platby za hazardní hry. Všechny účty fungují výhradně ve 100% simulovaném prostředí s virtuálními kredity s nulovou reálnou hodnotou.",
        q2: "Jak funguje Challenge?",
        a2: "Challenge má dvě fáze. V první musíte dosáhnout cílového zisku 10 % kapitálu, ve druhé 5 %, obojí do 30 dní při dodržení statického limitu max. ztráty 10 % kapitálu a denního limitu ztráty 4 % kapitálu. V každé fázi také potřebujete alespoň 5 vítězných simulačních tipů s čistým ziskem alespoň 0,5 % kapitálu. Po úspěšném zvládnutí obou fází přecházíte do fáze 3 — účtu Fundly Partner bez časového omezení a s klouzavou max. ztrátou 10 % z vašeho nejvyššího zůstatku.",
        q3: "Jaká jsou pravidla pro simulační tipy?",
        a3: "Simulační tipy můžete zadávat na všechny sporty s povoleným rozsahem kurzů 1.00 až 8.00. Maximální simulované riziko na tip je 1,5 % kapitálu účtu a v každé fázi potřebujete alespoň 5 vítězných tipů s čistým ziskem alespoň 0,5 % kapitálu, takže výsledek nikdy nezávisí na jediném tipu.",
        q4: "Jak se vyplácí výkonnostní odměny?",
        a4: "Úspěšní analytici ve fázi 3 fungují jako nezávislí B2B dodavatelé. Na základě ověřených výkonnostních dat a pravidel výzvy — ziskový polštář +5 % kapitálu a 5 kvalifikačních tipů, až $4 000 na žádost — podávají dodavatelé faktury společnosti Fundly s.r.o., které jsou vyrovnány bankovním převodem, kryptoaktivy nebo elektronickými peněženkami do 7 dnů od schválení.",
        q5: "Co když Challenge nesplním?",
        a5: "Přijdete pouze o jednorázový poplatek za hodnocení, nic víc. Novou Challenge si můžete koupit kdykoliv a zkusit to znovu — nebo restartovat levněji: reset stojí jen 40 % ceny balíčku.",
      },
      cta: {
        heading: "Připraveni otestovat svou analytiku?", sub: "Otestujte své analytické schopnosti. Bez vlastního bankrollu, jen vaše dovednosti.",
        start: "Spustit Challenge", from: "Od 980 Kč", oneTime: "Jednorázový poplatek", support: "Podpora 24/7",
      },
      contact: {
        heading: "Ozvěte se nám", sub: "Dotaz na balíček, odměnu nebo váš účet? Napište nám.",
        email: "E-mail", subject: "Předmět", subjectPh: "Čeho se to týká?", message: "Zpráva", messagePh: "Jak vám můžeme pomoct?", send: "Odeslat zprávu",
      },
      footer: {
        tagline: "Profesionální hodnoticí platforma pro sportovní analytiky. Až $100 000 simulovaného kapitálu a 80% výkonnostní odměna.",
        packages: "Balíčky", information: "Informace", support: "Podpora",
        contactUs: "Kontaktujte nás", telegram: "Chat na Telegramu", status: "Stav služby",
        legal: "Právní upozornění: Fundly.games provozuje společnost Fundly s.r.o. (Čenětická 2413/1a, 149 00 Praha 4, Česká republika, IČO 30237246). Fundly Games není sázková kancelář, hazardní provozovatel ani finanční instituce. Všechny služby, hodnoticí výzvy a metriky na této platformě slouží výhradně ke vzdělávacím a analytickým simulačním účelům s využitím virtuálních kreditů s nulovou peněžní hodnotou. Poplatky za výzvu pokrývají licencování softwaru, vyhodnocení dat a přístup k analytické platformě.",
        rights: "© 2026 Fundly. Všechna práva vyhrazena.",
        privacy: "Soukromí", terms: "Podmínky", rules: "Pravidla", disclaimer: "Upozornění", refund: "Vrácení peněz", aml: "AML politika", restrictedCountries: "Omezené země",
      },
      auth: {
        login: "Přihlásit se", loginSub: "Přihlaste se do svého účtu", email: "E-mail", password: "Heslo",
        forgot: "Zapomenuté heslo?", noAccount: "Ještě nemáte účet?", signUp: "Zaregistrovat se",
      },
      shared: { companyLine: "Provozuje Fundly s.r.o. · IČO 30237246, Praha" },
      gs: {
        backToHome: "Zpět na hlavní stránku",
        previewCtaText: "Podívej se dovnitř zdarma", previewCtaBtn: "Vstoupit →",
        accountSize: "Velikost účtu",
        bannerHtml: "<b>90 lidí</b> si tento týden zajistilo místo — prvních 20 kupujících má prioritní KYC kontrolu",
        heroH: "První sportovní prop firma. Prokaž analytickou disciplínu, získej skutečnou odměnu za výkon.",
        heroSub: "Fundly je hodnoticí platforma pro sportovní analytiky — otestuj svou strategii řízení rizika v simulovaném prostředí, staň se placeným B2B partnerem a získávej skutečné výkonnostní odměny (80 %) do 7 dnů. Žádné sázky s vlastními penězi — jen tvoje disciplína.",
        offerTag: "Omezená startovní nabídka", saveLine: "Jednorázový poplatek · žádné předplatné", cta: "Získat svůj kapitál →",
        f2: "Neomezený čas jako Fundly Partner", f3: "Reset za 40 %, pokud neuspějete", f4: "Export dat a kompletní historie tipů",
        badgeSecure: "Bezpečná platba", badgeInstant: "Okamžitý přístup", badgeSupport: "Podpora 24/7",
        compareUs: "Fundly", compareThem: "Ostatní",
        compareSplit: "Výkonnostní odměna", compareSplitThem: "až 90 %*",
        compareSpeed: "Rychlost odměny", compareSpeedUs: "7 dnů", compareSpeedThem: "dny–týdny",
        compareReset: "Poplatek za reset", compareResetUs: "40 %", compareResetThem: "40–60 %",
        mathHeading: "Matematika je jednoduchá.", mathLabel: "Při simulovaném zisku $10 000",
        youKeep: "Vy si necháte", weKeep: "My si necháme",
        mathNote: "Tenhle pevný split 80/20 plus jednorázový poplatek za hodnocení je celý byznys — je to stejný split od vašeho prvního dolaru až po desetitisící.",
        stepsHeading: "Kupte to teď. Začněte za pár minut.",
        step1Name: "Zaplaťte", step1Desc: "Jednorázový poplatek. Žádné předplatné, žádný měsíční poplatek.",
        step2Name: "Získejte přihlášení", step2Desc: "Váš účet je nastaven a přihlašovací údaje do simulace vám přijdou.",
        step3Name: "Hrajte", step3Desc: "Přihlaste se a během pár minut zadejte svůj první simulovaný tip.",
        previewHeading: "Váš dashboard, postavený pro přehlednost.",
        previewSub: "Zůstatek v reálném čase, živé tipy a výkonnostní statistiky — přesně tohle reálně dostanete.",
        claimNow: "Získat teď",
        phaseTargets: "Cíle fáze", limits: "Limity",
        chipOdds: "Kurzy 1,00–8,00, všechny sporty", chipDays: "30 dní na fázi",
        chipSplitSuffix: "výkonnostní odměna", chipRewards: "Odměny do 7 dnů",
        previewExplain: "Každý sport, jeden účet — fotbal, hokej, tenis, esporty a další, se simulačními koeficienty od 1.00 do 8.00. Vyberte zápas, zadejte simulační tip v rámci svého rizikového limitu a sledujte jeho vyhodnocení živě v dashboardu níže.",
       
      },
      co: {
        heroTitleHtml: "Začněte svou <span class=\"acc\">cestu</span>", heroSub: "Vyberte si balíček a založte účet",
        waitlistH: "Startovní místa jsou plná",
        waitlistP: "Všechna místa v této startovní vlně jsou obsazená. Nechte nám e-mail a pozveme vás, jakmile se místo uvolní.",
        waitlistBtn: "Přidat se na čekací listinu", waitlistDone: "Jste na seznamu — napíšeme vám, jakmile se místo uvolní.",
        stepPkg: "Výběr balíčku", stepSignup: "Registrace", stepPayment: "Platba",
        capitalSelection: "Výběr kapitálu", continueBtn: "Pokračovat",
        createAccount: "Založte si účet", confirmPassword: "Potvrďte heslo",
        pwNote: "Teď není potřeba žádné heslo — hned po platbě dostanete bezpečný přihlašovací odkaz e-mailem.",
        agreeTermsHtml: "Je mi 18 let nebo více a souhlasím s <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">obchodními podmínkami</a> a se <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">zásadami ochrany soukromí</a>.",
        agreeRulesHtml: "Potvrzuji, že jsem si přečetl(a) a rozumím <a href=\"rules\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">pravidlům Challenge</a>.",
        agreeCoolingHtml: "Žádám o okamžitý přístup k digitálnímu simulačnímu softwaru a rozumím, že tím se vzdávám svého 14denního zákonného práva na odstoupení od smlouvy ve chvíli přihlášení nebo zadání prvního tipu (viz <a href=\"refund\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">Vrácení peněz a zrušení</a>).",
        back: "Zpět", completeSignup: "Dokončit registraci",
        alreadyAccountHtml: "Už máte účet? <a href=\"./\" class=\"lnk\">Přihlásit se</a>",
        payment: "Platba", preparingGateway: "Připravuje se platební brána…",
        gatewayError: "Platební bránu se nepodařilo načíst.", openWhop: "Otevřít platbu na Whop",
        gatewayErrorRetry: "Platební bránu se nepodařilo načíst. Zkuste to prosím znovu, nebo zaplaťte přímo na Whop.",
        inAppNotice: "Platíte v aplikaci Facebook nebo Instagram? Platby kartou (3-D Secure) fungují nejlépe v běžném prohlížeči: klepněte na ⋯ a zvolte „Otevřít v prohlížeči“.",
        payTakingLong: "Trvá to déle než obvykle…", payRetry: "Zkusit znovu",
        fallbackCodeHint: "Na platební stránce zadejte kód {code} a získáte slevu {pct} %.",
        errJoinWaitlist: "Na čekací listinu se nepodařilo přihlásit.", errRateLimited: "Z této sítě bylo příliš mnoho pokusů. Zkuste to prosím znovu za hodinu.", errInvalidGatewayResponse: "Platební brána vrátila neplatnou odpověď.",
        backToSignup: "← Zpět na registraci",
        summary: "Shrnutí", package: "Balíček", capital: "Kapitál", oneTimeFee: "Jednorázový poplatek",
        recurLine: "Žádné předplatné. Žádné opakované platby. Už vám nikdy nic nestrhneme, pokud si nekoupíte další Challenge.",
        featPhases: "2 hodnoticí fáze, 30 dní každá", featPartner: "Neomezený čas jako Fundly Partner ve fázi 3",
        featWithdraw: "Výkonnostní odměny po dosažení fáze 3", featSports: "Všechny sporty",
        featResetPrefix: "Reset jen za", featResetSuffix: "pokud neuspějete",
        oneTimeNoSub: "Jednorázová platba • Žádné předplatné",
        simDisclosure: "Toto je simulované prostředí sportovní analytiky. Přes Fundly se neuzavírají žádné sázky za skutečné peníze.",
        whatHappens: "Co se stane po zaplacení",
        whStep1: "Váš Fundly účet se založí a přihlašovací údaje jsou hned k dispozici",
        whStep2: "Přihlaste se a během pár minut zadejte svůj první simulovaný tip",
        whStep3: "Projděte fázi 1 a fázi 2, pak se staňte Fundly Partnerem",
        secureCheckout: "Bezpečný checkout", instantAccess: "Okamžitý přístup k účtu", refundPolicy: "Zásady vrácení peněz",
        howMoneyWorks: "Jak fungují peníze?",
        moneyExplainer: "Do jednotlivých tipů nikdy nevkládáte vlastní peníze — platíte jen za přístup k platformě. Fundly poskytuje simulovaný účet k hodnocení — úspěšní partneři mohou získat nárok na výkonnostní odměny podle našich pravidel.",
        onProfitKeep: "Při zisku $10 000 (vyplácí se po max. $4 000) si necháte",
        errInvalidEmail: "Zadejte platnou e-mailovou adresu.", errPasswordLength: "Heslo musí mít alespoň 8 znaků.",
        errPasswordMismatch: "Hesla se neshodují.", errConsent: "Pro pokračování prosím potvrďte všechny tři souhlasy.",
        creatingAccount: "Vytváříme účet…",
        capSoldOut: "Startovací místa jsou plně obsazená — přihlaste se na čekací listinu níže, nebo pokračujte, pokud už máte pozvánku.",
        capSpotsLeftOne: "Zbývá jen 1 startovní místo v této dávce.", capSpotsLeftMany: "Zbývá jen {n} startovních míst v této dávce.",
        limitsNote: "Statická celková hranice ve fázích Challenge (trailing ve Fázi 3), plus limit denní ztráty −4 %, který se resetuje o půlnoci UTC.",
        chipOddsShort: "Kurzy 1,00–8,00", chipDaysShort: "30 dní/fáze", chipProfitSuffix: "výkonnostní odměna",
        maxEntrySize: "Max. velikost tipu", todaySuffix: "dnes.",
        totalDueToday: "Celkem k úhradě dnes", yours: "pro tebe",
      },
      forms: {
        magicBtn: "Poslat přihlašovací odkaz (bez hesla)", magicSent: "Mrkni do e-mailu a klepni na odkaz — přihlásíš se na tomto zařízení. Heslo není potřeba.", loginTitle: "Přihlásit se", loginSub: "Přihlaste se ke svému účtu", loginSubmit: "Přihlásit se", noAccount: "Ještě nemáte účet?", signUp: "Zaregistrovat se",
        regTitle: "Registrace", regSub: "Vytvořte si účet a začněte Challenge", regSubmit: "Vytvořit účet", haveAccount: "Už máte účet?", logIn: "Přihlásit se",
        loggingIn: "Přihlašování…", creating: "Vytváření účtu…", badLogin: "Nesprávný e-mail nebo heslo.", loginFailed: "Přihlášení selhalo.", loginLinkSent: "Poslali jsme vám přihlašovací odkaz na e-mail.",
        forgotNeedEmail: "Nejprve zadejte svůj e-mail výše a poté znovu klikněte na „Zapomenuté heslo?“.", forgotDemo: "Obnovení hesla není v demo režimu dostupné.",
        forgotError: "E-mail pro obnovení hesla se nepodařilo odeslat. Zkuste to prosím znovu.", forgotSent: "Pokud má tento e-mail účet, poslali jsme na něj odkaz pro obnovení hesla.",
        mfaTitle: "Ověřovací kód", mfaSub: "Na tomto účtu je zapnuté dvoufaktorové ověření", mfaPrompt: "Zadejte 6místný kód z vaší ověřovací aplikace.", mfaLabel: "Ověřovací kód",
        mfaVerify: "Ověřit", mfaVerifying: "Ověřování…", mfaBad: "Nesprávný kód. Zkuste to prosím znovu.", contactSent: "Zpráva odeslána — ozveme se vám e-mailem.",
        contactUnavailable: "Podpora je dočasně nedostupná — napište nám prosím přímo e-mailem.", contactFailed: "Zprávu se nepodařilo odeslat.", discountFailed: "Kód se nepodařilo odeslat.",
        previewFailed: "Účet se nepodařilo vytvořit.", previewExisting: "Tento e-mail už má účet — poslali jsme vám přihlašovací odkaz, zkontrolujte schránku.",
        showPassword: "Zobrazit heslo", hidePassword: "Skrýt heslo", errRate: "Příliš mnoho pokusů. Chvíli počkejte a zkuste to znovu.", errSamePassword: "Nové heslo se musí lišit od současného.",
        errWeakPassword: "Heslo musí mít alespoň 8 znaků.", errNetwork: "Nepodařilo se spojit se serverem. Zkontroluj připojení k internetu a zkus to za chvilku znovu.", signInFirst: "Nejprve se prosím přihlaste.", wdTitle: "Nová žádost o odměnu",
        wdNotice: "Odměny jsou dostupné jen na Partner účtu. Nejprve dokončete fázi 1 a fázi 2.", wdAmount: "Částka odměny ($)", wdMeta: "Min. 10 $ · Max. 4 000 $ na jednu žádost",
        wdMethod: "Způsob odměny", wdChoose: "Vyberte způsob", wdBank: "Bankovní převod", wdCrypto: "Krypto", wdSubmit: "Odeslat ke schválení", wdMin: "Minimální odměna je 10 $.",
        wdMax: "Maximální odměna na jednu žádost je 4 000 $.", wdPick: "Vyberte způsob odměny.", wdSubmitted: "Vaše žádost o odměnu byla odeslána ke schválení.",
        wdFailed: "Žádost se nepodařilo odeslat.", wdLocked: "Odměny se odemknou na Partner účtu po dokončení obou fází.", supTitle: "Kontaktovat podporu", supMessage: "Zpráva",
        supPh: "Jak vám můžeme pomoci?", supSend: "Odeslat zprávu", setTitle: "Nastavení účtu", newPassword: "Nové heslo", changePassword: "Změnit heslo", passChanged: "Heslo bylo změněno.",
        passFailed: "Heslo se nepodařilo změnit.", payoutLabel: "Preferovaný způsob odměny", payoutPh: "např. PayPal, bankovní převod, krypto peněženka", save: "Uložit",
        saved: "Uloženo", failed: "Selhalo", payoutMeta: "Předvyplní vaše žádosti o výběr — skutečný účet pro odměnu se ověřuje přes Whop KYC.", mfaHeading: "Dvoufaktorové ověření",
        mfaChecking: "Kontroluji stav…", mfaEnabled: "Dvoufaktorové ověření je zapnuté", mfaDisable: "Vypnout", mfaDisableAal: "Před vypnutím se odhlaste a znovu přihlaste (se zadáním kódu 2FA).",
        mfaDisableFail: "Dvoufaktorové ověření se nepodařilo vypnout.", mfaEnable: "Zapnout dvoufaktorové ověření", mfaScan: "Naskenujte tento QR kód v ověřovací aplikaci a poté zadejte 6místný kód.",
        mfaQrAlt: "QR kód TOTP", mfaVerifyEnable: "Ověřit a zapnout", mfaInvalid: "Neplatný kód.", mfaNa1: "Dvoufaktorové ověření zatím není na tomto účtu dostupné.",
        mfaNa2: "Dvoufaktorové ověření zatím není dostupné.", nickLabel: "Přezdívka v žebříčku", nickPh: "Hráč #xxxx (anonymní)",
        supIntro: "Dotaz k odměně, účtu nebo pravidlu? Odpovíme e-mailem — nebo <a href=\"https://t.me/+420608187811\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent);font-weight:600\">napište nám na Telegramu</a> pro rychlejší odpověď.", wdCondsLocked: "Odměny se odemknou na Partner účtu. Ve fázi 3 si nejprve vytvoříte jednorázový ziskový buffer ve výši +5 % kapitálu; před každou odměnou pak potřebujete 5 úspěšných tipů s čistým ziskem alespoň +0,5 % kapitálu (počítadlo se po každé odměně vynuluje). Odměny se otevírají každých 14 dní. Odměna je 80 % vašeho zisku, max. 4 000 $.",
        wdCondBuffer: "Ziskový buffer (jednorázový, +{pct} % kapitálu)", wdDone: "Splněno",
        wdCondQual: "Kvalifikační tipy (po každé odměně se vynulují)", wdCondCool: "Odstup mezi odměnami (14 dní)",
        wdOpenNow: "Otevřeno", wdOpens: "Otevře se {date}",
        wdCondPayout: "Odměna", wdCondPayoutVal: "80 % simulovaného výsledku · max. 4 000 $",
        alreadyActive: "Na tento e-mail už máte aktivní Challenge. Dokončete ho, počkejte na jeho uzavření, nebo ho resetujte, než začnete nový.",
      },
    },

    es: {
      nav: {
        howItWorks: "Cómo funciona", packages: "Paquetes", whyFundly: "Por qué Fundly", faq: "FAQ", contact: "Contacto",
        preview: "Vista previa", login: "Iniciar sesión", startChallenge: "Comenzar el Challenge",
      },
      hero: {
        titleDim: "Consigue capital simulado", titleRest: "para tu análisis deportivo.",
        sub: "Pon a prueba tus habilidades analíticas en un entorno simulado — tus pronósticos usan capital simulado, no tu propio dinero. Completa nuestra evaluación de 2 fases, conviértete en socio B2B y recibe hasta un <strong>80%</strong> de recompensa por tu rendimiento.",
        start: "Comenzar Challenge", howItWorks: "Cómo funciona",
      },
      stats: { phases: "Fases de evaluación", maxCapital: "Capital máx.", daysPerPhase: "Días por fase", split: "Reparto de rendimiento" },
      how: {
        fan1: "Challenge", fan2: "Verificación", fan3: "Recompensas",
        s1h: "Evaluación (fase de prueba)",
        s1p: "Adquiere acceso a nuestro software de simulación analítica y demuestra tu estrategia de gestión de riesgo en una ventana de 30 días, desde $2,000 hasta $100,000 de capital simulado.",
        s2h: "Verificación (control de riesgo)",
        s2p: "Confirma tu consistencia y disciplina con un objetivo de beneficio menor en un entorno simulado. Conoces las reglas de antemano y nunca cambian.",
        s3h: "Estatus de socio y recompensas por rendimiento",
        s3p: "Firma un acuerdo de contratista independiente (B2B), aporta tus datos de simulación y recibe hasta un 80% de recompensa por rendimiento contra facturas válidas, durante el tiempo que quieras.",
      },
      packages: {
        heading: "Elige tu capital", sub: "Desde $2,000 hasta $100,000. Cuanto mayor el capital simulado, mayor el potencial de recompensa por rendimiento.",
        accountSize: "Tamaño de cuenta",
        phase1Tag: "Fase 1", phase1Name: "Fundly Challenge",
        phase2Tag: "Fase 2", phase2Name: "Verificación",
        phase3Tag: "Cuenta de socio", phase3Name: "Fundly Partner",
        profitTarget: "Objetivo de beneficio", maxLossStatic: "Pérdida máx. (estática)", maxLossTrailing: "Pérdida máx. (dinámica)",
        maxDailyLoss: "Pérdida máx. diaria", timeLimit: "Límite de tiempo", days30: "30 días", unlimited: "Sin límite",
        qualifyingEntries: "Tickets clasificatorios", yourShare: "Tu parte", permissibleOdds: "Rango de cuotas permitido", oddsRange: "1.00 a 8.00",
        pkgSuffix: "paquete", simCapital: "de capital simulado a tu disposición", mostPopular: "Más popular",
        f1: "2 fases de evaluación", f2: "80% de reparto de rendimiento", f3: "Tamaño máx. de entrada", f4: "Tiempo ilimitado en la fase de socio", f5: "Límite de pérdida diaria −4% del capital",
        oneTime: "pago único", buy: "Comprar el Challenge",
        note: "Pago único · 30 días por fase · sin suscripción",
        promoTag: "-{pct}% con el código {code}",
      },
      dashPreview: {
        heading: "Tu panel, diseñado para la claridad", sub: "Saldo en tiempo real, tickets en vivo y estadísticas de rendimiento — todo en un solo lugar, sin hojas de cálculo.",
        overview: "Resumen", liveEntries: "Tickets en vivo", performance: "Rendimiento",
        previewCta: "Pruébalo tú mismo — Vista previa →",
      },
      why: {
        heading: "¿Por qué Fundly?", sub: "Hasta $100,000 de capital simulado, reglas justas y pagos a contratistas puntuales.",
        h1: "Cada deporte. Una cuenta.", p1: "Fútbol, hockey, tenis y esports. Cuotas de simulación de 1.00 a 8.00 en el deporte que mejor conozcas.",
        h2: "Reglas justas y claras", p2: "Conoces los objetivos, el drawdown y los límites antes de pagar. Un límite claro de pérdida diaria del −4%, sin letra pequeña.",
        h3: "Visión en tiempo real", p3: "Sigue tu progreso en el challenge, límites y recompensas en un solo lugar, sin hojas de cálculo ni suposiciones.",
        h4: "Soporte y recompensas rápidas", p4: "El soporte responde en horas y las recompensas de contratista aprobadas se pagan en 7 días.",
        bigLbl: "de capital simulado — tú aportas el criterio, nosotros la plataforma",
        splitLbl: "de reparto de rendimiento, fijo para siempre", speedLbl: "de aprobación de recompensa",
      },
      comparison: {
        heading: "Aprende con capital simulado", sub: "Es una simulación — analizas datos deportivos reales, pero tus pronósticos nunca usan tu propio dinero.",
        tagA: "Arriesgando tu propio capital", entityA: "Por tu cuenta", subA: "Dinero real · riesgo real",
        tagB: "El camino Fundly", entityB: "Fundly", subB: "Capital simulado · sin necesidad de bankroll propio",
        r1a: "Tu propio dinero", r1pill: "Capital personal", r1b: "Hasta <b>$100,000</b> de capital simulado",
        r2a: "Riesgo ilimitado", r2pill: "Riesgo", r2b: "Solo <b>pago único</b>, nada más",
        r3a: "Capital limitado", r3pill: "Potencial", r3b: "<b>80%</b> de reparto de rendimiento",
        r4a: "Tilt e improvisación", r4pill: "Disciplina", r4b: "Fases y reglas claras",
        r5a: "Solo", r5pill: "Soporte", r5b: "Comunidad y soporte",
      },
      discount: {
        title: "Obtén 30% de descuento", sub: "Ingresa tu correo y te enviaremos el código enseguida.", cta: "Enviarme el código", success: "Código enviado — revisa tu bandeja de entrada.", off: "DESCUENTO", consent: "Al solicitar el código aceptas recibir algunos correos con ofertas de Fundly. Puedes darte de baja en cualquier momento.",
      },
      preview: {
        title: "Mira el dashboard", sub: "Crea una cuenta gratis — sin pago, sin paquete. Solo échale un vistazo.", cta: "Crear mi cuenta de vista previa", legal: "Al continuar aceptas nuestros <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">términos</a> y la <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">política de privacidad</a>.", exists: "Ya existe una cuenta con este correo — inicia sesión.",
      },
      vsl: { heading: "Mira cómo funciona Fundly", sub: "Todo lo esencial en un vídeo corto: desde el desafío hasta una recompensa de hasta el 80 % de tu rendimiento." },
      faq: {
        heading: "Preguntas frecuentes",
        q1: "¿Es Fundly Games una casa de apuestas o una plataforma de juego?",
        a1: "No. Fundly Games es estrictamente una plataforma de simulación educativa y analítica. No aceptamos apuestas, jugadas ni depósitos para juego. Todas las cuentas operan exclusivamente en un entorno 100% simulado con créditos virtuales sin valor real.",
        q2: "¿Cómo funciona el Challenge?",
        a2: "El Challenge tiene dos fases. En la primera debes alcanzar un objetivo de beneficio del 10% del capital, en la segunda del 5%, ambas en 30 días respetando el límite estático de pérdida máxima del 10% del capital y el límite de pérdida diaria del 4% del capital. En cada fase también necesitas al menos 5 tickets simulados ganadores con un beneficio neto de al menos el 0.5% del capital. Tras superar ambas fases, pasas a la cuenta Fundly Partner de la Fase 3, sin límite de tiempo y con una pérdida máxima dinámica del 10% desde tu saldo más alto.",
        q3: "¿Cuáles son las reglas para los tickets simulados?",
        a3: "Puedes enviar tickets simulados en todos los deportes con un rango de cuotas permitido de 1.00 a 8.00. El riesgo simulado máximo por ticket es del 1.5% del capital de la cuenta, y en cada fase necesitas al menos 5 tickets ganadores con un beneficio neto de al menos el 0.5% del capital, de modo que el resultado nunca dependa de un solo ticket.",
        q4: "¿Cómo se pagan las recompensas por rendimiento?",
        a4: "Los analistas exitosos en la Fase 3 operan como contratistas B2B independientes. Con base en datos de rendimiento verificados y las reglas del challenge — un colchón de beneficio del +5% del capital y 5 tickets clasificatorios, hasta $4,000 por solicitud — los contratistas envían facturas a Fundly s.r.o., que se liquidan por transferencia bancaria, criptoactivos o billeteras electrónicas dentro de los 7 días posteriores a la aprobación.",
        q5: "¿Qué pasa si fallo el Challenge?",
        a5: "Solo pierdes la cuota de evaluación única, nada más. Puedes comprar un nuevo Challenge cuando quieras e intentarlo de nuevo — o reiniciar más barato: la tarifa de reinicio es solo el 40% del precio del paquete.",
      },
      cta: {
        heading: "¿Listo para poner a prueba tu análisis?", sub: "Pon a prueba tus habilidades analíticas. Sin necesidad de bankroll propio, solo tu talento.",
        start: "Comenzar el Challenge", from: "Desde $49", oneTime: "Pago único", support: "Soporte 24/7",
      },
      contact: {
        heading: "Ponte en contacto", sub: "¿Preguntas sobre un paquete, una recompensa o tu cuenta? Envíanos un mensaje.",
        email: "Correo electrónico", subject: "Asunto", subjectPh: "¿De qué se trata?", message: "Mensaje", messagePh: "¿Cómo podemos ayudarte?", send: "Enviar mensaje",
      },
      footer: {
        tagline: "Una plataforma de evaluación profesional para analistas deportivos. Hasta $100,000 de capital simulado y un 80% de reparto de rendimiento.",
        packages: "Paquetes", information: "Información", support: "Soporte",
        contactUs: "Contáctanos", telegram: "Chatear en Telegram", status: "Estado del servicio",
        legal: "Aviso legal: Fundly.games es operado por Fundly s.r.o. (Čenětická 2413/1a, 149 00 Praha 4, República Checa, IČO 30237246). Fundly Games no es una casa de apuestas, operador de juego ni institución financiera. Todos los servicios, challenges de evaluación y métricas de esta plataforma son estrictamente para fines educativos y de simulación analítica, utilizando créditos virtuales sin valor monetario. Las cuotas del challenge cubren la licencia del software, la evaluación de datos y el acceso a la plataforma analítica.",
        rights: "© 2026 Fundly. Todos los derechos reservados.",
        privacy: "Privacidad", terms: "Términos", rules: "Reglas", disclaimer: "Aviso legal", refund: "Reembolso", aml: "Política AML", restrictedCountries: "Países restringidos",
      },
      auth: {
        login: "Iniciar sesión", loginSub: "Inicia sesión en tu cuenta", email: "Correo electrónico", password: "Contraseña",
        forgot: "¿Olvidaste tu contraseña?", noAccount: "¿Aún no tienes cuenta?", signUp: "Regístrate",
      },
      shared: { companyLine: "Operado por Fundly s.r.o. · IČO 30237246, Praga, República Checa" },
      gs: {
        backToHome: "Volver al inicio",
        previewCtaText: "Echa un vistazo gratis", previewCtaBtn: "Entrar →",
        accountSize: "Tamaño de cuenta",
        bannerHtml: "<b>90 personas</b> reservaron su plaza esta semana — los primeros 20 compradores tienen revisión KYC prioritaria",
        heroH: "La primera prop firm deportiva. Demuestra tu disciplina analítica, gana una recompensa real por tu rendimiento.",
        heroSub: "Fundly es una plataforma de evaluación para analistas deportivos — pon a prueba tu estrategia de gestión de riesgo en un entorno simulado, conviértete en socio B2B remunerado y recibe recompensas en 7 días, 80% de reparto. Sin apuestas con tu propio dinero — solo tu disciplina.",
        offerTag: "Oferta de lanzamiento limitada", saveLine: "Pago único · sin suscripción", cta: "Consigue tu capital →",
        f2: "Tiempo ilimitado como Fundly Partner", f3: "Reinicio por el 40% si fallas", f4: "Exportación de datos e historial completo de tickets",
        badgeSecure: "Pago seguro", badgeInstant: "Acceso instantáneo", badgeSupport: "Soporte 24/7",
        compareUs: "Fundly", compareThem: "Otros",
        compareSplit: "Reparto de rendimiento", compareSplitThem: "hasta 90%*",
        compareSpeed: "Velocidad de recompensa", compareSpeedUs: "7 días", compareSpeedThem: "días–semanas",
        compareReset: "Tarifa de reinicio", compareResetUs: "40%", compareResetThem: "40–60%",
        mathHeading: "La matemática es simple.", mathLabel: "Sobre un beneficio simulado de $10,000",
        youKeep: "Tú te quedas con", weKeep: "Nosotros nos quedamos con",
        mathNote: "Ese reparto fijo 80/20 más la cuota única de evaluación es todo el negocio — es el mismo reparto desde tu primer dólar hasta el diez milésimo.",
        stepsHeading: "Cómpralo ahora. Empieza en minutos.",
        step1Name: "Paga", step1Desc: "Pago único. Sin suscripción, sin cargo mensual.",
        step2Name: "Obtén tu acceso", step2Desc: "Tu cuenta queda configurada y te enviamos los datos de acceso a la simulación.",
        step3Name: "Juega", step3Desc: "Inicia sesión y envía tu primer ticket simulado en minutos.",
        previewHeading: "Tu panel, diseñado para la claridad.",
        previewSub: "Saldo en tiempo real, tickets en vivo y estadísticas de rendimiento — esto es lo que realmente obtienes.",
        claimNow: "Reclamar ahora",
        phaseTargets: "Objetivos de la fase", limits: "Límites",
        chipOdds: "Cuotas 1.00–8.00, todos los deportes", chipDays: "30 días por fase",
        chipSplitSuffix: "de reparto de rendimiento", chipRewards: "Pagos en 7 días",
        previewExplain: "Cada deporte, una cuenta — fútbol, hockey, tenis, esports y más, con coeficientes de simulación de 1.00 a 8.00. Elige un partido, envía una entrada simulada dentro de tu límite de riesgo y observa cómo se resuelve en vivo en el panel de abajo.",
       
      },
      co: {
        heroTitleHtml: "Comienza tu <span class=\"acc\">viaje</span>", heroSub: "Elige un paquete y crea una cuenta",
        waitlistH: "Las plazas de lanzamiento están completas",
        waitlistP: "Todas las plazas de este lote de lanzamiento están reservadas. Déjanos tu correo y te invitaremos en cuanto se libere una plaza.",
        waitlistBtn: "Unirse a la lista de espera", waitlistDone: "Estás en la lista — te avisaremos por correo cuando se libere una plaza.",
        stepPkg: "Selección de paquete", stepSignup: "Registro", stepPayment: "Pago",
        capitalSelection: "Selección de capital", continueBtn: "Continuar",
        createAccount: "Crea tu cuenta", confirmPassword: "Confirmar contraseña",
        pwNote: "Ahora no necesitas contraseña: recibirás un enlace de acceso seguro por e-mail justo después del pago.",
        agreeTermsHtml: "Tengo 18 años o más y acepto los <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">términos y condiciones</a> y la <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">política de privacidad</a>.",
        agreeRulesHtml: "Confirmo que he leído y entendido las <a href=\"rules\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">reglas del Challenge</a>.",
        agreeCoolingHtml: "Solicito acceso inmediato al software de simulación digital y entiendo que esto renuncia a mi derecho legal de desistimiento de 14 días en cuanto inicie sesión o envíe mi primer ticket (ver <a href=\"refund\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">Reembolsos y cancelación</a>).",
        back: "Atrás", completeSignup: "Completar registro",
        alreadyAccountHtml: "¿Ya tienes una cuenta? <a href=\"./\" class=\"lnk\">Iniciar sesión</a>",
        payment: "Pago", preparingGateway: "Preparando la pasarela de pago…",
        gatewayError: "No se pudo cargar la pasarela de pago.", openWhop: "Abrir pago en Whop",
        gatewayErrorRetry: "No se pudo cargar la pasarela de pago. Inténtalo de nuevo o paga directamente en Whop.",
        inAppNotice: "¿Pagas dentro de la app de Facebook o Instagram? Los pagos con tarjeta (3-D Secure) funcionan mejor en tu navegador habitual: toca ⋯ y elige «Abrir en el navegador».",
        payTakingLong: "Está tardando más de lo habitual…", payRetry: "Reintentar",
        fallbackCodeHint: "En la página de pago introduce el código {code} para obtener un {pct}% de descuento.",
        errJoinWaitlist: "No se pudo unir a la lista de espera.", errRateLimited: "Demasiados intentos desde esta red. Inténtalo de nuevo dentro de una hora.", errInvalidGatewayResponse: "La pasarela de pago devolvió una respuesta no válida.",
        backToSignup: "← Volver al registro",
        summary: "Resumen", package: "Paquete", capital: "Capital", oneTimeFee: "Pago único",
        recurLine: "Sin suscripción. Sin pagos recurrentes. Nunca te volveremos a cobrar a menos que compres otro Challenge.",
        featPhases: "2 fases de evaluación, 30 días cada una", featPartner: "Tiempo ilimitado como Fundly Partner en la Fase 3",
        featWithdraw: "Recompensas por rendimiento al alcanzar la Fase 3", featSports: "Todos los deportes",
        featResetPrefix: "Reinicio por solo", featResetSuffix: "si fallas",
        oneTimeNoSub: "Pago único • Sin suscripción",
        simDisclosure: "Este es un entorno simulado de análisis deportivo. No se realizan apuestas con dinero real a través de Fundly.",
        whatHappens: "Qué pasa después de pagar",
        whStep1: "Tu cuenta de Fundly se crea y los datos de acceso están listos al instante",
        whStep2: "Inicia sesión y envía tu primer ticket simulado en minutos",
        whStep3: "Supera la Fase 1 y la Fase 2, y luego conviértete en Fundly Partner",
        secureCheckout: "Pago seguro", instantAccess: "Acceso instantáneo a la cuenta", refundPolicy: "Política de reembolso",
        howMoneyWorks: "¿Cómo funciona el dinero?",
        moneyExplainer: "Nunca pones tu propio dinero en los pronósticos — solo pagas el acceso a la plataforma. Fundly ofrece una cuenta simulada para evaluación — los socios exitosos pueden optar a recompensas de rendimiento según nuestras reglas.",
        onProfitKeep: "Con un beneficio de $10,000 (en recompensas de máx. $4,000 cada una), te quedas con",
        errInvalidEmail: "Introduce una dirección de correo válida.", errPasswordLength: "La contraseña debe tener al menos 8 caracteres.",
        errPasswordMismatch: "Las contraseñas no coinciden.", errConsent: "Confirma los tres consentimientos para continuar.",
        creatingAccount: "Creando cuenta…",
        capSoldOut: "Las plazas de lanzamiento están completas — únete a la lista de espera abajo, o continúa si ya tienes una invitación.",
        capSpotsLeftOne: "Solo queda 1 plaza de lanzamiento en este lote.", capSpotsLeftMany: "Solo quedan {n} plazas de lanzamiento en este lote.",
        limitsNote: "Suelo estático general en las fases del Challenge (trailing en la Fase 3), más un límite de pérdida diaria del −4 % que se restablece a medianoche UTC.",
        chipOddsShort: "Cuotas 1.00–8.00", chipDaysShort: "30 días/fase", chipProfitSuffix: "recompensa por rendimiento",
        maxEntrySize: "Tamaño máx. de entrada", todaySuffix: "hoy.",
        totalDueToday: "Total a pagar hoy", yours: "para ti",
      },
      forms: {
        magicBtn: "Envíame un enlace de acceso (sin contraseña)", magicSent: "Revisa tu correo y toca el enlace: iniciarás sesión en este dispositivo. No necesitas contraseña.", loginTitle: "Iniciar sesión", loginSub: "Inicia sesión en tu cuenta", loginSubmit: "Iniciar sesión", noAccount: "¿Aún no tienes cuenta?", signUp: "Regístrate",
        regTitle: "Registro", regSub: "Crea una cuenta y empieza el Challenge", regSubmit: "Crear cuenta", haveAccount: "¿Ya tienes una cuenta?", logIn: "Iniciar sesión",
        loggingIn: "Iniciando sesión…", creating: "Creando cuenta…", badLogin: "Correo electrónico o contraseña incorrectos.", loginFailed: "No se pudo iniciar sesión.",
        loginLinkSent: "Te hemos enviado un enlace de acceso a tu correo.", forgotNeedEmail: "Primero escribe tu correo arriba y luego pulsa de nuevo «¿Olvidaste tu contraseña?».",
        forgotDemo: "El restablecimiento de contraseña no está disponible en modo demo.", forgotError: "No se pudo enviar el correo de restablecimiento. Inténtalo de nuevo.",
        forgotSent: "Si ese correo tiene una cuenta, le hemos enviado un enlace para restablecer la contraseña.", mfaTitle: "Código de verificación", mfaSub: "La autenticación en dos pasos está activada en esta cuenta",
        mfaPrompt: "Introduce el código de 6 dígitos de tu aplicación de autenticación.", mfaLabel: "Código de autenticación", mfaVerify: "Verificar", mfaVerifying: "Verificando…",
        mfaBad: "Código incorrecto. Inténtalo de nuevo.", contactSent: "Mensaje enviado: te responderemos por correo.", contactUnavailable: "El soporte no está disponible temporalmente: escríbenos directamente por correo.",
        contactFailed: "No se pudo enviar el mensaje.", discountFailed: "No se pudo enviar el código.", previewFailed: "No se pudo crear la cuenta.", previewExisting: "Este correo ya tiene una cuenta: te hemos enviado un enlace de acceso, revisa tu bandeja de entrada.",
        showPassword: "Mostrar contraseña", hidePassword: "Ocultar contraseña", errRate: "Demasiados intentos. Espera un momento e inténtalo de nuevo.", errSamePassword: "La nueva contraseña debe ser distinta de la actual.",
        errWeakPassword: "La contraseña debe tener al menos 8 caracteres.", errNetwork: "No pudimos conectar con el servidor. Revisa tu conexión a internet e inténtalo de nuevo en un momento.", signInFirst: "Primero inicia sesión.",
        wdTitle: "Nueva solicitud de retiro", wdNotice: "Los retiros solo están disponibles en una cuenta Partner. Completa antes la fase 1 y la fase 2.", wdAmount: "Importe a retirar ($)",
        wdMeta: "Mín. 10 $ · Máx. 4 000 $ por solicitud", wdMethod: "Método de pago", wdChoose: "Elige un método", wdBank: "Transferencia bancaria", wdCrypto: "Cripto",
        wdSubmit: "Enviar para aprobación", wdMin: "El retiro mínimo es de 10 $.", wdMax: "El retiro máximo por solicitud es de 4 000 $.", wdPick: "Elige un método de pago.",
        wdSubmitted: "Tu solicitud de retiro se envió para aprobación.", wdFailed: "No se pudo enviar la solicitud.", wdLocked: "Los retiros se desbloquean con una cuenta Partner tras completar ambas fases.",
        supTitle: "Contactar con soporte", supMessage: "Mensaje", supPh: "¿Cómo podemos ayudarte?", supSend: "Enviar mensaje", setTitle: "Ajustes de la cuenta",
        newPassword: "Nueva contraseña", changePassword: "Cambiar contraseña", passChanged: "Contraseña cambiada.", passFailed: "No se pudo cambiar la contraseña.",
        payoutLabel: "Método de pago preferido", payoutPh: "p. ej. PayPal, transferencia bancaria, monedero cripto", save: "Guardar", saved: "Guardado", failed: "Error",
        payoutMeta: "Rellena de antemano tus solicitudes de retiro; la cuenta de pago real se verifica mediante Whop KYC.", mfaHeading: "Autenticación en dos pasos",
        mfaChecking: "Comprobando el estado…", mfaEnabled: "La autenticación en dos pasos está activada", mfaDisable: "Desactivar", mfaDisableAal: "Cierra sesión y vuelve a entrar (con tu código 2FA) antes de desactivarla.",
        mfaDisableFail: "No se pudo desactivar la autenticación en dos pasos.", mfaEnable: "Activar la autenticación en dos pasos", mfaScan: "Escanea este código QR con tu aplicación de autenticación y luego introduce el código de 6 dígitos.",
        mfaQrAlt: "Código QR TOTP", mfaVerifyEnable: "Verificar y activar", mfaInvalid: "Código no válido.", mfaNa1: "La autenticación en dos pasos aún no está disponible en esta cuenta.",
        mfaNa2: "La autenticación en dos pasos aún no está disponible.", nickLabel: "Apodo en la clasificación", nickPh: "Jugador #xxxx (anónimo)",
        supIntro: "¿Dudas sobre un pago, tu cuenta o una regla? Te responderemos por correo, o <a href=\"https://t.me/+420608187811\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent);font-weight:600\">escríbenos por Telegram</a> para una respuesta más rápida.", wdCondsLocked: "Los retiros se desbloquean con una cuenta Partner. En la fase 3 primero creas un colchón de beneficio único del +5 % del capital; antes de cada pago necesitas 5 apuestas ganadoras con un beneficio neto de al menos el +0,5 % del capital (el contador se reinicia tras cada pago). Los pagos se abren cada 14 días. El pago es el 80 % de tu beneficio, máx. 4 000 $.",
        wdCondBuffer: "Colchón de beneficio (único, +{pct} % del capital)", wdDone: "Hecho",
        wdCondQual: "Tickets cualificantes (se reinician con cada pago)", wdCondCool: "Espera entre pagos (14 días)",
        wdOpenNow: "Abierto", wdOpens: "Se abre el {date}",
        wdCondPayout: "Pago", wdCondPayoutVal: "80 % del resultado simulado · máx. 4 000 $",
        alreadyActive: "Ya tienes un Challenge activo con este correo. Termínalo, espera a que se cierre o reinícialo antes de empezar uno nuevo.",
      },
    },

    pl: {
      nav: {
        howItWorks: "Jak to działa", packages: "Pakiety", whyFundly: "Dlaczego Fundly", faq: "FAQ", contact: "Kontakt",
        preview: "Podgląd", login: "Zaloguj się", startChallenge: "Rozpocznij Challenge",
      },
      hero: {
        titleDim: "Zdobądź symulowany kapitał", titleRest: "do swojej analityki sportowej.",
        sub: "Przetestuj swoje umiejętności analityczne w symulowanym środowisku — typujesz symulowanym kapitałem, nie własnymi pieniędzmi. Ukończ naszą dwuetapową ocenę, zostań partnerem B2B i otrzymaj do <strong>80%</strong> nagrody za swoje wyniki.",
        start: "Rozpocznij Challenge", howItWorks: "Jak to działa",
      },
      stats: { phases: "Etapy oceny", maxCapital: "Maks. kapitał", daysPerPhase: "Dni na etap", split: "Nagroda za wyniki" },
      how: {
        fan1: "Challenge", fan2: "Weryfikacja", fan3: "Nagrody",
        s1h: "Ocena (faza testowa)",
        s1p: "Wykup dostęp do naszego oprogramowania symulacyjnego i wykaż swoją strategię zarządzania ryzykiem w oknie 30 dni, od $2 000 do $100 000 symulowanego kapitału.",
        s2h: "Weryfikacja (kontrola ryzyka)",
        s2p: "Potwierdź swoją konsekwencję i dyscyplinę przy niższym celu zysku w symulowanym środowisku. Zasady znasz z góry i nigdy się nie zmieniają.",
        s3h: "Status partnera i nagrody za wyniki",
        s3p: "Podpisz umowę niezależnego kontrahenta (B2B), dostarczaj swoje dane symulacyjne i otrzymuj do 80% nagrody za wyniki na podstawie ważnych faktur, tak długo, jak chcesz.",
      },
      packages: {
        heading: "Wybierz swój kapitał", sub: "Od $2 000 do $100 000. Im większy symulowany kapitał, tym większy potencjał nagrody za wyniki.",
        accountSize: "Wielkość konta",
        phase1Tag: "Etap 1", phase1Name: "Fundly Challenge",
        phase2Tag: "Etap 2", phase2Name: "Weryfikacja",
        phase3Tag: "Konto partnera", phase3Name: "Fundly Partner",
        profitTarget: "Cel zysku", maxLossStatic: "Maks. strata (statyczna)", maxLossTrailing: "Maks. strata (kroczącą)",
        maxDailyLoss: "Maks. strata dzienna", timeLimit: "Limit czasu", days30: "30 dni", unlimited: "Bez limitu",
        qualifyingEntries: "Kwalifikujące zlecenia", yourShare: "Twój udział", permissibleOdds: "Dozwolony zakres kursów", oddsRange: "1.00 do 8.00",
        pkgSuffix: "pakiet", simCapital: "symulowanego kapitału do Twojej dyspozycji", mostPopular: "Najpopularniejszy",
        f1: "2 etapy oceny", f2: "80% nagrody za wyniki", f3: "Maks. wielkość wejścia", f4: "Nieograniczony czas w fazie partnera", f5: "Dzienny limit straty −4% kapitału",
        oneTime: "jednorazowo", buy: "Kup Challenge",
        note: "Opłata jednorazowa · 30 dni na etap · bez subskrypcji",
        promoTag: "-{pct}% z kodem {code}",
      },
      dashPreview: {
        heading: "Twój panel, zbudowany dla przejrzystości", sub: "Saldo w czasie rzeczywistym, aktywne zlecenia i statystyki wyników — wszystko w jednym miejscu, bez arkuszy kalkulacyjnych.",
        overview: "Przegląd", liveEntries: "Aktywne zlecenia", performance: "Wyniki",
        previewCta: "Wypróbuj sam — Podgląd →",
      },
      why: {
        heading: "Dlaczego Fundly?", sub: "Do $100 000 symulowanego kapitału, uczciwe zasady i terminowe wypłaty dla kontrahentów.",
        h1: "Każdy sport. Jedno konto.", p1: "Piłka nożna, hokej, tenis i esport. Współczynniki symulacji od 1.00 do 8.00 w dowolnym sporcie, który znasz najlepiej.",
        h2: "Uczciwe i jasne zasady", p2: "Znasz cele, drawdown i limity przed zapłatą. Jasny dzienny limit straty −4%, bez drobnego druku.",
        h3: "Podgląd w czasie rzeczywistym", p3: "Śledź postępy w wyzwaniu, limity i nagrody w jednym miejscu, bez arkuszy kalkulacyjnych i zgadywania.",
        h4: "Szybkie wsparcie i nagrody", p4: "Wsparcie odpowiada w ciągu godzin, a zatwierdzone nagrody dla kontrahentów są wypłacane w ciągu 7 dni.",
        bigLbl: "symulowanego kapitału do — Ty wnosisz osąd, my platformę",
        splitLbl: "nagrody za wyniki, ustalone na zawsze", speedLbl: "zatwierdzenia nagrody",
      },
      comparison: {
        heading: "Ucz się na symulowanym kapitale", sub: "To symulacja — analizujesz prawdziwe dane sportowe, ale w typach nigdy nie używasz własnych pieniędzy.",
        tagA: "Ryzykowanie własnego kapitału", entityA: "Na własną rękę", subA: "Prawdziwe pieniądze · prawdziwe ryzyko",
        tagB: "Sposób Fundly", entityB: "Fundly", subB: "Symulowany kapitał · bez własnego kapitału",
        r1a: "Twoje własne pieniądze", r1pill: "Kapitał osobisty", r1b: "Do <b>$100 000</b> symulowanego kapitału",
        r2a: "Nieograniczone ryzyko", r2pill: "Ryzyko", r2b: "Tylko <b>opłata jednorazowa</b>, nic więcej",
        r3a: "Ograniczony kapitał", r3pill: "Potencjał", r3b: "<b>80%</b> nagrody za wyniki",
        r4a: "Tilt i zgadywanie", r4pill: "Dyscyplina", r4b: "Jasne etapy i zasady",
        r5a: "Sam", r5pill: "Wsparcie", r5b: "Społeczność i wsparcie",
      },
      discount: {
        title: "Zdobądź 30% zniżki", sub: "Podaj swój e-mail, a od razu wyślemy Ci kod.", cta: "Wyślij mi kod", success: "Kod wysłany — sprawdź swoją skrzynkę.", off: "ZNIŻKI", consent: "Prosząc o kod, zgadzasz się na kilka e-maili z ofertami od Fundly. Możesz wypisać się w każdej chwili.",
      },
      preview: {
        title: "Zajrzyj do panelu", sub: "Załóż darmowe konto — bez płatności, bez pakietu. Po prostu się rozejrzyj.", cta: "Utwórz konto podglądu", legal: "Kontynuując, akceptujesz nasze <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">warunki</a> i <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">politykę prywatności</a>.", exists: "Konto z tym adresem e-mail już istnieje — zaloguj się.",
      },
      vsl: { heading: "Zobacz, jak działa Fundly", sub: "Wszystko, co najważniejsze, w jednym krótkim filmie — od wyzwania po nagrodę do 80% Twojego wyniku." },
      faq: {
        heading: "Najczęściej zadawane pytania",
        q1: "Czy Fundly Games to bukmacher lub platforma hazardowa?",
        a1: "Nie. Fundly Games to wyłącznie edukacyjna i analityczna platforma symulacyjna. Nie przyjmujemy zakładów ani wpłat na hazard. Wszystkie konta działają wyłącznie w w 100% symulowanym środowisku, wykorzystując wirtualne kredyty bez realnej wartości.",
        q2: "Jak działa Challenge?",
        a2: "Challenge ma dwa etapy. W pierwszym musisz osiągnąć cel zysku 10% kapitału, w drugim 5%, oba w ciągu 30 dni, przestrzegając statycznego limitu maks. straty 10% kapitału i dziennego limitu straty 4% kapitału. W każdym etapie potrzebujesz też co najmniej 5 zwycięskich zleceń symulacyjnych z zyskiem netto co najmniej 0,5% kapitału. Po zaliczeniu obu etapów przechodzisz do konta Fundly Partner (etap 3) bez limitu czasu i z kroczącym limitem maks. straty 10% od najwyższego salda.",
        q3: "Jakie są zasady zleceń symulacyjnych?",
        a3: "Możesz składać zlecenia symulacyjne na wszystkie sporty z dozwolonym zakresem kursów od 1.00 do 8.00. Maksymalne symulowane ryzyko na zlecenie to 1,5% kapitału konta, a w każdym etapie potrzebujesz co najmniej 5 zwycięskich zleceń z zyskiem netto co najmniej 0,5% kapitału, więc wynik nigdy nie zależy od jednego zlecenia.",
        q4: "Jak wypłacane są nagrody za wyniki?",
        a4: "Skuteczni analitycy w etapie 3 działają jako niezależni kontrahenci B2B. Na podstawie zweryfikowanych danych o wynikach i zasad wyzwania — bufor zysku +5% kapitału i 5 kwalifikujących zleceń, do $4 000 na wniosek — kontrahenci składają faktury do Fundly s.r.o., które są rozliczane przelewem bankowym, aktywami kryptograficznymi lub portfelami elektronicznymi w ciągu 7 dni od zatwierdzenia.",
        q5: "Co jeśli nie zaliczę Challenge?",
        a5: "Tracisz tylko jednorazową opłatę za ocenę, nic więcej. Możesz kupić nowy Challenge w dowolnym momencie i spróbować ponownie — lub zacząć taniej: opłata za reset to tylko 40% ceny pakietu.",
      },
      cta: {
        heading: "Gotowy, by przetestować swoją analitykę?", sub: "Przetestuj swoje umiejętności analityczne. Bez własnego kapitału, tylko Twoje umiejętności.",
        start: "Rozpocznij Challenge", from: "Od $49", oneTime: "Opłata jednorazowa", support: "Wsparcie 24/7",
      },
      contact: {
        heading: "Skontaktuj się", sub: "Pytania o pakiet, nagrodę lub Twoje konto? Napisz do nas.",
        email: "E-mail", subject: "Temat", subjectPh: "Czego to dotyczy?", message: "Wiadomość", messagePh: "Jak możemy pomóc?", send: "Wyślij wiadomość",
      },
      footer: {
        tagline: "Profesjonalna platforma oceny dla analityków sportowych. Do $100 000 symulowanego kapitału i 80% nagrody za wyniki.",
        packages: "Pakiety", information: "Informacje", support: "Wsparcie",
        contactUs: "Skontaktuj się", telegram: "Czat na Telegramie", status: "Status usługi",
        legal: "Zastrzeżenie prawne: Fundly.games jest prowadzone przez Fundly s.r.o. (Čenětická 2413/1a, 149 00 Praha 4, Czechy, IČO 30237246). Fundly Games nie jest bukmacherem, operatorem hazardowym ani instytucją finansową. Wszystkie usługi, wyzwania oceniające i metryki na tej platformie służą wyłącznie celom edukacyjnym i symulacji analitycznej, wykorzystując wirtualne kredyty bez wartości pieniężnej. Opłaty za Challenge pokrywają licencjonowanie oprogramowania, ocenę danych i dostęp do platformy analitycznej.",
        rights: "© 2026 Fundly. Wszelkie prawa zastrzeżone.",
        privacy: "Prywatność", terms: "Warunki", rules: "Zasady", disclaimer: "Zastrzeżenie", refund: "Zwrot", aml: "Polityka AML", restrictedCountries: "Kraje objęte ograniczeniami",
      },
      auth: {
        login: "Zaloguj się", loginSub: "Zaloguj się do swojego konta", email: "E-mail", password: "Hasło",
        forgot: "Zapomniałeś hasła?", noAccount: "Nie masz jeszcze konta?", signUp: "Zarejestruj się",
      },
      shared: { companyLine: "Prowadzone przez Fundly s.r.o. · IČO 30237246, Praga, Czechy" },
      gs: {
        backToHome: "Powrót do strony głównej",
        previewCtaText: "Zajrzyj do środka za darmo", previewCtaBtn: "Wejdź →",
        accountSize: "Wielkość konta",
        bannerHtml: "<b>90 osób</b> zarezerwowało miejsce w tym tygodniu — pierwszych 20 kupujących ma priorytetową weryfikację KYC",
        heroH: "Pierwsza sportowa prop firma. Udowodnij dyscyplinę analityczną, zdobądź realną nagrodę za wyniki.",
        heroSub: "Fundly to platforma oceniająca dla analityków sportowych — sprawdź swoją strategię zarządzania ryzykiem w symulowanym środowisku, zostań płatnym partnerem B2B i otrzymuj nagrody w 7 dni, 80% udziału. Żadnych zakładów za własne pieniądze — liczy się tylko Twoja dyscyplina.",
        offerTag: "Ograniczona oferta startowa", saveLine: "Opłata jednorazowa · bez subskrypcji", cta: "Zdobądź swój kapitał →",
        f2: "Nieograniczony czas jako Fundly Partner", f3: "Reset za 40%, jeśli Ci się nie uda", f4: "Eksport danych i pełna historia zleceń",
        badgeSecure: "Bezpieczna płatność", badgeInstant: "Natychmiastowy dostęp", badgeSupport: "Wsparcie 24/7",
        compareUs: "Fundly", compareThem: "Inni",
        compareSplit: "Nagroda za wyniki", compareSplitThem: "do 90%*",
        compareSpeed: "Szybkość nagrody", compareSpeedUs: "7 dni", compareSpeedThem: "dni–tygodnie",
        compareReset: "Opłata za reset", compareResetUs: "40%", compareResetThem: "40–60%",
        mathHeading: "Matematyka jest prosta.", mathLabel: "Przy symulowanym zysku $10 000",
        youKeep: "Ty zachowujesz", weKeep: "My zachowujemy",
        mathNote: "Ten stały podział 80/20 plus jednorazowa opłata za ocenę to cały biznes — to ten sam podział od Twojego pierwszego dolara do dziesięciotysięcznego.",
        stepsHeading: "Kup to teraz. Zacznij w kilka minut.",
        step1Name: "Zapłać", step1Desc: "Opłata jednorazowa. Bez subskrypcji, bez miesięcznych opłat.",
        step2Name: "Otrzymaj dostęp", step2Desc: "Twoje konto jest skonfigurowane, a dane logowania do symulacji zostaną Ci wysłane.",
        step3Name: "Graj", step3Desc: "Zaloguj się i złóż swoje pierwsze symulowane zlecenie w kilka minut.",
        previewHeading: "Twój panel, zbudowany dla przejrzystości.",
        previewSub: "Saldo w czasie rzeczywistym, aktywne zlecenia i statystyki wyników — to właśnie realnie otrzymujesz.",
        claimNow: "Odbierz teraz",
        phaseTargets: "Cele fazy", limits: "Limity",
        chipOdds: "Kursy 1,00–8,00, wszystkie sporty", chipDays: "30 dni na fazę",
        chipSplitSuffix: "nagrody za wyniki", chipRewards: "Wypłaty w 7 dni",
        previewExplain: "Każdy sport, jedno konto — piłka nożna, hokej, tenis, esport i więcej, z symulacyjnymi kursami od 1.00 do 8.00. Wybierz mecz, złóż symulowany tiket w ramach swojego limitu ryzyka i śledź jego rozliczenie na żywo w panelu poniżej.",
       
      },
      co: {
        heroTitleHtml: "Rozpocznij swoją <span class=\"acc\">podróż</span>", heroSub: "Wybierz pakiet i załóż konto",
        waitlistH: "Miejsca startowe są zajęte",
        waitlistP: "Wszystkie miejsca w tej puli startowej zostały zajęte. Zostaw nam swój e-mail, a zaprosimy Cię, gdy tylko zwolni się miejsce.",
        waitlistBtn: "Dołącz do listy oczekujących", waitlistDone: "Jesteś na liście — napiszemy do Ciebie, gdy tylko zwolni się miejsce.",
        stepPkg: "Wybór pakietu", stepSignup: "Rejestracja", stepPayment: "Płatność",
        capitalSelection: "Wybór kapitału", continueBtn: "Dalej",
        createAccount: "Załóż swoje konto", confirmPassword: "Potwierdź hasło",
        pwNote: "Nie potrzebujesz teraz hasła — zaraz po płatności otrzymasz bezpieczny link logowania e-mailem.",
        agreeTermsHtml: "Mam ukończone 18 lat i zgadzam się z <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">regulaminem</a> i <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">polityką prywatności</a>.",
        agreeRulesHtml: "Potwierdzam, że przeczytałem/am i rozumiem <a href=\"rules\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">zasady Challenge</a>.",
        agreeCoolingHtml: "Wnioskuję o natychmiastowy dostęp do cyfrowego oprogramowania symulacyjnego i rozumiem, że zrzekam się tym samym ustawowego 14-dniowego prawa do odstąpienia od umowy z chwilą zalogowania się lub złożenia pierwszego zlecenia (zobacz <a href=\"refund\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">Zwroty i anulowanie</a>).",
        back: "Wstecz", completeSignup: "Zakończ rejestrację",
        alreadyAccountHtml: "Masz już konto? <a href=\"./\" class=\"lnk\">Zaloguj się</a>",
        payment: "Płatność", preparingGateway: "Przygotowywanie bramki płatności…",
        gatewayError: "Nie udało się załadować bramki płatności.", openWhop: "Otwórz płatność na Whop",
        gatewayErrorRetry: "Nie udało się załadować bramki płatności. Spróbuj ponownie lub zapłać bezpośrednio na Whop.",
        inAppNotice: "Płacisz w aplikacji Facebook lub Instagram? Płatności kartą (3-D Secure) działają najlepiej w zwykłej przeglądarce: kliknij ⋯ i wybierz „Otwórz w przeglądarce”.",
        payTakingLong: "To trwa dłużej niż zwykle…", payRetry: "Spróbuj ponownie",
        fallbackCodeHint: "Na stronie płatności wpisz kod {code}, aby otrzymać {pct}% zniżki.",
        errJoinWaitlist: "Nie udało się dołączyć do listy oczekujących.", errRateLimited: "Zbyt wiele prób z tej sieci. Spróbuj ponownie za godzinę.", errInvalidGatewayResponse: "Bramka płatności zwróciła nieprawidłową odpowiedź.",
        backToSignup: "← Powrót do rejestracji",
        summary: "Podsumowanie", package: "Pakiet", capital: "Kapitał", oneTimeFee: "Opłata jednorazowa",
        recurLine: "Bez subskrypcji. Bez opłat cyklicznych. Nigdy więcej nie pobierzemy opłaty, chyba że kupisz kolejny Challenge.",
        featPhases: "2 etapy oceny, po 30 dni każdy", featPartner: "Nieograniczony czas jako Fundly Partner w Etapie 3",
        featWithdraw: "Nagrody za wyniki po osiągnięciu Etapu 3", featSports: "Wszystkie sporty",
        featResetPrefix: "Reset za jedyne", featResetSuffix: "jeśli Ci się nie uda",
        oneTimeNoSub: "Płatność jednorazowa • Bez subskrypcji",
        simDisclosure: "To jest symulowane środowisko analityki sportowej. Przez Fundly nie są zawierane żadne zakłady na prawdziwe pieniądze.",
        whatHappens: "Co się dzieje po zapłacie",
        whStep1: "Twoje konto Fundly jest tworzone, a dane logowania są gotowe natychmiast",
        whStep2: "Zaloguj się i złóż swoje pierwsze symulowane zlecenie w kilka minut",
        whStep3: "Ukończ Etap 1 i Etap 2, a następnie zostań Fundly Partner",
        secureCheckout: "Bezpieczna płatność", instantAccess: "Natychmiastowy dostęp do konta", refundPolicy: "Polityka zwrotów",
        howMoneyWorks: "Jak działają pieniądze?",
        moneyExplainer: "Nigdy nie stawiasz własnych pieniędzy na typy — płacisz tylko za dostęp do platformy. Fundly zapewnia symulowane konto do oceny — skuteczni partnerzy mogą kwalifikować się do nagród za wyniki zgodnie z naszymi zasadami.",
        onProfitKeep: "Przy zysku $10 000 (wypłacane po maks. $4 000) zachowujesz",
        errInvalidEmail: "Podaj prawidłowy adres e-mail.", errPasswordLength: "Hasło musi mieć co najmniej 8 znaków.",
        errPasswordMismatch: "Hasła nie są zgodne.", errConsent: "Potwierdź wszystkie trzy zgody, aby kontynuować.",
        creatingAccount: "Tworzenie konta…",
        capSoldOut: "Miejsca startowe zostały wyczerpane — zapisz się na listę oczekujących poniżej lub kontynuuj, jeśli masz już zaproszenie.",
        capSpotsLeftOne: "Pozostało tylko 1 miejsce startowe w tej puli.", capSpotsLeftMany: "Pozostało tylko {n} miejsc startowych w tej puli.",
        limitsNote: "Statyczny ogólny próg w fazach Challenge (trailing w Fazie 3), plus dzienny limit straty −4%, resetowany o północy UTC.",
        chipOddsShort: "Kursy 1,00–8,00", chipDaysShort: "30 dni/fazę", chipProfitSuffix: "nagrody za wyniki",
        maxEntrySize: "Maks. wielkość zlecenia", todaySuffix: "dzisiaj.",
        totalDueToday: "Razem do zapłaty dzisiaj", yours: "dla Ciebie",
      },
      forms: {
        magicBtn: "Wyślij link do logowania (bez hasła)", magicSent: "Sprawdź e-mail i kliknij link — zalogujesz się na tym urządzeniu. Hasło nie jest potrzebne.", loginTitle: "Zaloguj się", loginSub: "Zaloguj się na swoje konto", loginSubmit: "Zaloguj się", noAccount: "Nie masz jeszcze konta?", signUp: "Zarejestruj się",
        regTitle: "Rejestracja", regSub: "Załóż konto i rozpocznij Challenge", regSubmit: "Utwórz konto", haveAccount: "Masz już konto?", logIn: "Zaloguj się", loggingIn: "Logowanie…",
        creating: "Tworzenie konta…", badLogin: "Nieprawidłowy e-mail lub hasło.", loginFailed: "Logowanie nie powiodło się.", loginLinkSent: "Wysłaliśmy link do logowania na Twój e-mail.",
        forgotNeedEmail: "Najpierw wpisz swój e-mail powyżej, a potem ponownie kliknij „Nie pamiętasz hasła?”.", forgotDemo: "Reset hasła jest niedostępny w trybie demo.",
        forgotError: "Nie udało się wysłać e-maila z resetem hasła. Spróbuj ponownie.", forgotSent: "Jeśli ten e-mail ma konto, wysłaliśmy na niego link do resetu hasła.",
        mfaTitle: "Kod weryfikacyjny", mfaSub: "Na tym koncie włączono uwierzytelnianie dwuskładnikowe", mfaPrompt: "Wpisz 6-cyfrowy kod z aplikacji uwierzytelniającej.",
        mfaLabel: "Kod uwierzytelniający", mfaVerify: "Zweryfikuj", mfaVerifying: "Weryfikowanie…", mfaBad: "Nieprawidłowy kod. Spróbuj ponownie.", contactSent: "Wiadomość wysłana — odpowiemy e-mailem.",
        contactUnavailable: "Wsparcie jest chwilowo niedostępne — napisz do nas bezpośrednio e-mailem.", contactFailed: "Nie udało się wysłać wiadomości.", discountFailed: "Nie udało się wysłać kodu.",
        previewFailed: "Nie udało się utworzyć konta.", previewExisting: "Ten e-mail ma już konto — wysłaliśmy link do logowania, sprawdź skrzynkę.", showPassword: "Pokaż hasło",
        hidePassword: "Ukryj hasło", errRate: "Zbyt wiele prób. Odczekaj chwilę i spróbuj ponownie.", errSamePassword: "Nowe hasło musi różnić się od obecnego.",
        errWeakPassword: "Hasło musi mieć co najmniej 8 znaków.", errNetwork: "Nie udało się połączyć z serwerem. Sprawdź połączenie z internetem i spróbuj ponownie za chwilę.", signInFirst: "Najpierw się zaloguj.", wdTitle: "Nowa prośba o wypłatę",
        wdNotice: "Wypłaty są dostępne tylko na koncie Partner. Najpierw ukończ fazę 1 i fazę 2.", wdAmount: "Kwota do wypłaty ($)", wdMeta: "Min. 10 $ · Maks. 4 000 $ na jedną prośbę",
        wdMethod: "Metoda wypłaty", wdChoose: "Wybierz metodę", wdBank: "Przelew bankowy", wdCrypto: "Krypto", wdSubmit: "Wyślij do zatwierdzenia", wdMin: "Minimalna wypłata to 10 $.",
        wdMax: "Maksymalna wypłata na jedną prośbę to 4 000 $.", wdPick: "Wybierz metodę wypłaty.", wdSubmitted: "Twoja prośba o wypłatę została wysłana do zatwierdzenia.",
        wdFailed: "Nie udało się wysłać prośby.", wdLocked: "Wypłaty odblokowują się na koncie Partner po ukończeniu obu faz.", supTitle: "Skontaktuj się ze wsparciem",
        supMessage: "Wiadomość", supPh: "W czym możemy pomóc?", supSend: "Wyślij wiadomość", setTitle: "Ustawienia konta", newPassword: "Nowe hasło", changePassword: "Zmień hasło",
        passChanged: "Hasło zostało zmienione.", passFailed: "Nie udało się zmienić hasła.", payoutLabel: "Preferowana metoda wypłaty", payoutPh: "np. PayPal, przelew bankowy, portfel krypto",
        save: "Zapisz", saved: "Zapisano", failed: "Nie udało się", payoutMeta: "Wstępnie wypełnia Twoje prośby o wypłatę — rzeczywiste konto do wypłaty jest weryfikowane przez Whop KYC.",
        mfaHeading: "Uwierzytelnianie dwuskładnikowe", mfaChecking: "Sprawdzanie statusu…", mfaEnabled: "Uwierzytelnianie dwuskładnikowe jest włączone", mfaDisable: "Wyłącz",
        mfaDisableAal: "Przed wyłączeniem wyloguj się i zaloguj ponownie (z kodem 2FA).", mfaDisableFail: "Nie udało się wyłączyć uwierzytelniania dwuskładnikowego.",
        mfaEnable: "Włącz uwierzytelnianie dwuskładnikowe", mfaScan: "Zeskanuj ten kod QR w aplikacji uwierzytelniającej, a następnie wpisz 6-cyfrowy kod.", mfaQrAlt: "Kod QR TOTP",
        mfaVerifyEnable: "Zweryfikuj i włącz", mfaInvalid: "Nieprawidłowy kod.", mfaNa1: "Uwierzytelnianie dwuskładnikowe nie jest jeszcze dostępne na tym koncie.",
        mfaNa2: "Uwierzytelnianie dwuskładnikowe nie jest jeszcze dostępne.", nickLabel: "Pseudonim w rankingu", nickPh: "Gracz #xxxx (anonimowy)",
        supIntro: "Pytanie o wypłatę, konto lub regułę? Odpowiemy e-mailem — albo <a href=\"https://t.me/+420608187811\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent);font-weight:600\">napisz do nas na Telegramie</a>, aby uzyskać szybszą odpowiedź.", wdCondsLocked: "Wypłaty odblokowują się na koncie Partner. W fazie 3 najpierw budujesz jednorazowy bufor zysku w wysokości +5 % kapitału; przed każdą wypłatą potrzebujesz 5 wygranych kuponów z zyskiem netto co najmniej +0,5 % kapitału (licznik zeruje się po każdej wypłacie). Wypłaty otwierają się co 14 dni. Wypłata to 80 % Twojego zysku, maks. 4 000 $.",
        wdCondBuffer: "Bufor zysku (jednorazowy, +{pct} % kapitału)", wdDone: "Gotowe",
        wdCondQual: "Kwalifikujące kupony (zerowane po każdej wypłacie)", wdCondCool: "Odstęp między wypłatami (14 dni)",
        wdOpenNow: "Otwarte", wdOpens: "Otwiera się {date}",
        wdCondPayout: "Wypłata", wdCondPayoutVal: "80 % symulowanego wyniku · maks. 4 000 $",
        alreadyActive: "Na ten e-mail masz już aktywny Challenge. Zakończ go, poczekaj na jego zamknięcie lub zresetuj, zanim zaczniesz nowy.",
      },
    },

    sk: {
      nav: {
        howItWorks: "Ako to funguje", packages: "Balíčky", whyFundly: "Prečo Fundly", faq: "FAQ", contact: "Kontakt",
        preview: "Náhľad", login: "Prihlásiť sa", startChallenge: "Spustiť Challenge",
      },
      hero: {
        titleDim: "Získajte simulovaný kapitál", titleRest: "pre vašu športovú analytiku.",
        sub: "Otestujte svoje analytické schopnosti v simulovanom prostredí — tipujete so simulovaným kapitálom, nie s vlastnými peniazmi. Absolvujte naše dvojfázové hodnotenie, staňte sa B2B partnerom a získajte až <strong>80%</strong> odmenu za svoj výkon.",
        start: "Spustiť Challenge", howItWorks: "Ako to funguje",
      },
      stats: { phases: "Hodnotiace fázy", maxCapital: "Max. kapitál", daysPerPhase: "Dní na fázu", split: "Výkonnostná odmena" },
      how: {
        fan1: "Challenge", fan2: "Verifikácia", fan3: "Odmeny",
        s1h: "Hodnotenie (testovacia fáza)",
        s1p: "Zakúpte si prístup k našej analytickej simulačnej platforme a preukážte svoju stratégiu riadenia rizika v 30-dňovom okne, od $2 000 do $100 000 simulovaného kapitálu.",
        s2h: "Verifikácia (kontrola rizika)",
        s2p: "Potvrďte svoju konzistenciu a disciplínu pri nižšom cieľovom zisku v simulovanom prostredí. Pravidlá poznáte vopred a nikdy sa nemenia.",
        s3h: "Status partnera a výkonnostné odmeny",
        s3p: "Podpíšte zmluvu nezávislého dodávateľa (B2B), poskytujte svoje simulačné dáta a získavajte až 80% výkonnostné odmeny na základe platných faktúr, ako dlho budete chcieť.",
      },
      packages: {
        heading: "Vyberte si kapitál", sub: "Od $2 000 do $100 000. Čím väčší simulovaný kapitál, tým vyšší potenciál výkonnostnej odmeny.",
        accountSize: "Veľkosť účtu",
        phase1Tag: "Fáza 1", phase1Name: "Fundly Challenge",
        phase2Tag: "Fáza 2", phase2Name: "Verifikácia",
        phase3Tag: "Partnerský účet", phase3Name: "Fundly Partner",
        profitTarget: "Cieľový zisk", maxLossStatic: "Max. strata (statická)", maxLossTrailing: "Max. strata (klesajúca)",
        maxDailyLoss: "Max. denná strata", timeLimit: "Časový limit", days30: "30 dní", unlimited: "Bez limitu",
        qualifyingEntries: "Kvalifikačné tipy", yourShare: "Váš podiel", permissibleOdds: "Povolený kurzový rozsah", oddsRange: "1.00 až 8.00",
        pkgSuffix: "balíček", simCapital: "simulovaného kapitálu k dispozícii", mostPopular: "Najobľúbenejší",
        f1: "2 hodnotiace fázy", f2: "80% výkonnostná odmena", f3: "Max. veľkosť tipu", f4: "Neobmedzený čas vo fáze partnera", f5: "Denný limit straty −4% kapitálu",
        oneTime: "jednorazovo", buy: "Kúpiť Challenge",
        note: "Jednorazový poplatok · 30 dní na fázu · žiadne predplatné",
        promoTag: "-{pct}% s kódom {code}",
      },
      dashPreview: {
        heading: "Váš dashboard, postavený pre prehľadnosť", sub: "Zostatok v reálnom čase, živé tipy a výkonnostné štatistiky — všetko na jednom mieste, žiadne tabuľky.",
        overview: "Prehľad", liveEntries: "Živé tipy", performance: "Výkon",
        previewCta: "Vyskúšaj si to sám — Náhľad →",
      },
      why: {
        heading: "Prečo Fundly?", sub: "Až $100 000 simulovaného kapitálu, fair pravidlá a včasné odmeny pre dodávateľov.",
        h1: "Každý šport. Jeden účet.", p1: "Futbal, hokej, tenis aj esporty. Simulačné kurzy od 1.00 do 8.00 na akomkoľvek športe, ktorému rozumiete najlepšie.",
        h2: "Fair a jasné pravidlá", p2: "Ciele, drawdown aj limity poznáte ešte pred zaplatením. Jasný −4% denný limit straty, žiadne drobné písmo.",
        h3: "Prehľad v reálnom čase", p3: "Sledujte postup vo výzve, limity aj odmeny na jednom mieste, bez tabuliek a odhadovania.",
        h4: "Rýchla podpora a odmeny", p4: "Podpora odpovedá do hodín a schválené odmeny pre dodávateľov sú odoslané do 7 dní.",
        bigLbl: "simulovaného kapitálu až — vy prinášate úsudok, my platformu",
        splitLbl: "výkonnostná odmena, napevno navždy", speedLbl: "schválenie odmeny",
      },
      comparison: {
        heading: "Učte sa na simulovanom kapitáli", sub: "Je to simulácia — analyzujete reálne športové dáta, ale do tipov nevkladáte vlastné peniaze.",
        tagA: "Riskujete vlastný kapitál", entityA: "Na vlastnú päsť", subA: "Skutočné peniaze · skutočné riziko",
        tagB: "Cesta Fundly", entityB: "Fundly", subB: "Simulovaný kapitál · bez vlastného bankrollu",
        r1a: "Vaše vlastné peniaze", r1pill: "Vlastný kapitál", r1b: "Až <b>$100 000</b> simulovaného kapitálu",
        r2a: "Neobmedzené riziko", r2pill: "Riziko", r2b: "Len <b>jednorazový poplatok</b>, nič viac",
        r3a: "Obmedzený kapitál", r3pill: "Potenciál", r3b: "<b>80%</b> výkonnostná odmena",
        r4a: "Tilt a odhady", r4pill: "Disciplína", r4b: "Jasné fázy a pravidlá",
        r5a: "Sami", r5pill: "Podpora", r5b: "Komunita a podpora",
      },
      discount: {
        title: "Získaj 30% zľavu", sub: "Zadaj svoj e-mail a hneď ti pošleme kód.", cta: "Poslať mi kód", success: "Kód odoslaný — skontroluj si schránku.", off: "ZĽAVA", consent: "Vyžiadaním kódu súhlasíš s niekoľkými e-mailmi s ponukami od Fundly. Odhlásiť sa môžeš kedykoľvek.",
      },
      preview: {
        title: "Pozri sa dovnútra", sub: "Vytvor si účet zadarmo — žiadna platba, žiadny balíček. Len sa pozri.", cta: "Vytvoriť účet na náhľad", legal: "Pokračovaním súhlasíš s <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">podmienkami</a> a <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">zásadami ochrany súkromia</a>.", exists: "Účet s týmto e-mailom už existuje — prihlás sa.",
      },
      vsl: { heading: "Pozri sa, ako Fundly funguje", sub: "Všetko podstatné v jednom krátkom videu — od výzvy až po odmenu až 80 % z výkonu." },
      faq: {
        heading: "Často kladené otázky",
        q1: "Je Fundly Games stávková kancelária alebo hazardná platforma?",
        a1: "Nie. Fundly Games je výhradne vzdelávacia a analytická simulačná platforma. Neprijímame stávky, vklady ani platby za hazardné hry. Všetky účty fungujú výhradne v 100% simulovanom prostredí s virtuálnymi kreditmi s nulovou reálnou hodnotou.",
        q2: "Ako funguje Challenge?",
        a2: "Challenge má dve fázy. V prvej musíte dosiahnuť cieľový zisk 10 % kapitálu, v druhej 5 %, obe do 30 dní pri dodržaní statického limitu max. straty 10 % kapitálu a denného limitu straty 4 % kapitálu. V každej fáze tiež potrebujete aspoň 5 víťazných simulačných tipov s čistým ziskom aspoň 0,5 % kapitálu. Po úspešnom zvládnutí oboch fáz prechádzate do fázy 3 — účtu Fundly Partner bez časového obmedzenia a s klesajúcim max. stratou 10 % z vášho najvyššieho zostatku.",
        q3: "Aké sú pravidlá pre simulačné tipy?",
        a3: "Simulačné tipy môžete zadávať na všetky športy s povoleným rozsahom kurzov 1.00 až 8.00. Maximálne simulované riziko na tip je 1,5 % kapitálu účtu a v každej fáze potrebujete aspoň 5 víťazných tipov s čistým ziskom aspoň 0,5 % kapitálu, takže výsledok nikdy nezávisí od jediného tipu.",
        q4: "Ako sa vyplácajú výkonnostné odmeny?",
        a4: "Úspešní analytici vo fáze 3 fungujú ako nezávislí B2B dodávatelia. Na základe overených výkonnostných dát a pravidiel výzvy — ziskový vankúš +5 % kapitálu a 5 kvalifikačných tipov, až $4 000 na žiadosť — dodávatelia podávajú faktúry spoločnosti Fundly s.r.o., ktoré sú vyrovnané bankovým prevodom, kryptoaktívami alebo elektronickými peňaženkami do 7 dní od schválenia.",
        q5: "Čo ak Challenge nesplním?",
        a5: "Prídete iba o jednorazový poplatok za hodnotenie, nič viac. Novú Challenge si môžete kúpiť kedykoľvek a skúsiť to znova — alebo reštartovať lacnejšie: poplatok za reset je len 40 % ceny balíčka.",
      },
      cta: {
        heading: "Pripravení otestovať svoju analytiku?", sub: "Otestujte svoje analytické schopnosti. Bez vlastného bankrollu, len vaše zručnosti.",
        start: "Spustiť Challenge", from: "Od $49", oneTime: "Jednorazový poplatok", support: "Podpora 24/7",
      },
      contact: {
        heading: "Ozvite sa nám", sub: "Otázka na balíček, odmenu alebo váš účet? Napíšte nám.",
        email: "E-mail", subject: "Predmet", subjectPh: "Čoho sa to týka?", message: "Správa", messagePh: "Ako vám môžeme pomôcť?", send: "Odoslať správu",
      },
      footer: {
        tagline: "Profesionálna hodnotiaca platforma pre športových analytikov. Až $100 000 simulovaného kapitálu a 80% výkonnostná odmena.",
        packages: "Balíčky", information: "Informácie", support: "Podpora",
        contactUs: "Kontaktujte nás", telegram: "Chat na Telegrame", status: "Stav služby",
        legal: "Právne upozornenie: Fundly.games prevádzkuje spoločnosť Fundly s.r.o. (Čenětická 2413/1a, 149 00 Praha 4, Česká republika, IČO 30237246). Fundly Games nie je stávková kancelária, hazardný prevádzkovateľ ani finančná inštitúcia. Všetky služby, hodnotiace výzvy a metriky na tejto platforme slúžia výhradne na vzdelávacie a analytické simulačné účely s využitím virtuálnych kreditov s nulovou peňažnou hodnotou. Poplatky za výzvu pokrývajú licencovanie softvéru, vyhodnotenie dát a prístup k analytickej platforme.",
        rights: "© 2026 Fundly. Všetky práva vyhradené.",
        privacy: "Súkromie", terms: "Podmienky", rules: "Pravidlá", disclaimer: "Upozornenie", refund: "Vrátenie peňazí", aml: "AML politika", restrictedCountries: "Obmedzené krajiny",
      },
      auth: {
        login: "Prihlásiť sa", loginSub: "Prihláste sa do svojho účtu", email: "E-mail", password: "Heslo",
        forgot: "Zabudnuté heslo?", noAccount: "Ešte nemáte účet?", signUp: "Zaregistrovať sa",
      },
      shared: { companyLine: "Prevádzkuje Fundly s.r.o. · IČO 30237246, Praha, Česká republika" },
      gs: {
        backToHome: "Späť na hlavnú stránku",
        previewCtaText: "Pozri sa dovnútra zadarmo", previewCtaBtn: "Vstúpiť →",
        accountSize: "Veľkosť účtu",
        bannerHtml: "<b>90 ľudí</b> si tento týždeň zabezpečilo miesto — prvých 20 kupujúcich má prioritnú KYC kontrolu",
        heroH: "Prvá športová prop firma. Preukáž analytickú disciplínu, získaj skutočnú odmenu za výkon.",
        heroSub: "Fundly je hodnotiaca platforma pre športových analytikov — over svoju stratégiu riadenia rizika v simulovanom prostredí, staň sa plateným B2B partnerom a získavaj skutočné výkonnostné odmeny (80 %) do 7 dní. Žiadne stávky s vlastnými peniazmi — len tvoja disciplína.",
        offerTag: "Obmedzená štartovacia ponuka", saveLine: "Jednorazový poplatok · žiadne predplatné", cta: "Získať svoj kapitál →",
        f2: "Neobmedzený čas ako Fundly Partner", f3: "Reset za 40 %, ak neuspejete", f4: "Export dát a kompletná história tipov",
        badgeSecure: "Bezpečná platba", badgeInstant: "Okamžitý prístup", badgeSupport: "Podpora 24/7",
        compareUs: "Fundly", compareThem: "Ostatní",
        compareSplit: "Výkonnostná odmena", compareSplitThem: "až 90 %*",
        compareSpeed: "Rýchlosť odmeny", compareSpeedUs: "7 dní", compareSpeedThem: "dni–týždne",
        compareReset: "Poplatok za reset", compareResetUs: "40 %", compareResetThem: "40–60 %",
        mathHeading: "Matematika je jednoduchá.", mathLabel: "Pri simulovanom zisku $10 000",
        youKeep: "Vy si necháte", weKeep: "My si necháme",
        mathNote: "Tento pevný split 80/20 plus jednorazový poplatok za hodnotenie je celý biznis — je to rovnaký split od vášho prvého dolára až po desaťtisíci.",
        stepsHeading: "Kúpte to teraz. Začnite za pár minút.",
        step1Name: "Zaplaťte", step1Desc: "Jednorazový poplatok. Žiadne predplatné, žiadny mesačný poplatok.",
        step2Name: "Získajte prihlásenie", step2Desc: "Váš účet je nastavený a prihlasovacie údaje do simulácie vám prídu.",
        step3Name: "Hrajte", step3Desc: "Prihláste sa a v priebehu pár minút zadajte svoj prvý simulovaný tip.",
        previewHeading: "Váš dashboard, postavený pre prehľadnosť.",
        previewSub: "Zostatok v reálnom čase, živé tipy a výkonnostné štatistiky — presne toto reálne dostanete.",
        claimNow: "Získať teraz",
        phaseTargets: "Ciele fázy", limits: "Limity",
        chipOdds: "Kurzy 1,00–8,00, všetky športy", chipDays: "30 dní na fázu",
        chipSplitSuffix: "výkonnostná odmena", chipRewards: "Odmeny do 7 dní",
        previewExplain: "Každý šport, jeden účet — futbal, hokej, tenis, esporty a ďalšie, so simulačnými koeficientmi od 1.00 do 8.00. Vyber si zápas, zadaj simulačný tip v rámci svojho rizikového limitu a sleduj jeho vyhodnotenie naživo v dashboarde nižšie.",
       
      },
      co: {
        heroTitleHtml: "Začnite svoju <span class=\"acc\">cestu</span>", heroSub: "Vyberte si balíček a založte účet",
        waitlistH: "Štartovacie miesta sú plné",
        waitlistP: "Všetky miesta v tejto štartovacej vlne sú obsadené. Nechajte nám e-mail a pozveme vás, hneď ako sa miesto uvoľní.",
        waitlistBtn: "Pridať sa na čakaciu listinu", waitlistDone: "Ste na zozname — napíšeme vám, hneď ako sa miesto uvoľní.",
        stepPkg: "Výber balíčka", stepSignup: "Registrácia", stepPayment: "Platba",
        capitalSelection: "Výber kapitálu", continueBtn: "Pokračovať",
        createAccount: "Založte si účet", confirmPassword: "Potvrďte heslo",
        pwNote: "Teraz nie je potrebné žiadne heslo — hneď po platbe dostanete bezpečný prihlasovací odkaz e-mailom.",
        agreeTermsHtml: "Mám 18 rokov alebo viac a súhlasím s <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">obchodnými podmienkami</a> a so <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">zásadami ochrany súkromia</a>.",
        agreeRulesHtml: "Potvrdzujem, že som si prečítal(a) a rozumiem <a href=\"rules\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">pravidlám Challenge</a>.",
        agreeCoolingHtml: "Žiadam o okamžitý prístup k digitálnemu simulačnému softvéru a rozumiem, že sa tým vzdávam svojho 14-dňového zákonného práva na odstúpenie od zmluvy vo chvíli prihlásenia alebo zadania prvého tipu (pozri <a href=\"refund\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">Vrátenie peňazí a zrušenie</a>).",
        back: "Späť", completeSignup: "Dokončiť registráciu",
        alreadyAccountHtml: "Už máte účet? <a href=\"./\" class=\"lnk\">Prihlásiť sa</a>",
        payment: "Platba", preparingGateway: "Pripravuje sa platobná brána…",
        gatewayError: "Platobnú bránu sa nepodarilo načítať.", openWhop: "Otvoriť platbu na Whop",
        gatewayErrorRetry: "Platobnú bránu sa nepodarilo načítať. Skúste to prosím znova, alebo zaplaťte priamo na Whop.",
        inAppNotice: "Platíte v aplikácii Facebook alebo Instagram? Platby kartou (3-D Secure) fungujú najlepšie v bežnom prehliadači: klepnite na ⋯ a zvoľte „Otvoriť v prehliadači“.",
        payTakingLong: "Trvá to dlhšie než zvyčajne…", payRetry: "Skúsiť znova",
        fallbackCodeHint: "Na platobnej stránke zadajte kód {code} a získate zľavu {pct} %.",
        errJoinWaitlist: "Na čakaciu listinu sa nepodarilo prihlásiť.", errRateLimited: "Z tejto siete bolo príliš veľa pokusov. Skúste to prosím znova o hodinu.", errInvalidGatewayResponse: "Platobná brána vrátila neplatnú odpoveď.",
        backToSignup: "← Späť na registráciu",
        summary: "Zhrnutie", package: "Balíček", capital: "Kapitál", oneTimeFee: "Jednorazový poplatok",
        recurLine: "Žiadne predplatné. Žiadne opakované platby. Už vám nikdy nič nestrhneme, pokiaľ si nekúpite ďalší Challenge.",
        featPhases: "2 hodnotiace fázy, po 30 dní", featPartner: "Neobmedzený čas ako Fundly Partner vo fáze 3",
        featWithdraw: "Výkonnostné odmeny po dosiahnutí fázy 3", featSports: "Všetky športy",
        featResetPrefix: "Reset len za", featResetSuffix: "ak neuspejete",
        oneTimeNoSub: "Jednorazová platba • Žiadne predplatné",
        simDisclosure: "Toto je simulované prostredie športovej analytiky. Cez Fundly sa neuzatvárajú žiadne stávky za skutočné peniaze.",
        whatHappens: "Čo sa stane po zaplatení",
        whStep1: "Váš Fundly účet sa založí a prihlasovacie údaje sú hneď k dispozícii",
        whStep2: "Prihláste sa a v priebehu pár minút zadajte svoj prvý simulovaný tip",
        whStep3: "Absolvujte fázu 1 a fázu 2, potom sa staňte Fundly Partnerom",
        secureCheckout: "Bezpečný checkout", instantAccess: "Okamžitý prístup k účtu", refundPolicy: "Zásady vrátenia peňazí",
        howMoneyWorks: "Ako fungujú peniaze?",
        moneyExplainer: "Do jednotlivých tipov nikdy nevkladáte vlastné peniaze — platíte len za prístup k platforme. Fundly poskytuje simulovaný účet na hodnotenie — úspešní partneri môžu získať nárok na výkonnostné odmeny podľa našich pravidiel.",
        onProfitKeep: "Pri zisku $10 000 (vypláca sa po max. $4 000) si necháte",
        errInvalidEmail: "Zadajte platnú e-mailovú adresu.", errPasswordLength: "Heslo musí mať aspoň 8 znakov.",
        errPasswordMismatch: "Heslá sa nezhodujú.", errConsent: "Na pokračovanie prosím potvrďte všetky tri súhlasy.",
        creatingAccount: "Vytvárame účet…",
        capSoldOut: "Štartovacie miesta sú plne obsadené — prihláste sa na čakaciu listinu nižšie, alebo pokračujte, ak už máte pozvánku.",
        capSpotsLeftOne: "Zostáva len 1 štartovacie miesto v tejto dávke.", capSpotsLeftMany: "Zostáva len {n} štartovacích miest v tejto dávke.",
        limitsNote: "Statická celková hranica vo fázach Challenge (trailing vo Fáze 3), plus limit dennej straty −4 %, ktorý sa resetuje o polnoci UTC.",
        chipOddsShort: "Kurzy 1,00–8,00", chipDaysShort: "30 dní/fázu", chipProfitSuffix: "výkonnostná odmena",
        maxEntrySize: "Max. veľkosť tipu", todaySuffix: "dnes.",
        totalDueToday: "Celkom na úhradu dnes", yours: "pre teba",
      },
      forms: {
        magicBtn: "Poslať prihlasovací odkaz (bez hesla)", magicSent: "Pozri sa do e-mailu a ťukni na odkaz — prihlásiš sa na tomto zariadení. Heslo netreba.", loginTitle: "Prihlásiť sa", loginSub: "Prihláste sa do svojho účtu", loginSubmit: "Prihlásiť sa", noAccount: "Ešte nemáte účet?", signUp: "Zaregistrovať sa",
        regTitle: "Registrácia", regSub: "Vytvorte si účet a začnite Challenge", regSubmit: "Vytvoriť účet", haveAccount: "Už máte účet?", logIn: "Prihlásiť sa",
        loggingIn: "Prihlasovanie…", creating: "Vytváranie účtu…", badLogin: "Nesprávny e-mail alebo heslo.", loginFailed: "Prihlásenie zlyhalo.", loginLinkSent: "Poslali sme vám prihlasovací odkaz na e-mail.",
        forgotNeedEmail: "Najprv zadajte svoj e-mail vyššie a potom znova kliknite na „Zabudnuté heslo?“.", forgotDemo: "Obnovenie hesla nie je v demo režime dostupné.",
        forgotError: "E-mail na obnovenie hesla sa nepodarilo odoslať. Skúste to prosím znova.", forgotSent: "Ak má tento e-mail účet, poslali sme naň odkaz na obnovenie hesla.",
        mfaTitle: "Overovací kód", mfaSub: "Na tomto účte je zapnuté dvojfaktorové overenie", mfaPrompt: "Zadajte 6-miestny kód z vašej overovacej aplikácie.", mfaLabel: "Overovací kód",
        mfaVerify: "Overiť", mfaVerifying: "Overovanie…", mfaBad: "Nesprávny kód. Skúste to prosím znova.", contactSent: "Správa odoslaná — ozveme sa vám e-mailom.",
        contactUnavailable: "Podpora je dočasne nedostupná — napíšte nám prosím priamo e-mailom.", contactFailed: "Správu sa nepodarilo odoslať.", discountFailed: "Kód sa nepodarilo odoslať.",
        previewFailed: "Účet sa nepodarilo vytvoriť.", previewExisting: "Tento e-mail už má účet — poslali sme vám prihlasovací odkaz, skontrolujte schránku.", showPassword: "Zobraziť heslo",
        hidePassword: "Skryť heslo", errRate: "Príliš veľa pokusov. Chvíľu počkajte a skúste to znova.", errSamePassword: "Nové heslo musí byť odlišné od súčasného.",
        errWeakPassword: "Heslo musí mať aspoň 8 znakov.", errNetwork: "Nepodarilo sa spojiť so serverom. Skontroluj pripojenie na internet a skús to o chvíľu znova.", signInFirst: "Najprv sa prosím prihláste.", wdTitle: "Nová žiadosť o odmenu",
        wdNotice: "Odmeny sú dostupné len na Partner účte. Najprv dokončite fázu 1 a fázu 2.", wdAmount: "Suma odmeny ($)", wdMeta: "Min. 10 $ · Max. 4 000 $ na jednu žiadosť",
        wdMethod: "Spôsob odmeny", wdChoose: "Vyberte spôsob", wdBank: "Bankový prevod", wdCrypto: "Krypto", wdSubmit: "Odoslať na schválenie", wdMin: "Minimálna odmena je 10 $.",
        wdMax: "Maximálna odmena na jednu žiadosť je 4 000 $.", wdPick: "Vyberte spôsob odmeny.", wdSubmitted: "Vaša žiadosť o odmenu bola odoslaná na schválenie.",
        wdFailed: "Žiadosť sa nepodarilo odoslať.", wdLocked: "Odmeny sa odomknú na Partner účte po dokončení oboch fáz.", supTitle: "Kontaktovať podporu", supMessage: "Správa",
        supPh: "Ako vám môžeme pomôcť?", supSend: "Odoslať správu", setTitle: "Nastavenia účtu", newPassword: "Nové heslo", changePassword: "Zmeniť heslo", passChanged: "Heslo bolo zmenené.",
        passFailed: "Heslo sa nepodarilo zmeniť.", payoutLabel: "Preferovaný spôsob odmeny", payoutPh: "napr. PayPal, bankový prevod, krypto peňaženka", save: "Uložiť",
        saved: "Uložené", failed: "Zlyhalo", payoutMeta: "Predvyplní vaše žiadosti o výber — skutočný účet pre odmenu sa overuje cez Whop KYC.", mfaHeading: "Dvojfaktorové overenie",
        mfaChecking: "Kontrolujem stav…", mfaEnabled: "Dvojfaktorové overenie je zapnuté", mfaDisable: "Vypnúť", mfaDisableAal: "Pred vypnutím sa odhláste a znova prihláste (so zadaním kódu 2FA).",
        mfaDisableFail: "Dvojfaktorové overenie sa nepodarilo vypnúť.", mfaEnable: "Zapnúť dvojfaktorové overenie", mfaScan: "Naskenujte tento QR kód v overovacej aplikácii a potom zadajte 6-miestny kód.",
        mfaQrAlt: "QR kód TOTP", mfaVerifyEnable: "Overiť a zapnúť", mfaInvalid: "Neplatný kód.", mfaNa1: "Dvojfaktorové overenie zatiaľ nie je na tomto účte dostupné.",
        mfaNa2: "Dvojfaktorové overenie zatiaľ nie je dostupné.", nickLabel: "Prezývka v rebríčku", nickPh: "Hráč #xxxx (anonymný)",
        supIntro: "Otázka k odmene, účtu alebo pravidlu? Odpovieme e-mailom — alebo <a href=\"https://t.me/+420608187811\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent);font-weight:600\">nám napíšte na Telegrame</a> pre rýchlejšiu odpoveď.", wdCondsLocked: "Odmeny sa odomknú na Partner účte. Vo fáze 3 si najprv vytvoríte jednorazový ziskový buffer vo výške +5 % kapitálu; pred každou odmenou potom potrebujete 5 úspešných tipov s čistým ziskom aspoň +0,5 % kapitálu (počítadlo sa po každej odmene vynuluje). Odmeny sa otvárajú každých 14 dní. Odmena je 80 % vášho zisku, max. 4 000 $.",
        wdCondBuffer: "Ziskový buffer (jednorazový, +{pct} % kapitálu)", wdDone: "Splnené",
        wdCondQual: "Kvalifikačné tipy (po každej odmene sa vynulujú)", wdCondCool: "Odstup medzi odmenami (14 dní)",
        wdOpenNow: "Otvorené", wdOpens: "Otvára sa {date}",
        wdCondPayout: "Odmena", wdCondPayoutVal: "80 % simulovaného výsledku · max. 4 000 $",
        alreadyActive: "Na tento e-mail už máte aktívny Challenge. Dokončite ho, počkajte na jeho uzavretie, alebo ho resetujte, kým začnete nový.",
      },
    },

    hu: {
      nav: {
        howItWorks: "Hogyan működik", packages: "Csomagok", whyFundly: "Miért a Fundly", faq: "GYIK", contact: "Kapcsolat",
        preview: "Előnézet", login: "Bejelentkezés", startChallenge: "Challenge indítása",
      },
      hero: {
        titleDim: "Szerezz szimulált tőkét", titleRest: "a sportelemzéseidhez.",
        sub: "Teszteld elemzői képességeidet szimulált környezetben — saját tőke kockáztatása nélkül. Teljesítsd kétfázisú értékelésünket, válj B2B partnerré, és kapj akár <strong>80%</strong> jutalmat a teljesítményedért.",
        start: "Challenge indítása", howItWorks: "Hogyan működik",
      },
      stats: { phases: "Értékelési fázisok", maxCapital: "Max. tőke", daysPerPhase: "Nap fázisonként", split: "Teljesítmény-megosztás" },
      how: {
        fan1: "Challenge", fan2: "Verifikáció", fan3: "Jutalmak",
        s1h: "Értékelés (teszt fázis)",
        s1p: "Vásárolj hozzáférést analitikai szimulációs szoftverünkhöz, és mutasd meg kockázatkezelési stratégiádat egy 30 napos ablakban, $2 000-tól $100 000-ig terjedő szimulált tőkével.",
        s2h: "Verifikáció (kockázatkezelés)",
        s2p: "Igazold következetességedet és fegyelmedet egy alacsonyabb profitcél mellett, szimulált környezetben. A szabályokat előre ismered, és sosem változnak.",
        s3h: "Partner státusz és teljesítményjutalmak",
        s3p: "Írj alá egy független vállalkozói szerződést (B2B), szolgáltasd a szimulációs adataidat, és kapj akár 80% teljesítményjutalmat érvényes számlák ellenében, ameddig csak szeretnéd.",
      },
      packages: {
        heading: "Válaszd ki a tőkédet", sub: "$2 000-tól $100 000-ig. Minél nagyobb a szimulált tőke, annál nagyobb a teljesítményjutalom potenciálja.",
        accountSize: "Számla mérete",
        phase1Tag: "1. fázis", phase1Name: "Fundly Challenge",
        phase2Tag: "2. fázis", phase2Name: "Verifikáció",
        phase3Tag: "Partner számla", phase3Name: "Fundly Partner",
        profitTarget: "Profitcél", maxLossStatic: "Max. veszteség (statikus)", maxLossTrailing: "Max. veszteség (követő)",
        maxDailyLoss: "Max. napi veszteség", timeLimit: "Időkorlát", days30: "30 nap", unlimited: "Korlátlan",
        qualifyingEntries: "Minősítő tételek", yourShare: "A te részesedésed", permissibleOdds: "Megengedett odds-tartomány", oddsRange: "1.00–8.00",
        pkgSuffix: "csomag", simCapital: "szimulált tőke áll rendelkezésedre", mostPopular: "Legnépszerűbb",
        f1: "2 értékelési fázis", f2: "80% teljesítmény-megosztás", f3: "Max. tételméret", f4: "Korlátlan idő a partner fázisban", f5: "Napi veszteséglimit −4% a tőkéből",
        oneTime: "egyszeri", buy: "Challenge megvásárlása",
        note: "Egyszeri díj · 30 nap fázisonként · nincs előfizetés",
        promoTag: "-{pct}% a(z) {code} kóddal",
      },
      dashPreview: {
        heading: "A műszerfalad, az áttekinthetőségért", sub: "Valós idejű egyenleg, élő tételek és teljesítménystatisztikák — minden egy helyen, táblázatok nélkül.",
        overview: "Áttekintés", liveEntries: "Élő tételek", performance: "Teljesítmény",
        previewCta: "Próbáld ki magad — Előnézet →",
      },
      why: {
        heading: "Miért a Fundly?", sub: "Akár $100 000 szimulált tőke, korrekt szabályok és időben teljesített kifizetések a vállalkozóknak.",
        h1: "Minden sportág. Egy fiók.", p1: "Foci, jégkorong, tenisz és esport. 1.00-tól 8.00-ig terjedő szimulációs szorzók bármely sportágban, amit a legjobban ismersz.",
        h2: "Korrekt és világos szabályok", p2: "A célokat, a drawdownt és a limiteket már fizetés előtt ismered. Egyértelmű −4%-os napi veszteséglimit, apró betűs rész nélkül.",
        h3: "Valós idejű áttekintés", p3: "Kövesd nyomon a challenge előrehaladását, a limiteket és a jutalmakat egy helyen, táblázatok és találgatás nélkül.",
        h4: "Gyors támogatás és jutalmak", p4: "A támogatás órákon belül válaszol, a jóváhagyott vállalkozói jutalmakat pedig 7 napon belül kifizetjük.",
        bigLbl: "szimulált tőke akár — te hozod a szakértelmet, mi a platformot",
        splitLbl: "teljesítmény-megosztás, örökre rögzítve", speedLbl: "jutalom jóváhagyása",
      },
      comparison: {
        heading: "Tanulj szimulált tőkével", sub: "Ez egy szimuláció — valódi sportadatokat elemzel, de a tippjeidhez sosem a saját pénzedet használod.",
        tagA: "Saját tőke kockáztatása", entityA: "Egyedül", subA: "Valódi pénz · valódi kockázat",
        tagB: "A Fundly-módszer", entityB: "Fundly", subB: "Szimulált tőke · saját bankroll nélkül",
        r1a: "A saját pénzed", r1pill: "Személyes tőke", r1b: "Akár <b>$100 000</b> szimulált tőke",
        r2a: "Korlátlan kockázat", r2pill: "Kockázat", r2b: "Csak <b>egyszeri díj</b>, semmi más",
        r3a: "Korlátozott tőke", r3pill: "Potenciál", r3b: "<b>80%</b> teljesítmény-megosztás",
        r4a: "Tilt és találgatás", r4pill: "Fegyelem", r4b: "Világos fázisok és szabályok",
        r5a: "Egyedül", r5pill: "Támogatás", r5b: "Közösség és támogatás",
      },
      discount: {
        title: "Szerezz 30% kedvezményt", sub: "Add meg az e-mail címed, és azonnal elküldjük a kódot.", cta: "Küldd el a kódot", success: "Kód elküldve — nézd meg a postaládád.", off: "KEDVEZMÉNY", consent: "A kód kérésével hozzájárulsz néhány ajánlatokat tartalmazó e-mailhez a Fundlytól. Bármikor leiratkozhatsz.",
      },
      preview: {
        title: "Nézz be az irányítópultba", sub: "Hozz létre egy ingyenes fiókot — fizetés és csomag nélkül. Csak nézz körül.", cta: "Előnézeti fiók létrehozása", legal: "A folytatással elfogadod <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">feltételeinket</a> és <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">adatvédelmi szabályzatunkat</a>.", exists: "Ezzel az e-mail címmel már létezik fiók — jelentkezz be.",
      },
      vsl: { heading: "Nézd meg, hogyan működik a Fundly", sub: "Minden lényeges egy rövid videóban — a kihívástól egészen a teljesítményed akár 80%-os jutalmáig." },
      faq: {
        heading: "Gyakran ismételt kérdések",
        q1: "A Fundly Games egy fogadóiroda vagy szerencsejáték-platform?",
        a1: "Nem. A Fundly Games kizárólag oktatási és elemzési célú szimulációs platform. Nem fogadunk el téteket, fogadásokat vagy szerencsejáték célú befizetéseket. Minden fiók kizárólag 100%-ban szimulált környezetben működik, nulla valós értékű virtuális kreditek felhasználásával.",
        q2: "Hogyan működik a Challenge?",
        a2: "A Challenge két fázisból áll. Az elsőben a tőke 10%-ának megfelelő profitcélt kell elérned, a másodikban 5%-ot, mindkettőt 30 napon belül, betartva a tőke 10%-ának megfelelő statikus max. veszteséglimitet és a tőke 4%-ának megfelelő napi veszteséglimitet. Minden fázisban legalább 5 nyertes szimulációs tételre is szükséged van, legalább 0,5%-os nettó profittal. Mindkét fázis teljesítése után átkerülsz a 3. fázisba, a Fundly Partner számlára, időkorlát nélkül, és a legmagasabb egyenlegedhez képest követő 10%-os max. veszteséglimittel.",
        q3: "Mik a szimulációs tételek szabályai?",
        a3: "Szimulációs tételeket minden sportágban benyújthatsz, 1.00 és 8.00 közötti megengedett szorzótartománnyal. A maximális szimulált kockázat tételenként a számlatőke 1,5%-a, és minden fázisban legalább 5 nyertes tételre van szükséged legalább 0,5%-os nettó profittal, így az eredmény sosem múlik egyetlen tételen.",
        q4: "Hogyan fizetik ki a teljesítményjutalmakat?",
        a4: "A 3. fázisban sikeres elemzők független B2B vállalkozóként működnek. Az ellenőrzött teljesítményadatok és a challenge szabályai alapján — +5%-os profitpuffer a tőkéből és 5 minősítő tétel, kérésenként akár $4 000 — a vállalkozók számlát nyújtanak be a Fundly s.r.o.-nak, amelyeket banki átutalással, kriptoeszközökkel vagy elektronikus pénztárcával rendeznek a jóváhagyástól számított 7 napon belül.",
        q5: "Mi történik, ha nem teljesítem a Challenge-et?",
        a5: "Csak az egyszeri értékelési díjat veszíted el, semmi mást. Bármikor vásárolhatsz új Challenge-et, és újra próbálkozhatsz — vagy indíts olcsóbban: a reset díja a csomagár mindössze 40%-a.",
      },
      cta: {
        heading: "Készen állsz próbára tenni az elemzéseidet?", sub: "Tedd próbára elemzői képességeidet. Saját bankroll nélkül, csak a tudásoddal.",
        start: "Challenge indítása", from: "$49-től", oneTime: "Egyszeri díj", support: "0–24 támogatás",
      },
      contact: {
        heading: "Vedd fel velünk a kapcsolatot", sub: "Kérdésed van egy csomagról, egy jutalomról vagy a fiókodról? Írj nekünk.",
        email: "E-mail", subject: "Tárgy", subjectPh: "Miről van szó?", message: "Üzenet", messagePh: "Miben segíthetünk?", send: "Üzenet küldése",
      },
      footer: {
        tagline: "Professzionális értékelési platform sportelemzők számára. Akár $100 000 szimulált tőke és 80% teljesítmény-megosztás.",
        packages: "Csomagok", information: "Információk", support: "Támogatás",
        contactUs: "Lépj kapcsolatba velünk", telegram: "Csevegés a Telegramon", status: "Szolgáltatás állapota",
        legal: "Jogi nyilatkozat: A Fundly.games-t a Fundly s.r.o. üzemelteti (Čenětická 2413/1a, 149 00 Praha 4, Csehország, IČO 30237246). A Fundly Games nem fogadóiroda, szerencsejáték-üzemeltető vagy pénzintézet. A platformon nyújtott összes szolgáltatás, értékelő challenge és mutató kizárólag oktatási és elemzési szimulációs célokat szolgál, nulla pénzértékű virtuális kreditek felhasználásával. A challenge díjai a szoftverlicencet, az adatértékelést és az elemzési platformhoz való hozzáférést fedezik.",
        rights: "© 2026 Fundly. Minden jog fenntartva.",
        privacy: "Adatvédelem", terms: "Felhasználási feltételek", rules: "Szabályok", disclaimer: "Jogi nyilatkozat", refund: "Visszatérítés", aml: "AML szabályzat", restrictedCountries: "Korlátozott országok",
      },
      auth: {
        login: "Bejelentkezés", loginSub: "Jelentkezz be a fiókodba", email: "E-mail", password: "Jelszó",
        forgot: "Elfelejtetted a jelszavad?", noAccount: "Még nincs fiókod?", signUp: "Regisztráció",
      },
      shared: { companyLine: "Üzemeltető: Fundly s.r.o. · IČO 30237246, Prága, Csehország" },
      gs: {
        backToHome: "Vissza a főoldalra",
        previewCtaText: "Nézz be ingyen", previewCtaBtn: "Belépés →",
        accountSize: "Számla mérete",
        bannerHtml: "<b>90 ember</b> foglalt helyet ezen a héten — az első 20 vásárló elsőbbségi KYC-ellenőrzést kap",
        heroH: "Az első sport prop firma. Bizonyítsd az analitikai fegyelmedet, szerezz valódi teljesítményjutalmat.",
        heroSub: "A Fundly sportelemzők értékelő platformja — teszteld a kockázatkezelési stratégiádat szimulált környezetben, válj fizetett B2B partnerré, és kapj jutalmakat 7 napon belül, 80%-os részesedéssel. Nincs fogadás saját pénzből — csak a fegyelmed számít.",
        offerTag: "Korlátozott indulási ajánlat", saveLine: "Egyszeri díj · nincs előfizetés", cta: "Igényeld a tőkéd →",
        f2: "Korlátlan idő Fundly Partnerként", f3: "Reset 40%-ért, ha nem sikerül", f4: "Adatexport és teljes ticket-előzmény",
        badgeSecure: "Biztonságos fizetés", badgeInstant: "Azonnali hozzáférés", badgeSupport: "0–24 support",
        compareUs: "Fundly", compareThem: "Mások",
        compareSplit: "Teljesítmény-megosztás", compareSplitThem: "akár 90%*",
        compareSpeed: "Kifizetési sebesség", compareSpeedUs: "7 nap", compareSpeedThem: "napok–hetek",
        compareReset: "Reset díj", compareResetUs: "40%", compareResetThem: "40–60%",
        mathHeading: "A matek rövid.", mathLabel: "10 000 $ szimulált profit esetén",
        youKeep: "Te kapod", weKeep: "Mi kapjuk",
        mathNote: "Ez a fix 80/20-as megosztás plusz az egyszeri értékelési díj az egész üzlet — ugyanaz az arány az első dollártól a tízezredikig.",
        stepsHeading: "Vedd meg most. Kezdj percek alatt.",
        step1Name: "Fizetés", step1Desc: "Egyszeri díj. Nincs előfizetés, nincs havi terhelés.",
        step2Name: "Megkapod a belépési adataidat", step2Desc: "A fiókod létrejön, a szimulációs belépési adataidat elküldjük.",
        step3Name: "Játssz", step3Desc: "Jelentkezz be, és percek alatt küldd el az első szimulált tippedet.",
        previewHeading: "A dashboardod, áttekinthetőségre tervezve.",
        previewSub: "Valós idejű egyenleg, élő tippek és teljesítmény-statisztikák — pontosan ezt kapod.",
        claimNow: "Igénylem most",
        phaseTargets: "Fázis célok", limits: "Limitek",
        chipOdds: "1,00–8,00 közötti odds, minden sport", chipDays: "30 nap fázisonként",
        chipSplitSuffix: "teljesítmény-megosztás", chipRewards: "Kifizetés 7 napon belül",
        previewExplain: "Minden sport, egy fiók — foci, jégkorong, tenisz, esport és még sok más, 1.00 és 8.00 közötti szimulációs együtthatókkal. Válassz meccset, adj le egy szimulált tippet a kockázati limiteden belül, és kövesd élőben az elszámolását az alábbi irányítópulton.",
       
      },
      co: {
        heroTitleHtml: "Kezdd el az <span class=\"acc\">utad</span>", heroSub: "Válassz csomagot, és hozz létre fiókot",
        waitlistH: "Az indulási helyek betöltek",
        waitlistP: "Ebben az indulási körben minden hely elkelt. Add meg az e-mail címed, és értesítünk, amint felszabadul egy hely.",
        waitlistBtn: "Feliratkozás a várólistára", waitlistDone: "Felkerültél a listára — e-mailben értesítünk, ha felszabadul egy hely.",
        stepPkg: "Csomagválasztás", stepSignup: "Regisztráció", stepPayment: "Fizetés",
        capitalSelection: "Tőke kiválasztása", continueBtn: "Tovább",
        createAccount: "Fiók létrehozása", confirmPassword: "Jelszó megerősítése",
        pwNote: "Most nincs szükség jelszóra — fizetés után azonnal biztonságos bejelentkezési linket kapsz e-mailben.",
        agreeTermsHtml: "Elmúltam 18 éves, és elfogadom az <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">általános szerződési feltételeket</a> és az <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">adatvédelmi szabályzatot</a>.",
        agreeRulesHtml: "Megerősítem, hogy elolvastam és megértettem a <a href=\"rules\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">Challenge szabályzatot</a>.",
        agreeCoolingHtml: "Kérem az azonnali hozzáférést a digitális szimulációs szoftverhez, és tudomásul veszem, hogy ez lemondást jelent a 14 napos elállási jogomról, amint bejelentkezem vagy elküldöm az első tippemet (lásd: <a href=\"refund\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">Visszatérítés és lemondás</a>).",
        back: "Vissza", completeSignup: "Regisztráció befejezése",
        alreadyAccountHtml: "Már van fiókod? <a href=\"./\" class=\"lnk\">Bejelentkezés</a>",
        payment: "Fizetés", preparingGateway: "Fizetési átjáró előkészítése…",
        gatewayError: "A fizetési átjárót nem sikerült betölteni.", openWhop: "Fizetés megnyitása a Whopon",
        gatewayErrorRetry: "A fizetési átjárót nem sikerült betölteni. Kérjük, próbáld újra, vagy fizess közvetlenül a Whopon.",
        inAppNotice: "A Facebook vagy Instagram appban fizetsz? A kártyás fizetés (3-D Secure) a szokásos böngészőben működik a legjobban: koppints a ⋯ ikonra, és válaszd a „Megnyitás böngészőben” lehetőséget.",
        payTakingLong: "A szokásosnál tovább tart…", payRetry: "Újra",
        fallbackCodeHint: "A fizetési oldalon add meg a(z) {code} kódot {pct}% kedvezményért.",
        errJoinWaitlist: "Nem sikerült feliratkozni a várólistára.", errRateLimited: "Túl sok próbálkozás erről a hálózatról. Kérjük, próbáld újra egy óra múlva.", errInvalidGatewayResponse: "A fizetési átjáró érvénytelen választ adott.",
        backToSignup: "← Vissza a regisztrációhoz",
        summary: "Összegzés", package: "Csomag", capital: "Tőke", oneTimeFee: "Egyszeri díj",
        recurLine: "Nincs előfizetés. Nincs visszatérő terhelés. Soha többé nem terhelünk, hacsak nem vásárolsz újabb Challenge-et.",
        featPhases: "2 értékelési fázis, egyenként 30 nap", featPartner: "Korlátlan idő Fundly Partnerként a 3. fázisban",
        featWithdraw: "Profitkifizetés, amint eléred a 3. fázist", featSports: "Minden sport",
        featResetPrefix: "Reset mindössze", featResetSuffix: "ha nem sikerül",
        oneTimeNoSub: "Egyszeri fizetés • Nincs előfizetés",
        simDisclosure: "Ez egy szimulált sportelemzési környezet. A Fundlyn keresztül nem történik valódi pénzes fogadás.",
        whatHappens: "Mi történik fizetés után",
        whStep1: "A Fundly fiókod azonnal létrejön, a belépési adatok készen állnak",
        whStep2: "Jelentkezz be, és percek alatt küldd el az első szimulált tippedet",
        whStep3: "Teljesítsd az 1. és 2. fázist, majd válj Fundly Partnerré",
        secureCheckout: "Biztonságos fizetés", instantAccess: "Azonnali fiókhozzáférés", refundPolicy: "Visszatérítési szabályzat",
        howMoneyWorks: "Hogyan működik a pénz?",
        moneyExplainer: "Soha nem teszel saját pénzt a tippekre — csak a platform hozzáférési díját fizeted. A Fundly szimulált fiókot biztosít az értékeléshez — a sikeres partnerek szabályzatunk szerint jogosultak lehetnek teljesítményjutalékra.",
        onProfitKeep: "10 000 $ profitnál (alkalmanként max. 4 000 $ jutalom) te kapod",
        errInvalidEmail: "Adj meg egy érvényes e-mail címet.", errPasswordLength: "A jelszónak legalább 8 karakter hosszúnak kell lennie.",
        errPasswordMismatch: "A jelszavak nem egyeznek.", errConsent: "Kérjük, erősítsd meg mindhárom hozzájárulást a folytatáshoz.",
        creatingAccount: "Fiók létrehozása…",
        capSoldOut: "Az indulási helyek betöltek — iratkozz fel a várólistára lent, vagy folytasd, ha már van meghívód.",
        capSpotsLeftOne: "Már csak 1 indulási hely maradt ebben a körben.", capSpotsLeftMany: "Már csak {n} indulási hely maradt ebben a körben.",
        limitsNote: "Statikus általános küszöb a Challenge fázisokban (trailing a 3. fázisban), plusz −4%-os napi veszteséglimit, amely éjfélkor (UTC) resetelődik.",
        chipOddsShort: "1,00–8,00 közötti odds", chipDaysShort: "30 nap/fázis", chipProfitSuffix: "teljesítményjutalom",
        maxEntrySize: "Max. tétnagyság", todaySuffix: "ma.",
        totalDueToday: "Ma fizetendő összesen", yours: "neked",
      },
      forms: {
        magicBtn: "Küldj belépési linket (jelszó nélkül)", magicSent: "Nézd meg az e-mailjeidet és koppints a linkre — ezen az eszközön jelentkezel be. Jelszó nem kell.", loginTitle: "Bejelentkezés", loginSub: "Jelentkezz be a fiókodba", loginSubmit: "Bejelentkezés", noAccount: "Még nincs fiókod?", signUp: "Regisztráció",
        regTitle: "Regisztráció", regSub: "Hozz létre egy fiókot, és kezdd el a Challenge-et", regSubmit: "Fiók létrehozása", haveAccount: "Már van fiókod?", logIn: "Bejelentkezés",
        loggingIn: "Bejelentkezés…", creating: "Fiók létrehozása…", badLogin: "Helytelen e-mail-cím vagy jelszó.", loginFailed: "A bejelentkezés nem sikerült.",
        loginLinkSent: "Elküldtük a bejelentkezési linket az e-mail-címedre.", forgotNeedEmail: "Először add meg fent az e-mail-címedet, majd koppints újra az „Elfelejtett jelszó?” gombra.",
        forgotDemo: "A jelszó-visszaállítás demó módban nem érhető el.", forgotError: "Nem sikerült elküldeni a jelszó-visszaállító e-mailt. Kérjük, próbáld újra.",
        forgotSent: "Ha ehhez az e-mail-címhez tartozik fiók, elküldtük rá a jelszó-visszaállító linket.", mfaTitle: "Ellenőrző kód", mfaSub: "Ezen a fiókon be van kapcsolva a kétlépcsős azonosítás",
        mfaPrompt: "Add meg a hitelesítő alkalmazásod 6 számjegyű kódját.", mfaLabel: "Hitelesítési kód", mfaVerify: "Ellenőrzés", mfaVerifying: "Ellenőrzés…", mfaBad: "Hibás kód. Kérjük, próbáld újra.",
        contactSent: "Üzenet elküldve — e-mailben válaszolunk.", contactUnavailable: "Az ügyfélszolgálat átmenetileg nem elérhető — kérjük, írj nekünk közvetlenül e-mailben.",
        contactFailed: "Az üzenetet nem sikerült elküldeni.", discountFailed: "A kódot nem sikerült elküldeni.", previewFailed: "A fiókot nem sikerült létrehozni.",
        previewExisting: "Ehhez az e-mail-címhez már tartozik fiók — küldtünk egy bejelentkezési linket, nézd meg a postaládádat.", showPassword: "Jelszó megjelenítése",
        hidePassword: "Jelszó elrejtése", errRate: "Túl sok próbálkozás. Várj egy kicsit, majd próbáld újra.", errSamePassword: "Az új jelszónak különböznie kell a jelenlegitől.",
        errWeakPassword: "A jelszónak legalább 8 karakter hosszúnak kell lennie.", errNetwork: "Nem sikerült kapcsolódni a szerverhez. Ellenőrizd az internetkapcsolatot, és próbáld újra egy perc múlva.", signInFirst: "Kérjük, előbb jelentkezz be.",
        wdTitle: "Új kifizetési kérelem", wdNotice: "A kifizetések csak Partner fiókon érhetők el. Előbb teljesítsd az 1. és a 2. fázist.", wdAmount: "Kifizetendő összeg ($)",
        wdMeta: "Min. 10 $ · Max. 4 000 $ kérelmenként", wdMethod: "Kifizetési mód", wdChoose: "Válassz módot", wdBank: "Banki átutalás", wdCrypto: "Kripto", wdSubmit: "Elküldés jóváhagyásra",
        wdMin: "A minimális kifizetés 10 $.", wdMax: "A kérelmenkénti maximális kifizetés 4 000 $.", wdPick: "Válassz kifizetési módot.", wdSubmitted: "A kifizetési kérelmedet elküldtük jóváhagyásra.",
        wdFailed: "A kérelmet nem sikerült elküldeni.", wdLocked: "A kifizetések a Partner fiókon nyílnak meg, mindkét fázis teljesítése után.", supTitle: "Kapcsolatfelvétel az ügyfélszolgálattal",
        supMessage: "Üzenet", supPh: "Miben segíthetünk?", supSend: "Üzenet küldése", setTitle: "Fiókbeállítások", newPassword: "Új jelszó", changePassword: "Jelszó módosítása",
        passChanged: "A jelszó módosítva.", passFailed: "A jelszót nem sikerült módosítani.", payoutLabel: "Előnyben részesített kifizetési mód", payoutPh: "pl. PayPal, banki átutalás, kripto tárca",
        save: "Mentés", saved: "Mentve", failed: "Sikertelen", payoutMeta: "Előtölti a kifizetési kérelmeidet — a tényleges kifizetési fiókot a Whop KYC ellenőrzi.",
        mfaHeading: "Kétlépcsős azonosítás", mfaChecking: "Állapot ellenőrzése…", mfaEnabled: "A kétlépcsős azonosítás be van kapcsolva", mfaDisable: "Kikapcsolás",
        mfaDisableAal: "A kikapcsolás előtt jelentkezz ki, majd be újra (a 2FA kód megadásával).", mfaDisableFail: "A kétlépcsős azonosítást nem sikerült kikapcsolni.",
        mfaEnable: "Kétlépcsős azonosítás bekapcsolása", mfaScan: "Olvasd be ezt a QR-kódot a hitelesítő alkalmazásoddal, majd add meg a 6 számjegyű kódot.", mfaQrAlt: "TOTP QR-kód",
        mfaVerifyEnable: "Ellenőrzés és bekapcsolás", mfaInvalid: "Érvénytelen kód.", mfaNa1: "A kétlépcsős azonosítás ezen a fiókon még nem érhető el.", mfaNa2: "A kétlépcsős azonosítás még nem érhető el.",
        nickLabel: "Ranglista-becenév", nickPh: "Játékos #xxxx (névtelen)",
        supIntro: "Kérdésed van a kifizetésről, a fiókodról vagy egy szabályról? E-mailben válaszolunk — vagy <a href=\"https://t.me/+420608187811\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent);font-weight:600\">írj nekünk Telegramon</a> a gyorsabb válaszért.", wdCondsLocked: "A kifizetések Partner fiókon nyílnak meg. A 3. fázisban először egy egyszeri profitpuffert kell építened a tőke +5 %-áig; minden kifizetés előtt 5 nyertes szelvény kell legalább a tőke +0,5 %-ának megfelelő nettó nyereséggel (a számláló minden kifizetés után nullázódik). A kifizetések 14 naponta nyílnak meg. A kifizetés a profitod 80 %-a, legfeljebb 4 000 $.",
        wdCondBuffer: "Profitpuffer (egyszeri, a tőke +{pct} %-a)", wdDone: "Kész",
        wdCondQual: "Minősítő szelvények (minden kifizetés után nullázódik)", wdCondCool: "Kifizetések közötti várakozás (14 nap)",
        wdOpenNow: "Megnyílt", wdOpens: "Megnyílik: {date}",
        wdCondPayout: "Kifizetés", wdCondPayoutVal: "a profit 80 %-a · max. 4 000 $",
        alreadyActive: "Ezzel az e-mail-címmel már van aktív Challenge-ed. Fejezd be, várd meg a lezárását, vagy állítsd vissza, mielőtt újat kezdesz.",
      },
    },
  };

  const SUPPORTED = ["en", "cs", "es", "pl", "sk", "hu"];
  const STORAGE_KEY = "fundly:lang";
  const GEO_CACHE_KEY = "fundly:geoLang";

  function resolve(dict, path) {
    return path.split(".").reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), dict);
  }

  function t(path) {
    const lang = getLang();
    // slovenčina: chybějící klíč (např. dashboard přeložený jen do češtiny) → česky, ne anglicky
    return resolve(DICT[lang], path) ?? (lang === "sk" ? resolve(DICT.cs, path) : undefined) ?? resolve(DICT.en, path) ?? path;
  }

  // t() s proměnnými: tf("dash.x", { amount: "$375" }) — v textu {amount}
  function tf(path, vars) {
    return String(t(path)).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] !== undefined ? vars[k] : m));
  }

  // další slovníky (js/i18n-dash.js, js/i18n-dash-js.js …) se přidávají sem: extend("cs", {...})
  function extend(lang, obj) {
    const merge = (a, b) => {
      for (const [k, v] of Object.entries(b)) {
        if (v && typeof v === "object" && !Array.isArray(v)) a[k] = merge(a[k] && typeof a[k] === "object" ? a[k] : {}, v);
        else a[k] = v;
      }
      return a;
    };
    DICT[lang] = merge(DICT[lang] || {}, obj);
  }

  function getLang() {
    return localStorage.getItem(STORAGE_KEY) || document.documentElement.dataset.lang || "en";
  }

  // Jazykové balíky, které se stahují až při potřebě (např. dashboard v es/pl/hu, audit S11):
  // lazy("pl", "js/i18n-dash-pl.js?v=…"). Do načtení platí angličtina, pak se texty překreslí.
  const LAZY = {};
  function lazy(lang, url) {
    if (!LAZY[lang]) LAZY[lang] = [];
    LAZY[lang].push({ url, state: "idle" });
    // jazyk už byl nastaven (detectAndApply běží hned při načtení i18n.js) → stáhnout hned
    if (document.documentElement.dataset.lang === lang) loadLazy(lang);
  }
  function loadLazy(lang) {
    for (const item of LAZY[lang] || []) {
      if (item.state !== "idle") continue;
      item.state = "loading";
      const el = document.createElement("script");
      el.src = item.url;
      const done = () => {
        item.state = "done";
        if (document.documentElement.dataset.lang === lang) applyTranslations(lang);
      };
      el.onload = done;
      el.onerror = () => { item.state = "done"; };
      document.head.appendChild(el);
    }
  }

  function applyTranslations(lang) {
    loadLazy(lang);
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    // titulek karty: <html data-i18n-doc-title="meta.index">
    const docTitleKey = document.documentElement.getAttribute("data-i18n-doc-title");
    if (docTitleKey) document.title = t(docTitleKey);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria-label")));
    });
    document.querySelectorAll("select.lang-switch").forEach((sel) => {
      sel.value = lang;
    });
    // obrázky s českou verzí (např. ukázky dashboardu s českými zápasy): <img src="x.jpg" data-src-cs="x-cs.jpg">
    document.querySelectorAll("img[data-src-cs]").forEach((img) => {
      if (!img.dataset.srcDefault) img.dataset.srcDefault = img.getAttribute("src");
      const want = lang === "cs" || lang === "sk" ? img.dataset.srcCs : img.dataset.srcDefault;
      if (img.getAttribute("src") !== want) img.setAttribute("src", want);
    });
    document.dispatchEvent(new CustomEvent("fundly:lang-changed", { detail: { lang } }));
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    localStorage.setItem(STORAGE_KEY, lang);
    applyTranslations(lang);
  }

  // Geo-IP auto-detect: only runs once (cached) and only if the visitor
  // never picked a language manually. Best-effort — any failure (network,
  // ad-blocker, privacy extension) just leaves the page in English.
  function countryToLang(cc) {
    if (!cc) return null;
    if (cc === "CZ") return "cs";
    if (cc === "SK") return "sk";
    if (cc === "PL") return "pl";
    if (cc === "HU") return "hu";
    const ES_COUNTRIES = ["ES", "MX", "AR", "CO", "CL", "PE", "EC", "GT", "BO", "DO", "HN", "PY", "SV", "NI", "CR", "PA", "UY", "GQ"];
    if (ES_COUNTRIES.includes(cc)) return "es";
    return null;
  }

  async function detectAndApply() {
    // Reklamní odkaz může jazyk určit natvrdo (?lang=pl) — přebije i geo-IP
    // a zapamatuje se jako volba návštěvníka (může ho přepnout přepínačem).
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang && SUPPORTED.includes(urlLang)) {
      setLang(urlLang);
      return;
    }
    if (localStorage.getItem(STORAGE_KEY)) {
      applyTranslations(getLang());
      return;
    }
    // Jazyk prohlížeče (pl/cs/sk/hu/es) je spolehlivější a okamžitý — geo-IP
    // se pak vůbec nevolá (ipapi.co má nízký denní limit, při reklamním
    // provozu by tiše selhal a Poláci by viděli angličtinu).
    const browserLang = (navigator.languages || [navigator.language])
      .map((l) => String(l || "").slice(0, 2).toLowerCase())
      .find((l) => l !== "en" && SUPPORTED.includes(l));
    if (browserLang) {
      applyTranslations(browserLang);
      return;
    }
    const cached = localStorage.getItem(GEO_CACHE_KEY);
    if (cached) {
      applyTranslations(cached);
      return;
    }
    applyTranslations("en"); // render immediately, upgrade below if geo-IP resolves
    try {
      let code = null;
      try {
        const res = await fetch("https://ipapi.co/json/", { signal: AbortSignal.timeout(2500) });
        if (res.ok) code = (await res.json()).country_code;
      } catch (e) { /* zkusíme záložní službu */ }
      if (!code) {
        const res2 = await fetch("https://api.country.is/", { signal: AbortSignal.timeout(2500) });
        if (!res2.ok) return;
        code = (await res2.json()).country;
      }
      const lang = countryToLang(code) || "en";
      localStorage.setItem(GEO_CACHE_KEY, lang);
      if (lang !== "en") applyTranslations(lang);
    } catch (e) {
      // geo-IP unavailable — stay on English, no error surfaced to the user
    }
  }

  // titulky stránek (data-i18n-doc-title); ostatní jazyky → angličtina, sk → čeština
  extend("en", { meta: {
    index: "Fundly. Get simulated capital for your sports analytics, up to $100,000",
    getStarted: "Get Started | Fundly — Simulated Capital for Sports Analysts",
    checkout: "Checkout | Fundly",
    dashboard: "Dashboard | Fundly",
  } });
  extend("cs", { meta: {
    index: "Fundly. Simulovaný kapitál pro tvou sportovní analytiku, až $100 000",
    getStarted: "Začni | Fundly — simulovaný kapitál pro sportovní analytiky",
    checkout: "Pokladna | Fundly",
    dashboard: "Dashboard | Fundly",
  } });

  detectAndApply();

  // Switcher: delegated change listener, works for any select.lang-switch
  // even ones that don't exist yet at load time.
  document.addEventListener("change", (e) => {
    if (e.target.matches("select.lang-switch")) setLang(e.target.value);
  });

  return { t, tf, extend, lazy, setLang, getLang, SUPPORTED, refresh: () => applyTranslations(getLang()) };
})();

// Exposed only as window.t (never a bare top-level `t`) — a page-wide
// `const`/`let t` collides with third-party scripts that declare their
// own top-level `t` in the same script realm (e.g. Whop's dynamically
// injected embedded-checkout loader), which throws a SyntaxError and
// silently breaks the payment gateway from ever rendering.
window.t = FUNDLY_I18N.t;
// Chyba pro člověka: technické hlášky prohlížeče ("Failed to fetch", Safari "Load failed",
// Firefox "NetworkError…", timeout) → přeložená věta; jinak vlastní (už přeložený) text
// chyby, a když žádný není, `fallback`.
window.fundlyErrorText = function (err, fallback) {
  const msg = String((err && err.message) || (typeof err === "string" ? err : "") || "");
  const name = String((err && err.name) || "");
  if (/failed to fetch|load failed|networkerror|network request failed|fetch failed|network connection was lost|internet connection appears to be offline|timed? ?out|aborted/i.test(msg) ||
      name === "AbortError" || name === "AuthRetryableFetchError" || (name === "TypeError" && /fetch|load/i.test(msg))) {
    return FUNDLY_I18N.t("forms.errNetwork");
  }
  return msg || fallback || FUNDLY_I18N.t("forms.errNetwork");
};
window.tf = FUNDLY_I18N.tf;
window.FUNDLY_I18N = FUNDLY_I18N;
