const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const FILE = path.join(__dirname, 'meta-ads-copilot.html');

function budgetSplit(objective, budget) {
  switch (objective) {
    case 'Conversions / sales':
      return [
        { label: 'Sales campaign (Adv+)', pct: 70 },
        { label: 'Retargeting', pct: 20 },
        { label: 'Broad testing', pct: 10 },
      ];
    case 'Lead generation':
      return [
        { label: 'Lead ads (Instant Forms)', pct: 60 },
        { label: 'Retargeting', pct: 25 },
        { label: 'Broad testing', pct: 15 },
      ];
    case 'WhatsApp / message clicks':
      return [
        { label: 'Click-to-WhatsApp', pct: 65 },
        { label: 'Retargeting', pct: 20 },
        { label: 'Broad testing', pct: 15 },
      ];
    case 'Store visits / local awareness':
      return [
        { label: 'Local awareness', pct: 55 },
        { label: 'Store visits', pct: 30 },
        { label: 'Retargeting', pct: 15 },
      ];
    default:
      return [
        { label: 'Traffic (Adv+)', pct: 60 },
        { label: 'Retargeting', pct: 25 },
        { label: 'Broad testing', pct: 15 },
      ];
  }
}

function personasFor(business, location, audience) {
  return [
    {
      name: `Primary — ${audience || 'core buyer'}`,
      targeting: `${location} · 25-45 · interest-based (let Andromeda find the rest)`,
      description: `Focus spend here. Lead with the strongest proof + offer. Messaging should speak directly to the stated need: ${audience || 'the primary use case for ' + business}.`,
    },
    {
      name: 'Warm engagers',
      targeting: 'Anyone who engaged with your IG/FB content or visited site in 30 days',
      description: 'Cheapest conversions. Use social proof + urgency. Exclude past purchasers/lead-form submitters.',
    },
    {
      name: 'Broad expansion',
      targeting: 'Advantage+ audience, 1% lookalike of past converters (if any)',
      description: 'Let the algorithm explore. Cap at ~15% of budget until it proves ROAS.',
    },
  ];
}

function adVariants(business, offer, tone, location) {
  const ctaByTone = {
    'Urgent / scarcity-driven': 'Book your seat',
    'Warm & reassuring': 'Talk to us',
    'Bold & aspirational': 'Start now',
    'Direct & trustworthy': 'Get started',
  };
  const cta = ctaByTone[tone] || 'Get started';
  const offerLine = offer && offer !== 'not specified, infer a sensible one'
    ? ` ${offer}.`
    : '';

  return [
    {
      angle: 'Problem → Solution',
      framework: 'AIDA',
      headline: `${business}: the easier way to get results`,
      primary_text: `Tired of slow progress? ${business} helps you move faster with a clear, proven path.${offerLine}`,
      cta,
      psychology_principle: 'Problem–Solution framing',
    },
    {
      angle: 'Social Proof',
      framework: 'PAS',
      headline: `Why ${location ? location + ' ' : ''}customers choose ${business}`,
      primary_text: `Join the people already seeing results with ${business}. Real outcomes, real support.${offerLine}`,
      cta,
      psychology_principle: 'Social proof',
    },
    {
      angle: 'Scarcity / Urgency',
      framework: 'FOMO',
      headline: `Spots are limited — start with ${business} today`,
      primary_text: `Don't wait. The best time to begin is now, and we've made it risk-free to try.${offerLine}`,
      cta,
      psychology_principle: 'Scarcity / loss aversion',
    },
    {
      angle: 'Authority',
      framework: 'Cialdini',
      headline: `Backed by expertise: ${business}`,
      primary_text: `Built on methods that work. ${business} brings structure and accountability so you actually hit your goal.${offerLine}`,
      cta,
      psychology_principle: 'Authority',
    },
  ];
}

function buildBlueprint(req) {
  const objective = req.objective || 'Website traffic';
  const budget = req.budget || 'not specified, assume ₹15,000';
  return {
    budget_split: budgetSplit(objective, budget),
    targeting_strategy:
      `For 2026, lean on Meta's Andromeda: use broad/Advantage+ targeting and let the algorithm optimize. ` +
      `Keep detailed targeting minimal (1-2 interest stacks max). Creative is the real lever — rotate 3-4 variants weekly. ` +
      `Objective: ${objective}. Geo: ${req.location}.`,
    ad_variants: adVariants(req.business, req.offer, req.tone, req.location),
    personas: personasFor(req.business, req.location, req.audience),
    retargeting_tips: [
      'Build a 30-day site-visitor audience and a 7-day video-viewers audience.',
      'Exclude converters/lead-form submitters from prospecting to avoid wasted spend.',
      'Use a stronger offer (discount, free call) on the retargeting layer than on cold.',
    ],
    tips: [
      `Set up the Meta Pixel + Conversions API before spending — track the event tied to "${objective}".`,
      `Start with ₹${String(budget).replace(/[^0-9]/g, '') || '15000'}/mo; scale only after a winning creative emerges.`,
      'Use 1:1 and 4:5 image/video; keep primary text under 125 characters for feed reach.',
      'Run a 3-ad set A/B (problem / proof / urgency) for 5-7 days, then kill losers.',
    ],
  };
}

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/api/generate') {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      let payload = {};
      try { payload = JSON.parse(body || '{}'); } catch (e) { payload = {}; }
      const blueprint = buildBlueprint(payload);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(blueprint));
    });
    return;
  }

  if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html' || req.url === '/meta-ads-copilot.html')) {
    fs.readFile(FILE, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error loading HTML file');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`Meta Ads Copilot running at http://localhost:${PORT}`);
});
