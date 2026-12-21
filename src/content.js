// All page copy lives here so wording changes don't touch components.

export const PRODUCT = {
  name: 'Vox',
  tagline: 'Say it. Vox does it.',
  intro: 'Your own AI co-pilot. Talk to Vox and it takes over your apps for you: email, calendar, code and data. Any MCP server plugs straight in.',
  stage: 'Early access · Suit-up list open',
}

export const NAV_LINKS = [
  { href: '#how', label: 'How it works' },
  { href: '#commands', label: 'Demo' },
  { href: '#mcp', label: 'MCP' },
  { href: '#builder', label: 'Builder' },
  { href: '#faq', label: 'FAQ' },
]

// Voice commands that cycle in the hero: what you say, then the tools Vox uses.
export const HERO_COMMANDS = [
  { said: 'Move my 3pm to tomorrow and tell the team.', tools: ['calendar · update event', 'slack · post message'] },
  { said: 'Summarise unread email and draft the urgent replies.', tools: ['gmail · search', 'gmail · create draft'] },
  { said: 'Open an issue for the login bug and assign it to me.', tools: ['github · create issue'] },
  { said: 'Add this week’s sign-ups to the sales sheet.', tools: ['database · query', 'sheets · append rows'] },
]

// Apps labelled around the reactor in the hero (examples of MCP servers).
export const REACTOR_LINKS = ['Calendar', 'Gmail', 'GitHub', 'Slack', 'Notion', 'Postgres']

// Lines shown during the suit-up sequence on first visit.
export const BOOT_LINES = [
  'VOX ARMOR OS // suit-up sequence',
  'voice core ............... online',
  'MCP thrusters ............ armed',
  'tool registry ............ any server',
  'suit-up .................. complete',
]

// Big statement that lights up word by word as you scroll. Words in STATEMENT_GLOW are highlighted.
export const STATEMENT = 'You were not built to click through ten tabs. Say what you want. Vox plans it, flies through your apps and reports back.'
export const STATEMENT_GLOW = ['Say', 'want.', 'Vox', 'flies']

export const STEPS = [
  { step: '01', title: 'Speak', text: 'Tell Vox what you want in plain words, the way you would ask a person.' },
  { step: '02', title: 'Vox plans', text: 'It breaks the request into steps and picks the right app for each one.' },
  { step: '03', title: 'Vox acts', text: 'It uses your connected apps through MCP to do the work, then tells you what it did.' },
]

// Illustrative commands for the demo section. Tool names are examples of MCP tools.
export const DEMOS = [
  {
    id: 'meetings',
    tab: 'Meetings',
    said: 'Vox, I’m running late. Push my 3pm with Sara to tomorrow morning and let her know.',
    reply: 'Done. Your 3pm with Sara is now tomorrow at 10am, and I sent her a note saying you’re running late.',
    calls: [
      { server: 'calendar', tool: 'find_event', detail: '“Sara” today 3pm' },
      { server: 'calendar', tool: 'update_event', detail: 'moved to tomorrow 10:00' },
      { server: 'email', tool: 'send_message', detail: 'to Sara: new time + apology' },
    ],
  },
  {
    id: 'inbox',
    tab: 'Inbox',
    said: 'What did I miss overnight? Draft replies to anything urgent.',
    reply: '42 new emails. 3 are urgent: a contract question, a refund and an interview reschedule. Drafts are ready for all three.',
    calls: [
      { server: 'email', tool: 'search', detail: 'unread since 8pm' },
      { server: 'email', tool: 'create_draft', detail: '× 3 urgent replies' },
    ],
  },
  {
    id: 'code',
    tab: 'Code',
    said: 'Create an issue for the checkout timeout bug, assign it to me and post it in the dev channel.',
    reply: 'Issue #214 “Checkout times out on slow networks” is open and assigned to you. I shared it in #dev.',
    calls: [
      { server: 'github', tool: 'create_issue', detail: '#214 checkout timeout' },
      { server: 'github', tool: 'add_assignee', detail: 'you' },
      { server: 'slack', tool: 'post_message', detail: '#dev: link to #214' },
    ],
  },
  {
    id: 'data',
    tab: 'Data',
    said: 'How many people signed up this week? Put them in the sales sheet.',
    reply: '128 sign-ups this week, up 22% on last week. All 128 are now in the “Leads” tab of your sales sheet.',
    calls: [
      { server: 'database', tool: 'query', detail: 'sign-ups, last 7 days' },
      { server: 'sheets', tool: 'append_rows', detail: '128 rows → Leads' },
    ],
  },
]

// Example MCP servers shown in the connector grid. Vox works with any MCP server, not only these.
export const CONNECTORS = [
  'Gmail', 'Google Calendar', 'Google Drive', 'Slack', 'GitHub', 'Notion',
  'Linear', 'Postgres', 'Sheets', 'Filesystem', 'Browser', 'Your own API',
]

export const FEATURES = [
  { icon: 'mic', title: 'Voice first', text: 'Talk to Vox like you would to an assistant sitting next to you. No menus, no forms.' },
  { icon: 'plug', title: 'Any MCP server', text: 'If an app has an MCP server, Vox can use it. Add your own tools the same way.' },
  { icon: 'flow', title: 'Multi-step work', text: 'One sentence can become many actions across many apps. Vox plans the steps and carries them out.' },
  { icon: 'check', title: 'Tells you what it did', text: 'Every request ends with a clear answer: what changed, where, and what still needs you.' },
]

export const BUILDER = {
  name: 'Arbaz Baloch',
  role: 'Lead AI Engineer · Builder of Vox',
  photo: '/arbaz-baloch.jpg',
  // Count-up numbers in the builder section.
  stats: [
    { value: 4, suffix: '+', label: 'Years shipping software & AI' },
    { value: 6, suffix: '', label: 'Products shipped or leading' },
    { value: 1, suffix: '', label: 'Voice agent in the making: Vox' },
  ],
  bio: [
    'Vox is built by Arbaz Baloch, a Lead AI Engineer with 4+ years of building scalable software and AI products for companies.',
    'He has shipped AI receptionists, outsourcing and BPO platforms and retail web platforms, worked on a frontier AI model project, and leads Bytdesk, an end-to-end agentic SaaS system.',
  ],
}

// Projects shown in the builder section. image: a screenshot in /public/work, or null.
export const PROJECTS = [
  { name: 'Bytdesk', kind: 'Agentic SaaS for HR, accounts & inventory', tag: 'Now · leading', url: null, domain: 'In development', image: '/work/bytdesk-hr.jpg' },
  { name: 'DreamCore Smart Connections', kind: 'Internet & TV platform with AI assistant', tag: 'Shipped', url: 'https://dreamcoresmartconnections.com', domain: 'dreamcoresmartconnections.com', image: '/work/dreamcore.jpg' },
  { name: "Let's HAB", kind: 'AI receptionist for home services', tag: 'Shipped', url: 'https://letshab.com', domain: 'letshab.com', image: '/work/letshab.jpg' },
  { name: 'PremierCore Solutions', kind: 'AI-era outsourcing', tag: 'Shipped', url: 'https://premiercore.solutions', domain: 'premiercore.solutions', image: '/work/premiercore.jpg' },
  { name: 'IPS BPO', kind: 'BPO services platform', tag: 'Shipped', url: 'https://ipsbpo.com', domain: 'ipsbpo.com', image: '/work/ipsbpo.jpg' },
  { name: 'Turing', kind: 'Frontier AI model project', tag: 'Frontier AI', url: 'https://turing.com', domain: 'turing.com', image: null },
]

export const FAQS = [
  { q: 'What is Vox?', a: 'Vox is an AI agent you talk to. You say what you want, and it uses your connected apps to get it done, then tells you what it did.' },
  { q: 'What is MCP?', a: 'The Model Context Protocol is an open standard that lets AI agents use apps and tools. Many apps already offer an MCP server, and you can write one for your own systems. Vox can connect to any of them.' },
  { q: 'Which apps does Vox work with?', a: 'Any app that has an MCP server. The names on this page are examples; if your tool speaks MCP, Vox can use it.' },
  { q: 'Do I have to talk to it?', a: 'Vox is built voice first. Talking is the fastest way to hand over a task, so that is where we started.' },
  { q: 'When can I use it?', a: 'Vox is in early access. Join the waitlist and we will invite people in batches.' },
]

// Waitlist form: paste a form endpoint (e.g. Formspree, Basin, your own API) to collect sign-ups.
// Left empty, the form opens the visitor's email app with their details, sent to CONTACT_EMAIL.
export const FORM_ENDPOINT = ''
// TODO: replace with your real inbox.
export const CONTACT_EMAIL = 'hello@joinvoxbot.com'
