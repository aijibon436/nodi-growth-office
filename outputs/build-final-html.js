const fs = require('fs');

const html = `<!DOCTYPE html>
<html><head><meta charset='utf-8'>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1a1a2e;line-height:1.6;font-size:10pt}
.page{page-break-after:always;padding:25mm 20mm 20mm 20mm}
h1{font-size:26pt;font-weight:700;margin-bottom:6mm;color:#1a1a2e}
h2{font-size:14pt;font-weight:600;margin:5mm 0 3mm;color:#0f9e75;border-bottom:2px solid #0f9e75;padding-bottom:2mm}
h3{font-size:11pt;font-weight:600;margin:4mm 0 2mm;color:#1a1a2e}
h4{font-size:10pt;font-weight:600;margin:3mm 0 2mm;color:#0f9e75}
p{font-size:9.5pt;color:#444;margin-bottom:2mm;line-height:1.6}
ul{list-style:none;padding:0;margin:0 0 2mm}
li{font-size:9pt;color:#444;padding:0.8mm 0 0.8mm 4mm;position:relative;line-height:1.5}
li:before{content:'\u2022';color:#0f9e75;font-weight:700;position:absolute;left:0}
strong{color:#1a1a2e}
.metrics{display:flex;gap:3mm;margin:3mm 0;flex-wrap:wrap}
.mc{flex:1;min-width:80px;background:#f0faf5;border:1px solid #d1f0e5;border-radius:5px;padding:3mm;text-align:center}
.mc .mv{font-size:16pt;font-weight:700;color:#0f9e75}
.mc .ml{font-size:7pt;color:#666}
table{width:100%;border-collapse:collapse;margin:3mm 0;font-size:8.5pt}
th{background:#f0faf5;color:#0f9e75;font-weight:600;padding:2mm;text-align:left;border-bottom:2px solid #d1f0e5}
td{padding:2mm;border-bottom:1px solid #eee;color:#444}
tr:last-child td{font-weight:600;color:#1a1a2e;border-bottom:2px solid #0f9e75}
.rc{border-left:3px solid #f0b429;padding:2mm 3mm;margin:2mm 0;background:#fff9f0;border-radius:0 4px}
.rc h4{font-size:9pt;color:#b8860b;margin-bottom:0.5mm;margin-top:0}
.rc p{font-size:8.5pt}
.gc{border-left-color:#0f9e75;background:#f0faf5}
.gc h4{color:#0f9e75}
.yc{border-left-color:#f0b429;background:#fffdf0}
.yc h4{color:#b8860b}
.rc2{border-left-color:#ef4444;background:#fff0f0}
.rc2 h4{color:#dc2626}
.funnel{display:flex;align-items:center;justify-content:center;gap:3mm;margin:5mm 0;flex-wrap:wrap}
.fc{background:#f0faf5;border:1px solid #d1f0e5;border-radius:6px;padding:4mm 6mm;text-align:center;min-width:80px}
.fc .fv{font-size:18pt;font-weight:700;color:#0f9e75}
.fc .fl{font-size:7pt;color:#666}
.fa{font-size:14pt;color:#0f9e75}
</style></head><body>

<!-- PAGE 1 -->
<div class="page" style="display:flex;flex-direction:column;justify-content:center;text-align:center">
  <div style="font-size:8pt;color:#0f9e75;text-transform:uppercase;letter-spacing:3px;margin-bottom:8mm">Growth Strategy</div>
  <h1 style="font-size:30pt">Nodi AI</h1>
  <h2 style="font-size:20pt;border:none;text-align:center">30-Day Growth Sprint</h2>
  <p style="font-size:10pt;color:#666;max-width:140mm;margin:5mm auto 8mm">Fastest path to <strong>100 paying customers</strong> &mdash; targeting 10,000 visitors and 1,000 free sign-ups through organic and outbound channels. Zero ad spend.</p>
  <div class="funnel">
    <div class="fc"><div class="fv">10,000</div><div class="fl">Target Visitors</div></div>
    <div class="fa">→</div>
    <div class="fc"><div class="fv">1,000</div><div class="fl">Free Sign-ups</div></div>
    <div class="fa">→</div>
    <div class="fc"><div class="fv">100</div><div class="fl">Paid Subscribers</div></div>
  </div>
  <div style="font-size:10pt;color:#0f9e75;margin-top:5mm">MRR Target: <strong>$3,900/mo</strong> &nbsp;·&nbsp; Budget: <strong>$800–1,500</strong></div>
  <div style="font-size:8pt;color:#999;margin-top:15mm">Prepared by: Chief Growth Officer &nbsp;|&nbsp; April 29, 2026</div>
</div>

<!-- PAGE 2 -->
<div class="page">
  <h2>Executive Summary</h2>
  <p>Nodi AI is an AI-powered lead management platform at <strong>$39/month</strong> that saves service businesses 2–3 hours/day per team member and eliminates 4–8 hour lead response gaps. Core value: <strong>replace $400–800/month staffing costs for $39/month.</strong></p>
  <p>This 30-day sprint targets <strong>1% visitor-to-paid conversion</strong> through exclusive organic and outbound channels. No paid advertising.</p>
  <h3>Channel Mix (No Paid Ads)</h3>
  <div class="metrics">
    <div class="mc"><div class="mv">3,500</div><div class="ml">SEO Content (35%)</div></div>
    <div class="mc"><div class="mv">2,000</div><div class="ml">LinkedIn (20%)</div></div>
    <div class="mc"><div class="mv">2,000</div><div class="ml">Cold Email (20%)</div></div>
    <div class="mc"><div class="mv">1,500</div><div class="ml">Organic Social (15%)</div></div>
    <div class="mc"><div class="mv">1,000</div><div class="ml">Referrals (10%)</div></div>
  </div>
  <h3>30-Day Phases</h3>
  <table>
    <tr><th>Phase</th><th>Key Activities</th><th>Traffic</th><th>Paid</th></tr>
    <tr><td><strong>Week 1</strong><br><span style="font-size:7pt;color:#888">Days 1–7</span></td><td>SEO setup, 2–3 blog posts, cold email to 500 leads, LinkedIn connections</td><td>500</td><td>5</td></tr>
    <tr><td><strong>Week 2</strong><br><span style="font-size:7pt;color:#888">Days 8–14</span></td><td>3–4 posts, 1,000+ cold contacts, LinkedIn DMs, Sara on website chat</td><td>2,000</td><td>20</td></tr>
    <tr><td><strong>Week 3</strong><br><span style="font-size:7pt;color:#888">Days 15–21</span></td><td>Content repurposing, referral loops, partnerships, scale winners</td><td>3,500</td><td>35</td></tr>
    <tr><td><strong>Week 4</strong><br><span style="font-size:7pt;color:#888">Days 22–30</span></td><td>Max volume, urgency campaigns, email retargeting</td><td>4,000</td><td>40</td></tr>
    <tr><td><strong>TOTAL</strong></td><td></td><td><strong>10,000</strong></td><td><strong>100</strong></td></tr>
  </table>
  <h3>Conversion Rates</h3>
  <div class="metrics">
    <div class="mc"><div class="mv">10%</div><div class="ml">Visitor to Free</div></div>
    <div class="mc"><div class="mv">10%</div><div class="ml">Free to Paid</div></div>
    <div class="mc"><div class="mv">1%</div><div class="ml">Visitor to Paid</div></div>
  </div>
</div>

<!-- PAGE 3 -->
<div class="page">
  <h2>Team Roster & Agent Output</h2>
  <table>
    <tr><th>Agent</th><th>Role</th><th>Weekly Output</th><th>Reports To</th></tr>
    <tr><td><strong>Sales Commander</strong></td><td>Own pipeline: qualify, demo, close</td><td>5–8 demos / 3–5 closed</td><td>CGO</td></tr>
    <tr><td><strong>Lead Research</strong></td><td>Enrich prospect lists</td><td>300–500 leads verified</td><td>Sales Commander</td></tr>
    <tr><td><strong>SDR Agent</strong></td><td>First-touch outreach, qualify</td><td>150–200 touches</td><td>Sales Commander</td></tr>
    <tr><td><strong>Appointment Setter</strong></td><td>Call leads, schedule demos</td><td>15–20 demos booked</td><td>Sales Commander</td></tr>
    <tr><td><strong>Closer Agent</strong></td><td>Demo calls, negotiate, close</td><td>5–8 closed-won</td><td>Sales Commander</td></tr>
    <tr><td><strong>Objection Handler</strong></td><td>Playbook, support team</td><td>20+ scenarios/week</td><td>Sales Commander</td></tr>
    <tr><td><strong>Content Commander</strong></td><td>Blog, social, SEO, nurture</td><td>3–4 posts + case studies</td><td>CGO</td></tr>
    <tr><td><strong>Brand Voice Guardian</strong></td><td>Brand consistency</td><td>Content approval</td><td>Content Commander</td></tr>
    <tr><td><strong>Humanization Reviewer</strong></td><td>Humanize AI outputs</td><td>Review messages</td><td>Content Commander</td></tr>
    <tr><td><strong>Content Repurposing</strong></td><td>Posts to videos/carousels</td><td>10+ social assets</td><td>Content Commander</td></tr>
    <tr><td><strong>Cold Email Agent</strong></td><td>Email sequences, A/B tests</td><td>500–800 emails</td><td>Outreach Commander</td></tr>
    <tr><td><strong>LinkedIn Outreach</strong></td><td>Connections, DMs, engagement</td><td>100+ connections</td><td>Outreach Commander</td></tr>
    <tr><td><strong>Sara (AI Agent)</strong></td><td>24/7 chat + WhatsApp</td><td>100% after-hours</td><td>CGO</td></tr>
    <tr><td><strong>Analytics Commander</strong></td><td>KPIs, dashboards, reporting</td><td>Weekly reports</td><td>CGO</td></tr>
  </table>
  <h3>Budget (No Ads)</h3>
  <table>
    <tr><th>Item</th><th>Cost</th></tr>
    <tr><td>Email tools (Instantly/Lemlist)</td><td>$100–200</td></tr>
    <tr><td>LinkedIn Sales Navigator</td><td>$100</td></tr>
    <tr><td>Content production</td><td>$300–600</td></tr>
    <tr><td>SEO tools (Ahrefs)</td><td>$100–200</td></tr>
    <tr><td>CRM (HubSpot free)</td><td>$0</td></tr>
    <tr><td>Miscellaneous</td><td>$200–300</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>$800–1,500</strong></td></tr>
  </table>
  <p style="font-size:7pt;color:#888">Savings vs. ad-based strategy: $1,700–3,400 (no Facebook/Google spend)</p>
</div>

<!-- PAGE 4 -->
<div class="page">
  <h2>Week 1: Foundation (Days 1–7)</h2>
  <div class="metrics"><div class="mc"><div class="mv">500</div><div class="ml">visitors &middot; 50 sign-ups &middot; 5 paid</div></div></div>
  <h4>Content Commander</h4>
  <ul><li>2 SEO blog posts on lead response time and cost of slow follow-up</li><li>Social posting calendar across all platforms</li><li>3-email nurture sequence for sign-ups</li></ul>
  <h4>Outreach Commander</h4>
  <ul><li>Email infrastructure setup (SPF/DKIM/DMARC, domain warm-up)</li><li>Optimize LinkedIn company + personal profiles</li><li>First cold email sequence targeting 500 leads</li></ul>
  <h4>Lead Research</h4>
  <ul><li>Build enriched list of 500 service business leads</li><li>Verify phone/email (target 70%+ contact rate)</li></ul>
  <h4>Sales Commander</h4>
  <ul><li>CRM pipeline setup (Lead to Contacted to Demo to Closed)</li><li>Demo script highlighting 2-second response + unified inbox</li><li>Define BANT qualification criteria</li></ul>
  <h4>Analytics Commander</h4>
  <ul><li>Set up conversion tracking (sign-up to paid funnel)</li><li>Create dashboard: visitors, sign-ups, close rate KPIs</li></ul>

  <h2>Week 2: Scale Outreach (Days 8–14)</h2>
  <div class="metrics"><div class="mc"><div class="mv">2,000</div><div class="ml">visitors &middot; 200 sign-ups &middot; 20 paid</div></div></div>
  <h4>Content Commander</h4>
  <ul><li>3 blog posts: case study + comparison + handling 10x leads</li><li>Launch referral program: refer a business, get 1 month free</li><li>Repurpose Week 1 posts into 6 social assets</li></ul>
  <h4>Outreach Commander</h4>
  <ul><li>Scale cold email: 1,000+ contacts across 3 sequences</li><li>Start LinkedIn DM outreach to 200+ connections</li><li>Launch WhatsApp outreach to first 100 prospects</li></ul>
  <h4>Sales Commander</h4>
  <ul><li>8 demos from inbound sign-ups</li><li>SDR calls to email openers who did not book</li><li>First A/B test on call scripts</li></ul>
  <h4>Sara (AI Agent)</h4>
  <ul><li>Go live on website chat widget</li><li>Configure automated responses + handoff triggers</li><li>Test with 10 real conversations</li></ul>
</div>

<!-- PAGE 5 -->
<div class="page">
  <h2>Week 3: Optimize & Amplify (Days 15–21)</h2>
  <div class="metrics"><div class="mc"><div class="mv">3,500</div><div class="ml">visitors &middot; 350 sign-ups &middot; 35 paid</div></div></div>
  <h4>Content Commander</h4>
  <ul><li>3-4 blog posts + case study from early paid user</li><li>Turn top 3 posts into carousels, Twitter threads, LinkedIn articles</li><li>Guest post on 1 industry blog</li></ul>
  <h4>Outreach Commander</h4>
  <ul><li>1,500 email contacts &mdash; kill low-performers, double winners</li><li>300+ LinkedIn DMs, daily engagement in 10+ groups</li><li>Partnership outreach: contact 10 complementary tools</li></ul>
  <h4>Sales Commander</h4>
  <ul><li>15 demos from inbound + SDR pipeline</li><li>Implement objection handling playbook on every call</li><li>Begin referral asks on close calls</li></ul>

  <h2>Week 4: Final Push (Days 22–30)</h2>
  <div class="metrics"><div class="mc"><div class="mv">4,000</div><div class="ml">visitors &middot; 400 sign-ups &middot; 40 paid</div></div></div>
  <h4>Content Commander</h4>
  <ul><li>4 blog posts (highest volume week)</li><li>Launch urgency campaign: limited-time free trial</li><li>Daily social media push on all platforms</li></ul>
  <h4>Outreach Commander</h4>
  <ul><li>2,000 contacts across 5 sequences</li><li>400+ LinkedIn DM conversations</li><li>500+ WhatsApp outbound messages</li></ul>
  <h4>Sales Commander</h4>
  <ul><li>20 demos from inbound + SDR</li><li>Annual plan offers, discounts for commitment</li><li>Retarget free users via email sequences</li></ul>
</div>

<!-- PAGE 6 -->
<div class="page">
  <h2>Resources & Risk Management</h2>
  <h3>Setup Checklist</h3>
  <ul>
    <li>Email infrastructure: domain warm-up, SPF/DKIM/DMARC</li>
    <li>Lemlist/Instantly with first sequence ready</li>
    <li>LinkedIn Sales Navigator + automation tool</li>
    <li>Blog platform with SEO plugin</li>
    <li>Social profiles updated (bio, link, cover)</li>
    <li>Calendly connected to demo booking flow</li>
    <li>CRM set up (HubSpot free tier)</li>
    <li>Google Analytics + Search Console</li>
    <li>Website: clear pricing page + Sara chat widget</li>
  </ul>
  <h3>Content Templates Needed</h3>
  <ol style="list-style:none;padding:0">
    <li><strong>1.</strong> SEO blog post template &nbsp;&nbsp; <strong>6.</strong> Objection playbook (15+)</li>
    <li><strong>2.</strong> Cold email sequence (3 emails) &nbsp;&nbsp; <strong>7.</strong> Social post templates</li>
    <li><strong>3.</strong> LinkedIn DM template &nbsp;&nbsp; <strong>8.</strong> Nurture sequence (welcome to paid)</li>
    <li><strong>4.</strong> WhatsApp outreach template &nbsp;&nbsp; <strong>9.</strong> Case study template</li>
    <li><strong>5.</strong> Demo call script &nbsp;&nbsp; <strong>10.</strong> Referral program copy</li>
  </ol>
  <h3>Risks & Mitigation</h3>
  <div class="rc"><h4>Low organic traffic in first 2 weeks</h4><p>SEO takes time to compound. Compensate with aggressive cold outreach. Double content output if Week 1 is below 70%.</p></div>
  <div class="rc"><h4>Cold email deliverability issues</h4><p>Warm up domains 1-2 weeks before. Start at 50/day, scale gradually. Monitor bounce rates daily.</p></div>
  <div class="rc"><h4>Low sign-up to paid conversion</h4><p>In-app activation triggers: complete profile, first AI response. Limited-time pricing for first 100 sign-ups.</p></div>
  <div class="rc"><h4>Team bandwidth constraints</h4><p>Prioritize highest-impact activities. Cut low-performing tasks after Week 2. Consolidate channels if spread thin.</p></div>
  <h3>Pivot Triggers</h3>
  <div class="rc gc"><h4>GREEN: On track or ahead</h4><p>Maintain course. Amplify winning channels. Raise targets.</p></div>
  <div class="rc yc"><h4>YELLOW: Behind by less than 20%</h4><p>Increase volume by 30%. Add one more channel. Run urgency campaigns.</p></div>
  <div class="rc rc2"><h4>RED: Behind by more than 20%</h4><p>Pivot immediately. Consolidate to 2-3 channels. Aggressive discounts. Extend trial period.</p></div>
</div>

</body></html>`;

const outPath = '/home/node/.openclaw/workspace/nodi-growth-office/outputs/30-day-growth-strategy.html';
fs.writeFileSync(outPath, html);
console.log('HTML written: ' + (Buffer.byteLength(html)/1024).toFixed(1) + ' KB');
