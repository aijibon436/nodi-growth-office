# Master Outbound Launch Plan — Nodi AI
## Study Abroad Consultancies in Bangladesh

**Date:** April 29, 2026
**Prepared by:** Analytics Commander
**Framework:** ColdIQ Outbound Sales (Alex Vacca methodology)
**Product:** Nodi AI Lead Management Platform ($39/mo)
**Goal:** Operational ColdIQ Step 1-5 capability within 30 days

---

## Current State Assessment

| Metric | Current | Target (ColdIQ Minimum) | Gap |
|--------|---------|------------------------|-----|
| Total Leads | 5 | 500-1,000 | 100-200× |
| ICP Matrix | Implicit (founder's head) | Documented scoring | Not started |
| Enrichment Tools | None | Apollo/Clay | Critical |
| Signal/Trigger Tools | None | Trigify/PredictLeads | Critical |
| Email Infrastructure | None | 2-3 domains, SPF/DKIM/DMARC | Not configured |
| Cold Email Sequencer | None | Instantly/Lemlist | Not connected |
| Email Validation | None | Bouncer/ZeroBounce | Not configured |
| Automation Layer | None | n8n/Make | Not deployed |
| Email Copy | Manual, untested | 3 frameworks, 5-touch sequences | Written but unused |

**Bottom Line:** We are at ColdIQ Step 0. Every component needs building.

---

## Lead Tier Summary (From Batch 2 Research)

| Tier | Count | Score Range | Key Accounts |
|------|-------|-------------|--------------|
| **Platinum** | 3 | 85-100 | IDP Education (100), Sangen Edu Ltd (90), CSB Study Abroad (85) |
| **Gold** | 15 | 65-84 | Global Vision (80), Executive Study Abroad (80), PFEC Global (75), AHZ Associates (75), EZY Study Abroad (75), MACES (70), + 9 more |
| **Silver** | 11 | 45-64 | HBD Services, Sustainable Migration, Edu Wise, NHP Education, + 7 more |
| **Bronze** | 11 | 0-44 | BD Expert Education (40), Edulance (35), TITAN (25), NWC (25), WEMS (25), + 6 more |
| **Total** | **40** | | |

**40 leads identified.** Need 460+ more to hit ColdIQ minimum. These 40 form the initial priority list.

---

## Week 1 Actions — What We Do NOW (No New Tools, $0 Spend)

### Day 1-2: Infrastructure Setup

| Task | Owner | Details | Status |
|------|-------|---------|--------|
| **Buy 2 secondary domains** | DevOps | e.g., `nodileads.com`, `nodibd.com` (~$10-15 one-time) | ❌ Not done |
| **Configure email DNS** | DevOps | SPF, DKIM, DMARC on all 3 domains (primary + 2 secondary) | ❌ Not done |
| **Deploy n8n on VPS** | DevOps | Install on $5-10 DigitalOcean droplet (~2 hours setup) | ❌ Not done |
| **Register Apollo.io Free** | Growth | Create account, test BD agency coverage | ❌ Not done |
| **Register Bouncer Free** | Growth | 100 free verifications | ❌ Not done |
| **Register Trigify Free Trial** | Growth | Test social listening for BD keywords | ❌ Not done |
| **Register PredictLeads Free** | Growth | 100 API credits — set up signal tracking on 100 leads | ❌ Not done |

**Total spend:** ~$10-15 (domain registration only)

### Day 1-2: ICP Scoring Application

Apply the CGO's ICP scoring model to all 40 leads from Batch 2. The scoring matrix:

| Criterion | Max Points | Weight |
|-----------|-----------|--------|
| Monthly Inquiry Volume | 20 | Highest |
| Facebook Ad Spend | 18 | High |
| WhatsApp Usage & Workflow | 16 | High |
| Company Size & Team | 14 | Medium |
| Facebook Response Time | 12 | Medium |
| Countries Served | 10 | Medium |
| Years in Business | 10 | Medium |
| **Total Base Score** | **100** | |

Apply location multipliers:
- **Dhaka** ×1.1 (10% boost)
- **Chittagong** ×1.05 (5% boost)
- **Sylhet** ×1.0 (no boost)
- **Other** ×0.9 (10% reduction)

**Priority scoring targets from Batch 2:**
1. **IDP Education (100)** — Tier 1 🔥 — Contact immediately. 700+ partners, confirmed Facebook ads, worldwide brand since 1969
2. **Sangen Edu Ltd (90)** — Tier 1 — Award-winning, 300+ universities, 10+ countries
3. **CSB Study Abroad (85)** — Tier 1 — 9,500+ students, 230+ partners since 2007
4. **Global Vision (80)** — Tier 2 → likely Tier 1 after ×1.1 Dhaka multiplier (88)
5. **Executive Study Abroad (80)** — Tier 2 → Tier 1 after Dhaka multiplier (88)
6. **PFEC Global (75)** — Tier 2 → Tier 1 after Dhaka multiplier (82.5)
7. **EZY Study Abroad (75)** — Tier 1 after Dhaka multiplier (82.5)
8. **AHZ Associates (75)** — Tier 2 after Dhaka multiplier (82.5)

**Apply bonus modifiers:**
- Multiple branch offices (+5): PFEC Global (Chittagong + Dhaka), Edumig (Dhaka + Chittagong), IECC (Dhaka + Ctg + Sylhet), BHE UNI (Dhaka + Sylhet)
- Negative reviews about slow responses (−5): Check Facebook reviews manually for all Platinum/Gold accounts

### Day 2-3: Lead Research — Score & Fill Gaps on All 40 Leads

For each lead, collect missing data points needed for ICP scoring:

| Lead | Missing Data | Source |
|------|-------------|--------|
| IDP Education | WhatsApp Business badge? | FB Page check |
| Global Vision | Confirm ads running | FB Ad Library |
| PFEC Global | Confirm ads, check Ctg office size | FB Ad Library + website |
| CSB Study Abroad | Confirm ads, WhatsApp usage volume | FB Ad Library + call |
| Sangen Edu Ltd | Confirm ads, inquiry volume estimate | FB Ad Library + engagement proxy |
| Executive Study Abroad | Confirm ads, countries detail | FB Ad Library + website |
| EZY Study Abroad | Confirm ads, WhatsApp usage | FB Ad Library |
| MACES | WhatsApp number, ad status | FB Page + website |
| AHZ Associates | WhatsApp usage volume | Website + call |
| Global Immigration (GiC) | Confirm ads, check second office | FB Ad Library |
| All Silver (11 leads) | Verify website exists, check 3+ countries | Cross-reference |
| All Bronze (11 leads) | Determine if worth keeping in pipeline | Quick review |

**Output:** Score all 40 leads using the ICP matrix. Produce a prioritized outreach queue.

### Day 3-4: Lead Volume Expansion — Apollo Free Tier

IDP Education (100), Sangen Edu (90), CSB Study Abroad (85), Global Vision (80), Executive Study Abroad (80), PFEC Global (75), EZY Study Abroad (75), AHZ Associates (75), MACES (70), Looks Global (70), Global Immigration (70) — 11 Gold+ leads already identified.

Apollo.io Free Tier capabilities:
- 1,200 email credits/year (100/month)
- 10 export credits/month
- Full database search access

**Apollo search strategy for 460+ more leads:**
1. Industry: Education / Study Abroad
2. Location: Bangladesh
3. Company size: 1-50 employees
4. Title filters: Owner, Director, Managing Director, Marketing Manager, Operations Manager
5. Keywords: "study abroad", "education consultancy", "overseas education", "IELTS"
6. Also search Dhaka, Chittagong, Sylhet specific locations

**Lead sourcing alternatives (free):**
- Google Maps — search "study abroad Dhaka" → scrape 100+ listings with phone/website (free)
- Facebook search — "study abroad consultancy Bangladesh" → find FB Pages → extract contact info (free)
- Yellow Pages BD / Bangladesh business directories (free)
- MANUAL: 20 leads per day × 5 days = 100 new leads from manual research

**Target:** 500+ total leads by end of Week 2.

### Day 4-5: Email Copy Personalization — Score All 40 Leads

Use the Cold Email Frameworks Doc to create a personalized version for each of the top 3 Platinum leads:

**Framework A — Pain Point Lead** (for unknown consultancies):
> Subject: *Your website is closed right now. Students aren't.*
> → Personalize for each lead by adding their agency name, city, and specific country focus

**Framework B — Competitor Reference** (for consultancies running ads):
> Subject: *Saw your [Destination] ads. You're doing it right — mostly.*
> → Personalize: note the specific ad creative and destination country for:
> - IDP Education — multiple active ad creatives
> - PFEC Global — suspected ads
> - EZY Study Abroad — suspected ads
> - Executive Study Abroad — suspected ads
> - Global Vision — suspected sponsored content

**Framework C — Results Lead** (for follow-ups):
> Subject: *40% more qualified responses — no extra staff*
> → Personalize with local consultancy comparison: "One consultancy in Dhaka..."

**5-touch email sequence template:**

| Touch | Day | Framework | Note |
|-------|-----|-----------|------|
| Email 1 | Day 0 | A — Pain Point | "Your website is closed right now..." |
| Email 2 | Day 3 | B — Competitor (only if ads seen) OR C — Results | "40% more qualified responses" |
| Email 3 | Day 7 | Social proof + case study | "We helped [similar agency]..." |
| Email 4 | Day 12 | Direct question | "Is this a problem you're seeing?" |
| Email 5 | Day 18 | Last attempt | "Closing this thread — happy to hop on a 10-min call" |

### Day 5-7: Intent Signals Free Tier Setup

**PredictLeads free tier setup (100 credits):**
1. Create company list of top 40 leads
2. Set up signal tracking for: job postings, hiring spikes, news events, tech adoption
3. Specifically watch for: new counselor hiring, office expansions, partnership announcements
4. Run discovery queries for similar companies to find more BD agencies
5. **Credit budget:** ~40 credits for initial company tracking + ~30 credits for discovery = 70 credits (save 30 for Week 2)

**Trigify free trial setup:**
1. Create keyword monitors: "study abroad Bangladesh", "overseas education Dhaka", "IELTS consultancy", "admission consultancy"
2. Create competitor account list: IDP Education, PFEC Global, CSB Study Abroad, Sangen Edu
3. Set up role change alerts for target agency decision-makers
4. Monitor LinkedIn engagement patterns
5. **Duration:** 7-day free trial — evaluate before billing

**BuiltWith Chrome extension:**
1. Look up tech stack for top 10 Platinum/Gold leads
2. Identify: CRM in use, chat widget, analytics tools
3. Note agencies lacking CRM or modern chat → higher need for Nodi AI
4. Personalize outreach with tech stack insights

### Manual Research Plan for Week 1: Target 100 New Leads

| Source | Method | Est. Leads/Day | 5-Day Total |
|--------|--------|---------------|-------------|
| Google Maps "study abroad Dhaka" | Manual scrape | 20 | 100 |
| Facebook Pages — competitors' followers | Manual browse | 15 | 75 |
| Apollo.io Free — search filters | Free tier credits | 10 exports | 50 |
| BD job portals (Bdjobs.com) — agencies hiring counselors | Manual search | 5 | 25 |
| Yellow Pages / business directories | Manual scrape | 10 | 50 |
| **Total** | | | **300** |

**Week 1 target:** 300+ total leads (40 existing + 260 new).

---

## Week 1 Checklist

```
☐ Buy 2 secondary domains ($10-15)
☐ Configure SPF/DKIM/DMARC on all domains
☐ Deploy n8n on $5-10 VPS
☐ Register Apollo.io, Bouncer, Trigify, PredictLeads
☐ ICP-score all 40 existing leads
☐ Fill missing data for all 40 leads
☐ Personalize copy for top 10 Platinum/Gold leads
☐ Set up 5-touch email sequence template
☐ Set up PredictLeads signal tracking (100 credits)
☐ Set up Trigify keyword monitors
☐ Run BuiltWith lookups on top 10 leads
☐ Manual research: target 300+ total leads
☐ Start email warmup on secondary domains (send 2-3 replies/day)
```

---

## Week 2 Actions — After Free/Low-Cost Tools Connected (~$55/mo)

### Day 8-10: Infrastructure Activation

| Item | Cost | Action |
|------|------|--------|
| Instantly Starter | $30/mo | Connect 1 mailbox, set up 5-touch sequence |
| Bouncer (or ZeroBounce) | $15/mo | Validate all leads before first send |
| VPS (already deployed) | $5-10/mo | Running n8n automation |
| **Total recurring** | **~$50-55/mo** | |

**Instantly warmup begins:**
- Connect 1 sending inbox on secondary domain
- 14-day warmup protocol: start with 2-3 emails/day, ramp up
- NO campaign sends until warmup completes (Week 3 earliest)
- Configure sending limits: 30-50 emails/day per mailbox initially

### Day 8-10: Lead Volume Push to 500+

Goal: 500+ leads in the pipeline.

| Lead Source | Target Count | Method |
|-------------|-------------|--------|
| Batch 2 existing | 40 | Already scored |
| Apollo Free exports | 50 | Use 50 export credits across 2 weeks |
| Google Maps manual | 100 | Continue from Week 1 |
| Facebook Pages manual | 75 | Continue from Week 1 |
| Apollo search (saved, not exported) | 200 | Browse but save credits — use enrichment later |
| BD job portal cross-reference | 25 | Compare Bdjobs.com hiring agencies with list |
| PredictLeads discovery queries | 10 | Free credits — "similar to" top ICP accounts |
| **Total** | **~500** | |

### Day 10-12: Email Validation & Segmentation

**Bouncer validation (100 free credits):**
- Validate top 100 Platinum/Gold leads first
- Batch validate remaining 400 leads after validation credits replenish
- Remove any with invalid or catch-all emails

**Apply ICP scoring to all new leads:**
- Tier 1 (80-100): Contact immediately with Framework A
- Tier 2 (60-79): Add to sequence with Framework A → C
- Tier 3 (40-59): Add to nurture drip only
- DQ (<40): Remove from active pipeline

### Day 12-14: Instantly Sequence Configuration

**5-touch email sequence for Tier 1 & Tier 2 leads:**

| Touch | Delay | Framework | Subject Line |
|-------|-------|-----------|-------------|
| 1 | Day 0 | A — Pain Point | "Your website is closed right now. Students aren't." |
| 2 | Day 3 | C — Results | "40% more qualified responses — no extra staff" |
| 3 | Day 7 | Social proof | "One Dhaka consultancy booked 3× more consultations" |
| 4 | Day 12 | Direct ask | "Quick question about your lead handling" |
| 5 | Day 18 | Breakup | Last follow-up before closing thread |

**Framework B variant** (for Tier 1 leads with confirmed ad activity):
- Replace Touch 1 with: "Saw your [Destination] ads. Great creative." (personalized)
- Replace Touch 2 with follow-up on ad performance

### Day 12-14: n8n Workflow Build

**Workflow 1 — Lead Enrichment (low priority until Apollo paid):**
- Input: CSV of leads → Apollo enrich → Bouncer validate → output to clean CSV

**Workflow 2 — Signal Detection (free tier):**
- Input: PredictLeads webhook → check for hiring/expansion signals → Slack notification
- Input: Trigify keyword match → Slack notification

**Workflow 3 — Lead Scoring:**
- Input: New lead → check firmographic criteria → assign tier → route to outreach or nurture

Keep workflows simple. Complex orchestration can wait until Phase 3.

### Week 2: Signal Layer — Evaluate & Decide

**Trigify free trial ends:** Decision by Day 14
- **Keep ($49/mo)** if: keyword monitors detect 15+ relevant signals/week (student intent, agency activity, role changes)
- **Drop** if: BD coverage is too sparse to justify cost

**PredictLeaks free credits continue:**
- Credits replenish monthly — continue tracking top 100 leads for hiring/expansion signals
- Upgrade to paid ($40/mo) only if free credits consistently surface 10+ actionable signals/month

**RB2B — confirmed not suitable** (US-only IPs, no BD coverage). Do not purchase.

---

## Week 2 Checklist

```
☐ Subscribe to Instantly Starter ($30/mo)
☐ Subscribe to Bouncer ($15/mo)
☐ Start Instantly warmup protocol (14 days)
☐ Validate top 100 leads via Bouncer
☐ Push lead volume to 500+ total contacts
☐ Apply ICP scoring to all new leads
☐ Configure 5-touch sequence in Instantly (do NOT send yet)
☐ Build n8n Workflow 1 (lead enrichment pipeline)
☐ Build n8n Workflow 2 (signal detection)
☐ Build n8n Workflow 3 (lead scoring)
☐ Evaluate Trigify trial → keep or drop decision
☐ Evaluate PredictLeads signal quality → decide on paid upgrade
☐ Continue email warmup on secondary domains
```

---

## Week 3 Actions — First 50 Outreach Messages Sent

### Day 15-17: First Outbound Batch (50 Leads)

**After 14-day warmup completes** (started Week 2 Day 8, ready by Day 22 at earliest).

**If warmup is not complete** (started late): Use manual sending with Gmail (Framework A, 25 emails/day max via GMass free tier) as a BURNER approach. But PREFERRED: wait for Instantly warmup.

**First 50 leads to contact (Tier 1 + Tier 2 priority):**

| Priority | Lead | ICP Score | Framework | Personalization Hook |
|----------|------|-----------|-----------|---------------------|
| 1 | IDP Education Bangladesh | 100 | B — Competitor Ref | "700+ partners. Still losing after-hours leads." |
| 2 | CSB Study Abroad | 85 → 93 (Dhaka ×1.1) | B — Competitor Ref | "9,500 students and counting — but 50% inquiry leakage?" |
| 3 | Sangen Edu Ltd | 90 → 99 (Dhaka) | B — Competitor Ref | "Award-winning. 300+ partners. After-hours gap." |
| 4 | Global Vision | 80 → 88 (Dhaka) | A — Pain Point | "20+ countries. But midnight inquiries go nowhere." |
| 5 | Executive Study Abroad | 80 → 88 (Dhaka) | A — Pain Point | "Since 2001. Strong reputation. Leaking leads nightly." |
| 6 | PFEC Global | 75 → 82.5 (Dhaka) | B — Competitor Ref | "Since 2006, 250+ partners. Ads driving traffic — what happens after?" |
| 7 | EZY Study Abroad | 75 → 82.5 (Dhaka) | A — Pain Point | "10,000+ students. Free counselling. But 10 PM messages sit unread." |
| 8-15 | Remaining Gold+ leads | 65-79 | A — Pain Point | Baseline personalized with city + country focus |
| 16-30 | Top Silver leads | 50-64 | A — Pain Point | Standardized with city personalization |
| 31-50 | Remaining qualified | 45+ | A — Pain Point | Sequence entry (will be nurtured) |

**Sending schedule:**
- Day 1 (Mon): 25 emails to Tier 1 leads (top Platinum + Gold)
- Day 2 (Tue): 25 emails to Tier 2 leads (remaining Gold + top Silver)
- Day 3-5: Monitor responses, send follow-ups to opens/clicks
- Day 7: Send Touch 2 (Framework C) to Day 1 recipients who didn't reply

**Daily sending limits per Instantly best practices:**
- 30-50 emails/day per mailbox initially
- Ramp up 10% per week as reputation builds
- Monitor bounce rate: <2% target, >5% pause and review

### Day 15-17: Response Management

**Response handling protocol:**

| Response Type | Action | Owner |
|---------------|--------|-------|
| "Interested, tell me more" | → Send case study PDF + book demo via calendly | CMO |
| "Not right now" | → Add to 90-day nurture; re-score at signal change | CMO |
| "What's the cost?" | → Reply with $39/mo pricing + 14-day free trial offer | CMO |
| "I already use [tool]" | → Note competitor + add +3 bonus modifier to ICP score; send competitor comparison | CMO |
| Bounce (hard) | → Remove from list, update Apollo | Data team |
| Bounce (soft) | → Retry in 72 hours; re-validate email | Data team |
| Spam complaint | → Immediately remove from all lists; review subject line/domain reputation | CMO + DevOps |

### Day 17-19: Follow-up Sequence Activation

**Touch 2 automation (Day 3 after first email):**
- Framework C — Results Lead for non-responders
- Subject: "40% more qualified responses — no extra staff"
- Personalize: Use agency name + city

**Touch 3 (Day 7):**
- Social proof — actual case study or testimonial
- "One Dhaka-based consultancy booked 3× more consultations in 30 days with Nodi AI"

### Day 19-21: Mid-Campaign Review

**Metrics check:**
| Metric | Target | Actual | Action if below |
|--------|--------|--------|-----------------|
| Open rate | >40% | TBD | Review subject lines; test A/B |
| Reply rate | >5% | TBD | Review copy quality; verify ICP match |
| Bounce rate | <2% | TBD | Improve validation process |
| Spam complaints | <0.1% | TBD | Pause and review domain reputation |
| Meetings booked | 5+ from 50 sends | TBD | Improve CTA / offer strength |

**If reply rate <5%:** (ColdIQ benchmark is 15-25% with signals; 1-3% baseline cold — adjust expectations)
- BD market baseline: realistic 1-2% cold, 5-8% with good ICP targeting
- If below 1%: review ICP criteria, check data quality, verify emails are landing in inbox

### Week 3: Intent Signals Activation

**PredictLeads (free credits continue):**
- Monitor hiring signals for all 50 outreach targets
- When an agency posts a new counselor job opening → outreach trigger: "I see you're growing. Here's how to handle 30% more inquiries without burnout."

**Trigify (if kept at $49/mo):**
- Monitor LinkedIn engagement on target agencies
- When an agency posts about university partnerships → outreach trigger: "Congrats on the [University] partnership. Bet your inquiry volume just spiked. Need help handling it?"

**Manual Google Alerts (free):**
- Set up: "study abroad consultancy Dhaka", "new education agency Bangladesh", "overseas admission BD"
- Forward relevant alerts to #outbound Slack channel

---

## Week 3 Checklist

```
☐ Complete 14-day email warmup
☐ Send first 50 outreach messages (Tier 1+2 leads)
☐ Personalize each Framework A/B email with actual agency details
☐ Set up response handling protocol
☐ Activate Touch 2 (Day 3 follow-up) for non-responders
☐ Activate Touch 3 (Day 7 social proof) for non-responders
☐ Run mid-campaign metrics review at 50 sends
☐ Set up Google Alerts for BD study abroad keywords
☐ Monitor PredictLeads signals for reply triggers
☐ Monitor Trigify signals for reply triggers
☐ Begin tracking per-lead response data for ICP refinement
```

---

## KPIs to Track

### Volume KPIs

| KPI | Week 1 Target | Week 2 Target | Week 3 Target | 30-Day Target |
|-----|---------------|---------------|---------------|---------------|
| Total leads in pipeline | 300+ | 500+ | 700+ | 1,000+ |
| Leads scored via ICP | 40 | 300 | 500 | 700+ |
| Leads with validated emails | 0 | 100 | 300 | 500+ |
| Leads with personalization data | 10 | 50 | 100 | 200+ |
| Total Tier 1 (80-100) accounts | 5 | 10 | 20 | 30+ |
| Total Tier 2 (60-79) accounts | 11 | 30 | 50 | 80+ |

### Infrastructure KPIs

| KPI | Week 1 | Week 2 | Week 3 | 30-Day Target |
|-----|--------|--------|--------|---------------|
| Secondary domains configured | 0 → 2 | 2 | 2 | 2-3 |
| SPF/DKIM/DMARC configured | No → Yes | Yes | Yes | Yes |
| n8n deployed | No → Yes | Yes | Yes | Yes |
| Email warmup active | No | Yes | Yes | Yes |
| Instantly connected | No | Yes | Yes | Yes |
| Sequences built | 0 templates | 1 sequence | 1-2 sequences | 3 sequences |
| Validator (Bouncer) active | No | Yes | Yes | Yes |
| n8n workflows live | 0 | 1-3 | 3-4 | 5 |

### Signal KPIs

| KPI | Week 1 | Week 2 | Week 3 | 30-Day Target |
|-----|--------|--------|--------|---------------|
| PredictLeads companies tracked | 0 | 40+ | 100+ | 200+ |
| Trigify keywords monitored | 0 | 5+ | 10+ | 15+ |
| Google Alerts active | 0 | 3+ | 5+ | 5+ |
| Actionable signals caught/week | 0 | 0-2 | 5+ | 10+ |
| Signal-triggered outreaches | 0 | 0 | 3+ | 10+ |

### Outreach KPIs (Week 3+)

| KPI | Week 3 Target | Month 2 Target |
|-----|---------------|----------------|
| Emails sent | 50 | 500+ |
| Open rate | 40%+ | 45%+ |
| Reply rate | 5%+ | 8%+ |
| Meetings booked | 5+ | 25+ |
| Demos completed | 3+ | 15+ |
| Free trials started | 2+ | 10+ |
| Bounce rate | <2% | <2% |
| Unsubscribe rate | <1% | <1% |
| Spam complaints | 0 | <0.1% |
| Signal-triggered reply rate | — | 15%+ |

### Financial KPIs

| KPI | Month 1 | Month 2 |
|-----|---------|---------|
| Total tool spend | ~$55/mo | ~$105-155/mo |
| Cost per lead (tools only) | $0.11 | $0.12-0.18 |
| Cost per email sent | $1.10 | $0.21-0.31 |
| Pipeline value (est. $468/yr per customer) | $0 | $468-1,404 (1-3 customers) |
| Tooling ROI break-even customers needed | N/A | 1 customer/month |

---

## 30-Day Success Definition

### Must Have (Non-Negotiable)

- [ ] **500+ validated leads** in pipeline (from 5 → 500 = 100× growth)
- [ ] **2 secondary domains** configured with SPF/DKIM/DMARC
- [ ] **n8n deployed** with at least 1 workflow (lead scoring automation)
- [ ] **Instantly active** with 1+ sending mailbox warmed up and sending
- [ ] **50+ cold emails sent** to Tier 1 and Tier 2 leads
- [ ] **All 40 Batch 2 leads** scored via ICP matrix with location multipliers
- [ ] **Bouncer validation** used on all outbound emails (<2% bounce rate)
- [ ] **At least 1 signal tool** active (PredictLeads free or Trigify paid)

### Should Have (Strong Indicators)

- [ ] **700+ total leads** in pipeline (stretch goal — 140× growth)
- [ ] **200+ leads** with ICP scores and personalization data
- [ ] **5-touch sequence** running with A/B tested subject lines
- [ ] **5+ meetings booked** from email outreach
- [ ] **3+ demos completed** with qualified prospects
- [ ] **Trigify trial evaluated** with keep/drop recommendation based on actual BD signal volume
- [ ] **2+ free trials** of Nodi AI started
- [ ] **Framework B variant** deployed for ad-running Tier 1 accounts

### Nice to Have (Momentum Builders)

- [ ] **ICP model refined** with first batch of response data (open rate by tier, reply rate by framework)
- [ ] **1 signal-triggered outreach** sent (e.g., "Saw you're hiring counselors" → personalized email)
- [ ] **First WhatsApp follow-up** (Framework A follow-up via WhatsApp Business)
- [ ] **BuiltWith data** collected for top 20 leads' tech stacks
- [ ] **PredictLeads paid upgrade** decision based on signal quality evaluation
- [ ] **Second Instantly mailbox** added for scaling
- [ ] **3 email sequences live**: ICP Tier 1 (personalized), Tier 2 (semi-personalized), Tier 3 (nurture drip)

### Metrics Dashboard for 30-Day Review

| Metric | Current | 30-Day Target | Status |
|--------|---------|---------------|--------|
| Total leads | 5 | 500+ | 🟡 |
| ICP scored leads | 0 | 500+ | 🔴 |
| Emails sent | 0 | 50+ | 🔴 |
| Reply rate | 0% | 5%+ | 🔴 |
| Meetings booked | 0 | 5+ | 🔴 |
| Tooling spend | $0/mo | $55/mo | 🟢 |
| n8n workflows | 0 | 1+ | 🔴 |
| Signal tools active | 0 | 1+ | 🔴 |
| Domains configured | 0 | 2 | 🔴 |

---

## Risk Register

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| **BD market data quality poor** (Apollo has few BD agencies) | Medium | High | Manual Google Maps + Facebook research as backup; 3+ data sources per lead |
| **Email deliverability damaged** | Medium | Critical | Strict validation (Bouncer), conservative sending limits, SPF/DKIM/DMARC on all domains |
| **Low reply rate (<1%)** | Medium | High | A/B test subject lines; try Framework B (competitor reference) as variant; adjust ICP |
| **No budget approval for Instantly/Bouncer** | Medium | High | Use GMass free tier (50/day) + manual validation as fallback — slower but still functional |
| **Trigify has limited BD coverage** | High | Medium | Test heavily in free trial; fall back to PredictLeads free + Google Alerts |
| **Target agencies don't check email** (use WhatsApp/FB primarily) | Medium | Medium | Add WhatsApp follow-up to sequence (manual); track response channel preferences |
| **Warmup period cuts into Week 3 sending target** | High | Medium | Start warmup IMMEDIATELY in Week 1 Day 1; keep secondary domains clean |
| **PredictLeads finds zero hiring signals from BD agencies** | High | Low | Tools still valuable for tech adoption + news signals; adjust expectations |
| **Competition (other tools targeting same agencies)** | Low | Medium | Differentiate on WhatsApp automation + BD-local pricing ($39/mo); mention free trial |
| **Tool spend > $55/mo approved** | Medium | Low | If budget allows, upgrade Apollo to Basic ($49/mo) for full enrichment — biggest ROI upgrade |

---

## Budget Summary

| Item | Week 1 | Week 2 | Week 3 | Total Month 1 |
|------|--------|--------|--------|---------------|
| Domains (2×) | $15 | — | — | **$15 one-time** |
| VPS (n8n) | $10 | $10 | $10 | **$30** ($10/mo) |
| Instantly | — | $30 | $30 | **$60** ($30/mo) |
| Bouncer | — | $15 | $15 | **$30** ($15/mo) |
| Trigify (if kept) | — | $49 | $49 | **$98** ($49/mo) |
| Apollo (if upgraded) | — | — | $49 | **$49** ($49/mo) |
| **Monthly subtotal** | **$25** | **$104 (or $55 without Trigify)** | **$153 (or $55)** | **$55-153/mo** |
| **One-time** | **$15** | **$0** | **$0** | **$15** |
| **Grand total (Month 1)** | | | | **$70-168** |

**Lean scenario (if budget constrained):** $55/mo (Instantly + Bouncer + VPS) — skips Trigify, uses PredictLeads free + Google Alerts for signals
**Growth scenario (if budget approved):** $168/mo — adds Trigify + Apollo Basic

---

## Decision Tree: What to Do If...

### If reply rate <1% after 50 sends:
1. Check inbox placement (use mail-tester.com)
2. Review subject line quality; test Framework B vs A
3. Verify ICP targeting — are we reaching actual decision-makers?
4. Check if BD market prefers WhatsApp over email → pivot channel

### If bounce rate >5%:
1. Pause campaign immediately
2. Re-validate all leads through Bouncer
3. Check SPF/DKIM/DMARC configuration
4. Warm up domain longer before resuming

### If 0 meetings booked after 50 sends:
1. Improve CTA — change from "reply to schedule" to "click here for 2-min demo"
2. Add phone number to sequence (Touch 3 or 4)
3. Test different value proposition (30-minute gap analysis call rather than product demo)
4. Call top 5 Tier 1 leads directly

### If Apollo Free shows <50 BD agencies:
1. Fall back to manual Google Maps + Facebook research
2. Try different industries (education consultants, visa agents)
3. Cross-reference with BD Yellow Pages
4. Consider paying a VA in BD for manual lead research ($50-100 one-time)

---

## Appendix: Lead Priority Queue (First 50 to Contact)

Based on current data, sorted by estimated ICP score:

| Rank | Lead Name | City | Raw Score | Multiplier | Final Score | Tier | Framework |
|------|-----------|------|-----------|------------|-------------|------|-----------|
| 1 | IDP Education Bangladesh | Dhaka | 100 | 1.1 | 100 | 🔥 Tier 1 | B |
| 2 | Sangen Edu Ltd | Dhaka | 90 | 1.1 | 99 | 🔥 Tier 1 | B |
| 3 | CSB Study Abroad | Dhaka | 85 | 1.1 | 93 | 🔥 Tier 1 | B |
| 4 | Global Vision | Dhaka | 80 | 1.1 | 88 | 🔥 Tier 1 | A |
| 5 | Executive Study Abroad | Dhaka | 80 | 1.1 | 88 | 🔥 Tier 1 | A |
| 6 | PFEC Global | Dhaka | 75 | 1.1 | 82 | 🔥 Tier 1 | B |
| 7 | EZY Study Abroad | Dhaka | 75 | 1.1 | 82 | 🔥 Tier 1 | A |
| 8 | AHZ Associates | Dhaka | 75 | 1.1 | 82 | 🔥 Tier 1 | A |
| 9 | MACES | Dhaka | 70 | 1.1 | 77 | ✅ Tier 2 | A |
| 10 | Global Immigration (GiC) | Dhaka | 70 | 1.1 | 77 | ✅ Tier 2 | A |
| 11 | Looks Global Education | Dhaka | 70 | 1.1 | 77 | ✅ Tier 2 | A |
| 12 | BSB Global Network | Dhaka | 65 | 1.1 | 71 | ✅ Tier 2 | A |
| 13 | Pro Info & Edu Consultant | Dhaka | 65 | 1.1 | 71 | ✅ Tier 2 | A |
| 14 | Pinnacle Consultancy Group | Dhaka | 65 | 1.1 | 71 | ✅ Tier 2 | A |
| 15 | Karim and Karim | Dhaka | 65 | 1.1 | 71 | ✅ Tier 2 | A |
| 16 | DCS Educare | Dhaka | 65 | 1.1 | 71 | ✅ Tier 2 | A |
| 17 | Wisdom Education | Dhaka | 65 | 1.1 | 71 | ✅ Tier 2 | A |
| 18 | Migration & Admission Centre | Dhaka | 65 | 1.1 | 71 | ✅ Tier 2 | A |
| 19 | Faith Overseas | Dhaka | 65 | 1.1 | 71 | ✅ Tier 2 | A |
| 20 | IECC | Dhaka | 50 | 1.1 | 55 | ⏳ Tier 3 | Nurture |
| 21 | N&N International | Dhaka | 50 | 1.1 | 55 | ⏳ Tier 3 | Nurture |
| 22 | BIIC | Dhaka | 50 | 1.1 | 55 | ⏳ Tier 3 | Nurture |
| 23 | HBD Services | Dhaka | 55 | 1.1 | 60 | ✅ Tier 2 | A |
| 24 | Sustainable Migration | Dhaka | 55 | 1.1 | 60 | ✅ Tier 2 | A |
| 25 | Edu Wise | Dhaka | 55 | 1.1 | 60 | ✅ Tier 2 | A |
| 26 | NHP Education | Dhaka | 55 | 1.1 | 60 | ✅ Tier 2 | A |
| 27 | GiC Education Limited | Dhaka | 55 | 1.1 | 60 | ✅ Tier 2 | A |
| 28 | Edumig Limited | Dhaka | 55 | 1.1 | 60 | ✅ Tier 2 | A |
| 29 | LEC Abroad | Dhaka | 55 | 1.1 | 60 | ✅ Tier 2 | A |
| 30 | Global Reach Study Consult | Dhaka | 45 | 1.1 | 49 | ⏳ Tier 3 | Nurture |
| 31 | BD Expert Education | Dhaka | 40 | 1.1 | 44 | DQ | Skip |
| 32 | Edulance | Dhaka | 35 | 1.1 | 38 | DQ | Skip |
| 33 | Maximus Education | Dhaka | 35 | 1.1 | 38 | DQ | Skip |
| 34 | Ace Language | Dhaka | 35 | 1.1 | 38 | DQ | Skip |
| 35 | Shakil Education Group | Dhaka | 35 | 1.1 | 38 | DQ | Skip |
| 36 | BHE UNI | Dhaka | 35 | 1.1 | 38 | DQ | Skip |
| 37 | TITAN Consultancy | Dhaka | 25 | 1.1 | 27 | DQ | Skip |
| 38 | NWC Education | Dhaka | 25 | 1.1 | 27 | DQ | Skip |
| 39 | WEMS | Dhaka | 25 | 1.1 | 27 | DQ | Skip |
| 40 | Luminedge Bangladesh | Dhaka | 55 | 1.1 | 60 | ✅ Tier 2 | A |

**First wave (Days 1-2 of Week 3):** Ranks 1-15 (Tier 1 + top Tier 2) = 15 leads
**Second wave (Days 2-3):** Ranks 16-30 (remaining Tier 2 + strong Tier 3) = 15 leads  
**Third wave (Day 4-5):** Ranks 31-40 (Tier 3 nurture + DQ skip) → nurture only, no active outreach

Remaining 20+ leads from the 50-send target come from new leads discovered in Weeks 1-2 research.

---

## Quick Reference: Email Templates Ready for Use

### Framework A — Pain Point Lead (Default)

**Subject:** Your website is closed right now. Students aren't.

*Let me guess — a parent in Dhaka sends a WhatsApp message at 11 PM asking about Canada student visas. Your office closed at 6. That message sits unread until morning.*

*By then, they've messaged three other consultancies.*

**Nodi AI solves it:**
- Answers calls and chats 24/7 — same tone, same knowledge as your best counselor
- Qualifies students in real time (budget, destination, timeline, GPA)
- Books a consultation slot directly into your calendar
- Hands off a fully qualified lead to your team at 9 AM — ready to close

*Want to see it in action? I can show you a 10-minute demo.*

### Framework B — Competitor Reference (For Ad-Running Accounts)

**Subject:** Saw your [Country] ads. You're doing it right — mostly.

*I was scrolling Facebook yesterday and your [Destination/Program] ad popped up. Strong creative. Good targeting.*

*But I clicked through and saw the problem. That lead form goes straight to email or a callback request. No instant response.*

**Nodi AI plugs this leak:**
- When a student lands from your ad at 2 AM, Nodi AI greets them by name, asks qualifying questions, and books the consult — instantly
- Every lead gets an immediate response, warm handoff, and a calendar slot

*You've already done the hard part (good ads). Don't let timing kill your ROI.*

### Framework C — Results Lead (Follow-Up)

**Subject:** 40% more qualified responses — no extra staff

*Last quarter, a study abroad consultancy in Dhaka came to us with a simple problem: they were getting 200+ inquiries a week but only booking 15-20 consultations.*

*After installing Nodi AI, they responded to 100% of inquiries within 30 seconds — and booked 40% more consultations without adding a single staff member.*

*I'd like to offer you a free 14-day trial. No credit card. No commitment.*

---

## Key Dates Summary

| Date | Week | Milestone |
|------|------|-----------|
| Apr 29 | Week 1 | This plan finalized. Infrastructure setup begins. |
| Apr 29-May 3 | Week 1 | Domains bought, DNS configured, n8n deployed. 300+ leads. |
| May 4 | Week 2 | Instantly + Bouncer subscribed. Warmup starts. Target: 500+ leads. |
| May 11 | Week 3 | Warmup complete (if started May 4). First 50 emails sent. |
| May 18 | Week 3 end | Mid-campaign review. 50+ emails sent. 5+ meetings target. |
| May 29 | 30-day mark | Full review. Re-score ICP. Decide on Phase 2 tool upgrades. |

---

*Synthesized from:* gap-analysis-outbound-framework.md, icp-scoring-criteria.md, leads-company-list-batch2.md, copy-frameworks-doc.md, intent-tools-evaluation.md
