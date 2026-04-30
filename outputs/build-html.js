const fs = require('fs');
const path = require('path');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: 'Inter', -apple-system, sans-serif;
  color: #1a1a2e;
  background: #fff;
  line-height: 1.6;
}

.page {
  width: 210mm;
  padding: 45mm 30mm 35mm 30mm;
  page-break-after: always;
  position: relative;
}

/* Header/footer */
.page-header {
  position: absolute;
  top: 15mm;
  left: 30mm;
  right: 30mm;
  display: flex;
  justify-content: space-between;
  font-size: 8pt;
  color: #999;
  border-bottom: 1px solid #eee;
  padding-bottom: 4mm;
}

.page-footer {
  position: absolute;
  bottom: 15mm;
  left: 30mm;
  right: 30mm;
  text-align: center;
  font-size: 8pt;
  color: #ccc;
  border-top: 1px solid #eee;
  padding-top: 4mm;
}

/* Title page */
.title-page {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  min-height: 250mm;
}

.title-page .tag {
  font-size: 9pt;
  color: #0f9e75;
  text-transform: uppercase;
  letter-spacing: 3px;
  margin-bottom: 8mm;
}

.title-page h1 {
  font-size: 36pt;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 3mm;
}

.title-page h2 {
  font-size: 22pt;
  font-weight: 500;
  color: #0f9e75;
  margin-bottom: 12mm;
}

.funnel-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6mm;
  margin: 10mm 0;
  flex-wrap: wrap;
}

.funnel-card {
  background: #f0faf5;
  border: 1px solid #d1f0e5;
  border-radius: 8px;
  padding: 6mm 8mm;
  text-align: center;
  min-width: 100px;
}

.funnel-card .num {
  font-size: 24pt;
  font-weight: 700;
  color: #0f9e75;
}

.funnel-card .label {
  font-size: 8pt;
  color: #666;
  margin-top: 2mm;
}

.funnel-arrow {
  font-size: 18pt;
  color: #0f9e75;
}

.title-meta {
  margin-top: 15mm;
  font-size: 9pt;
  color: #999;
}

.title-meta p { margin: 1mm 0; }

/* Section */
.section-title {
  font-size: 18pt;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 5mm;
  padding-bottom: 3mm;
  border-bottom: 2px solid #0f9e75;
}

.subsection {
  margin-top: 5mm;
}

.subsection h3 {
  font-size: 13pt;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 2mm;
}

.subsection h4 {
  font-size: 11pt;
  font-weight: 600;
  color: #0f9e75;
  margin-bottom: 2mm;
  margin-top: 4mm;
}

p {
  font-size: 9.5pt;
  color: #444;
  margin-bottom: 3mm;
  line-height: 1.7;
}

ul {
  list-style: none;
  padding-left: 0;
  margin-bottom: 3mm;
}

li {
  font-size: 9.5pt;
  color: #444;
  padding: 1.5mm 0 1.5mm 5mm;
  position: relative;
  line-height: 1.6;
}

li::before {
  content: '\\2022';
  color: #0f9e75;
  font-weight: bold;
  position: absolute;
  left: 0;
}

.metric-block {
  display: flex;
  gap: 4mm;
  margin: 4mm 0;
  flex-wrap: wrap;
}

.metric-item {
  flex: 1;
  min-width: 120px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 4mm;
}

.metric-item .label {
  font-size: 7.5pt;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.metric-item .value {
  font-size: 14pt;
  font-weight: 700;
  color: #0f9e75;
  margin-top: 1mm;
}

.metric-item .sub {
  font-size: 7pt;
  color: #aaa;
  margin-top: 0.5mm;
}

/* Tables */
table {
  width: 100%;
  border-collapse: collapse;
  margin: 4mm 0;
  font-size: 9pt;
}

th {
  background: #f0faf5;
  color: #0f9e75;
  font-weight: 600;
  padding: 2.5mm 3mm;
  text-align: left;
  border-bottom: 2px solid #d1f0e5;
}

td {
  padding: 2.5mm 3mm;
  border-bottom: 1px solid #e2e8f0;
  color: #444;
}

tr:last-child td {
  font-weight: 600;
  color: #1a1a2e;
  border-bottom: 2px solid #0f9e75;
}

.code-block {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 4mm;
  margin: 3mm 0;
  font-size: 8.5pt;
  color: #555;
}

.check-item {
  display: flex;
  align-items: flex-start;
  gap: 3mm;
  padding: 1.5mm 0;
}

.check-item .check {
  color: #0f9e75;
  font-weight: bold;
  flex-shrink: 0;
}

.check-item .text {
  font-size: 9.5pt;
  color: #444;
}

.risk-card {
  background: #fff9f0;
  border-left: 3px solid #f0b429;
  padding: 3mm 4mm;
  margin: 3mm 0;
  border-radius: 0 4px 4px 0;
}

.risk-card h4 {
  font-size: 10pt;
  color: #b8860b;
  margin-bottom: 1mm;
}

.risk-card p, .risk-card li {
  font-size: 9pt;
}

.green-card {
  background: #f0faf5;
  border-left: 3px solid #0f9e75;
}

.green-card h4 {
  color: #0f9e75;
}

.yellow-card {
  background: #fffdf0;
  border-left: 3px solid #f0b429;
}

.yellow-card h4 {
  color: #b8860b;
}

.red-card {
  background: #fff0f0;
  border-left: 3px solid #ef4444;
}

.red-card h4 {
  color: #dc2626;
}

@media print {
  body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}
</style>
</head>
<body>

<!-- ========== PAGE 1: TITLE ========== -->
<div class="page">
  <div class="page-header">
    <span>Nodi AI — Confidential</span>
    <span>30-Day Growth Strategy — April 29, 2026</span>
  </div>
  <div class="page-footer">Page 1</div>
  
  <div class="title-page">
    <div class="tag">Growth Strategy</div>
    <h1>Nodi AI</h1>
    <h2>30-Day Growth Sprint</h2>
    <p style="color:#666;font-size:10pt;max-width:140mm;margin-bottom:8mm;">
      Fastest path to <strong style="color:#1a1a2e;">100 paying customers</strong> — 
      targeting 10,000 visitors and 1,000 free sign-ups through 
      organic and outbound channels. Zero ad spend.
    </p>

    <div class="funnel-row">
      <div class="funnel-card">
        <div class="num">10,000</div>
        <div class="label">Target Visitors</div>
      </div>
      <div class="funnel-arrow">→</div>
      <div class="funnel-card">
        <div class="num">1,000</div>
        <div class="label">Free Sign-ups</div>
      </div>
      <div class="funnel-arrow">→</div>
      <div class="funnel-card">
        <div class="num">100</div>
        <div class="label">Paid Subscribers</div>
      </div>
    </div>
    
    <div style="margin-top:6mm;font-size:10pt;color:#0f9e75;">
      Target MRR: <strong>$3,900/mo</strong> &nbsp;·&nbsp; Budget: <strong>$800–1,500</strong>
    </div>

    <div class="title-meta">
      <p>Prepared by: Chief Growth Officer</p>
      <p>Date: April 29, 2026</p>
    </div>
  </div>
</div>

<!-- ========== PAGE 2: EXECUTIVE SUMMARY ========== -->
<div class="page">
  <div class="page-header">
    <span>Nodi AI — Confidential</span>
    <span>30-Day Growth Strategy — April 29, 2026</span>
  </div>
  <div class="page-footer">Page 2</div>

  <div class="section-title">Executive Summary</div>
  
  <p>Nodi AI is an AI-powered lead management platform at <strong>$39/month</strong> that saves service businesses 2–3 hours per day per team member and eliminates 4–8 hour lead response gaps. The core value proposition: <strong>replace $400–800/month in manual staffing costs for $39/month.</strong></p>

  <p>This 30-day sprint targets a <strong>1% overall visitor-to-paid conversion</strong> through organic and outbound channels exclusively. Zero paid advertising — all growth from natural channels.</p>

  <div class="subsection">
    <h3>Channel Mix (No Paid Ads)</h3>
    <div class="metric-block">
      <div class="metric-item">
        <div class="label">SEO Content</div>
        <div class="value">3,500</div>
        <div class="sub">visitors (35%)</div>
      </div>
      <div class="metric-item">
        <div class="label">LinkedIn</div>
        <div class="value">2,000</div>
        <div class="sub">visitors (20%)</div>
      </div>
      <div class="metric-item">
        <div class="label">Cold Email</div>
        <div class="value">2,000</div>
        <div class="sub">visitors (20%)</div>
      </div>
      <div class="metric-item">
        <div class="label">Organic Social</div>
        <div class="value">1,500</div>
        <div class="sub">visitors (15%)</div>
      </div>
      <div class="metric-item">
        <div class="label">Referrals & Partners</div>
        <div class="value">1,000</div>
        <div class="sub">visitors (10%)</div>
      </div>
    </div>
  </div>

  <div class="subsection">
    <h3>30-Day Phases</h3>
    
    <table>
      <tr>
        <th style="width:25%">Phase</th>
        <th style="width:40%">Key Activities</th>
        <th style="width:15%">Target Traffic</th>
        <th style="width:20%">Target Paid</th>
      </tr>
      <tr>
        <td><strong>Week 1</strong><br><span style="font-size:8pt;color:#888;">Days 1–7</span></td>
        <td>SEO setup, first 2–3 blog posts, cold email launch (500 leads), LinkedIn connections, social profiles</td>
        <td>500</td>
        <td>5</td>
      </tr>
      <tr>
        <td><strong>Week 2</strong><br><span style="font-size:8pt;color:#888;">Days 8–14</span></td>
        <td>3–4 blog posts, 1,000+ cold contacts, LinkedIn DMs, Sara on website chat</td>
        <td>2,000</td>
        <td>20</td>
      </tr>
      <tr>
        <td><strong>Week 3</strong><br><span style="font-size:8pt;color:#888;">Days 15–21</span></td>
        <td>Content repurposing, referral loops, partnerships, scale winning channels</td>
        <td>3,500</td>
        <td>35</td>
      </tr>
      <tr>
        <td><strong>Week 4</strong><br><span style="font-size:8pt;color:#888;">Days 22–30</span></td>
        <td>Max volume, urgency campaigns, email retargeting, final push</td>
        <td>4,000</td>
        <td>40</td>
      </tr>
      <tr>
        <td><strong>TOTAL</strong></td>
        <td></td>
        <td><strong>10,000</strong></td>
        <td><strong>100</strong></td>
      </tr>
    </table>
  </div>
</div>

<!-- ========== PAGE 3: TEAM ROSTER ========== -->
<div class="page">
  <div class="page-header">
    <span>Nodi AI — Confidential</span>
    <span>30-Day Growth Strategy — April 29, 2026</span>
  </div>
  <div class="page-footer">Page 3</div>

  <div class="section-title">Team Roster & Agent Output</div>

  <table>
    <tr>
      <th>Agent</th>
      <th>Role</th>
      <th>Weekly Output</th>
      <th>Reports To</th>
    </tr>
    <tr>
      <td><strong>Sales Commander</strong></td>
      <td>Own end-to-end pipeline: qualify, demo, close.</td>
      <td>10–15 deals · 5–8 demos</td>
      <td>CGO</td>
    </tr>
    <tr>
      <td><strong>Lead Research Specialist</strong></td>
      <td>Identify and enrich prospect lists.</td>
      <td>300–500 leads verified</td>
      <td>Sales Commander</td>
    </tr>
    <tr>
      <td><strong>SDR Agent</strong></td>
      <td>First-touch outreach, BANT qualification.</td>
      <td>150–200 touches</td>
      <td>Sales Commander</td>
    </tr>
    <tr>
      <td><strong>Appointment Setter</strong></td>
      <td>Call qualified leads, schedule demos.</td>
      <td>15–20 demos booked</td>
      <td>Sales Commander</td>
    </tr>
    <tr>
      <td><strong>Closer Agent</strong></td>
      <td>Demo calls, handle objections, close.</td>
      <td>5–8 closed-won</td>
      <td>Sales Commander</td>
    </tr>
    <tr>
      <td><strong>Objection Handler</strong></td>
      <td>Maintain playbook, support sales team.</td>
      <td>20+ scenarios/week</td>
      <td>Sales Commander</td>
    </tr>
    <tr>
      <td><strong>Content Commander</strong></td>
      <td>Blog, social, email nurture, SEO content.</td>
      <td>3–4 posts + case studies</td>
      <td>CGO</td>
    </tr>
    <tr>
      <td><strong>Brand Voice Guardian</strong></td>
      <td>Enforce brand voice across all channels.</td>
      <td>Content review & approval</td>
      <td>Content Commander</td>
    </tr>
    <tr>
      <td><strong>Humanization Reviewer</strong></td>
      <td>Ensure AI outputs feel human.</td>
      <td>Review automation messages</td>
      <td>Content Commander</td>
    </tr>
    <tr>
      <td><strong>Content Repurposing</strong></td>
      <td>Turn posts into videos, carousels, social.</td>
      <td>10+ social assets/week</td>
      <td>Content Commander</td>
    </tr>
    <tr>
      <td><strong>Cold Email Agent</strong></td>
      <td>Build and optimize email sequences.</td>
      <td>500–800 emails, 5 A/B tests</td>
      <td>Outreach Commander</td>
    </tr>
    <tr>
      <td><strong>LinkedIn Outreach</strong></td>
      <td>Connections, DMs, content engagement.</td>
      <td>100+ connections/week</td>
      <td>Outreach Commander</td>
    </tr>
    <tr>
      <td><strong>Sara (AI Agent)</strong></td>
      <td>24/7 website chat + WhatsApp responses.</td>
      <td>100% after-hours coverage</td>
      <td>CGO</td>
    </tr>
    <tr>
      <td><strong>Analytics Commander</strong></td>
      <td>KPIs, reporting, conversion analysis.</td>
      <td>Weekly reports + dashboard</td>
      <td>CGO</td>
    </tr>
  </table>

  <div class="subsection" style="margin-top:5mm;">
    <h3>Budget Allocation</h3>
    <table>
      <tr><th>Item</th><th>Cost</th></tr>
      <tr><td>Email outreach tools (Instantly/Lemlist)</td><td>$100–200</td></tr>
      <tr><td>LinkedIn Sales Navigator</td><td>$100</td></tr>
      <tr><td>Content production</td><td>$300–600</td></tr>
      <tr><td>SEO tools (Ahrefs)</td><td>$100–200</td></tr>
      <tr><td>CRM (HubSpot free)</td><td>$0</td></tr>
      <tr><td>Miscellaneous</td><td>$200–300</td></tr>
      <tr><td><strong>Total</strong></td><td><strong>$800–1,500</strong></td></tr>
    </table>
    <p style="margin-top:2mm;font-size:8pt;color:#888;">Savings vs. ad-based strategy: $1,700–3,400 (no Facebook/Google spend)</p>
  </div>
</div>

<!-- ========== PAGE 4: AGENT TASKS (WEEKS 1-2) ========== -->
<div class="page">
  <div class="page-header">
    <span>Nodi AI — Confidential</span>
    <span>30-Day Growth Strategy — April 29, 2026</span>
  </div>
  <div class="page-footer">Page 4</div>

  <div class="section-title">Agent Tasks — Weeks 1–2</div>

  <div class="subsection">
    <h3>Week 1: Foundation (Days 1–7)</h3>
    <div class="metric-block">
      <div class="metric-item">
        <div class="label">Target</div>
        <div class="value">500</div>
        <div class="sub">visitors · 50 sign-ups · 5 paid</div>
      </div>
    </div>

    <h4>Content Commander</h4>
    <ul>
      <li>Publish 2 SEO blog posts on lead response time + cost of slow follow-up</li>
      <li>Create social media posting calendar for all platforms</li>
      <li>Write email nurture sequence (3 emails) for sign-up onboarding</li>
    </ul>

    <h4>Outreach Commander</h4>
    <ul>
      <li>Set up cold email infrastructure (SPF/DKIM/DMARC, domain warm-up)</li>
      <li>Optimize LinkedIn company + personal profiles</li>
      <li>Build first cold email sequence for 500 study abroad consultancy leads</li>
    </ul>

    <h4>Lead Research Specialist</h4>
    <ul>
      <li>Build enriched list of 500 service business leads (consultancies first)</li>
      <li>Verify phone/email — target 70%+ contact rate</li>
    </ul>

    <h4>Sales Commander</h4>
    <ul>
      <li>Set up CRM pipeline stages (Lead → Contacted → Demo → Closed)</li>
      <li>Create demo script highlighting 2-second response + unified inbox</li>
      <li>Define BANT qualification criteria</li>
    </ul>

    <h4>Analytics Commander</h4>
    <ul>
      <li>Set up conversion tracking (sign-up → paid funnel)</li>
      <li>Create performance dashboard with KPIs: visitors, sign-ups, close rate</li>
    </ul>
  </div>

  <div class="subsection">
    <h3>Week 2: Scale Outreach (Days 8–14)</h3>
    <div class="metric-block">
      <div class="metric-item">
        <div class="label">Target</div>
        <div class="value">2,000</div>
        <div class="sub">visitors · 200 sign-ups · 20 paid</div>
      </div>
    </div>

    <h4>Content Commander</h4>
    <ul>
      <li>Publish 3 blog posts: case study + comparison post + "how to handle 10× leads"</li>
      <li>Launch referral program: "Refer a business, get 1 month free"</li>
      <li>Repurpose Week 1 posts into 6 social assets</li>
    </ul>

    <h4>Outreach Commander</h4>
    <ul>
      <li>Scale cold email to 1,000+ contacts across 3 sequences</li>
      <li>Start LinkedIn DM outreach to 200+ connections</li>
      <li>Launch WhatsApp outreach to first 100 prospects</li>
    </ul>

    <h4>Sales Commander</h4>
    <ul>
      <li>Begin demo calls from inbound sign-ups (target: 8 demos/week)</li>
      <li>SDR calls to leads who opened emails but didn't book</li>
      <li>First A/B test on call scripts</li>
    </ul>

    <h4>Sara (AI Agent)</h4>
    <ul>
      <li>Go live on website chat widget</li>
      <li>Configure automated responses + handoff triggers</li>
      <li>Test with 10 real conversations</li>
    </ul>
  </div>
</div>

<!-- ========== PAGE 5: AGENT TASKS (WEEKS 3-4) ========== -->
<div class="page">
  <div class="page-header">
    <span>Nodi AI — Confidential</span>
    <span>30-Day Growth Strategy — April 29, 2026</span>
  </div>
  <div class="page-footer">Page 5</div>

  <div class="section-title">Agent Tasks — Weeks 3–4</div>

  <div class="subsection">
    <h3>Week 3: Optimize & Amplify (Days 15–21)</h3>
    <div class="metric-block">
      <div class="metric-item">
        <div class="label">Target</div>
        <div class="value">3,500</div>
        <div class="sub">visitors · 350 sign-ups · 35 paid</div>
      </div>
    </div>

    <h4>Content Commander</h4>
    <ul>
      <li>Publish 3–4 blog posts + case study from early paid user</li>
      <li>Turn top 3 posts into carousels, Twitter threads, LinkedIn articles</li>
      <li>Guest post on 1 industry blog</li>
    </ul>

    <h4>Outreach Commander</h4>
    <ul>
      <li>Cold email: 1,500 contacts — drop underperformers, double winners</li>
      <li>LinkedIn: 300+ DMs, daily group engagement (10+ groups)</li>
      <li>Partnership outreach: contact 10 complementary tools for cross-promotion</li>
    </ul>

    <h4>Sales Commander</h4>
    <ul>
      <li>15 demos from inbound + SDR pipeline</li>
      <li>Implement objection handling playbook in every call</li>
      <li>Begin referral asks on close calls</li>
    </ul>
  </div>

  <div class="subsection">
    <h3>Week 4: Final Push (Days 22–30)</h3>
    <div class="metric-block">
      <div class="metric-item">
        <div class="label">Target</div>
        <div class="value">4,000</div>
        <div class="sub">visitors · 400 sign-ups · 40 paid</div>
      </div>
    </div>

    <h4>Content Commander</h4>
    <ul>
      <li>Publish 4 blog posts (highest volume week)</li>
      <li>Launch urgency campaign: "30-day free trial — limited time"</li>
      <li>Daily social media push on all platforms</li>
    </ul>

    <h4>Outreach Commander</h4>
    <ul>
      <li>Cold email: 2,000 contacts across 5 sequences (max volume)</li>
      <li>LinkedIn: 400+ DM conversations</li>
      <li>WhatsApp: 500+ outbound messages</li>
    </ul>

    <h4>Sales Commander</h4>
    <ul>
      <li>20 demos scheduled from inbound + SDR pipeline</li>
      <li>Close push: annual plan offers, discounts for commitment</li>
      <li>Retarget all free users who haven't converted via email sequence</li>
    </ul>
  </div>
</div>

<!-- ========== PAGE 6: RESOURCES & RISKS ========== -->
<div class="page">
  <div class="page-header">
    <span>Nodi AI — Confidential</span>
    <span>30-Day Growth Strategy — April 29, 2026</span>
  </div>
  <div class="page-footer">Page 6</div>

  <div class="section-title">Resources & Risk Management</div>

  <div class="subsection">
    <h3>Setup Checklist</h3>
    <ul>
      <li>Email infrastructure: domain warm-up, SPF/DKIM/DMARC configured</li>
      <li>Lemlist or Instantly with first sequence ready</li>
      <li>LinkedIn Sales Navigator + automation tool</li>
      <li>Blog platform with SEO plugin</li>
      <li>Social media profiles updated (bio, link, cover image)</li>
      <li>Calendly connected to demo booking flow</li>
      <li>CRM set up (HubSpot free tier)</li>
      <li>Google Analytics + Search Console connected</li>
      <li>Website: clear pricing page + chat widget for Sara</li>
    </ul>
  </div>

  <div class="subsection">
    <h3>Content Templates Needed</h3>
    <ol style="list-style:none;padding-left:0;">
      <li><strong>1.</strong> Blog post template (SEO-optimized for service business pain points)</li>
      <li><strong>2.</strong> Cold email sequence (3-email follow-up)</li>
      <li><strong>3.</strong> LinkedIn DM template (connection request + follow-up)</li>
      <li><strong>4.</strong> WhatsApp outreach template (professional + warm)</li>
      <li><strong>5.</strong> Demo call script template</li>
      <li><strong>6.</strong> Objection handling playbook (15+ objections)</li>
      <li><strong>7.</strong> Social media post templates (Instagram, Twitter, LinkedIn)</li>
      <li><strong>8.</strong> Email nurture sequence (welcome → activation → paid push)</li>
      <li><strong>9.</strong> Case study template (problem → solution → results)</li>
      <li><strong>10.</strong> Referral program email + landing page copy</li>
    </ol>
  </div>

  <div class="subsection">
    <h3>Risks & Mitigation</h3>
    
    <div class="risk-card">
      <h4>Low organic traffic in first 2 weeks</h4>
      <p>SEO takes time to compound. Compensate with aggressive cold outreach volume. Double content output if Week 1 traffic is below 70% of target.</p>
    </div>

    <div class="risk-card">
      <h4>Cold email deliverability issues</h4>
      <p>Warm up domains 1–2 weeks before campaign launch. Start with small volumes (50/day) and scale gradually. Monitor bounce rates daily.</p>
    </div>

    <div class="risk-card">
      <h4>Low sign-up to paid conversion</h4>
      <p>Implement in-app activation triggers: complete profile, receive first AI response. Offer limited-time pricing for first 100 sign-ups.</p>
    </div>

    <div class="risk-card">
      <h4>Team bandwidth constraints</h4>
      <p>Prioritize highest-impact activities per agent per week. Cut low-performing tasks after Week 2 review. Consolidate channels if spread too thin.</p>
    </div>
  </div>

  <div class="subsection">
    <h3>Pivot Triggers</h3>
    
    <div class="risk-card green-card">
      <h4>GREEN: On track or ahead</h4>
      <p>Maintain course. Amplify winning channels. Increase budget on what works. Raise targets.</p>
    </div>

    <div class="risk-card yellow-card">
      <h4>YELLOW: Behind by less than 20%</h4>
      <p>Increase outreach volume by 30%. Add one more channel. Run urgency/discount campaigns.</p>
    </div>

    <div class="risk-card red-card">
      <h4>RED: Behind by more than 20%</h4>
      <p>Pivot immediately. Consolidate to 2–3 best-performing channels. Offer aggressive discounts. Extend free trial period.</p>
    </div>
  </div>
</div>

</body>
</html>`;

const outPath = '/home/node/.openclaw/workspace/nodi-growth-office/outputs/30-day-growth-strategy.html';
fs.writeFileSync(outPath, html);
console.log('HTML template written to:', outPath);
console.log('Size:', (Buffer.byteLength(html) / 1024).toFixed(1), 'KB');
