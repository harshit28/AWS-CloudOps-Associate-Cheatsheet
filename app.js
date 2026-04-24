/* ============================================================
   AWS CloudOps Cheatsheet — Interactive JS
   ============================================================ */

// ─── THEME TOGGLE ───────────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

function setTheme(theme) {
  body.className = theme;
  themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('theme', theme);
}

themeToggle.addEventListener('click', () => {
  setTheme(body.classList.contains('dark') ? 'light' : 'dark');
});

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);


// ─── TAB NAVIGATION ─────────────────────────────────────────
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${target}`).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});




// ─── GLOBAL SEARCH ──────────────────────────────────────────
const searchData = [
  // format: { name, desc, hook, tab }
  { name: 'CloudWatch', desc: 'Metrics, Alarms, Logs, Dashboards', hook: 'The Control Centre', tab: 'monitoring' },
  { name: 'CloudTrail', desc: 'API call audit logs → S3', hook: 'The Security Camera', tab: 'monitoring' },
  { name: 'AWS Config', desc: 'Track config changes + compliance rules', hook: 'The Inspector', tab: 'monitoring' },
  { name: 'Systems Manager (SSM)', desc: 'Session Manager, Patch, Run Command, Parameter Store', hook: 'Ops Swiss Army Knife', tab: 'monitoring' },
  { name: 'EC2 Auto Scaling', desc: 'Scaling policies: Target Tracking, Step, Scheduled, Predictive', hook: 'Elastic workforce', tab: 'reliability' },
  { name: 'Elastic Load Balancer', desc: 'ALB (L7), NLB (L4), GLB, CLB', hook: 'Traffic cop', tab: 'reliability' },
  { name: 'RDS', desc: 'Managed relational DB. Multi-AZ, Read Replicas, PITR', hook: 'SQL in the cloud', tab: 'reliability' },
  { name: 'Aurora', desc: 'AWS-optimized MySQL/Postgres, 5x faster than RDS', hook: 'Supercharged RDS', tab: 'reliability' },
  { name: 'S3', desc: 'Object storage, 11 9s durability, lifecycle policies', hook: 'Infinite bucket', tab: 'reliability' },
  { name: 'CloudFormation', desc: 'IaC: Templates, Stacks, StackSets, Change Sets, Drift Detection', hook: 'AWS Blueprint Maker', tab: 'deployment' },
  { name: 'Elastic Beanstalk', desc: 'PaaS: deploy apps without managing infra', hook: 'PaaS for devs', tab: 'deployment' },
  { name: 'CodeDeploy', desc: 'Automated code deployments, appspec.yml, Blue/Green', hook: 'Deployment automator', tab: 'deployment' },
  { name: 'IAM', desc: 'Users, Groups, Roles, Policies, SCP, Permission Boundaries', hook: 'The Bouncer', tab: 'security' },
  { name: 'KMS', desc: 'Key Management, Envelope Encryption, CMK', hook: 'The Keymaster', tab: 'security' },
  { name: 'Secrets Manager', desc: 'Store + auto-rotate secrets. Paid.', hook: 'Rotating vault', tab: 'security' },
  { name: 'Parameter Store', desc: 'Store config/secrets free. No auto-rotation.', hook: 'Config vault (free)', tab: 'security' },
  { name: 'WAF', desc: 'Block SQL injection, XSS. Attaches to ALB/CloudFront/APIGW', hook: 'Web firewall', tab: 'security' },
  { name: 'Shield', desc: 'DDoS protection. Standard (free) / Advanced (paid)', hook: 'DDoS Armor', tab: 'security' },
  { name: 'GuardDuty', desc: 'ML threat detection using CloudTrail + VPC Flow + DNS', hook: 'AI Detective', tab: 'security' },
  { name: 'Inspector', desc: 'Vulnerability scanning: EC2, ECR, Lambda', hook: 'Security Scanner', tab: 'security' },
  { name: 'Macie', desc: 'Find PII/sensitive data in S3 with ML', hook: 'S3 Privacy Guard', tab: 'security' },
  { name: 'Security Hub', desc: 'Central security findings dashboard', hook: 'Security HQ', tab: 'security' },
  { name: 'VPC', desc: 'Virtual network: subnets, IGW, NAT, route tables, flow logs', hook: 'Your datacenter', tab: 'networking' },
  { name: 'Route 53', desc: 'DNS + routing policies: weighted, latency, failover, geolocation', hook: 'GPS for traffic', tab: 'networking' },
  { name: 'CloudFront', desc: 'CDN, edge locations, OAC, signed URLs, Lambda@Edge', hook: 'Global speed booster', tab: 'networking' },
  { name: 'Direct Connect', desc: 'Dedicated physical line to AWS. No internet. No default encryption.', hook: 'Private Highway', tab: 'networking' },
  { name: 'Transit Gateway', desc: 'Hub connecting many VPCs + on-prem', hook: 'VPC Hub', tab: 'networking' },
  { name: 'Site-to-Site VPN', desc: 'On-prem to AWS over internet (encrypted)', hook: 'Secure internet tunnel', tab: 'networking' },
  { name: 'EC2 Pricing', desc: 'On-Demand, Reserved, Spot (90% off), Savings Plans, Dedicated', hook: 'Pick your deal', tab: 'cost' },
  { name: 'Cost Explorer', desc: 'Visualize and analyze AWS spending', hook: 'Spending dashboard', tab: 'cost' },
  { name: 'AWS Budgets', desc: 'Alert when costs/usage exceed thresholds', hook: 'Spending alarm', tab: 'cost' },
  { name: 'Trusted Advisor', desc: 'Best practice checks: cost, security, performance, FT, limits', hook: 'AWS Advisor Friend', tab: 'cost' },
  { name: 'Compute Optimizer', desc: 'Right-sizing recommendations for EC2/EBS/Lambda', hook: 'Right-size advisor', tab: 'cost' },
  { name: 'DynamoDB', desc: 'Serverless NoSQL, single-digit ms latency, 400 KB item limit', hook: 'Infinite speed NoSQL', tab: 'services' },
  { name: 'ElastiCache', desc: 'In-memory caching: Redis or Memcached', hook: 'RAM Cache', tab: 'services' },
  { name: 'EBS', desc: 'Block storage for EC2. gp3 max 16 TB. Single AZ.', hook: "EC2's hard drive", tab: 'services' },
  { name: 'EFS', desc: 'Shared NFS file system, multi-EC2, multi-AZ', hook: 'Network drive', tab: 'services' },
  { name: 'SQS', desc: 'Message queue. Max 256 KB. 14-day retention. Visibility timeout 30s.', hook: 'Waiting room', tab: 'services' },
  { name: 'SNS', desc: 'Pub/sub push notifications to many subscribers', hook: 'Megaphone', tab: 'services' },
  { name: 'Lambda', desc: 'Serverless functions. Max 15 min. Max 10 GB RAM.', hook: 'Code without servers', tab: 'services' },
  { name: 'Global Accelerator', desc: 'Route to nearest AWS endpoint via AWS network', hook: 'Global fast lane', tab: 'cost' },
  { name: 'Kinesis', desc: 'Real-time streaming: Streams (process) / Firehose (load to S3/Redshift)', hook: 'Real-time pipe', tab: 'services' },
  { name: 'Step Functions', desc: 'Orchestrate workflows with state machines', hook: 'Workflow conductor', tab: 'services' },
  { name: 'NAT Gateway', desc: 'Outbound-only internet for private subnets. AZ-specific.', hook: 'One-way exit', tab: 'networking' },
  { name: 'Session Manager', desc: 'SSH to EC2 without opening port 22 or using key pairs', hook: 'No key needed', tab: 'monitoring' },
];

const globalSearch = document.getElementById('globalSearch');
const searchResults = document.getElementById('searchResults');

globalSearch.addEventListener('input', () => {
  const q = globalSearch.value.trim().toLowerCase();
  if (!q) { searchResults.classList.add('hidden'); return; }

  const matches = searchData.filter(s =>
    s.name.toLowerCase().includes(q) ||
    s.desc.toLowerCase().includes(q) ||
    s.hook.toLowerCase().includes(q)
  ).slice(0, 8);

  if (!matches.length) { searchResults.classList.add('hidden'); return; }

  searchResults.innerHTML = matches.map(s => `
    <div class="search-item" data-tab="${s.tab}">
      <div class="si-name">${s.name} <small style="color:var(--text2);font-weight:400">→ ${s.hook}</small></div>
      <div class="si-desc">${s.desc}</div>
    </div>
  `).join('');

  searchResults.classList.remove('hidden');

  searchResults.querySelectorAll('.search-item').forEach(el => {
    el.addEventListener('click', () => {
      const targetTab = el.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      const btn = document.querySelector(`.tab-btn[data-tab="${targetTab}"]`);
      if (btn) btn.classList.add('active');
      const content = document.getElementById(`tab-${targetTab}`);
      if (content) content.classList.add('active');
      searchResults.classList.add('hidden');
      globalSearch.value = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrap')) {
    searchResults.classList.add('hidden');
  }
});


// ─── SERVICES FILTER ────────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const svcCards = document.querySelectorAll('.svc-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    svcCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});


// ─── SCENARIO CARDS ─────────────────────────────────────────
const scenarios = [
  { q: 'Need to SSH into EC2 without opening port 22 or using a key pair', a: 'SSM Session Manager', why: 'Session Manager connects via AWS Systems Manager agent — no inbound ports or SSH keys needed.' },
  { q: 'Auto-patch EC2 instances across all your accounts at scale', a: 'SSM Patch Manager', why: 'Patch Manager uses maintenance windows to automatically apply OS patches to managed instances.' },
  { q: 'Store a database password securely with automatic rotation every 30 days', a: 'AWS Secrets Manager', why: 'Secrets Manager has built-in rotation with Lambda. Parameter Store requires manual rotation.' },
  { q: 'Store application configuration values cheaply (non-sensitive)', a: 'SSM Parameter Store (Standard)', why: 'Parameter Store standard tier is free, perfect for config values that don\'t need auto-rotation.' },
  { q: 'Find out WHO deleted an S3 bucket at what time', a: 'AWS CloudTrail', why: 'CloudTrail records all API calls including DeleteBucket, with user identity and timestamp.' },
  { q: 'Check if all EC2 instances comply with your security group rules', a: 'AWS Config + Config Rules', why: 'Config continuously evaluates resource configurations against your defined compliance rules.' },
  { q: 'Reduce read load on RDS database — reads are 80% of traffic', a: 'RDS Read Replicas', why: 'Read Replicas offload read traffic with async replication. Up to 5 replicas per RDS instance.' },
  { q: 'Ensure your RDS database survives an entire Availability Zone failure', a: 'RDS Multi-AZ', why: 'Multi-AZ maintains a synchronous standby replica in a different AZ with automatic failover.' },
  { q: 'Private subnet EC2 instances need to download updates from the internet', a: 'NAT Gateway', why: 'NAT Gateway allows outbound-only internet access for private subnets. Managed, highly available.' },
  { q: 'Connect your on-premises datacenter to AWS with a dedicated private connection', a: 'AWS Direct Connect', why: 'Direct Connect provides a dedicated physical link — consistent bandwidth, no internet, lower latency.' },
  { q: 'Fast DNS failover from a primary region to a DR region', a: 'Route 53 Failover Routing + Health Checks', why: 'Route 53 health checks detect failures and automatically reroute traffic to the secondary endpoint.' },
  { q: 'Restrict S3 bucket access so only CloudFront can read objects', a: 'Origin Access Control (OAC)', why: 'OAC (replacing OAI) restricts S3 access to only your CloudFront distribution via bucket policy.' },
  { q: 'Protect your web application from SQL injection and XSS attacks', a: 'AWS WAF', why: 'WAF provides managed rule groups including SQL injection and XSS protection at Layer 7.' },
  { q: 'Detect if an IAM user is making unusual API calls (potential compromise)', a: 'Amazon GuardDuty', why: 'GuardDuty uses ML to detect anomalous API patterns by analyzing CloudTrail events.' },
  { q: 'Scan EC2 instances for OS vulnerabilities and CVEs automatically', a: 'Amazon Inspector', why: 'Inspector continuously scans EC2 instances and container images for software vulnerabilities.' },
  { q: 'Find sensitive PII data (SSNs, credit cards) stored in S3 buckets', a: 'Amazon Macie', why: 'Macie uses ML to automatically discover and classify sensitive data in S3.' },
  { q: 'Deploy the same CloudFormation stack to 20 AWS accounts simultaneously', a: 'CloudFormation StackSets', why: 'StackSets extends CloudFormation to deploy stacks across multiple accounts and regions in one operation.' },
  { q: 'Most cost-effective EC2 option for a fault-tolerant batch processing job', a: 'Spot Instances', why: 'Spot instances offer up to 90% discount. Ideal for fault-tolerant, flexible, stateless workloads.' },
  { q: 'Best savings for a steady-state 24/7 production workload over 1-3 years', a: 'Reserved Instances or Savings Plans', why: 'Both offer up to 72% savings vs On-Demand for predictable, continuous workloads.' },
  { q: 'Auto scale EC2 to maintain CPU at exactly 60% as load changes', a: 'Target Tracking Scaling Policy', why: 'Target Tracking automatically adjusts capacity to keep your chosen metric at the target value.' },
  { q: 'Deploy new app version with zero downtime and instant rollback capability', a: 'Blue/Green Deployment (Beanstalk or CodeDeploy)', why: 'Blue/Green keeps old version running until new version is validated, then swaps traffic.' },
  { q: 'Centralize security findings from GuardDuty, Inspector, and Macie', a: 'AWS Security Hub', why: 'Security Hub aggregates findings from multiple security services into a single prioritized view.' },
  { q: 'EC2 instances in different AZs need shared file storage', a: 'Amazon EFS (Elastic File System)', why: 'EFS is a managed NFS that can be mounted on multiple EC2 instances across multiple AZs simultaneously.' },
  { q: 'Encrypt data before storing it in S3 — manage your own keys', a: 'SSE-KMS (Server-Side Encryption with KMS)', why: 'SSE-KMS uses your Customer Managed Keys in KMS for full control, audit trail, and rotation.' },
  { q: 'Send alerts to multiple teams when a CloudWatch alarm triggers', a: 'SNS Topic + CloudWatch Alarm', why: 'CloudWatch alarms can publish to SNS topics which fan-out to multiple subscribers (email, Slack, Lambda, etc.).' },
  { q: 'Get recommendations on which EC2 instance type to use to reduce cost', a: 'AWS Compute Optimizer', why: 'Compute Optimizer uses ML to analyze utilization metrics and recommend optimal instance types.' },
  { q: 'A DDoS attack is targeting your application — automatic protection', a: 'AWS Shield Standard', why: 'Shield Standard is automatically enabled for all AWS customers and protects against common DDoS attacks at no cost.' },
  { q: 'Route 10% of traffic to a new version of your app for A/B testing', a: 'Route 53 Weighted Routing', why: 'Weighted routing lets you assign percentage weights to multiple endpoints for traffic splitting.' },
];

const scenarioGrid = document.getElementById('scenarioGrid');

scenarios.forEach((s, i) => {
  const card = document.createElement('div');
  card.className = 'sc-card';
  card.innerHTML = `
    <div class="sc-front">
      <div class="sc-q">${s.q}</div>
      <div class="sc-hint">👆 Click to reveal answer</div>
    </div>
    <div class="sc-back">
      <div class="sc-ans">${s.a}</div>
      <div class="sc-why">${s.why}</div>
    </div>
  `;
  card.addEventListener('click', () => card.classList.toggle('flipped'));
  scenarioGrid.appendChild(card);
});


// ─── QUIZ ───────────────────────────────────────────────────
const quizData = [
  {
    q: 'Which CloudWatch metric is NOT collected by default from EC2 instances?',
    options: ['CPU Utilization', 'Network In/Out', 'Memory Utilization', 'Disk Read Ops'],
    answer: 2,
    explanation: 'Memory Utilization requires the CloudWatch Agent installed on the EC2 instance. CPU, Network, and Disk I/O are collected by default.'
  },
  {
    q: 'You need to allow private EC2 instances to download software updates from the internet. What should you use?',
    options: ['Internet Gateway', 'NAT Gateway', 'VPC Peering', 'Direct Connect'],
    answer: 1,
    explanation: 'NAT Gateway provides outbound-only internet access for private subnets. An Internet Gateway would require a public IP, VPC Peering connects VPCs, and Direct Connect is for on-premises connectivity.'
  },
  {
    q: 'A company needs RDS to automatically failover if an Availability Zone fails. Which feature should be enabled?',
    options: ['Read Replicas', 'Multi-AZ Deployment', 'Aurora Global Database', 'Automated Backups'],
    answer: 1,
    explanation: 'Multi-AZ keeps a synchronous standby replica in a different AZ and automatically fails over. Read Replicas are for read scaling (async), not HA failover.'
  },
  {
    q: 'Which service records ALL API calls made within your AWS account for auditing?',
    options: ['Amazon CloudWatch', 'AWS CloudTrail', 'AWS Config', 'AWS Inspector'],
    answer: 1,
    explanation: 'CloudTrail records every API call (who, what, when, from where). CloudWatch monitors performance metrics, Config tracks resource configuration changes, Inspector scans for vulnerabilities.'
  },
  {
    q: 'You want to store a database password and have it automatically rotated every 30 days. Which service should you use?',
    options: ['SSM Parameter Store (Standard)', 'S3 with encryption', 'AWS Secrets Manager', 'KMS Parameter'],
    answer: 2,
    explanation: 'Secrets Manager has built-in automatic rotation for secrets like database passwords. Parameter Store requires manual rotation and does not have this built-in feature.'
  },
  {
    q: 'An ALB should route /api/* requests to one target group and all other requests to another. Which feature enables this?',
    options: ['Listener Rules / Path-based routing', 'Weighted Target Groups', 'Host-based routing', 'Sticky Sessions'],
    answer: 0,
    explanation: 'ALB supports content-based routing with listener rules. You can route based on URL path (path-based), hostname (host-based), headers, query strings, etc.'
  },
  {
    q: 'Which EC2 Auto Scaling policy type automatically adjusts capacity to keep CPU utilization at 60%?',
    options: ['Simple Scaling', 'Step Scaling', 'Target Tracking Scaling', 'Scheduled Scaling'],
    answer: 2,
    explanation: 'Target Tracking Scaling is designed to maintain a specific metric at a target value (e.g., CPU at 60%). It automatically adds/removes capacity to keep the metric on target.'
  },
  {
    q: 'Which IAM policy evaluation logic is correct?',
    options: [
      'Allow overrides Deny',
      'Explicit Deny > Explicit Allow > Implicit Deny',
      'Explicit Allow > Explicit Deny > Implicit Deny',
      'All allows are evaluated first, then denies'
    ],
    answer: 1,
    explanation: 'In AWS IAM, an Explicit DENY always wins over any Allow. If no Explicit Allow exists, the result is an Implicit Deny. Never let an Allow override a Deny.'
  },
  {
    q: 'You need to protect your web application from SQL injection. Which service should you use?',
    options: ['AWS Shield Advanced', 'AWS WAF', 'Security Groups', 'AWS GuardDuty'],
    answer: 1,
    explanation: 'AWS WAF (Web Application Firewall) provides rules to block SQL injection, XSS, and other web exploits at Layer 7. Shield protects against DDoS, Security Groups are network-level, GuardDuty detects threats.'
  },
  {
    q: 'What is the maximum message retention period in Amazon SQS?',
    options: ['1 day', '7 days', '14 days', '30 days'],
    answer: 2,
    explanation: 'SQS can retain messages for up to 14 days. The default retention is 4 days. Messages not processed within the retention period are automatically deleted.'
  },
  {
    q: 'Which S3 storage class should you use for data that is accessed once a month but requires rapid (millisecond) retrieval?',
    options: ['S3 Standard', 'S3 Standard-IA', 'S3 Glacier Flexible Retrieval', 'S3 One Zone-IA'],
    answer: 1,
    explanation: 'S3 Standard-IA (Infrequent Access) is designed for data accessed less frequently but needing rapid millisecond retrieval. Lower storage cost than Standard but charges per retrieval.'
  },
  {
    q: 'A Security Group and a NACL both have rules. A request comes in — which statement is TRUE?',
    options: [
      'NACL rules override Security Group rules',
      'Security Groups are stateful; NACLs are stateless',
      'NACLs apply at instance level; SGs apply at subnet level',
      'Security Groups support both Allow and Deny rules'
    ],
    answer: 1,
    explanation: 'Security Groups are STATEFUL (return traffic is automatically allowed). NACLs are STATELESS (you must explicitly allow both inbound and outbound). SGs apply at instance level; NACLs at subnet level.'
  },
  {
    q: 'What does "envelope encryption" mean in the context of AWS KMS?',
    options: [
      'KMS encrypts data directly',
      'A data key encrypts the data, and the CMK encrypts the data key',
      'Multiple KMS keys encrypt the same data',
      'KMS wraps encrypted data in S3 envelopes'
    ],
    answer: 1,
    explanation: 'Envelope encryption: a plaintext data key encrypts the actual data, then KMS uses the CMK to encrypt (envelope) the data key. This allows encrypting large amounts of data without sending all data to KMS.'
  },
  {
    q: 'Which Elastic Beanstalk deployment policy ensures zero downtime and creates a new fleet of instances before terminating old ones?',
    options: ['All at once', 'Rolling', 'Rolling with additional batch', 'Immutable'],
    answer: 3,
    explanation: 'Immutable deployment creates a fresh set of new instances, deploys the update, and only terminates old instances after the new ones pass health checks. Safest option with zero downtime.'
  },
  {
    q: 'Your on-premises application needs a consistent, high-throughput private connection to AWS without going over the public internet. What should you use?',
    options: ['Site-to-Site VPN', 'AWS Direct Connect', 'Client VPN', 'CloudFront'],
    answer: 1,
    explanation: 'Direct Connect provides a dedicated physical network connection to AWS bypassing the public internet, offering consistent bandwidth and lower latency. VPN goes over the internet (encrypted but not consistent).'
  },
];

let quizStarted = false;
let answers = {};
let score = 0;

const startQuizBtn = document.getElementById('startQuiz');
const resetQuizBtn = document.getElementById('resetQuiz');
const quizContainer = document.getElementById('quizContainer');
const quizScoreEl = document.getElementById('quizScore');

startQuizBtn.addEventListener('click', () => {
  quizStarted = true;
  answers = {};
  score = 0;
  startQuizBtn.classList.add('hidden');
  resetQuizBtn.classList.remove('hidden');
  quizScoreEl.classList.add('hidden');
  renderQuiz();
});

resetQuizBtn.addEventListener('click', () => {
  quizContainer.innerHTML = '';
  answers = {};
  score = 0;
  startQuizBtn.classList.remove('hidden');
  resetQuizBtn.classList.add('hidden');
  quizScoreEl.classList.add('hidden');
});

function renderQuiz() {
  quizContainer.innerHTML = '';
  quizData.forEach((q, qi) => {
    const qDiv = document.createElement('div');
    qDiv.className = 'quiz-question';
    qDiv.id = `qq-${qi}`;

    qDiv.innerHTML = `
      <div class="quiz-q-num">Question ${qi + 1} of ${quizData.length}</div>
      <div class="quiz-q-text">${q.q}</div>
      <div class="quiz-options">
        ${q.options.map((opt, oi) => `
          <button class="quiz-option" data-qi="${qi}" data-oi="${oi}">
            <strong>${String.fromCharCode(65 + oi)}.</strong> ${opt}
          </button>
        `).join('')}
      </div>
    `;

    quizContainer.appendChild(qDiv);
  });

  // Attach click handlers
  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => handleAnswer(btn));
  });
}

function handleAnswer(btn) {
  const qi = parseInt(btn.dataset.qi);
  const oi = parseInt(btn.dataset.oi);
  if (answers[qi] !== undefined) return; // already answered

  answers[qi] = oi;
  const q = quizData[qi];
  const qDiv = document.getElementById(`qq-${qi}`);
  const allOptions = qDiv.querySelectorAll('.quiz-option');

  allOptions.forEach(b => { b.disabled = true; });

  allOptions[q.answer].classList.add('correct');
  if (oi !== q.answer) {
    btn.classList.add('wrong');
  } else {
    score++;
  }

  // Show explanation
  const expDiv = document.createElement('div');
  expDiv.className = 'quiz-explanation';
  expDiv.textContent = `💡 ${q.explanation}`;
  qDiv.appendChild(expDiv);

  // Update score if all answered
  if (Object.keys(answers).length === quizData.length) {
    const pct = Math.round((score / quizData.length) * 100);
    let emoji = pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📚';
    quizScoreEl.textContent = `${emoji} Score: ${score}/${quizData.length} (${pct}%)`;
    quizScoreEl.classList.remove('hidden');
    quizScoreEl.style.color = pct >= 80 ? 'var(--green)' : pct >= 60 ? 'var(--orange)' : 'var(--red)';
  }
}


// ─── KEY NUMBERS MODAL ──────────────────────────────────────
const numbersBtn = document.getElementById('numbersBtn');
const numbersModal = document.getElementById('numbersModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeModal = document.getElementById('closeModal');

numbersBtn.addEventListener('click', () => {
  numbersModal.classList.remove('hidden');
  modalOverlay.classList.remove('hidden');
});

closeModal.addEventListener('click', closeModalFn);
modalOverlay.addEventListener('click', closeModalFn);

function closeModalFn() {
  numbersModal.classList.add('hidden');
  modalOverlay.classList.add('hidden');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModalFn();
});


// ─── KEYBOARD SHORTCUT HINTS ────────────────────────────────
console.log('%c☁️ AWS CloudOps Cheatsheet', 'font-size:18px;font-weight:bold;color:#7986cb');
console.log('%cKeyboard: ESC = close modal | Use tabs to navigate sections', 'color:#9fa8da');
