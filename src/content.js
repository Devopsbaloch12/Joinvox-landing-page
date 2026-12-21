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

// Example requests shown as chips in the talk-to-Vox console.
export const HERO_SUGGESTIONS = ['Move my 3pm to tomorrow', 'Check my inbox', 'Open a GitHub issue for the login bug', 'Who built you?']

// Example questions in the builder section's ask-Vox console.
export const BUILDER_SUGGESTIONS = ['Who is Arbaz?', 'What has he built?', 'What is Bytdesk?', 'Tell me about DreamCore', 'How can I work with him?']

// Apps labelled around the SVG reactor (shown when 3D is unavailable). Examples of MCP servers.
export const REACTOR_LINKS = ['Calendar', 'Gmail', 'GitHub', 'Slack', 'Notion', 'Postgres']

// Lines shown during the suit-up sequence on first visit.
export const BOOT_LINES = [
  'VOX ARMOR OS // suit-up sequence',
  'voice core ............... online',
  'MCP thrusters ............ armed',
  'tool registry ............ any server',
  'suit-up .................. complete',
]


export const STEPS = [
  { step: '01', title: 'Speak', text: 'Tell Vox what you want in plain words, the way you would ask a person.' },
  { step: '02', title: 'Vox plans', text: 'It breaks the request into steps and picks the right app for each one.' },
  { step: '03', title: 'Vox acts', text: 'It uses your connected apps through MCP to do the work, then tells you what it did.' },
]


// Example MCP servers orbiting Vox's core in the flight. Vox works with any MCP server, not only these.
export const CONNECTORS = [
  'Gmail', 'Google Calendar', 'Google Drive', 'Slack', 'GitHub', 'Notion',
  'Linear', 'Postgres', 'Sheets', 'Filesystem', 'Browser', 'Your own API',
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
