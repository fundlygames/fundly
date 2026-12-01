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
        agreeTermsHtml: "I am 18 or older and I agree to the <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">terms and conditions</a> and the <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">privacy policy</a>, and I am not located in or a resident of a <a href=\"restricted-countries\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">restricted country</a>.",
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
        errJoinWaitlist: "Could not join the waitlist.", errRateLimited: "Too many attempts from this network. Please try again in an hour.", errRestricted: "Fundly is not available in your country. See the list of restricted countries.", errInvalidGatewayResponse: "The payment gateway returned an invalid response.",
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
        agreeTermsHtml: "Je mi 18 let nebo více a souhlasím s <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">obchodními podmínkami</a> a se <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">zásadami ochrany soukromí</a> a nenacházím se ani nemám bydliště v <a href=\"restricted-countries\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">zemi, kde služba není dostupná</a>.",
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
        errJoinWaitlist: "Na čekací listinu se nepodařilo přihlásit.", errRateLimited: "Z této sítě bylo příliš mnoho pokusů. Zkuste to prosím znovu za hodinu.", errRestricted: "Fundly není ve vaší zemi dostupné. Seznam vyloučených zemí najdete na webu.", errInvalidGatewayResponse: "Platební brána vrátila neplatnou odpověď.",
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
        agreeTermsHtml: "Mám 18 rokov alebo viac a súhlasím s <a href=\"terms\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">obchodnými podmienkami</a> a so <a href=\"privacy\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">zásadami ochrany súkromia</a> a nenachádzam sa ani nemám bydlisko v <a href=\"restricted-countries\" class=\"lnk\" target=\"_blank\" rel=\"noopener\">krajine, kde služba nie je dostupná</a>.",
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
        errJoinWaitlist: "Na čakaciu listinu sa nepodarilo prihlásiť.", errRateLimited: "Z tejto siete bolo príliš veľa pokusov. Skúste to prosím znova o hodinu.", errRestricted: "Fundly nie je vo vašej krajine dostupné. Zoznam vylúčených krajín nájdete na webe.", errInvalidGatewayResponse: "Platobná brána vrátila neplatnú odpoveď.",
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

  // popisky pro čtečky obrazovky (aria-label) — audit S11
  extend("en", { a11y: { openMenu: "Open menu", close: "Close", stats: "Fundly in numbers" } });
  extend("cs", { a11y: { openMenu: "Otevřít menu", close: "Zavřít", stats: "Fundly v číslech" } });
  extend("pl", { a11y: { openMenu: "Otwórz menu", close: "Zamknij", stats: "Fundly w liczbach" } });
  extend("hu", { a11y: { openMenu: "Menü megnyitása", close: "Bezárás", stats: "A Fundly számokban" } });
  extend("es", { a11y: { openMenu: "Abrir menú", close: "Cerrar", stats: "Fundly en cifras" } });

  // španělština, polština a maďarština jsou v samostatných souborech (js/i18n-es.js …) —
  // stahují se jen tomu, kdo ten jazyk má; verze ?v= podle adresy tohoto skriptu (audit S13)
  {
    const m = /[?&]v=([^&#]+)/.exec((document.currentScript && document.currentScript.src) || "");
    const v = m ? "?v=" + m[1] : "";
    ["es", "pl", "hu"].forEach((l) => lazy(l, "js/i18n-" + l + ".js" + v));
  }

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
