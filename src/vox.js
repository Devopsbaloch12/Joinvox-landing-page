// Vox's scripted brain for the website demo. No AI model runs here: each intent lists the words that
// trigger it and the answer Vox speaks, plus the (example) MCP tool calls it shows in the log.
// `focus` names a project card to highlight in the builder section.

export const INTENTS = [
  // ----- Product demo -----
  {
    id: 'greet', words: ['hello', 'hi', 'hey', 'yo', 'sup', 'jarvis', 'morning', 'evening'],
    reply: 'Hey. I am Vox, a voice agent that runs your apps for you. Ask me to move a meeting, clear your inbox, or open a GitHub issue.',
    calls: [],
  },
  {
    id: 'calendar', words: ['meeting', 'calendar', 'schedule', 'reschedule', 'move', 'call', 'appointment', 'tomorrow', 'pm'],
    reply: 'Done. I moved your meeting to tomorrow at 10 and let everyone know.',
    calls: [
      { server: 'calendar', tool: 'find_event', detail: 'matching event today' },
      { server: 'calendar', tool: 'update_event', detail: 'moved to tomorrow 10:00' },
      { server: 'slack', tool: 'post_message', detail: 'heads-up to attendees' },
    ],
  },
  {
    id: 'email', words: ['email', 'emails', 'inbox', 'mail', 'gmail', 'reply', 'replies', 'unread', 'draft'],
    reply: 'You have 42 unread emails. Three look urgent, and I drafted replies for all three. Want me to send them?',
    calls: [
      { server: 'gmail', tool: 'search', detail: 'is:unread newer_than:1d' },
      { server: 'gmail', tool: 'create_draft', detail: '3 urgent replies' },
    ],
  },
  {
    id: 'code', words: ['github', 'issue', 'bug', 'code', 'pull', 'pr', 'repo', 'deploy', 'commit'],
    reply: 'Issue 214 is open, assigned to you, and I shared it in the dev channel.',
    calls: [
      { server: 'github', tool: 'create_issue', detail: '#214' },
      { server: 'github', tool: 'add_assignee', detail: 'you' },
      { server: 'slack', tool: 'post_message', detail: '#dev: link to #214' },
    ],
  },
  {
    id: 'data', words: ['data', 'database', 'signups', 'sign-ups', 'users', 'sales', 'report', 'sheet', 'numbers', 'revenue'],
    reply: '128 sign-ups this week, up 22 percent. They are in your sales sheet.',
    calls: [
      { server: 'postgres', tool: 'query', detail: 'sign-ups, last 7 days' },
      { server: 'sheets', tool: 'append_rows', detail: '128 rows → Leads' },
    ],
  },
  {
    id: 'mcp', words: ['mcp', 'protocol', 'connect', 'integrations', 'integration', 'apps', 'tools', 'plugin'],
    reply: 'I connect to apps through MCP, the Model Context Protocol. If an app has an MCP server, I can use it, and you can plug in your own.',
    calls: [{ server: 'vox', tool: 'list_servers', detail: 'any MCP server' }],
  },
  {
    id: 'what', words: ['what', 'who', 'vox', 'you', 'do', 'can'],
    reply: 'I am Vox. You talk, I plan the steps, use your apps through MCP, and tell you what I did. Think of me as your own AI co-pilot.',
    calls: [],
  },
  {
    id: 'access', words: ['waitlist', 'access', 'join', 'price', 'pricing', 'cost', 'when', 'launch', 'beta', 'buy'],
    reply: 'I am in early access. Drop your email in the waitlist and you will be in one of the first batches.',
    calls: [{ server: 'vox', tool: 'open_waitlist', detail: '#waitlist' }],
  },

  // ----- About the builder -----
  {
    id: 'projects', words: ['projects', 'project', 'portfolio', 'work', 'shipped', 'products'],
    reply: 'He has shipped Bytdesk, DreamCore Smart Connections, Let\'s HAB, PremierCore Solutions and IPS BPO, and worked on a frontier AI model project with Turing.',
    calls: [{ server: 'dossier', tool: 'list_projects', detail: '6 projects' }],
  },
  {
    id: 'arbaz', words: ['arbaz', 'baloch', 'builder', 'creator', 'founder', 'engineer', 'developer', 'made', 'built', 'him', 'he', 'his'],
    reply: 'Arbaz Baloch is a Lead AI Engineer and my builder. He has 4 plus years of shipping software and AI products, and he currently leads Bytdesk.',
    calls: [{ server: 'dossier', tool: 'open', detail: 'operator 001' }],
  },
  {
    id: 'experience', words: ['experience', 'years', 'skills', 'background', 'stack', 'expertise'],
    reply: 'Four plus years building scalable systems and AI products: AI receptionists, BPO platforms, retail web platforms, and agentic SaaS.',
    calls: [{ server: 'dossier', tool: 'read', detail: 'experience' }],
  },
  {
    id: 'bytdesk', words: ['bytdesk', 'bytedesk', 'hr', 'inventory', 'accounts', 'saas'], focus: 'Bytdesk',
    reply: 'Bytdesk is an end-to-end agentic SaaS for HR, accounts and inventory. Arbaz is leading it right now. It is in development.',
    calls: [{ server: 'dossier', tool: 'open_project', detail: 'Bytdesk' }],
  },
  {
    id: 'dreamcore', words: ['dreamcore', 'dream', 'smart', 'connections', 'internet', 'tv'], focus: 'DreamCore Smart Connections',
    reply: 'DreamCore Smart Connections is an internet and TV comparison platform with its own AI assistant. It is live at dreamcore smart connections dot com.',
    calls: [{ server: 'dossier', tool: 'open_project', detail: 'DreamCore' }],
  },
  {
    id: 'letshab', words: ['habs', 'hab', 'letshab', 'receptionist', 'home'], focus: "Let's HAB",
    reply: 'Let\'s HAB is an AI receptionist for home services. It answers calls and books jobs while the team is on site.',
    calls: [{ server: 'dossier', tool: 'open_project', detail: "Let's HAB" }],
  },
  {
    id: 'premiercore', words: ['premiercore', 'premier', 'outsourcing'], focus: 'PremierCore Solutions',
    reply: 'PremierCore Solutions is outsourcing built for the AI era.',
    calls: [{ server: 'dossier', tool: 'open_project', detail: 'PremierCore' }],
  },
  {
    id: 'ipsbpo', words: ['ips', 'bpo'], focus: 'IPS BPO',
    reply: 'IPS BPO is a business process outsourcing platform for scalable operations.',
    calls: [{ server: 'dossier', tool: 'open_project', detail: 'IPS BPO' }],
  },
  {
    id: 'turing', words: ['turing', 'frontier', 'model', 'llm'], focus: 'Turing',
    reply: 'With Turing, Arbaz worked on a frontier AI model project.',
    calls: [{ server: 'dossier', tool: 'open_project', detail: 'Turing' }],
  },
  {
    id: 'contact', words: ['contact', 'hire', 'reach', 'linkedin', 'talk', 'collaborate', 'work with'],
    reply: 'The fastest way to reach Arbaz is the access form at the bottom of this page. Leave a note and he will get back to you.',
    calls: [{ server: 'vox', tool: 'open_waitlist', detail: '#waitlist' }],
  },
]

export const FALLBACK = {
  id: 'fallback',
  reply: 'I am a demo on this page, so I only know a few tricks. Try asking me to move a meeting, check your inbox, or tell you about Arbaz.',
  calls: [],
}

const words = (text) => text.toLowerCase().replace(/[^a-z0-9\s'-]/g, ' ').split(/\s+/).filter(Boolean)

// Picks the intent with the most matching words. Project names and phrases score higher than single
// words; the generic "greet" and "what" intents score at most 1, so they only win when nothing else matched.
// On a tie the earlier intent in the list wins.
export function answer(text) {
  const said = words(text)
  if (!said.length) return FALLBACK
  const joined = ` ${said.join(' ')} `
  let best = null
  let bestScore = 0
  for (const intent of INTENTS) {
    let score = 0
    for (const w of intent.words) {
      if (w.includes(' ')) { if (joined.includes(` ${w} `)) score += 3 }
      else if (said.includes(w)) score += intent.focus ? 3 : 2
    }
    if (intent.id === 'what' || intent.id === 'greet') score = Math.min(score, 1)
    if (score > bestScore) { best = intent; bestScore = score }
  }
  return best || FALLBACK
}

// Shared voice level (0..1) that the 3D hologram reads every frame to pulse with Vox's voice.
export const voiceLevel = { value: 0, listening: false }
