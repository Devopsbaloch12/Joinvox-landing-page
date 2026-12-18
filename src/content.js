// All page copy lives here so marketing changes don't touch components.

// TODO: replace with your real booking link (e.g. Calendly) before going live.
export const BOOKING_URL = 'mailto:hello@joinvoxbot.com?subject=Vox%20agent%20call'

export const NAV_LINKS = [
  { href: '#how-it-helps', label: 'What it does' },
  { href: '#agents', label: 'Agents' },
  { href: '#how', label: 'How it works' },
  { href: '#faq', label: 'FAQ' },
]

// Example conversations shown in the hero demo. Businesses and people are fictional.
export const DEMOS = [
  {
    id: 'sales',
    tab: 'Sales',
    channel: 'WhatsApp',
    business: 'Northside Fitness',
    messages: [
      { from: 'them', text: 'Hey, how much is membership?', time: '9:14 pm' },
      { from: 'vox', text: 'Hi! Monthly is $49, or $39/month on an annual plan. What are you hoping to work on?', time: '9:14 pm' },
      { from: 'them', text: 'Mostly strength. I work late though', time: '9:15 pm' },
      { from: 'vox', text: "Good news, we're open until 11pm. Want a free trial session with a strength coach this week?", time: '9:15 pm' },
      { from: 'them', text: 'Yes please, Thursday?', time: '9:16 pm' },
      { from: 'vox', text: "Booked: Thursday 7pm with Coach Dana. See you there!", time: '9:16 pm' },
    ],
    actions: ['Answered pricing', 'Qualified: strength, evenings', 'Booked free trial for Thu 7pm', 'Added lead to CRM'],
  },
  {
    id: 'support',
    tab: 'Support',
    channel: 'Website chat',
    business: 'Loom & Lane',
    messages: [
      { from: 'them', text: "Where's my order? It's been a week", time: '2:03 pm' },
      { from: 'vox', text: 'Sorry about the wait. Can you share your order number?', time: '2:03 pm' },
      { from: 'them', text: '#48213', time: '2:04 pm' },
      { from: 'vox', text: "Found it. It's with the courier and arrives tomorrow by 6pm. Here's your tracking link.", time: '2:04 pm' },
      { from: 'them', text: 'Can I return it if it doesnt fit?', time: '2:05 pm' },
      { from: 'vox', text: 'Yes, free returns within 30 days. I can send the return label as soon as it arrives.', time: '2:05 pm' },
    ],
    actions: ['Looked up order #48213', 'Shared tracking link', 'Answered return policy', 'Resolved, no staff needed'],
  },
  {
    id: 'leads',
    tab: 'Lead follow-up',
    channel: 'WhatsApp',
    business: 'Brightway Homes',
    messages: [
      { from: 'vox', text: "Hi Omar, it's Brightway. You asked about 3-bed homes in Westfield last week. Still looking?", time: '10:00 am' },
      { from: 'them', text: 'Yes but nothing in my budget', time: '10:22 am' },
      { from: 'vox', text: 'Two new listings came in under $450k this morning. Want me to send them?', time: '10:22 am' },
      { from: 'them', text: 'Sure', time: '10:23 am' },
      { from: 'vox', text: 'Sent! Both have viewings this Saturday. Should I hold a spot for you?', time: '10:23 am' },
      { from: 'them', text: 'Saturday morning works', time: '10:25 am' },
    ],
    actions: ['Re-engaged a cold lead', 'Matched 2 new listings', 'Booked Saturday viewing', 'Alerted agent Priya'],
  },
  {
    id: 'email',
    tab: 'Email admin',
    channel: 'Your inbox',
    business: 'Morning summary',
    messages: [
      { from: 'vox', text: 'Good morning. 63 emails came in overnight. I handled 51.', time: '7:30 am' },
      { from: 'vox', text: 'Replied to 18 quote requests, filed 22 invoices, unsubscribed you from 11 newsletters.', time: '7:30 am' },
      { from: 'vox', text: '12 need you. Top one: a supplier is raising prices from March. Draft reply is ready.', time: '7:31 am' },
      { from: 'them', text: 'Send the draft but ask for a 2 month delay', time: '7:40 am' },
      { from: 'vox', text: "Done. I'll flag their answer as soon as it arrives.", time: '7:40 am' },
    ],
    actions: ['Sorted 63 emails', 'Replied to 18 quote requests', 'Drafted supplier reply', 'Flagged 12 for you'],
  },
  {
    id: 'property',
    tab: 'Property',
    channel: 'WhatsApp',
    business: 'Harbor Lofts',
    messages: [
      { from: 'them', text: 'Hi, my kitchen sink is leaking 😩 Unit 4B', time: '9:48 pm' },
      { from: 'vox', text: 'Sorry to hear that. Is water spreading, or is it a slow drip?', time: '9:48 pm' },
      { from: 'them', text: 'Slow drip, I put a bucket under it', time: '9:49 pm' },
      { from: 'vox', text: 'Thanks. Please keep the shut-off valve under the sink handy. A plumber can come tomorrow 9 to 11am. Does that work?', time: '9:49 pm' },
      { from: 'them', text: 'Perfect thanks', time: '9:50 pm' },
      { from: 'vox', text: "Booked. You'll get a message when the plumber is on the way.", time: '9:50 pm' },
    ],
    actions: ['Logged repair for Unit 4B', 'Checked urgency', 'Booked plumber 9 to 11am', 'Notified property manager'],
  },
]

export const PROBLEMS = [
  {
    title: 'The 10pm lead',
    text: 'Someone messages asking for a price. You see it at breakfast. By then they have booked with whoever answered first.',
  },
  {
    title: 'The same question, all day',
    text: '"Are you open Sunday?" "Do you deliver?" "How much is it?" You answer it again, and again, and again.',
  },
  {
    title: 'The inbox that wins',
    text: 'Quotes, invoices, follow-ups and newsletters pile up until the important email is buried on page three.',
  },
]

export const DAY = [
  { time: '7:30 am', text: 'Sends you a summary: what came in overnight, what it handled, what needs you.' },
  { time: '10:00 am', text: 'Follows up with last week’s quiet leads and books two of them in for calls.' },
  { time: '1:15 pm', text: 'Answers 40 customer questions while your team eats lunch.' },
  { time: '6:45 pm', text: 'Reminds tomorrow’s appointments, so fewer people no-show.' },
  { time: '11:42 pm', text: 'Catches a new enquiry, qualifies it and puts a viewing in your calendar.' },
  { time: '3:00 am', text: 'Logs an urgent repair request and texts the on-call contractor.' },
]

export const AGENTS = [
  {
    name: 'Sales agent',
    icon: 'sales',
    pitch: 'Replies to every enquiry in seconds, asks the right questions and books the meeting before a competitor answers.',
    does: ['Qualifies leads with your questions', 'Books calls into your calendar', 'Follows up until they reply'],
  },
  {
    name: 'WhatsApp lead manager',
    icon: 'chat',
    pitch: 'Turns your WhatsApp number into a sales pipeline. Every chat gets a reply, a label and a next step.',
    does: ['Instant replies, day and night', 'Leads sorted into your CRM', 'Re-engages people who went quiet'],
  },
  {
    name: 'Support agent',
    icon: 'support',
    pitch: 'Answers the everyday questions on its own and hands the tricky ones to your team, with the full story.',
    does: ['Answers from your policies and docs', 'Tracks orders and bookings', 'Escalates with a written summary'],
  },
  {
    name: 'Email admin',
    icon: 'mail',
    pitch: 'Sorts, replies, files and chases, so you open your inbox to a short list instead of a long day.',
    does: ['Triage and labelling', 'Drafts replies in your voice', 'Daily summary of what needs you'],
  },
  {
    name: 'Property manager assistant',
    icon: 'home',
    pitch: 'Handles tenant messages, viewings, repairs and rent reminders across all your units.',
    does: ['Books viewings, screens applicants', 'Logs and routes repairs', 'Rent and lease reminders'],
  },
  {
    name: 'Custom agent',
    icon: 'custom',
    pitch: 'Got a task that eats your week? Describe it to us. We build an agent that does it.',
    does: ['Built around your process', 'Connected to your tools', 'Run and improved by our team'],
  },
]

export const INDUSTRIES = [
  'Real estate', 'Property management', 'Clinics & dental', 'Gyms & studios',
  'E-commerce', 'Agencies', 'Home services', 'Coaches & consultants',
]

export const STEPS = [
  { when: 'Day 1', title: 'Tell us the job', text: 'A 20 minute call about what you want handled and where your customers reach you.' },
  { when: 'Build', title: 'We train your agent', text: 'On your services, prices, policies and tone of voice. Then we connect WhatsApp, email, your CRM and calendar.' },
  { when: 'Launch', title: 'You approve, it goes live', text: 'You test it. We tune it. It starts handling real conversations with clear rules for when to bring you in.' },
  { when: 'Every week', title: 'We keep it sharp', text: 'We review conversations, fix gaps and add new skills as your business grows.' },
]

export const TRUST = [
  { title: 'It knows when to get a human', text: 'Complaints, refunds, anything sensitive or unclear: the agent hands it to your team with a summary, instead of guessing.' },
  { title: 'You see every conversation', text: 'Every message and every action is logged, so you always know what was said on your behalf.' },
  { title: 'It sounds like you', text: 'We train it on how your business actually talks. Friendly, formal, short, detailed: your call.' },
  { title: 'Real people behind it', text: 'Vox is a service, not a login. Our team builds, watches and improves your agent every week.' },
]

export const FAQS = [
  { q: 'What exactly is “Agents as a Service”?', a: 'Instead of buying software and figuring it out yourself, you hire Vox. We build an AI agent for a specific job in your business, connect it to your tools, launch it and keep running it for you.' },
  { q: 'Do I need any technical skills?', a: 'No. If you can describe how your business works, that’s all we need. We handle the setup, the connections and the upkeep.' },
  { q: 'Will customers know they’re talking to AI?', a: 'You decide how the agent introduces itself. Either way, it hands over to a person whenever a customer asks or the situation needs it.' },
  { q: 'What if it doesn’t know the answer?', a: 'It doesn’t make things up. It tells the customer someone will follow up, then sends your team a summary so they can pick it up straight away.' },
  { q: 'Which tools does it work with?', a: 'WhatsApp, email, website chat, and the CRMs, calendars and spreadsheets most businesses already use. If you use something specific, ask us on the call.' },
  { q: 'Can I start with one agent?', a: 'Yes. Most businesses start with the one job that costs them the most time or the most missed sales, then add more once it’s paying off.' },
]

// Channels and tools shown around the network ring. Edit to match what you actually support.
export const CONNECTIONS = [
  'WhatsApp', 'Email', 'Website chat', 'Instagram DMs', 'Your CRM', 'Calendar', 'Spreadsheets', 'SMS',
]

export const NETWORK_POINTS = [
  'Remembers each customer across every channel',
  'Updates your CRM and calendar as it works',
  'Hands off to your team with the full context',
]
