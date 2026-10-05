// app/robots.js
// ============================================================
// Next.js app-router native robots.txt. Served at /robots.txt.
//
// Strategy:
//   - Standard search crawlers: full access.
//   - AI/LLM crawlers: explicitly allowed. We WANT to be cited
//     by ChatGPT, Claude, Perplexity, Gemini, etc. when users
//     ask about business systemisation, SF automation agencies,
//     the 3-phase model, etc. This is the "agentic discovery"
//     surface. Point them all at sitemap + llms.txt.
// ============================================================

const SITE_URL = 'https://reachbyraff.com'

const AI_CRAWLERS = [
  'GPTBot',                // OpenAI - training + browse
  'OAI-SearchBot',         // OpenAI - SearchGPT
  'ChatGPT-User',          // OpenAI - user-triggered fetch
  'ClaudeBot',             // Anthropic
  'Claude-Web',            // Anthropic - web tool
  'anthropic-ai',          // Anthropic - training
  'PerplexityBot',         // Perplexity crawler
  'Perplexity-User',       // Perplexity user-agent fetch
  'Google-Extended',       // Google Gemini / Bard training
  'CCBot',                 // Common Crawl (LLM training substrate)
  'Applebot-Extended',     // Apple Intelligence
  'Bytespider',            // ByteDance / Doubao
  'Amazonbot',             // Amazon
  'Meta-ExternalAgent',    // Meta AI
  'DuckAssistBot',         // DuckDuckGo AI
  'cohere-ai',             // Cohere
  'YouBot',                // You.com
]

const robots = () => ({
  rules: [
    {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/', '/.tmp/'],
    },
    ...AI_CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: ['/api/', '/_next/', '/.tmp/'],
    })),
  ],
  sitemap: `${SITE_URL}/sitemap.xml`,
  host: SITE_URL,
})

export default robots
