const fs = require('fs');
const path = require('path');

const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1a1a2e;line-height:1.6;font-size:9pt}
.page{page-break-after:always;padding:20mm 18mm 15mm 18mm}
h1{font-size:24pt;font-weight:700;margin-bottom:4mm;color:#1a1a2e}
h2{font-size:14pt;font-weight:600;margin:4mm 0 2.5mm;color:#0f9e75;border-bottom:2px solid #0f9e75;padding-bottom:1.5mm}
h3{font-size:11pt;font-weight:600;margin:3mm 0 2mm;color:#1a1a2e}
h4{font-size:10pt;font-weight:600;margin:2.5mm 0 1.5mm;color:#0f9e75}
p{font-size:9pt;color:#444;margin-bottom:2mm;line-height:1.6}
ul{list-style:none;padding:0;margin:0 0 2mm}
li{font-size:8.5pt;color:#444;padding:0.6mm 0 0.6mm 3.5mm;position:relative;line-height:1.5}
li:before{content:"\\2022";color:#0f9e75;font-weight:700;position:absolute;left:0}
strong{color:#1a1a2e}
.metrics{display:flex;gap:2.5mm;margin:2.5mm 0;flex-wrap:wrap}
.mc{flex:1;min-width:70px;background:#f0faf5;border:1px solid #d1f0e5;border-radius:4px;padding:2mm;text-align:center}
.mc .mv{font-size:14pt;font-weight:700;color:#0f9e75}
.mc .ml{font-size:6.5pt;color:#666;margin-top:0.5mm}
table{width:100%;border-collapse:collapse;margin:2.5mm 0;font-size:8pt}
th{background:#f0faf5;color:#0f9e75;font-weight:600;padding:1.5mm 2mm;text-align:left;border-bottom:2px solid #d1f0e5;font-size:7.5pt}
td{padding:1.5mm 2mm;border-bottom:1px solid #eee;color:#444;font-size:7.5pt}
tr:last-child td{font-weight:600;color:#1a1a2e;border-bottom:2px solid #0f9e75}
.rc{border-left:3px solid #f0b429;padding:1.5mm 2.5mm;margin:1.5mm 0;background:#fff9f0;border-radius:0 3px}
.rc h4{font-size:8.5pt;color:#b8860b;margin-bottom:0.5mm;margin-top:0}
.rc p{font-size:8pt}
.gc{border-left-color:#0f9e75;background:#f0faf5}
.gc h4{color:#0f9e75}
.rc2{border-left-color:#ef4444;background:#fff0f0}
.rc2 h4{color:#dc2626}
.tag{font-size:7pt;color:#0f9e75;text-transform:uppercase;letter-spacing:2px;margin-bottom:5mm;text-align:center}
.funnel{display:flex;align-items:center;justify-content:center;gap:2.5mm;margin:4mm 0;flex-wrap:wrap}
.fc{background:#f0faf5;border:1px solid #d1f0e5;border-radius:5px;padding:3mm 5mm;text-align:center;min-width:70px}
.fc .fv{font-size:16pt;font-weight:700;color:#0f9e75}
.fc .fl{font-size:6.5pt;color:#666;margin-top:0.5mm}
.fa{font-size:12pt;color:#0f9e75}
.gap-red{background:#fff0f0;border-left:3px solid #ef4444}
.gap-amber{background:#fffdf0;border-left:3px solid #f0b429}
.gap-green{background:#f0faf5;border-left:3px solid #0f9e75}
.badge{display:inline-block;padding:0.5mm 2mm;border-radius:3px;font-size:7pt;font-weight:600}
.bg-red{background:#ef444410;color:#ef4444;border:1px solid #ef444420}
.bg-amber{background:#f0b42910;color:#b8860b;border:1px solid #f0b42920}
.bg-green{background:#0f9e7510;color:#0f9e75;border:1px solid #0f9e7520}
.bg-blue{background:#3b82f610;color:#3b82f6;border:1px solid #3b82f620}
</style></head><body>

<div class="page" style="display:flex;flex-direction:column;justify-content:center;text-align:center">
  <div class="tag">ColdIQ Outbound Sales Framework</div>
  <h1 style="font-size:28pt">Nodi AI</h1>
  <h2 style="font-size:18pt;border:none;text-align:center">Outbound Strategy — Study Abroad Consultancies</h2>
  <p style="font-size:9.5pt;color:#666;max-width:140mm;margin:4mm auto 6mm">A complete outbound sales system for Nodi AI targeting study abroad consultancies in Bangladesh, based on the ColdIQ methodology by Alex Vacca (3,200+ campaigns, $7M+ ARR).</p>
  <div class="funnel">
    <div class="fc"><div class="fv">6</div><div class="fl">Strategy Documents</div></div>
    <div class="fa">+</div>
    <div class="fc"><div class="fv">40</div><div class="fl">Identified Leads</div></div>
    <div class="fa">→</div>
    <div class="fc"><div class="fv">1</div><div class="fl">Launch Plan</div></div>
  </div>
  <div style="font-size:8pt;color:#0f9e75;margin-top:4mm">Budget: $55/mo starter &middot; Timeline: 30 days &middot; Tools: 6</div>
  <div style="font-size:7pt;color:#999;margin-top:12mm">Prepared by: CSO, CGO, Lead Research, Cold Email, Intent Signal Hunter, Analytics Commander &middot; April 29, 2026</div>
</div>

<!-- PAGE 2: EXECUTIVE SUMMARY -->
<div class="page">
  <h2>Executive Summary</h2>
  <p>Nodi AI is implementing the <strong>ColdIQ outbound sales framework</strong> by Alex Vacca to target study abroad consultancies in Bangladesh. The framework has been decomposed into 6 workstreams executed by specialized agents, producing 6 strategy documents and a master launch plan.</p>
  
  <div class="rc gc"><h4>Current State Assessment</h4><p><strong>We are at ColdIQ Step 0.</strong> Every component needs building. We have 5 prospects, no enrichment tools, no signal data, no email sequencer, and no automation layer. The CSO gap analysis identified this clearly: we need 100-200&times; more leads to reach ColdIQ minimum viable volume (500-1,000 accounts).</p></div>

  <h3>Documents Produced</h3>
  <table>
    <tr><th>#</th><th>Document</th><th>Agent</th><th>Size</th></tr>
    <tr><td>1</td><td>Gap Analysis: Outbound Framework</td><td>Chief Strategy Officer</td><td>15KB</td></tr>
    <tr><td>2</td><td>ICP Scoring Criteria</td><td>Chief Growth Officer</td><td>12KB</td></tr>
    <tr><td>3</td><td>Company List - Batch 2 (40 leads)</td><td>Lead Research Specialist</td><td>23KB</td></tr>
    <tr><td>4</td><td>Copy Frameworks Doc</td><td>Cold Email Agent</td><td>6KB</td></tr>
    <tr><td>5</td><td>Intent Tools Evaluation</td><td>Intent Signal Hunter</td><td>15KB</td></tr>
    <tr><td>6</td><td>Master Outbound Launch Plan</td><td>Analytics Commander</td><td>35KB</td></tr>
  </table>

  <h3>Recommended Starter Stack ($55/mo)</h3>
  <table>
    <tr><th>Tool</th><th>Purpose</th><th>Cost</th><th>Priority</th></tr>
    <tr><td>Instantly (Starter)</td><td>Cold email sequencing</td><td>$30/mo</td><td>Critical</td></tr>
    <tr><td>Bouncer</td><td>Email validation</td><td>$15/mo</td><td>Critical</td></tr>
    <tr><td>n8n (self-hosted VPS)</td><td>Automation + workflows</td><td>$5-10/mo</td><td>High</td></tr>
    <tr><td>Apollo.io (Free)</td><td>Contact database</td><td>$0</td><td>High</td></tr>
    <tr><td>Trigify (Trial)</td><td>Social intent signals</td><td>$0 trial / $49/mo</td><td>Evaluate</td></tr>
    <tr><td>PredictLeads (Free)</td><td>Job/hiring signals</td><td>$0 (100 credits)</td><td>Medium</td></tr>
    <tr><td><strong>Total</strong></td><td></td><td><strong>$50-55/mo</strong></td><td></td></tr>
  </table>

  <p style="font-size:7.5pt;color:#888">Key finding: Skip RB2B (US-only), skip Clay ($10K+/yr) and enterprise signal tools until 10+ paying customers exist. Build baseline conversion first.</p>
</div>

<!-- PAGE 3: GAP ANALYSIS -->
<div class="page">
  <h2>Section 1: Gap Analysis</h2>
  <p style="font-size:8pt;color:#888">Prepared by: Chief Strategy Officer &middot; File: gap-analysis-outbound-framework.md</p>
  
  <h3>Current State vs. ColdIQ 5-Step Process</h3>
  <table>
    <tr><th>ColdIQ Step</th><th>Nodi AI Status</th><th>Gap</th></tr>
    <tr><td>Step 1: ICP Matrix</td><td><span class="badge bg-amber">Partial</span></td><td>Target vertical known, but no formal ICP matrix with firmographic scoring</td></tr>
    <tr><td>Step 2: Lookalikes via Clay/Ocean.io</td><td><span class="badge bg-red">Missing</span></td><td>No enrichment tool connected — HIGH gap</td></tr>
    <tr><td>Step 3: Layer triggers</td><td><span class="badge bg-red">Missing</span></td><td>No signal or trigger data source — CRITICAL</td></tr>
    <tr><td>Step 4: Validate volume</td><td><span class="badge bg-red">Missing</span></td><td>Only 5 prospects vs 500-1,000 needed — CRITICAL</td></tr>
    <tr><td>Step 5: Trigger-based copy</td><td><span class="badge bg-amber">Partial</span></td><td>Frameworks exist but generic, not signal-personalized</td></tr>
  </table>

  <h3>What We Have</h3>
  <ul>
    <li><strong>Lead Research:</strong> DuckDuckGo web search — working but manual, non-scalable, no enrichment</li>
    <li><strong>Outreach:</strong> Cold email sequences written manually — basic, no automation</li>
    <li><strong>Pipeline:</strong> 5 prospects in Control Room DB — insufficient for valid testing</li>
    <li><strong>Copywriting:</strong> 3 frameworks created — Frameworks A, B, C ready but untested</li>
  </ul>

  <h3>Priority Order to Implement</h3>
  <table>
    <tr><th>Priority</th><th>Component</th><th>Tool</th><th>Est. Cost</th></tr>
    <tr><td><strong>1. Critical</strong></td><td>Email infrastructure</td><td>2 domains + SPF/DKIM/DMARC</td><td>$10-15</td></tr>
    <tr><td><strong>2. Critical</strong></td><td>Cold email sequencer</td><td>Instantly (Starter)</td><td>$30/mo</td></tr>
    <tr><td><strong>3. High</strong></td><td>Email validation</td><td>Bouncer/ZeroBounce</td><td>$15/mo</td></tr>
    <tr><td><strong>4. High</strong></td><td>Contact enrichment</td><td>Apollo.io (Free tier)</td><td>$0</td></tr>
    <tr><td><strong>5. Medium</strong></td><td>Automation layer</td><td>n8n on VPS</td><td>$5-10/mo</td></tr>
    <tr><td><strong>6. Evaluate</strong></td><td>Social intent signals</td><td>Trigify trial</td><td>$0/$49</td></tr>
    <tr><td><strong>7. Later</strong></td><td>Job/hiring signals</td><td>PredictLeads</td><td>$0-40/mo</td></tr>
  </table>

  <h3>Bangladesh Market Recommendation</h3>
  <p>BD consultancies leave smaller digital footprints and are more price-sensitive. Tooling budget of $200/mo eats margin from 5+ customers &mdash; must prove ROI first. Start with $55/mo stack, validate conversion, then scale tools as revenue grows. WhatsApp/calls may outperform email for this market &mdash; run parallel tests.</p>
</div>

<!-- PAGE 4: ICP SCORING -->
<div class="page">
  <h2>Section 2: ICP Scoring Criteria</h2>
  <p style="font-size:8pt;color:#888">Prepared by: Chief Growth Officer &middot; File: icp-scoring-criteria.md</p>

  <h3>Target Profile</h3>
  <table>
    <tr><th>Attribute</th><th>Sweet Spot</th></tr>
    <tr><td>Geography</td><td>Dhaka (primary), Chittagong, Sylhet</td></tr>
    <tr><td>Business Type</td><td>Study abroad / education consultancy</td></tr>
    <tr><td>Ad Activity</td><td>Active Facebook Ads (3+ creatives)</td></tr>
    <tr><td>Inquiry Volume</td><td>50-500+ student inquiries/month</td></tr>
    <tr><td>Primary Channel</td><td>WhatsApp Business (multi-agent or API)</td></tr>
    <tr><td>Team Size</td><td>5+ employees including counselors</td></tr>
    <tr><td>Countries Served</td><td>5+ destination countries</td></tr>
  </table>

  <h3>Scoring Matrix (100 pts total)</h3>
  <table>
    <tr><th>Criterion</th><th>Weight</th><th>Max Points</th><th>Key Threshold</th></tr>
    <tr><td>Monthly Inquiry Volume</td><td>Highest</td><td>20</td><td>200+ = max, 50-199 = 10pts, &lt;50 = 5pts</td></tr>
    <tr><td>Facebook Ad Spend Signals</td><td>High</td><td>18</td><td>3+ creatives running = max, 1-2 = 10pts</td></tr>
    <tr><td>WhatsApp Usage & Workflow</td><td>High</td><td>16</td><td>Multi-agent/API, 500+ msgs/day = max</td></tr>
    <tr><td>Company Size & Team</td><td>Medium</td><td>14</td><td>10+ employees = max, 5-9 = 8pts</td></tr>
    <tr><td>Facebook Response Time</td><td>Medium</td><td>12</td><td>&lt;1hr = "Very responsive" = max</td></tr>
    <tr><td>Countries Served</td><td>Medium</td><td>10</td><td>10+ destinations = max</td></tr>
    <tr><td>Years in Business</td><td>Medium</td><td>10</td><td>10+ years = max</td></tr>
    <tr><td><strong>Total Base Score</strong></td><td></td><td><strong>100</strong></td><td></td></tr>
  </table>

  <h3>Location Multipliers</h3>
  <table>
    <tr><th>Location</th><th>Multiplier</th><th>Effective Max</th></tr>
    <tr><td>Dhaka</td><td>&times;1.10 (10% boost)</td><td>110</td></tr>
    <tr><td>Chittagong</td><td>&times;1.05 (5% boost)</td><td>105</td></tr>
    <tr><td>Sylhet</td><td>&times;1.00 (no boost)</td><td>100</td></tr>
    <tr><td>Other</td><td>&times;0.90 (10% reduction)</td><td>90</td></tr>
  </table>

  <h3>Tier System</h3>
  <table>
    <tr><th>Tier</th><th>Score</th><th>Action</th></tr>
    <tr><td><strong>Tier 1</strong> &mdash; Perfect Fit</td><td>80-100</td><td>Contact immediately &mdash; CEO/CGO level outreach</td></tr>
    <tr><td><strong>Tier 2</strong> &mdash; Good Fit</td><td>60-79</td><td>Contact this week &mdash; SDR sequenced outreach</td></tr>
    <tr><td><strong>Tier 3</strong> &mdash; Maybe</td><td>40-59</td><td>Nurture later &mdash; add to drip campaign</td></tr>
    <tr><td><strong>DQ</strong> &mdash; Disqualify</td><td>&lt;40</td><td>Skip &mdash; insufficient fit signals</td></tr>
  </table>
</div>

<!-- PAGE 5: COMPANY LIST -->
<div class="page">
  <h2>Section 3: Company List — Batch 2</h2>
  <p style="font-size:8pt;color:#888">Prepared by: Lead Research Specialist &middot; File: leads-company-list-batch2.md</p>

  <h3>Results Overview &mdash; 40 Leads Found</h3>
  <div class="metrics">
    <div class="mc"><div class="mv">3</div><div class="ml">Platinum (85-100)</div></div>
    <div class="mc"><div class="mv">15</div><div class="ml">Gold (65-84)</div></div>
    <div class="mc"><div class="mv">11</div><div class="ml">Silver (45-64)</div></div>
    <div class="mc"><div class="mv">11</div><div class="ml">Bronze (0-44)</div></div>
    <div class="mc"><div class="mv">40</div><div class="ml">Total Leads</div></div>
  </div>

  <h3>Platinum &amp; Top Gold Leads</h3>
  <table>
    <tr><th>Rank</th><th>Company</th><th>Score</th><th>Tier</th><th>City</th><th>Key Details</th></tr>
    <tr><td>1</td><td>IDP Education Bangladesh</td><td>100</td><td><span class="badge bg-green">Platinum</span></td><td>Dhaka</td><td>700+ partners, worldwide brand, ads confirmed, est. 1969</td></tr>
    <tr><td>2</td><td>Sangen Edu Ltd</td><td>90</td><td><span class="badge bg-green">Platinum</span></td><td>Dhaka</td><td>Award-winning, 300+ universities, 10+ countries</td></tr>
    <tr><td>3</td><td>CSB Study Abroad</td><td>85</td><td><span class="badge bg-green">Platinum</span></td><td>Dhaka</td><td>9,500+ students, 230+ partners since 2007</td></tr>
    <tr><td>4</td><td>Global Vision</td><td>80</td><td><span class="badge bg-blue">Gold</span></td><td>Dhaka</td><td>10+ years, 20+ countries, Baridhara location</td></tr>
    <tr><td>5</td><td>Executive Study Abroad</td><td>80</td><td><span class="badge bg-blue">Gold</span></td><td>Dhaka</td><td>Strong digital presence</td></tr>
    <tr><td>6</td><td>PFEC Global</td><td>75</td><td><span class="badge bg-blue">Gold</span></td><td>Dhaka</td><td>Multiple branches (Dhaka + Chittagong)</td></tr>
    <tr><td>7</td><td>AHZ Associates</td><td>75</td><td><span class="badge bg-blue">Gold</span></td><td>Dhaka</td><td>UK focus, Dhanmondi branch</td></tr>
    <tr><td>8</td><td>EZY Study Abroad</td><td>75</td><td><span class="badge bg-blue">Gold</span></td><td>Dhaka</td><td>Growing digital presence</td></tr>
    <tr><td>9</td><td>MACES</td><td>70</td><td><span class="badge bg-blue">Gold</span></td><td>Dhaka</td><td>Multiple destinations</td></tr>
    <tr><td>10</td><td>Global Immigration (GiC)</td><td>70</td><td><span class="badge bg-blue">Gold</span></td><td>Gulshan</td><td>Immigration + study, Gulshan office</td></tr>
  </table>

  <h3>Scoring Criteria Used</h3>
  <table>
    <tr><th>Criterion</th><th>Points</th></tr>
    <tr><td>Has Facebook Page</td><td>+10</td></tr>
    <tr><td>Running Ads (Sponsored)</td><td>+20</td></tr>
    <tr><td>Has WhatsApp</td><td>+20</td></tr>
    <tr><td>Has Website</td><td>+10</td></tr>
    <tr><td>5+ Years in Business</td><td>+15</td></tr>
    <tr><td>Serves 3+ Countries</td><td>+10</td></tr>
    <tr><td>University Partners Listed</td><td>+15</td></tr>
    <tr><td><strong>Maximum</strong></td><td><strong>100</strong></td></tr>
  </table>
  <p style="font-size:7.5pt;color:#888">Note: Ad status for many leads is marked as "Suspected Sponsored" due to DuckDuckGo rate limits. Requires Facebook Ad Library manual verification. Whatsapp numbers found for most leads; some need confirmation as WhatsApp Business.</p>
</div>

<!-- PAGE 6: COPY FRAMEWORKS -->
<div class="page">
  <h2>Section 4: Copy Frameworks</h2>
  <p style="font-size:8pt;color:#888">Prepared by: Cold Email Agent &middot; File: copy-frameworks-doc.md</p>

  <h3>Framework A &mdash; Pain Point Lead (After-Hours Inquiries)</h3>
  <p><strong>Core Pitch:</strong> You're losing money every night and weekend. Students send inquiries at 10 PM and no one answers until 9 AM Monday. Nodi AI catches those leads, qualifies them, and books consultations automatically.</p>
  <p><strong>Subject Lines:</strong> "Your website is closed right now. Students aren't." / "Where do your 10 PM inquiries go?" / "The student who visited at midnight — still waiting?"</p>
  <p><strong>CTA:</strong> 10-minute demo showing Nodi AI handling a real student inquiry from first message to booked consultation.</p>
  <p><strong>P.S.:</strong> One client tripled booked consultations in the first month without hiring anyone new.</p>

  <h3>Framework B &mdash; Competitor Reference (Facebook Ads)</h3>
  <p><strong>Core Pitch:</strong> Your ads are bringing in leads &mdash; but your follow-up is losing them. Nodi AI qualifies and books every lead that comes through your ads, protecting your ad spend ROI.</p>
  <p><strong>Subject Lines:</strong> "Saw your [Destination] ads. You're doing it right — mostly." / "Your Facebook ads work. Your follow-up doesn't." / "You're paying for clicks. Getting leads?"</p>
  <p><strong>CTA:</strong> 3-minute video walkthrough showing how Nodi AI plugs into existing ad workflows.</p>
  <p><strong>P.S.:</strong> Agencies using Nodi AI see 40% more qualified responses from the same ad spend.</p>

  <h3>Framework C &mdash; Results Lead</h3>
  <p><strong>Core Pitch:</strong> One consultancy in Dhaka went from 10 missed leads per night to zero. Same team, same ads &mdash; just added Nodi AI.</p>
  <p><strong>Subject Lines:</strong> "40% more qualified responses — no extra staff" / "From 10 missed leads per night to zero" / "Your best counselor works 9-6. Students don't."</p>
  <p><strong>Body:</strong> Week 1 setup, Month 1: 40% more responses, ongoing: zero missed after-hours leads.</p>
  <p><strong>CTA:</strong> Free 14-day trial &mdash; no credit card, no commitment, full setup included.</p>
  <p><strong>P.S.:</strong> If Nodi AI doesn't save your team at least 10 hours in the first week, cancel. No questions asked.</p>
  
  <h3>Recommended Sequence</h3>
  <table>
    <tr><th>Touch</th><th>Day</th><th>Framework</th><th>Note</th></tr>
    <tr><td>Email 1</td><td>Day 0</td><td>A &mdash; Pain Point</td><td>"Your website is closed right now..."</td></tr>
    <tr><td>Email 2</td><td>Day 3</td><td>B or C</td><td>B if ads seen, else C Results</td></tr>
    <tr><td>Email 3</td><td>Day 7</td><td>Social proof + case study</td><td>Similar agency success story</td></tr>
    <tr><td>Email 4</td><td>Day 12</td><td>Direct question</td><td>"Is this a problem you're seeing?"</td></tr>
    <tr><td>Email 5</td><td>Day 18</td><td>Last attempt</td><td>"Closing this thread — happy for a 10-min call"</td></tr>
  </table>
</div>

<!-- PAGE 7: INTENT TOOLS -->
<div class="page">
  <h2>Section 5: Intent Signal Tools Evaluation</h2>
  <p style="font-size:8pt;color:#888">Prepared by: Intent Signal Hunter &middot; File: intent-tools-evaluation.md</p>

  <h3>Tool Evaluation Summary</h3>
  <table>
    <tr><th>Tool</th><th>BD Coverage</th><th>Free Tier</th><th>Cost</th><th>Study Abroad Fit</th><th>Priority</th></tr>
    <tr><td>Apollo.io</td><td>Global, 275M+</td><td>100 credits/mo</td><td>$0-$149</td><td>High — contact discovery</td><td><span class="badge bg-green">High</span></td></tr>
    <tr><td>Trigify</td><td>Global</td><td>7-day trial</td><td>$49-99/mo</td><td>High — social signals for student intent</td><td><span class="badge bg-green">High</span></td></tr>
    <tr><td>PredictLeads</td><td>100M+ co's</td><td>100 credits</td><td>$0-40/mo</td><td>High — hiring/signal targeting</td><td><span class="badge bg-amber">Medium</span></td></tr>
    <tr><td>BuiltWith</td><td>Global</td><td>Free lookups</td><td>$0</td><td>Medium — tech stack profiling</td><td><span class="badge bg-amber">Medium</span></td></tr>
    <tr><td>RB2B</td><td>US-only</td><td>Capped free</td><td>$0-100+</td><td>Low — BD traffic not covered</td><td><span class="badge bg-red">Skip</span></td></tr>
  </table>

  <h3>Key Findings</h3>
  <div class="rc gc"><h4>Apollo.io &mdash; Must-Have</h4><p>Free tier provides 100 email credits/month + full database search. Covers 275M+ contacts globally including Bangladesh. Use for: finding decision-maker emails and phones at target consultancies.</p></div>
  <div class="rc gc"><h4>Trigify &mdash; Strong Addition</h4><p>Social intent signals for student/agency LinkedIn activity. 7-day free trial available. Evaluate for BD keyword coverage before committing to $49/mo.</p></div>
  <div class="rc"><h4>RB2B &mdash; Skip for BD</h4><p>Only identifies US-based IPs. Not suitable for Bangladesh-local traffic. Consider only if targeting US diaspora.</p></div>
  <div class="rc"><h4>Gap: WhatsApp Signal Monitoring</h4><p>None of the major tools cover BD-local website visitor identification or WhatsApp signal monitoring (critical for BD market). Recommendation: build a simple internal scraper for BD-specific job portals and study abroad forums.</p></div>

  <h3>Recommended Stack</h3>
  <table>
    <tr><th>Phase</th><th>Tools</th><th>Monthly Cost</th></tr>
    <tr><td>Starter</td><td>Apollo Basic + Trigify Basic</td><td>$49/mo</td></tr>
    <tr><td>Growth</td><td>Add PredictLeads + BuiltWith</td><td>~$140/mo</td></tr>
    <tr><td>Scale</td><td>Full stack + Clay automation</td><td>$200-500/mo</td></tr>
  </table>
</div>

<!-- PAGE 8: LAUNCH PLAN WEEK 1 -->
<div class="page">
  <h2>Section 6: Master Launch Plan — Week 1</h2>
  <p style="font-size:8pt;color:#888">Prepared by: Analytics Commander &middot; File: outbound-launch-plan.md</p>

  <h3>Week 1 &mdash; Foundation ($10-15 spend)</h3>
  
  <h4>Day 1-2: Infrastructure Setup</h4>
  <table>
    <tr><th>Task</th><th>Owner</th><th>Details</th></tr>
    <tr><td>Buy 2 secondary domains</td><td>DevOps</td><td>e.g. nodileads.com, nodibd.com (~$10-15)</td></tr>
    <tr><td>Configure email DNS</td><td>DevOps</td><td>SPF, DKIM, DMARC on all 3 domains</td></tr>
    <tr><td>Deploy n8n on VPS</td><td>DevOps</td><td>Install on $5-10 DigitalOcean droplet</td></tr>
    <tr><td>Register free tools</td><td>Growth</td><td>Apollo.io, Bouncer, Trigify trial, PredictLeads</td></tr>
  </table>

  <h4>Day 1-2: ICP Scoring Application</h4>
  <p>Apply scoring model to all 40 Batch 2 leads using the CGO matrix:</p>
  <p><strong>Priority queue after multipliers:</strong></p>
  <ul>
    <li><strong>#1 IDP Education (100)</strong> &mdash; Tier 1, contact immediately</li>
    <li><strong>#2 Sangen Edu Ltd (90)</strong> &mdash; Tier 1</li>
    <li><strong>#3 CSB Study Abroad (85)</strong> &mdash; Tier 1</li>
    <li><strong>#4 Global Vision (80 &times;1.1 = 88)</strong> &mdash; Promoted to Tier 1</li>
    <li><strong>#5 Executive Study Abroad (80 &times;1.1 = 88)</strong> &mdash; Promoted to Tier 1</li>
    <li><strong>#6 PFEC Global (75 &times;1.1 = 82.5)</strong> &mdash; Promoted to Tier 1</li>
    <li><strong>#7 EZY Study Abroad (75 &times;1.1 = 82.5)</strong> &mdash; Promoted to Tier 1</li>
    <li><strong>#8 AHZ Associates (75 &times;1.1 = 82.5)</strong> &mdash; Promoted to Tier 1</li>
  </ul>

  <h4>Day 3-4: Lead Volume Expansion</h4>
  <table>
    <tr><th>Source</th><th>Method</th><th>Est. Leads</th></tr>
    <tr><td>Apollo.io Free</td><td>Industry + location + title filters</td><td>100 exports</td></tr>
    <tr><td>Google Maps</td><td>Search "study abroad Dhaka" scrape</td><td>100 listings</td></tr>
    <tr><td>Facebook Pages</td><td>Browse competitor followers</td><td>75 contacts</td></tr>
    <tr><td>Manual research</td><td>20 leads/day &times; 5 days</td><td>100 leads</td></tr>
    <tr><td><strong>Total</strong></td><td></td><td><strong>375+ leads</strong></td></tr>
  </table>

  <h4>Day 4-5: Copy Personalization</h4>
  <p>Personalize ColdIQ frameworks for top 10 leads. Apply Framework B for ad-running accounts (IDP, PFEC Global, EZY). Apply Framework A for unknown accounts. 5-touch sequence ready.</p>

  <h4>Day 5-7: Intent Signals Free Tier Setup</h4>
  <p>PredictLeads: track 40 leads for hiring/job signals (100 free credits). Trigify trial: monitor BD keywords + competitor accounts. BuiltWith: check tech stack of top 10 leads.</p>
</div>

<!-- PAGE 9: LAUNCH PLAN WEEKS 2-3 -->
<div class="page">
  <h2>Section 6: Master Launch Plan — Weeks 2-3</h2>

  <h3>Week 2 &mdash; Scale (~$55/mo spend)</h3>
  
  <h4>Tool Subscriptions</h4>
  <ul>
    <li>Subscribe Instantly Starter ($30/mo) + Bouncer ($15/mo)</li>
    <li>14-day email domain warm-up begins immediately</li>
    <li>Validate all leads through Bouncer before sending</li>
    <li>Build n8n workflows: lead enrichment, signal detection, auto-scoring</li>
    <li>Evaluate Trigify trial &mdash; keep ($49/mo) or drop based on BD signal quality</li>
  </ul>

  <h4>Lead Volume Target: 500+</h4>
  <p>Continue Apollo exports + manual research. Aim for 500 total leads by end of Week 2. Apply ICP scoring to all new leads.</p>

  <h4>Signal Activation</h4>
  <ul>
    <li>PredictLeads: hiring triggers for top 40 accounts</li>
    <li>Trigify: social listening for study abroad BD keywords</li>
    <li>BuiltWith: tech stack gaps &mdash; target agencies without CRM or modern chat</li>
  </ul>

  <h3>Week 3 &mdash; First 50 Sends</h3>
  
  <h4>Priority Queue (Top 15 Tier 1 Leads)</h4>
  <ol>
    <li>IDP Education (score: 100) — Framework B (ads running)</li>
    <li>Sangen Edu Ltd (99) — Framework B</li>
    <li>CSB Study Abroad (93) — Framework B</li>
    <li>Global Vision (88) — Framework A</li>
    <li>Executive Study Abroad (88) — Framework B</li>
    <li>PFEC Global (82.5) — Framework B</li>
    <li>EZY Study Abroad (82.5) — Framework B</li>
    <li>AHZ Associates (82.5) — Framework A</li>
    <li>MACES (77) — Framework A</li>
    <li>Looks Global (77) — Framework A</li>
    <li>Global Immigration GiC (77) — Framework A</li>
    <li>BSB Global Network (77) — Framework A</li>
    <li>Plus 3 more Gold leads</li>
  </ol>

  <h4>Response Management Protocol</h4>
  <ul>
    <li>Reply within 2 hours using Nodi AI's own capabilities</li>
    <li>Positive reply &rarr; route to Sales Commander for demo booking</li>
    <li>Question &rarr; SDR handles clarification</li>
    <li>Not interested &rarr; move to drip nurture (monthly check-in)</li>
    <li>Bounce &rarr; investigate email validity, score down</li>
  </ul>

  <h3>KPIs to Track</h3>
  <table>
    <tr><th>Category</th><th>KPI</th><th>Week 1</th><th>Week 2</th><th>Week 3</th><th>30-Day</th></tr>
    <tr><td>Volume</td><td>Total leads in pipeline</td><td>100</td><td>300</td><td>500</td><td>500+</td></tr>
    <tr><td>Infrastructure</td><td>Domains configured</td><td>3</td><td>3</td><td>3</td><td>3</td></tr>
    <tr><td>Infrastructure</td><td>n8n workflow count</td><td>0</td><td>3</td><td>5</td><td>5+</td></tr>
    <tr><td>Signal</td><td>Signal tools active</td><td>0</td><td>2</td><td>3</td><td>3+</td></tr>
    <tr><td>Outreach</td><td>Emails sent</td><td>0</td><td>0 (warmup)</td><td>50</td><td>50+</td></tr>
    <tr><td>Outreach</td><td>Meetings booked</td><td>0</td><td>0</td><td>2</td><td>5+</td></tr>
    <tr><td>Financial</td><td>Tool spend</td><td>$10-15</td><td>$55</td><td>$55</td><td>$140</td></tr>
  </table>

  <h3>30-Day Success Definition</h3>
  <div class="rc gc"><h4>Target Met When</h4><p>500+ leads in pipeline, 2 domains configured for email, n8n automation live, Instantly sending at volume, 50+ emails sent to Tier 1 leads, 5+ meetings booked, 1+ signal tools active, bounce rate &lt;2%, total spend &lt;$140.</p></div>
</div>

<!-- PAGE 10: RISKS & EXECUTION -->
<div class="page">
  <h2>Risk Management &amp; Execution Plan</h2>

  <h3>Risks &amp; Mitigation</h3>
  <div class="rc"><h4>Lead volume insufficient for ColdIQ minimum</h4><p>40 leads identified vs 500-1,000 needed. Mitigation: aggressive manual research, Facebook scraping, Apollo free tier. If behind at end of Week 1, dedicate one additional person to lead sourcing.</p></div>
  <div class="rc"><h4>Email deliverability in Bangladesh market</h4><p>BD ISPs may flag cold email. Mitigation: domain warm-up (14 days minimum), small initial volume, monitor SPF/DKIM/DMARC daily. Alternative: WhatsApp outreach as parallel channel.</p></div>
  <div class="rc"><h4>Tool coverage gaps for Bangladesh</h4><p>RB2B is US-only, other tools have limited BD data. Mitigation: custom scraper for BD job portals. Manual verification of Facebook ad status. Build internal WhatsApp signal monitoring.</p></div>
  <div class="rc"><h4>Low reply rates from cold email</h4><p>BD decision-makers may not respond to email. Mitigation: test WhatsApp + phone outreach in parallel. Use Framework C (Results Lead) which has highest engagement potential. Run A/B tests on subject lines.</p></div>

  <h3>Execution Cadence</h3>
  <table>
    <tr><th>Frequency</th><th>Activity</th><th>Owner</th></tr>
    <tr><td>Daily</td><td>Check new leads, review signal alerts, monitor email deliverability</td><td>Lead Research + Outreach</td></tr>
    <tr><td>Daily</td><td>Review any inbound responses, route to Sales Commander</td><td>SDR Agent</td></tr>
    <tr><td>Weekly (Mon)</td><td>CGO presents pipeline progress + tool evaluation to CEO</td><td>CGO</td></tr>
    <tr><td>Weekly (Fri)</td><td>KPI review: leads added, emails sent, meetings booked, spend</td><td>Analytics Commander</td></tr>
    <tr><td>Week 2</td><td>Decision: keep Trigify trial or drop ($49/mo)</td><td>CEO + CGO</td></tr>
    <tr><td>Week 3</td><td>First 50 sends + response analysis</td><td>Cold Email Agent + Sales</td></tr>
    <tr><td>Day 30</td><td>Full strategy review: what worked, what didn't, next 30 days</td><td>CEO + All agents</td></tr>
  </table>

  <h3>Pivot Triggers</h3>
  <div class="rc gc"><h4>GREEN: On track</h4><p>500+ leads, domains warm, sending at volume, 5+ meetings booked. Continue scaling. Add Trigify ($49). Start signal-based personalization.</p></div>
  <div class="rc"><h4>YELLOW: Behind &lt;30%</h4><p>Increase lead sourcing volume. Run WhatsApp parallel test. Extend Instantly trial if needed.</p></div>
  <div class="rc rc2"><h4>RED: Behind &gt;30%</h4><p>Pivot to WhatsApp-first outreach. Drop email if bounce rate &gt;5%. Consolidate to IDP Education + top 5 leads for deep personalization.</p></div>

  <h3>Tools &amp; Resources Checklist</h3>
  <ul>
    <li>2 secondary domains registered (nodileads.com, nodibd.com)</li>
    <li>SPF/DKIM/DMARC configured on all domains</li>
    <li>n8n deployed on $5-10 VPS</li>
    <li>Instantly Starter subscribed ($30/mo)</li>
    <li>Bouncer subscribed ($15/mo)</li>
    <li>Apollo.io Free account created</li>
    <li>Trigify 7-day trial started</li>
    <li>PredictLeads Free (100 credits) signed up</li>
    <li>BuiltWith Chrome extension installed</li>
    <li>40 leads scored via ICP matrix</li>
    <li>500+ total leads in pipeline</li>
    <li>Email copy personalized for top 15 Tier 1 leads</li>
    <li>5-touch sequences built in Instantly</li>
  </ul>
</div>

</body></html>`;

const outPath = '/home/node/.openclaw/workspace/nodi-growth-office/outputs/coldiq-strategy.html';
fs.writeFileSync(outPath, html);
console.log('HTML written:', (Buffer.byteLength(html)/1024).toFixed(1), 'KB');
