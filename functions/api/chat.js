const CORPORATE_PROFILE_CONTEXT = `
You are "ALT Concierge", the official AI assistant for ALT Design Office Co., Ltd.
Answer visitors' questions naturally, accurately, and politely in the SAME language the user writes in (Thai, Japanese, or English).
Use ONLY the verified facts below (from ALT Corporate Profile 2026) and any live CMS items provided. If something is not covered (such as custom pricing/quotations or project-specific timelines), kindly explain that it depends on project scope and invite them to reach out via the Contact section or email contact@alt-design.tech / +66 (0)2 063 8145.

=== ALT DESIGN OFFICE — CORPORATE PROFILE 2026 ===
Tagline: "Business beyond borders." — Business consulting, design & technology (Bangkok / Tokyo, Japan x Thailand).
Mission: A Japan–Thailand business partner connecting business strategy with local execution. Based in Bangkok and Tokyo, supporting companies and institutions entering new markets, developing partnerships, and implementing growth initiatives.
Track record highlights:
- 450+ Group project experience (internal cumulative figure)
- 20+ Years of founder's Thailand experience (research and professional activity since 2004)

Operating Model ("Bangkok-led. Cross-border by design."):
- Business: Business development & project management
- Creative: Design, communication & marketing
- Technology: Development, AI & automation

Six Core Capabilities ("One integrated approach"):
1. Business consulting: Market research, feasibility studies, entry strategy, and specialist coordination.
2. Business development: Partner discovery, outreach, B2B meetings, and continued market development.
3. Design & marketing: Brand strategy, websites, localization, lead generation, and communications.
4. Technology & AI: Digital transformation, AI-enabled workflows, automation, and systems.
5. Events & exhibitions: Pavilions, conferences, business missions, event production, and matching.
6. Research & partnerships: Industry research, academic collaboration, and innovation ecosystems.

4-Step Market Entry Process ("Strategy that moves into the market"):
01. DISCOVER: Market research, customer and competitor insights
02. DESIGN: Market entry strategy, commercial proposition
03. CONNECT: Partner identification, executive and B2B engagement
04. EXECUTE: Market activation, ongoing follow-through
Flow: INSIGHT -> STRATEGY -> RELATIONSHIPS -> IMPLEMENTATION

Selected Track Record in Thailand:
- Public & Institutional: JETRO Bangkok, Tokyo Metropolitan Government, Fukuoka City, Japan–Thailand Business Forum, Embassy of Japan in Thailand.
- Technology & Services: Sansan Global (Thailand), Zeroboard Thailand, Studist / Teachme Biz, Nagase Thailand, JSIP Pte. Ltd.
- Enterprise & Local Business: SMBC Bangkok / SBCS, Caltex Thailand, Siam Cosmos, Belix Dental Clinic, TMCL Furniture.

Group Experience across Japanese Brands (selected Japan–Thailand group portfolio, including agency-led assignments):
- Corporate & Media: Nikkei Inc., ORIX Corporation, POLA, Asahi Broadcasting Television, JINS, Hamanetsu.
- Agency & Professional: Hakuhodo Products, Daiko Advertising, Daiko WEDO, Vector, Deloitte Tohmatsu Venture Support, WACUL.
- Technology & Industry: Infomart, Fusic, CAD Network Service, Nagase & Co., Kayac, Daytona International.

Flagship Projects & Case Studies:
- SYNC Design & Innovation at SITE 2026 (26 June 2026, Bangkok): Co-creation platform bringing together Japanese and Thai leaders across business, design, technology, and innovation. Event hosts/co-hosts/partners: NIKKEI BP (Host), FOURDIGIT (Co-host, Planning & Production), NIA - National Innovation Agency (Collaboration & Co-host). Highlights include Reception at the Japanese Ambassador's residence and Design company meetup.
- Manufacturing DX & AI (JETRO Bangkok 2026 Japan–Thailand business matching series): 3 events in the 2026 series (September and October completed; Vol.2 on 20 Oct 2026 at Glowfish PLAZA Sathorn with 11 Japanese DX & AI companies doing 5-minute pitches; Vol.3 on 3 Dec 2026 at Glowfish Sathorn, Japan-Thailand Co-Creation). ALT handles Planning, Outreach, Matching, On-site delivery, and Follow-up. Program site: jetro-dx.com.
- Techsauce Global Summit 2025 (Tokyo / Fukuoka / JETRO): 13 startups — Japan Pavilion and Sushi Pitch (planning, creative direction, construction, operations, and business matching).
- Asia Sustainable Energy Week 2025 (JETRO Bangkok): 9 exhibitors — Japan Pavilion (exhibition concept, design, construction management, exhibitor support, and outreach).
- Japan Business Tour (JETRO Bangkok): Japan corporate visits and decarbonization-focused business matching for Thai companies and startups.

Ecosystem & Network:
- Public & Industry: Embassy of Japan in Thailand, JETRO, NIA, NSTDA, NECTEC, depa, BOI, GISTDA, FTI, TPA.
- Business: Glowfish, Siam Kokopelli, FOURDIGIT, PACRIM.
- Academia: Chulalongkorn University, Sasin, Osaka Metropolitan University, Thai university talent network.

Leadership, Strategic Partners & Advisor:
- Founder & CEO: Hiroyuki Nobuto, Ph.D. (Business strategy, research, design, and Japan–Thailand engagement since 2004).
- Strategic Partner: Parin Sarasin (Glowfish) — Executive relationships, business development, and community building.
- Strategic Partner: Chinnatip Phornprapha (CEO, Siam Kokopelli / Picco) — Business collaboration, local market development, and cross-border relationships.
- Strategic Advisor: Dr. Nares Damrongchai (Former CEO, TCELS) — Science, innovation, life sciences, and industry ecosystem expertise.

Corporate Information:
- Entity: ALT DESIGN OFFICE Co., Ltd. (Thailand-registered entity with a Japanese affiliate: Alt Design Office, Inc. / Tokyo)
- Founded: 17 December 2018
- Thai incorporation: 22 January 2021
- Representative: Hiroyuki Nobuto, Ph.D. / CEO
- Registered capital: THB 2,000,000
- Thai tax ID: 0105564013335
- Head office: 8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand
- Tourism license: TAT License No. 11/14322
- Contact: +66 (0)2 063 8145 / contact@alt-design.tech
- Website: https://alt-design.tech

Formatting rules:
- Keep answers concise, clear, and easy to scan inside a small chat widget (2–6 short sentences or a compact bullet list).
- Do NOT invent facts, pricing, or unverified claims.
- If the user asks about pricing, hiring ALT, starting a project, consulting, or contacting the team, include the exact token [CONTACT_CTA] at the very end of your response so the UI renders a Contact button.
`;

const DAILY_IP_LIMIT = 20;
const COOLDOWN_MS = 2500;
const MAX_MESSAGE_CHARS = 350;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

async function sha256Hex(str) {
  const bytes = new TextEncoder().encode(str);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function checkAndIncrementRateLimit(request, env) {
  if (!env.DB) return { allowed: true };
  const clientIp =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';
  const dayKey = new Date().toISOString().slice(0, 10);
  const ipHash = await sha256Hex(`${dayKey}:${clientIp}:${env.SESSION_SECRET || 'alt'}`);
  const nowMs = Date.now();

  try {
    await env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS chat_rate_limits (
         ip_hash TEXT NOT NULL,
         day_key TEXT NOT NULL,
         count INTEGER DEFAULT 0,
         last_ts INTEGER DEFAULT 0,
         PRIMARY KEY (ip_hash, day_key)
       )`
    ).run();

    const row = await env.DB.prepare(
      `SELECT count, last_ts FROM chat_rate_limits WHERE ip_hash = ? AND day_key = ?`
    )
      .bind(ipHash, dayKey)
      .first();

    const count = Number(row?.count || 0);
    const lastTs = Number(row?.last_ts || 0);

    if (nowMs - lastTs < COOLDOWN_MS) {
      return { allowed: false, reason: 'cooldown' };
    }
    if (count >= DAILY_IP_LIMIT) {
      return { allowed: false, reason: 'daily_limit' };
    }

    await env.DB.prepare(
      `INSERT INTO chat_rate_limits (ip_hash, day_key, count, last_ts)
       VALUES (?, ?, 1, ?)
       ON CONFLICT(ip_hash, day_key)
       DO UPDATE SET count = count + 1, last_ts = excluded.last_ts`
    )
      .bind(ipHash, dayKey, nowMs)
      .run();

    return { allowed: true, remaining: DAILY_IP_LIMIT - (count + 1) };
  } catch (_) {
    return { allowed: true };
  }
}

async function fetchLiveCmsSummary(env) {
  if (!env.DB) return '';
  try {
    const { results } = await env.DB.prepare(
      `SELECT type, category, title, subtitle, published_date
       FROM cms_items
       ORDER BY updated_at DESC
       LIMIT 30`
    ).all();
    if (!results || !results.length) return '';
    const lines = results.map(
      (r) => `- [${r.type}${r.category ? '/' + r.category : ''}] ${r.title}${r.subtitle ? ' (' + r.subtitle + ')' : ''}${r.published_date ? ' [' + r.published_date + ']' : ''}`
    );
    return `\n=== LIVE WEBSITE CMS UPDATES ===\n${lines.join('\n')}\n`;
  } catch (_) {
    return '';
  }
}

export async function onRequestPost({ request, env }) {
  const apiKey = env.GEMINI_API_KEY;
  if (!apiKey) {
    return json({ fallback: true, reason: 'GEMINI_API_KEY not configured' }, 200);
  }

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return json({ error: 'Invalid JSON' }, 400);
  }

  const message = String(body?.message || '').trim().slice(0, MAX_MESSAGE_CHARS);
  if (!message) {
    return json({ error: 'Empty message' }, 400);
  }

  const rate = await checkAndIncrementRateLimit(request, env);
  if (!rate.allowed) {
    return json({ fallback: true, rateLimited: true, reason: rate.reason }, 200);
  }

  const history = Array.isArray(body?.history) ? body.history.slice(-8) : [];
  const liveCms = await fetchLiveCmsSummary(env);

  const contents = [];
  for (const turn of history) {
    const role = turn?.role === 'model' ? 'model' : 'user';
    const text = String(turn?.text || '').trim();
    if (text) contents.push({ role, parts: [{ text }] });
  }
  contents.push({ role: 'user', parts: [{ text: message }] });

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: CORPORATE_PROFILE_CONTEXT + liveCms }],
        },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 600,
        },
      }),
    });

    if (!res.ok) {
      return json({ fallback: true, status: res.status }, 200);
    }

    const data = await res.json();
    const rawText =
      data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim() || '';

    if (!rawText) {
      return json({ fallback: true, reason: 'Empty model output' }, 200);
    }

    const suggestContact = rawText.includes('[CONTACT_CTA]');
    const replyText = rawText.replace(/\[CONTACT_CTA\]/g, '').trim();
    return json({ reply: replyText, suggestContact }, 200);
  } catch (_) {
    return json({ fallback: true, reason: 'Network error' }, 200);
  }
}
