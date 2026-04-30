const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 50, bottom: 50, left: 50, right: 50 },
  info: {
    Title: 'Nodi AI — 30-Day Growth Strategy',
    Author: 'Chief Growth Officer',
    Subject: 'Marketing Strategy',
  }
});

doc.pipe(fs.createWriteStream('/home/node/.openclaw/workspace/nodi-growth-office/outputs/30-day-growth-strategy.pdf'));

let pageNum = 1;

function addPageNum() {
  doc.fontSize(8).font('Helvetica').fillColor('#aaa')
     .text(`Page ${pageNum}`, 50, 785, { align: 'center' });
}

function pageHeader() {
  doc.fontSize(8).font('Helvetica').fillColor('#666')
     .text('Nodi AI — Confidential', 50, 20, { align: 'left' });
  doc.text('30-Day Growth Strategy', { align: 'right' });
  doc.moveDown(0.5);
  addPageNum();
}

function newPage() {
  doc.addPage();
  pageNum++;
  pageHeader();
}

function sectionTitle(text) {
  doc.moveDown(1);
  doc.fontSize(16).font('Helvetica-Bold').fillColor('#0f9e75').text(text);
  doc.moveDown(0.3);
  doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#0f9e75').stroke();
  doc.moveDown(0.5);
}

function heading1(text) {
  doc.moveDown(0.8);
  doc.fontSize(14).font('Helvetica-Bold').fillColor('#1a1a2e').text(text);
  doc.moveDown(0.3);
}

function heading2(text) {
  doc.moveDown(0.5);
  doc.fontSize(12).font('Helvetica-Bold').fillColor('#1a1a2e').text(text);
  doc.moveDown(0.2);
}

function heading3(text) {
  doc.moveDown(0.3);
  doc.fontSize(11).font('Helvetica-Bold').fillColor('#444').text(text);
  doc.moveDown(0.1);
}

function para(text) {
  doc.fontSize(10).font('Helvetica').fillColor('#333').text(text, { align: 'left', lineGap: 4 });
  doc.moveDown(0.2);
}

function bullet(text) {
  doc.fontSize(10).font('Helvetica').fillColor('#333')
     .text(`  \u2022  ${text}`, { indent: 10, lineGap: 3 });
}

function numbered(num, text) {
  doc.fontSize(10).font('Helvetica').fillColor('#333')
     .text(`  ${num}.  ${text}`, { indent: 10, lineGap: 3 });
}

function keyValue(key, value) {
  doc.fontSize(10).font('Helvetica-Bold').fillColor('#1a1a2e').text(`  ${key}: `, { continued: true });
  doc.font('Helvetica').fillColor('#333').text(value);
}

function check(text) {
  doc.fontSize(10).font('Helvetica').fillColor('#0f9e75').text(`  \u2713  ${text}`, { indent: 10, lineGap: 3 });
}

// ===========================
// TITLE PAGE
// ===========================
doc.moveDown(4);
doc.fontSize(28).font('Helvetica-Bold').fillColor('#1a1a2e').text('Nodi AI', { align: 'center' });
doc.moveDown(0.3);
doc.fontSize(20).font('Helvetica-Bold').fillColor('#0f9e75').text('30-Day Growth Strategy', { align: 'center' });
doc.moveDown(0.5);
doc.fontSize(12).font('Helvetica').fillColor('#666').text('Fastest Path to 100 Paying Customers', { align: 'center' });
doc.moveDown(2);

// Funnel
doc.fontSize(10).font('Helvetica').fillColor('#0f9e75').text('CONVERSION FUNNEL', { align: 'center' });
doc.moveDown(0.5);
doc.fontSize(18).font('Helvetica-Bold').fillColor('#1a1a2e').text('10,000 Visitors  \u2192  1,000 Free  \u2192  100 Paid', { align: 'center' });
doc.moveDown(0.3);
doc.fontSize(11).font('Helvetica').fillColor('#0f9e75').text('Target MRR: $3,900/mo', { align: 'center' });
doc.moveDown(3);

// Metric boxes
const boxes = [
  { label: 'Target Visitors', value: '10,000', sub: 'Full funnel goal' },
  { label: 'Free Sign-ups', value: '1,000', sub: '10% conversion rate' },
  { label: 'Paid Subscribers', value: '100', sub: '10% free to paid' },
];

let bx = 65;
boxes.forEach(b => {
  doc.roundedRect(bx, doc.y, 140, 60, 6).fillAndStroke('#f0faf5', '#d1f0e5');
  doc.fillColor('#0f9e75').fontSize(22).font('Helvetica-Bold')
     .text(b.value, bx + 10, doc.y - 50, { width: 120, align: 'center' });
  doc.fillColor('#1a1a2e').fontSize(9).font('Helvetica')
     .text(b.label, bx + 10, doc.y - 26, { width: 120, align: 'center' });
  doc.fillColor('#666').fontSize(7).font('Helvetica')
     .text(b.sub, bx + 10, doc.y - 12, { width: 120, align: 'center' });
  bx += 155;
});
doc.y += 80;

doc.moveDown(1);
doc.fontSize(10).font('Helvetica').fillColor('#666')
   .text('Prepared by: Chief Growth Officer  |  April 29, 2026  |  Confidential', { align: 'center' });
addPageNum();

// ===========================
// PAGE 2: Executive Summary
// ===========================
newPage();
sectionTitle('Executive Summary');

para('Nodi AI is an AI-powered lead management platform at $39/month that saves service businesses 2-3 hrs/day per team member and eliminates 4-8 hour lead response gaps. The core value proposition: replace $400-800/month in manual staffing costs for $39/month.');

para('This 30-day sprint targets a 1% overall visitor-to-paid conversion through organic and outbound channels. Zero paid advertising \u2014 all growth comes from organic and outbound efforts:');

bullet('SEO content marketing (blog posts targeting service business pain points)');
bullet('Cold email outreach to targeted prospect lists');
bullet('LinkedIn outreach and engagement');
bullet('WhatsApp outbound to warm leads');
bullet('Organic social (Instagram, Facebook Pages, Twitter/X, Threads)');
bullet('Referral loops from early users');
bullet('Partnership cross-promotions with complementary tools');
bullet('Website optimization (CRO, landing pages, clear CTAs)');

para('Total estimated budget: $800-1,500 (tools, content production). No ad spend.');

doc.moveDown(1);
sectionTitle('30-Day Timeline');

heading2('Phase 1: Foundation (Week 1)');
bullet('Set up blog + SEO, publish 2-3 posts, launch cold email to 500 leads');
bullet('LinkedIn: 100+ connections, organic social posting begins');
bullet('Target: 500 visitors, 50 sign-ups, 5 paid');

heading2('Phase 2: Scale Outreach (Week 2)');
bullet('3-4 blog posts, cold email to 1,000+ contacts, LinkedIn DMs, Sara on website');
bullet('Target: 2,000 visitors, 200 sign-ups, 20 paid');

heading2('Phase 3: Optimize (Week 3)');
bullet('Double down on winning channels, content repurposing, referral loops, partnerships');
bullet('Target: 3,500 visitors, 350 sign-ups, 35 paid');

heading2('Phase 4: Final Push (Week 4)');
bullet('Max volume on all channels, urgency campaigns, email retargeting to free users');
bullet('Target: 4,000 visitors, 400 sign-ups, 40 paid');

// ===========================
// PAGE 3: Team Roster
// ===========================
newPage();
sectionTitle('Team Roster & Agent Output');

heading2('Sales Commander');
keyValue('Role', 'Own end-to-end sales pipeline. Qualify inbound, manage demos, close deals.');
keyValue('Weekly Output', '10-15 active deals, 5-8 demos, 3-5 closed-won');
keyValue('Team', 'Lead Research, SDR, Appointment Setter, Closer, Objection Handler');

heading2('Lead Research Specialist');
keyValue('Role', 'Identify and enrich prospect lists from target niches. Append contact info.');
keyValue('Weekly Output', '300-500 researched leads with verified contacts');

heading2('SDR Agent');
keyValue('Role', 'First-touch outreach. Qualify leads (BANT). Route to Appointment Setter.');
keyValue('Weekly Output', '150-200 personalized touches/week');

heading2('Appointment Setter');
keyValue('Role', 'Contact qualified leads, schedule demos into Sales Commander calendar.');
keyValue('Weekly Output', '30-40 calls \u2192 15-20 scheduled demos');

heading2('Closer Agent');
keyValue('Role', 'Demo calls, handle pricing objections, negotiate and close.');
keyValue('Weekly Output', '15-20 demos \u2192 5-8 closed-won');

heading2('Objection Handler Agent');
keyValue('Role', 'Maintain objection playbook. Support SDRs/Closer with rebuttals.');
keyValue('Weekly Output', 'Playbook updates + 20+ objection scenarios');

heading2('Content Commander');
keyValue('Role', 'Own content strategy: blog, social, email nurture, case studies. SEO-driven.');
keyValue('Weekly Output', '3-4 blog posts, 1 case study, social assets');
keyValue('Team', 'Brand Voice Guardian, Humanization Reviewer, Content Repurposing');

heading2('Outreach Commander');
keyValue('Role', 'Orchestrate cold email, WhatsApp, LinkedIn, Facebook outbound channels.');
keyValue('Team', 'Cold Email Agent, WhatsApp Outreach, LinkedIn Outreach');

heading2('Cold Email Agent');
keyValue('Weekly Output', '500-800 emails, 5 A/B tests, deliverability monitoring');

heading2('Analytics Commander');
keyValue('Role', 'Own KPIs, dashboards, conversion reporting. Weekly performance reviews.');
keyValue('Team', 'Analytics KPI Auditor, Data Cleanup, Monitoring');

heading2('Sara (AI Agent)');
keyValue('Role', '24/7 automated responses on website chat + WhatsApp. Human handoff.');
keyValue('Output', 'Handles 100% of after-hours leads, routes qualified to Sales');

// ===========================
// PAGE 4: Funnel Math
// ===========================
newPage();
sectionTitle('Funnel & Conversion Math');
para('Zero paid advertising. All traffic from organic and outbound.');

heading2('Channel Mix (No Paid Ads)');

heading3('Content Marketing (SEO) \u2014 35% (3,500 visitors)');
bullet('12-15 SEO-optimized blog posts targeting: "AI lead management", "automate sales follow-up", "chatbot for service businesses", "lead response time software"');

heading3('LinkedIn Outreach \u2014 20% (2,000 visitors)');
bullet('Daily posting, DM campaigns to decision-makers, profile optimization');

heading3('Cold Email Campaigns \u2014 20% (2,000 visitors)');
bullet('Targeted sequences to curated prospect lists. ~2% CTR on 1,500-2,000 sends');

heading3('Organic Social \u2014 15% (1,500 visitors)');
bullet('Instagram, Twitter/X, Threads, Facebook Page. Daily content + engagement');

heading3('Referrals & Partnerships \u2014 10% (1,000 visitors)');
bullet('Referral incentives for early users, cross-promotions, guest posts, newsletter swaps');

para('');

heading2('Conversion Rates');
bullet('Visitor \u2192 Free Sign-up: 10% (1,000 of 10,000)');
bullet('Free \u2192 Paid Subscriber: 10% (100 of 1,000)');
bullet('Overall Visitor \u2192 Paid: 1%');

heading2('Weekly Pacing');
const tableTop = doc.y + 5;
const col = [60, 200, 310, 420];
const headers = ['Week', 'Visitors', 'Sign-ups', 'Paid'];
const rows = [
  ['Week 1', '500', '50', '5'],
  ['Week 2', '2,000', '200', '20'],
  ['Week 3', '3,500', '350', '35'],
  ['Week 4', '4,000', '400', '40'],
  ['TOTAL', '10,000', '1,000', '100'],
];

// Table header
doc.font('Helvetica-Bold').fontSize(9).fillColor('#1a1a2e');
headers.forEach((h, i) => doc.text(h, col[i], doc.y + 2, { width: 100 }));
doc.moveDown(0.8);

// Table rows
rows.forEach((row, ri) => {
  doc.font(ri === 4 ? 'Helvetica-Bold' : 'Helvetica').fontSize(9).fillColor(ri === 4 ? '#1a1a2e' : '#333');
  row.forEach((cell, ci) => doc.text(cell, col[ci], doc.y, { width: 100 }));
  if (ri === 4) { doc.fontSize(9).fillColor('#1a1a2e'); }
  doc.moveDown(0.4);
});

doc.moveDown(1);
heading2('Budget (No Ad Spend)');
bullet('Email tools (Instantly/Lemlist): $100-200');
bullet('LinkedIn Sales Navigator: $100');
bullet('Content production: $300-600');
bullet('SEO tools (Ahrefs): $100-200');
bullet('Miscellaneous: $200-300');
keyValue('Total Budget', '$800-1,500');
doc.moveDown(0.3);
para('Key savings: $1,700-3,400 vs a strategy with Facebook/Google ads.');

// ===========================
// PAGE 5: Agent Tasks Per Week
// ===========================
newPage();
sectionTitle('Agent Tasks Per Week');

heading2('Week 1 \u2014 Foundation (Days 1-7)');

heading3('Content Commander');
bullet('Publish 2 SEO blog posts: "Why Service Businesses Lose Leads Overnight" + "True Cost of Slow Lead Response"');
bullet('Create social posting calendar. Write sign-up nurture sequence (3 emails).');

heading3('Outreach Commander');
bullet('Set up cold email infrastructure (SPF/DKIM/DMARC, warm-up).');
bullet('Optimize LinkedIn profile. Build first cold email sequence for 500 leads.');

heading3('Lead Research');
bullet('Build enriched list of 500 service business leads (consultancies first).');

heading3('Sales Commander');
bullet('Set up CRM pipeline stages. Create demo script. Define BANT criteria.');

heading3('Analytics Commander');
bullet('Set up conversion tracking. Create performance dashboard with key KPIs.');

doc.moveDown(1);

heading2('Week 2 \u2014 Scale Outreach (Days 8-14)');

heading3('Content Commander');
bullet('3 blog posts + case study #1. Launch referral program. Repurpose Week 1 posts.');

heading3('Outreach Commander');
bullet('Scale cold email to 1,000 contacts across 3 sequences. LinkedIn DMs to 200+ connections. WhatsApp to first 100 prospects.');

heading3('Sales Commander');
bullet('8 demos from inbound sign-ups. SDR calls to email openers. A/B test scripts.');

heading3('Sara');
bullet('Go live on website chat widget. Configure handoff triggers. Test 10 conversations.');

doc.moveDown(1);

heading2('Week 3 \u2014 Optimize (Days 15-21)');

heading3('Content Commander');
bullet('3-4 posts + case study from early paid user. Repurpose top posts. Guest post on 1 industry blog.');

heading3('Outreach Commander');
bullet('Cold email: 1,500 contacts, kill underperformers, double winners. LinkedIn: 300+ DMs. Partnership outreach to 10 tools.');

heading3('Sales Commander');
bullet('15 demos from inbound + SDR pipeline. Implement objection playbook. Begin referral asks.');

doc.moveDown(1);

heading2('Week 4 \u2014 Final Push (Days 22-30)');

heading3('Content Commander');
bullet('4 blog posts. Launch urgency campaign. Daily social push on all platforms.');

heading3('Outreach Commander');
bullet('Cold email: 2,000 contacts, 5 sequences. LinkedIn: 400+ DMs. WhatsApp: 500+ outbound.');

heading3('Sales Commander');
bullet('20 demos. Close push: annual plan offers. Retarget free users via email sequences.');

// ===========================
// PAGE 6: Resources & Risks
// ===========================
newPage();
sectionTitle('Tools & Resources Needed');

heading2('Setup Checklist');
check('Email infrastructure: domain warm-up, SPF/DKIM/DMARC configured');
check('Lemlist/Instantly with first sequence ready');
check('LinkedIn Sales Navigator + automation tool');
check('Blog platform with SEO plugin');
check('Social profiles updated (bio, link, cover image)');
check('Calendly connected to demo booking flow');
check('CRM set up (HubSpot free tier)');
check('Google Analytics + Search Console connected');
check('Website: clear pricing page + chat widget for Sara');

heading2('Content Templates (10)');
numbered(1, 'Blog post template (SEO-optimized)');
numbered(2, 'Cold email sequence (3-email follow-up)');
numbered(3, 'LinkedIn DM template');
numbered(4, 'WhatsApp outreach template');
numbered(5, 'Demo call script template');
numbered(6, 'Objection handling playbook (15+ objections)');
numbered(7, 'Social media post templates');
numbered(8, 'Email nurture sequence (welcome \u2192 activation \u2192 paid)');
numbered(9, 'Case study template');
numbered(10, 'Referral program email + landing page copy');

doc.moveDown(1.5);
sectionTitle('Risks & Mitigation');

heading3('Low organic traffic in first 2 weeks');
bullet('SEO takes time \u2014 compensate with aggressive cold outreach. Double content output if behind.');

heading3('Cold email deliverability issues');
bullet('Warm up domains 1-2 weeks before. Start small volume, scale gradually.');

heading3('Low sign-up to paid conversion');
bullet('In-app activation triggers (profile completion, first AI response). Limited-time pricing for first 100.');

heading3('Team bandwidth');
bullet('Prioritize highest-impact activities. Cut low-performing tasks after Week 2 review.');

heading2('Pivot Triggers');
bullet('GREEN: On track \u2014 maintain, amplify winners');
bullet('YELLOW: Behind <20% \u2014 increase volume, add one channel');
bullet('RED: Behind >20% \u2014 consolidate to 2-3 best channels, offer discounts');

doc.moveDown(1.5);
sectionTitle('Daily/Weekly CGO Checklist');

heading3('Each Morning');
bullet('Check yesterday traffic + sign-ups (Analytics Commander report)');
bullet('Review new paid subscribers + source attribution');
bullet('Check for blocked tasks or agent escalations');

heading3('Each Week');
bullet('Monday: Present weekly results + plan to CEO');
bullet('Wednesday: Mid-week pacing check against targets');
bullet('Friday: Review what worked, kill what didn\'t, plan next week');

// Footer
addPageNum();

doc.end();
console.log('PDF generated successfully.');
