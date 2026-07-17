const { Anthropic } = require('@anthropic-ai/sdk');

// Initialize Anthropic client (API key should be set in environment variables)
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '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
',
});

async function generate(req, res) {
  try {
    const {
      business,
      location,
      audience,
      offer,
      objective,
      budget,
      tone
    } = req.body;

    // Validate required fields
    if (!business) {
      return res.status(400).json({ error: 'Business/product name is required' });
    }

    // Construct the prompt (same as in the frontend)
    const prompt = `You are a senior Meta Ads (Facebook/Instagram) media buyer and consumer psychology expert, operating with 2026 best practices (the Andromeda algorithm era). Build a campaign blueprint for this business.

Business/product: ${business}
Location: ${location || 'India (unspecified)'}
Ideal customer: ${audience || 'not specified, infer a sensible one'}
Offer/USP: ${offer || 'not specified, infer a sensible one'}
Objective: ${objective}
Monthly budget: ₹${budget || 'not specified, assume ₹15,000'}
Tone: ${tone}

Apply these principles:

CONSUMER PSYCHOLOGY — every ad variant must deliberately use ONE named psychological principle from this list, chosen for fit, not repeated identically across variants: Reciprocity, Social Proof / Bandwagon, Scarcity / Urgency, Loss Aversion, Anchoring, Authority Bias, Unity Principle (shared identity/tribe), Framing Effect, Commitment & Consistency, Curiosity Gap, Contrast Effect. State which one is used per variant and make the copy actually embody it, not just label it.

AD COPY FRAMEWORK — each variant should be built on ONE of: Problem-Agitate-Solve (PAS), Before-After-Bridge (BAB), Social Proof Lead). State which one is used per variant and make the copy actually embody it, not just label it.

AD COPY FRAMEWORK — each variant should be built on ONE of: Problem-Agitate-Solve (PAS), Before-After-Bridge (BAB), Social Proof Lead, or an Identity-Trigger angle (naming the exact niche/role/persona in the headline, e.g. "for [specific type of customer]"). Vary which framework each variant uses.

META 2026 (ANDROMEDA) TARGETING REALITY — the algorithm now rewards broad targeting fed by specific, identity-triggering creative over narrow interest-stacking. Audience knowledge should mostly go INTO the creative (identity keywords, verbatim pain points, exact language the customer uses) rather than into targeting filters. Reflect this in your targeting_strategy and persona targeting fields: recommend broad or lightly-filtered targeting (country/city + core demo) rather than heavily stacked interests, and explain why in one sentence.

PLATFORM SPECS — primary_text should read naturally within 125 characters (front-loaded hook), headline under 40 characters, cta must be a real Meta CTA button label (e.g. Learn More, Send Message, Get Offer, Sign Up).

Respond ONLY with a raw JSON object (no markdown fences, no preamble) with this exact shape:
{
  "budget_split": [{"label": "Campaign type e.g. Lead gen campaign", "pct": 60}, ...] (2-4 items, pct values sum to 100, following a testing-phase split: majority to the safest/highest-intent campaign type, smaller share to creative/audience testing),
  "ad_variants": [{"angle": "short 2-4 word angle name", "framework": "PAS | BAB | Social Proof Lead | Identity-Trigger", "psychology_principle": "one principle from the list above", "headline": "under 40 chars", "primary_text": "under 125 chars, in the requested tone, embodying the psychology principle", "cta": "a real Meta CTA button label"} ...] (exactly 4 variants, each a distinct angle, framework, AND psychology principle — no repeats),
  "targeting_strategy": "2-3 sentences: recommend broad vs lightly-filtered targeting for THIS budget/business per Andromeda-era guidance, and name the one identity-trigger keyword to embed in creative for this niche",
  "personas": [{"name": "persona name", "targeting": "age range, gender, minimal targeting filters (broad-first per Andromeda guidance)", "description": "1-2 sentence description including their verbatim pain point language and why they convert"} ...] (2-3 personas),
  "retargeting_tips": ["short tip for retargeting non-converters, drawn from: objection-handling ads based on real reasons people didn't buy, testimonial proof carousels, or a free value-first offer" ...] (2-3 tips, specific to this business),
  "tips": ["short actionable setup tip for Meta Ads Manager" ...] (4-5 tips, specific to this business, covering creative volume/refresh cadence, native/non-ad-looking creative style, pixel/conversion setup, or budget pacing)
}

Keep all copy realistic for the Indian market and specific to the business described. Do not use generic placeholder text.`;

    // Call Anthropic API
    const msg = await anthropic.messages.create({
      model: "claude-sonnet-4-6", // Verify this is the correct model name
      max_tokens: 3200,
      messages: [{ role: "user", content: prompt }]
    });

    // Extract text content from response
    let raw = '';
    if (msg.content && Array.isArray(msg.content)) {
      const textBlocks = msg.content.filter(block => block.type === 'text');
      raw = textBlocks.map(block => block.text).join('\n').trim();
    } else if (typeof msg.content === 'string') {
      raw = msg.content;
    }

    if (!raw) {
      throw new Error('No text content in response');
    }

    // Clean up the response to extract JSON
    raw = raw.replace(/```json/gi, '').replace(/```/g, '').trim();

    const firstBrace = raw.indexOf('{');
    const lastBrace = raw.lastIndexOf('}');
    let jsonStr = raw;
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      jsonStr = raw.slice(firstBrace, lastBrace + 1);
    }

    // Parse and validate JSON
    let parsed;
    try {
      parsed = JSON.parse(jsonStr);
    } catch (e) {
      throw new Error(`JSON parse failed: ${e.message}. Raw text was: ${jsonStr.slice(0, 400)}`);
    }

    // Return the parsed JSON
    return res.status(200).json(parsed);
  } catch (error) {
    console.error('Error in generate.js:', error);
    return res.status(500).json({
      error: 'Failed to generate campaign blueprint',
      details: error.message
    });
  }
}

module.exports = generate;