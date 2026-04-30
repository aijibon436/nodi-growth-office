// config/agent-training-scheduler.js
// BullMQ scheduled jobs for each agent's daily 2-hour training block
// 5 agents × 4 blocks each = 20 recurring jobs (Mon-Fri, 09:30-11:30 UTC)

const { Queue, Worker } = require('bullmq');
const Redis = require('ioredis');
const { CHANNELS, createPubSubMessage } = require('./pubsub-channels');

const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
};

// Queue that holds all agent training jobs
const trainingQueue = new Queue('agent-training', { connection });

// ============================================================
// Training Schedule Definition
// ============================================================
const AGENTS = ['frontend', 'backend', 'qa', 'ux', 'devops'];

const AGENT_TRAINING_SCHEDULE = {
  frontend: {
    scan:     { cron: '30 9 * * 1-5', topic: 'React blog, Vite changelog, TkDodo blog, Tailwind releases, web.dev, CSS-Tricks' },
    deep:     { cron: '0 10 * * 1-5',  topic: 'Mon:Fiber/Reconciliation | Tue:Performance/Bundle | Wed:WCAG 2.2 | Thu:Sockeio+Zustand | Fri:Design system patterns' },
    hands_on: { cron: '30 10 * * 1-5', topic: 'Build tiny demo / Refactor 1 component / Benchmark 2 approaches' },
    reflect:  { cron: '0 11 * * 1-5',  topic: 'Write 1 lesson to procedural memory, post 1 tip in #frontend-tips' },
  },
  backend: {
    scan:     { cron: '30 9 * * 1-5', topic: 'Node.js release notes, PostgreSQL release notes, Redis blog, High Scalability, InfoQ' },
    deep:     { cron: '0 10 * * 1-5',  topic: 'Mon:MVCC/WAL/Vacuum | Tue:Queues/Locks/Streams | Wed:Clinic.js/0x/Heap | Thu:CAP/Consensus/Idempotency | Fri:OWASP/CVEs' },
    hands_on: { cron: '30 10 * * 1-5', topic: 'Run EXPLAIN on 3 slow queries / Write k6 load test / Spike new pattern' },
    reflect:  { cron: '0 11 * * 1-5',  topic: 'Update procedural memory, post optimization in #backend-tips, log ADR' },
  },
  qa: {
    scan:     { cron: '30 9 * * 1-5', topic: 'Playwright releases, Kent C Dodds blog, Ministry of Testing, OWASP updates' },
    deep:     { cron: '0 10 * * 1-5',  topic: 'Mon:Playwright new features | Tue:k6/Lighthouse perf | Wed:axe-core/Pa11y | Thu:ZAP/OWASP scenarios | Fri:Test architecture & flakiness' },
    hands_on: { cron: '30 10 * * 1-5', topic: 'Write 1 E2E flow / Refactor 1 flaky test / Add k6 scenario for heavy endpoint' },
    reflect:  { cron: '0 11 * * 1-5',  topic: 'Update episodic memory with bug patterns, post 1 pattern in #qa-insights' },
  },
  ux: {
    scan:     { cron: '30 9 * * 1-5', topic: 'Figma blog, UX Collective, Smashing Magazine, NN/g, Mobbin, Refactoring UI' },
    deep:     { cron: '0 10 * * 1-5',  topic: 'Mon:Design tokens & systems | Tue:Dashboard & data viz | Wed:WCAG deep | Thu:Motion & micro-interactions | Fri:Research methods' },
    hands_on: { cron: '30 10 * * 1-5', topic: 'Redesign 1 screen using new pattern / Build variant in design system / 5-second test' },
    reflect:  { cron: '0 11 * * 1-5',  topic: 'Update semantic memory ("BD users prefer dense tables"), post pattern in #design-insights' },
  },
  devops: {
    scan:     { cron: '30 9 * * 1-5', topic: 'AWS/GCP blogs, CNCF blog, K8s release notes, HashiCorp blog, KrebsOnSecurity' },
    deep:     { cron: '0 10 * * 1-5',  topic: 'Mon:K8s internals | Tue:Observability (Prom/Grafana) | Wed:CVEs/hardening/IAM | Thu:Backup/DR/replication | Fri:Cost optimization' },
    hands_on: { cron: '30 10 * * 1-5', topic: 'Chaos experiment in staging / Review & tune 1 alert / Optimize 1 Dockerfile' },
    reflect:  { cron: '0 11 * * 1-5',  topic: 'Update runbooks, semantic memory ("Service X leaks after 4d"), post in #devops-insights' },
  },
};

// ============================================================
// Schedule all jobs (run once on startup)
// ============================================================
async function scheduleAllTrainingJobs() {
  for (const agent of AGENTS) {
    const schedule = AGENT_TRAINING_SCHEDULE[agent];
    for (const [block, config] of Object.entries(schedule)) {
      const jobName = `${agent}.training.${block}`;
      
      // Remove existing repeatable jobs for this name (idempotent setup)
      const existing = await trainingQueue.getRepeatableJobs();
      for (const job of existing) {
        if (job.name === jobName) {
          await trainingQueue.removeRepeatableByKey(job.key);
        }
      }

      // Add the repeatable job
      await trainingQueue.add(
        jobName,
        { agent, block, topic: config.topic },
        {
          repeat: { pattern: config.cron },
          jobId: `${jobName}-recurring`,
          removeOnComplete: { age: 7 * 24 * 3600 },  // keep 7 days
          removeOnFail: { age: 30 * 24 * 3600 },       // keep 30 days
        }
      );
      
      console.log(`[Training] Scheduled: ${jobName} | ${config.cron}`);
    }
  }
  console.log(`[Training] All ${AGENTS.length} agents × 4 blocks = ${AGENTS.length * 4} jobs scheduled`);
}

// ============================================================
// Worker: processes each training block
// ============================================================
const trainingWorker = new Worker('agent-training', async (job) => {
  const { agent, block, topic } = job.data;
  const { CHANNELS } = require('./pubsub-channels');
  
  console.log(`[Training] ${agent} starting ${block}: ${topic.substring(0, 60)}...`);

  // Each block writes its output based on type
  let output;
  switch (block) {
    case 'scan':
      output = { key_findings: `Scanned: ${topic}`, key_points: [] };
      break;
    case 'deep':
      output = { topic: topic, key_learnings: [], confidence_score: 0.5 };
      break;
    case 'hands_on':
      output = { action: `Hands-on: ${topic}`, result: 'pending', code_repo: null };
      break;
    case 'reflect':
      output = { lesson: `Reflection on ${topic}`, will_share: true };
      break;
    default:
      output = { note: 'unknown block type' };
  }

  // TODO: In production, each agent actually runs their block.
  // For now, we log the intent and publish to the shared event stream.
  // This is the scaffolding. The agent fills in the real work each day.
  
  const message = createPubSubMessage(
    agent,
    'training.done',
    `Agent ${agent} completed ${block} training: ${topic.substring(0, 60)}`,
    { block, topic, output }
  );

  return { agent, block, topic, output, status: 'completed' };
}, { connection });

// ============================================================
// Error handling
// ============================================================
trainingWorker.on('failed', (job, err) => {
  console.error(`[Training] Job ${job.id} failed:`, err.message);
});

trainingWorker.on('completed', (job) => {
  console.log(`[Training] Job ${job.id} completed for ${job.data.agent}.${job.data.block}`);
});

// ============================================================
// Export
// ============================================================
module.exports = { trainingQueue, trainingWorker, scheduleAllTrainingJobs, AGENT_TRAINING_SCHEDULE };
