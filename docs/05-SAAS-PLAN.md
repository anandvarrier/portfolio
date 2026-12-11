# Kindred as a SaaS company: product, scale and business plan

> Status: brainstorm draft v0.1. Numbers marked *(assumption)* are placeholders to validate, not facts.
> Working name only; the final brand is still open.

---

## 1. The big decision: what exactly are we selling?

The portfolio prototype is a **marketplace** (clients find and book therapists, we take a cut). Selling to therapists and institutes is a different business: **software-as-a-service** (they pay us a subscription to run their practice). The two can coexist, but they need different things to win.

| Model | Who pays | How we earn | What it needs to work | Fit for us |
|---|---|---|---|---|
| **A. Practice software for therapists** | Solo therapists, group practices | Monthly subscription + payment fees + AI add-on | A product therapists use every day; low churn | **Start here** |
| **B. Institution platform** (colleges, schools, corporates, hospitals, NGOs) | The institution | Annual licence per seat or per student/employee | Sales team, procurement, security reviews | **Second, high value** |
| C. Marketplace (the current prototype) | Clients | Commission per session | Heavy marketing spend to bring clients; trust; supply | Later, as a growth layer |

**Recommendation:** build **A first, then B on the same platform**, and add C later as a *directory* where therapists already on our software can choose to be listed. This is the path SaaS companies like Practo (Ray software, then a marketplace) and Carepatron took: tools first, network later. Software revenue is recurring and predictable; marketplace revenue needs constant spend on ads.

The prototype is not wasted. Its pieces map directly:

| Prototype piece | Becomes |
|---|---|
| Therapist app | **The core product** (practice management) |
| Customer app | **Client portal**, white-labelled with the therapist's or institution's brand |
| Admin portal | **Practice/institution admin console** + our internal ops console |
| Marketing site | Our sales website |
| Crisis desk, AI co-pilot, consent rules | Differentiators |

## 2. Market reality check (India)

- **The supply side is small.** RCI lists **4,309 registered clinical psychologists** ([Rajya Sabha reply](https://sansad.in/getFile/annex/267/AU2822_O5n69d.pdf?source=pqars)); others are counselling psychologists and counsellors. "Counsellor" is not a regulated title in India ([TherapyRoute](https://www.therapyroute.com/article/mental-health-licensing-regulation-in-india-2025-guide-by-therapyroute)), so nobody knows the exact number. A working estimate for paid practitioners is **30,000–60,000** *(assumption, validate)*.
- **So "lakhs of users" means clients, not therapists.** If 20,000 therapists each see 25 active clients, that is **5 lakh client users**. Revenue comes from therapists and institutions; scale comes from their clients.
- **Price sensitivity is high.** Global tools charge $39–$99/month ([Carepatron vs SimplePractice](https://www.carepatron.com/comparison/carepatron-vs-simplepractice/)), about ₹3,300–₹8,300. Most Indian solo therapists charge ₹800–₹2,500 per session and will resist more than ₹1,000–₹1,500/month *(assumption, validate)*.
- **Institutions are the larger pool of money.** Colleges, schools, corporates (EAP), hospitals and NGOs buy annual licences. Regulators are pushing campuses to provide counsellors (verify the latest Supreme Court and UGC directions before using this in sales).

**What this means:** solo therapists give us product feedback, word of mouth and volume. Institutions give us revenue. Plan for both from day one, even if solo comes first.

## 3. Who we sell to (customer segments)

| Segment | Size of deal | Key pains | What makes them buy |
|---|---|---|---|
| **Solo practitioner** | ₹0–1,500/month | Juggles WhatsApp, Google Calendar, Excel, UPI screenshots; no-shows; note writing at night | Saves 5+ hours a week; looks professional; gets paid on time |
| **Group practice / clinic** (3–30 clinicians) | ₹5k–50k/month | Shared calendar, intake routing, supervision of juniors, revenue splits, reporting | Control and visibility; staff accountability |
| **Training institutes** (counselling diploma/MA programmes) | ₹1–5 lakh/year | Supervised practicum hours, case logs, supervisor sign-off | Compliance with training requirements; students become future paying users |
| **Colleges and schools** | ₹2–25 lakh/year | Counsellor overload, crisis protocol, anonymous reporting to management, parent consent for minors | Regulatory pressure, safety, reputation |
| **Corporates / EAP providers** | ₹5–50 lakh/year | Utilisation reporting without breaking anonymity | Aggregate dashboards with the 10-person privacy rule |
| **Hospitals / psychiatry departments** | Custom | Integration with hospital systems, ABDM | Probably later; long sales cycles |

**Ideal first customer** *(hypothesis)*: an urban counselling or clinical psychologist, 2–8 years in practice, 15–40 active clients, mostly online, currently using WhatsApp + Google Meet + UPI, comfortable with apps.

## 4. Product

### 4.1 Core modules (MVP for practices)
1. **Scheduling:** availability, booking links, recurring sessions, reschedule/cancel policy, waitlist, time zones (NRI clients).
2. **Reminders:** WhatsApp + SMS + email (no-shows are the #1 money leak).
3. **Client records:** intake forms, consent forms (DPDP + parental consent), documents, risk flags.
4. **Notes:** SOAP/DAP/progress note templates, signing and locking, addenda (never silent edits).
5. **AI scribe (paid add-on or higher tier):** consent per session, drafts notes from session audio or bullet points, therapist reviews and signs. Supports Hinglish/code-mixed speech.
6. **Telehealth:** built-in video and audio, low-bandwidth fallback, waiting room.
7. **Payments:** UPI links, cards, packages, GST invoices, receipts, outstanding dues, payouts.
8. **Client portal app:** book, pay, message, homework, check-ins (PHQ-9, GAD-7), journal, all under the therapist's brand.
9. **Measurement:** outcome tracking over time (a big selling point for serious practitioners and institutions).
10. **Basic reports:** income, sessions, no-shows, outstanding payments.

### 4.2 For groups and institutions
- Multi-clinician roles (owner, clinician, intern, supervisor, front desk, billing)
- **Supervision workflows:** interns' notes co-signed by supervisors; practicum hour logs (unique for India's training ecosystem)
- Intake triage and assignment, caseload balancing (prototype already has utilisation views)
- **Crisis protocol:** risk flags, escalation chain, on-duty roster, audit trail
- Anonymous aggregate dashboards for management (minimum group size rule)
- SSO, bulk user import, custom branding, data export, audit logs
- Referrals to psychiatrists and partner clinics

### 4.3 What makes us different (the pitch)
- **India-native:** UPI, GST invoicing, WhatsApp, regional-language client portal, IST, Indian assessments and forms.
- **Privacy you can explain:** DPDP-ready consent, data in India, clear "who sees what" for minors and employees.
- **AI that the therapist controls:** consent gates, drafts only, Indian languages.
- **Built for supervision and training** (no global tool does this well for India).
- **Fair pricing** for Indian practices.

### 4.4 What we deliberately do NOT build early
Insurance claims (Indian mental health insurance claims are rare today), prescriptions (psychiatrists use separate e-prescription tools; regulated), hospital integrations, our own marketplace demand generation, native wearables.

## 5. Roadmap

| Phase | Time *(assumption)* | Goal | Ships |
|---|---|---|---|
| **0. Validate** | 6–8 weeks | Prove therapists will pay | 30 therapist interviews, 10 institution conversations, 10 design partners, 5 pre-paid commitments (even ₹1) |
| **1. MVP for solo practice** | 3–4 months | 50 active practices | Scheduling, reminders, records, notes, video, UPI payments, client portal (web/PWA) |
| **2. Paid launch** | months 5–8 | 300 paying practices | Billing/subscriptions, AI scribe beta, outcome measures, Android app |
| **3. Groups + institutions** | months 8–14 | 10 institution customers | Roles, supervision, triage, dashboards, SSO, security pack |
| **4. Network** | year 2 | New growth loop | Opt-in directory/marketplace, referrals between practices, ABDM integration, iOS app, more languages |

## 6. Pricing (starting hypothesis)

| Plan | Price *(assumption)* | Includes |
|---|---|---|
| **Free** | ₹0 | Up to 10 active clients, scheduling, reminders by email, basic notes |
| **Solo** | ₹999/month (₹9,990/year) | Unlimited clients, WhatsApp reminders, video, payments, client portal |
| **Solo + AI** | ₹1,799/month | AI scribe (fair-use minutes) |
| **Practice** | ₹799/clinician/month (min 3) | Roles, supervision, shared calendar, reports |
| **Institution** | From ₹2 lakh/year | Per-counsellor seat or per-student/employee pricing, SSO, dashboards, onboarding, SLA |
| **Payments** | ~1–2% on top of gateway cost | Optional; only if the therapist collects through us |

Test with design partners before publishing. Annual plans improve cash flow and reduce churn.

## 7. Go-to-market

**Solo therapists (bottom-up, low cost)**
- **Founder-led selling** to the first 50: personal onboarding, migrate their client list for them.
- Communities where therapists already gather: Instagram therapist creators, LinkedIn, WhatsApp/Telegram groups, training institutes, associations, CPD workshops.
- **Free useful tools** that lead to the product: consent form templates, an intake form builder, PHQ-9/GAD-7 scorers, a "therapy fee calculator", note templates.
- **Referral loop:** every client invite, booking page and invoice shows "Powered by Kindred"; therapist referrals earn free months.
- **Partnerships with training institutes:** students learn on our supervision tool, then stay as paying users after graduating.

**Institutions (top-down, slower)**
- Sales cycle 3–9 months; needs a security pack, DPA (data processing agreement), references, pilot pricing.
- Start with 2–3 paid pilots at a discount in exchange for case studies.
- Channel partners: EAP providers, campus wellness organisations, HR-tech platforms.

**Sales metrics to watch:** cost to acquire a customer (CAC), payback period (target < 6 months for solo, < 12 for institutions), monthly churn (target < 3% for solo).

## 8. Scaling to lakhs of users: technology

### 8.1 What changes from the prototype
The prototype is **front end only**; the "backend" is the browser's local storage. A real product needs a real backend, authentication, a database, file storage, payments, video and messaging. The React screens and design system can be reused; the data layer gets replaced by API calls.

### 8.2 Load estimate *(assumption)*
- 20,000 therapists × 25 clients = **5 lakh clients**
- ~1 session per client per week ≈ **70,000 sessions/day**, evening peak ≈ **5,000–8,000 concurrent video calls**
- This is moderate for a well-built system. **Video and AI transcription are the cost drivers**, not the database.

### 8.3 Recommended architecture (keep it boring)
| Layer | Choice *(options to evaluate)* | Why |
|---|---|---|
| Hosting | AWS Mumbai/Hyderabad or Azure/GCP India regions | Data stays in India; enterprise trust |
| API | Node.js (TypeScript) or similar, as a modular monolith | One team, one codebase; split into services only when needed |
| Database | PostgreSQL, multi-tenant with row-level security per practice | Proven, cheap, strong isolation |
| Files | Object storage (S3) with encryption; virus scanning | Consent forms, documents |
| Auth | Phone OTP + email; SSO (Google/Microsoft/SAML) for institutions; 2FA for clinicians | Indian users expect OTP |
| Video | A managed provider (e.g. 100ms (Indian), Daily, Twilio, LiveKit) | Don't build video yourself |
| Payments | Razorpay or Cashfree, using split/route payouts | Avoid holding client money ourselves (RBI payment aggregator rules) |
| Messaging | WhatsApp Business API via a BSP; SMS with DLT registration | Required for reminders in India |
| AI | Speech-to-text + LLM via providers with India-region processing and no-training agreements; evaluate Indian-language models | Notes in Hinglish and regional languages |
| Mobile | React Native (Expo) for the client app; white-label builds | Reuses React skills |
| Search/analytics | Separate analytics store with de-identified data | Never run analytics on clinical text |

### 8.4 Security and reliability (non-negotiable for health data)
- Encryption in transit and at rest; **field-level encryption for clinical notes**; keys in a managed key service
- Strict tenant isolation tests; least-privilege staff access; every access to a clinical record logged
- Backups with tested restores; disaster recovery plan; uptime target 99.9%
- Incident response: CERT-In requires reporting certain cyber incidents within 6 hours (verify current rules); DPDP requires breach notification
- Yearly penetration test; aim for **ISO 27001** in year 2 (institutions will ask); SOC 2 if selling abroad
- Observability: error tracking, logs, alerting, status page

## 9. Legal and compliance

| Area | What it means for us |
|---|---|
| **DPDP Act 2023 + Rules 2025** | We are usually the *processor* for therapists' data and the *fiduciary* for our own users. Consent, notices, purpose limits, deletion, breach reporting, verifiable parental consent for under-18s. Business duties phase in by May 2027. Mental health data at our scale may make us a "Significant Data Fiduciary" (DPO, audits, impact assessments). |
| **Mental Healthcare Act 2017** | Confidentiality of mental health information; rules on minors and nominated representatives. Build product defaults around it. |
| **Telemedicine Practice Guidelines 2020** | Apply to psychiatrists consulting and prescribing online. We don't prescribe; we support them. |
| **RCI / professional regulation** | Verify credentials shown in our product; don't misrepresent unregistered counsellors as psychologists. |
| **AI and medical-device rules** | Avoid diagnostic claims, so the product isn't classed as a medical device (Software as a Medical Device under CDSCO). AI drafts notes; humans decide. |
| **Payments (RBI)** | Use a licensed gateway's split payments rather than holding funds. |
| **Tax** | GST registration; SaaS invoices with GST; help therapists issue compliant invoices. |
| **Contracts** | Terms of service, privacy policy, Data Processing Agreement, SLA for institutions, acceptable-use policy. |
| **ABDM** | Optional at first; becomes useful for hospitals and insurers later. |
| **Selling abroad later** | HIPAA (US), GDPR (EU/UK) would need extra work. |

Get a health-tech lawyer early (before the first paid customer), not after.

## 10. The company

### 10.1 Setup
- Private limited company (needed for investors, ESOPs and enterprise contracts); DPIIT startup recognition (tax and compliance benefits)
- Trademark the final brand name and secure the domain before public launch
- Founders' agreement (equity, vesting, roles) if there are co-founders
- Business bank account, accounting, GST

### 10.2 Team by phase *(assumption)*
| Phase | Team |
|---|---|
| Validate + MVP | Founder (product/design/sales), 2 full-stack engineers (or 1 technical co-founder + 1 engineer), part-time clinical advisor |
| Paid launch | + 1 engineer (mobile), 1 customer success / onboarding, part-time security advisor, lawyer on retainer |
| Institutions | + 1–2 sales, 1 implementation manager, 1 DevOps/security, clinical lead |

**The biggest gap today is technical leadership.** A technical co-founder or a strong first engineer changes everything; outsourcing a health-data product to an agency is risky.

**Clinical advisory board:** 3–5 respected practitioners (clinical psychologist, psychiatrist, child specialist, queer-affirmative practitioner). They shape safety rules and give credibility.

### 10.3 Money
**Cost drivers in year 1** *(assumption, rough)*: salaries (by far the largest), cloud ₹30k–₹1.5 lakh/month as usage grows, video and AI usage (charge for AI separately), WhatsApp/SMS, legal and security audits, tools.

**Funding options:**
1. **Bootstrap with pre-sales:** design partners pay early; slower but you keep control.
2. **Angel / pre-seed** (₹50 lakh – ₹2 crore typical range *(assumption)*) once you have design partners and an MVP; government schemes (Startup India Seed Fund) and incubators (health-tech incubators at IITs/IIMs, NASSCOM, etc.).
3. Grants for mental health innovation (foundations, CSR partnerships with institutions).

**Unit economics to target:** gross margin above 70%; LTV (lifetime value) at least 3× CAC; payback under 12 months.

### 10.4 Illustrative revenue path *(assumption, not a forecast)*
| Month 12 | Count | Monthly revenue |
|---|---|---|
| Paying solo practices | 300 × ₹1,100 avg | ₹3.3 lakh |
| Group practices | 15 × ₹8,000 | ₹1.2 lakh |
| Institutions | 5 × ₹5 lakh/year | ₹2.1 lakh |
| **Total** | | **≈ ₹6.6 lakh/month (≈ ₹80 lakh/year)** |
This shows how much institutions matter: 5 deals ≈ two-thirds of 300 solo practices.

## 11. Key metrics (company dashboard)
- **Activation:** practice books its first client session within 7 days of signup
- **Weekly active practices**; sessions run through the platform per practice
- **Retention:** month-3 practice retention; logo churn; net revenue retention (institutions)
- **Client outcomes:** % clients with improving PHQ-9/GAD-7 (powerful for sales and impact)
- **Safety:** crisis-flag response time; incidents
- **Business:** MRR, ARR, CAC, payback, gross margin
- **Reliability:** uptime, failed video sessions, failed payments

## 12. Biggest risks
| Risk | Mitigation |
|---|---|
| Therapists won't pay (WhatsApp + UPI is "free") | Free tier; prove hours saved and fewer no-shows; price below global tools; validate in Phase 0 |
| Small solo market | Institutions and training programmes; later Southeast Asia / Middle East diaspora markets |
| Data breach of mental health data | Security from day one; field encryption; insurance; audits |
| AI error or harmful output | Consent, drafts only, clinician sign-off, evaluation set, red-team testing, logging |
| Competitors (global tools, Indian clinic software, marketplaces adding SaaS) | India-native + supervision + institutions + mental-health-specific depth |
| Founder bandwidth (design + product + sales + fundraising) | Technical co-founder; narrow scope; design partners |
| Regulation changes (DPDP rules, counsellor registration) | Lawyer on retainer; flexible consent and data architecture |

## 13. Next 90 days
**Days 1–30: Learn**
- Interview 30 therapists (solo + group) and 10 institution buyers. Script: current tools, weekly admin hours, money lost to no-shows, what they pay for today, deal-breakers about data.
- Map competitors: global (SimplePractice, Carepatron, Jane, TherapyNotes), Indian clinic software, marketplaces' therapist tools.
- Decide the first segment and the brand name.

**Days 31–60: Commit**
- Recruit 10 design partners; get 5 to pre-pay or sign letters of intent.
- Find a technical co-founder or first engineer; talk to a health-tech lawyer.
- Write the MVP spec from the interviews (cut ruthlessly).

**Days 61–90: Build**
- Start the real backend (auth, tenants, scheduling, records); reuse the prototype UI.
- Register the company; trademark; DPDP-ready privacy policy and DPA drafts.
- Weekly demos to design partners.

## 14. Open questions to brainstorm next
1. Solo therapists first, or one institution segment first (e.g. colleges)?
2. Do we keep the client-facing marketplace at all, or stay pure software?
3. Will you build this full-time, and do you have (or want) a technical co-founder?
4. Bootstrap or raise money?
5. India only, or India + Indian diaspora therapists abroad (higher prices) from the start?
6. How far do we go with AI in version 1: note drafting only, or also intake triage?
7. Brand: does "Kindred" stay a portfolio name while the product gets a new one?
