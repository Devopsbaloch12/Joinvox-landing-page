// All page copy lives here so marketing changes don't touch components.

// Where every "book a call" button goes. '#book' scrolls to the lead form at the bottom.
// Swap for a Calendly (or similar) link if you'd rather take bookings directly.
export const BOOKING_URL = '#book'

export const NAV_LINKS = [
  { href: '#demo', label: 'Demo' },
  { href: '#roi', label: 'ROI' },
  { href: '#agents', label: 'Agents' },
  { href: '#use-cases', label: 'Industries' },
  { href: '#how', label: 'How it works' },
  { href: '#founder', label: 'Founder' },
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
    visual: { label: 'Missed · 10:12 pm', text: 'Hi, how much for a 3 month package?' },
    title: 'The 10pm lead',
    text: 'Someone messages asking for a price. You see it at breakfast. By then they have booked with whoever answered first.',
  },
  {
    visual: { label: '14th time today', text: 'Are you open on Sunday?' },
    title: 'The same question, all day',
    text: '"Are you open Sunday?" "Do you deliver?" "How much is it?" You answer it again, and again, and again.',
  },
  {
    visual: { label: 'Inbox', text: '214 unread · 3 urgent buried' },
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

// Lead form: paste a form endpoint (e.g. Formspree, Basin, your own API) to receive submissions.
// Left empty, the form opens the visitor's email app with everything filled in, sent to CONTACT_EMAIL.
export const FORM_ENDPOINT = ''
// TODO: replace with your real inbox.
export const CONTACT_EMAIL = 'hello@joinvoxbot.com'

// Public research shown in the speed section. Keep the source with the number.
export const SPEED_STAT = {
  figure: '7x',
  text: 'Businesses that reply to a new lead within an hour are nearly seven times as likely to qualify it as those that reply even an hour later.',
  source: 'Harvard Business Review, “The Short Life of Online Sales Leads”, 2011',
}

// ROI calculator starting values. Visitors change them; these are just sensible defaults.
export const ROI_DEFAULTS = {
  enquiries: 300,
  missedPct: 30,
  recoveredPct: 50,
  closePct: 10,
  dealValue: 500,
  hoursPerWeek: 12,
  hourlyCost: 25,
}

export const USE_CASES = [
  {
    id: 'real-estate',
    name: 'Real estate',
    headline: 'Every property enquiry answered, qualified and booked for a viewing.',
    handles: ['Replies to portal and WhatsApp enquiries instantly', 'Asks budget, area, timeline and financing', 'Books viewings into your agents’ calendars', 'Re-engages buyers when new listings match'],
    example: { them: 'Is the 3 bed in Westfield still available?', vox: 'It is! It’s $435k with a garden. Are you buying with a mortgage, and when would you like to view it?' },
  },
  {
    id: 'property',
    name: 'Property management',
    headline: 'Tenants get answers at 2am. Your managers get a clean list in the morning.',
    handles: ['Logs and triages repair requests by urgency', 'Books contractors and updates tenants', 'Sends rent, renewal and inspection reminders', 'Screens applicants and books viewings'],
    example: { them: 'The heating isn’t working in 12C', vox: 'Sorry about that. I’ve logged it as urgent and an engineer can come tomorrow 8 to 10am. Does that work?' },
  },
  {
    id: 'clinics',
    name: 'Clinics & dental',
    headline: 'Fewer empty chairs and fewer calls to the front desk.',
    handles: ['Books, moves and confirms appointments', 'Sends reminders to cut no-shows', 'Answers prices, insurance and opening hours', 'Fills cancellations from a waitlist'],
    example: { them: 'Can I move my cleaning to next week?', vox: 'Of course. I have Tuesday 10am or Thursday 4pm with Dr. Patel. Which suits you?' },
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    headline: 'Support that answers “where’s my order?” before it becomes a refund.',
    handles: ['Tracks orders and shares delivery updates', 'Handles returns and exchanges by your policy', 'Recommends products and recovers abandoned carts', 'Escalates angry customers to a person'],
    example: { them: 'Do you have this in a medium?', vox: 'Medium is back in stock in black and sand. Want me to add one to your cart?' },
  },
  {
    id: 'services',
    name: 'Home services',
    headline: 'Win the job while your team is on the job.',
    handles: ['Quotes standard jobs from your price list', 'Books site visits around your crew’s schedule', 'Sends “on the way” and follow-up messages', 'Asks happy customers for a review'],
    example: { them: 'How much to service a boiler?', vox: 'A standard service is $120. I have Friday morning free, shall I book you in?' },
  },
  {
    id: 'agencies',
    name: 'Agencies & consultants',
    headline: 'Qualify inbound leads and keep clients updated, without a coordinator.',
    handles: ['Qualifies inbound leads against your criteria', 'Books discovery calls', 'Chases approvals, invoices and missing info', 'Sends weekly status updates to clients'],
    example: { them: 'We need a new website, what does it cost?', vox: 'Projects usually start at $8k. What’s your timeline? I can book a call with our lead this week.' },
  },
]

export const HERO_VERBS = ['sells', 'replies', 'books', 'supports', 'closes']

export const HERO_FACTS = [
  { value: '24/7', label: 'Always on, weekends included' },
  { value: 'Seconds', label: 'To reply to every enquiry' },
  { value: 'Days', label: 'From first call to live' },
]

// Example actions for the scrolling strip under the hero.
export const TICKER = [
  'Viewing booked · Harbor Lofts',
  'Lead qualified · Northside Fitness',
  'Order #48213 tracked · Loom & Lane',
  '51 emails sorted before 8am',
  'Repair logged · Unit 4B',
  'Cold lead re-engaged · Brightway Homes',
  'No-show reminder sent · 14 patients',
  'Quote sent · Boiler service',
]

// Captions that play over the cinematic photo, like subtitles.
export const CINEMATIC_CAPTIONS = [
  'Your customer messages at 11pm.',
  'Whoever answers first, wins.',
  'Every follow-up you forget is a sale someone else makes.',
  'Vox never forgets. And never sleeps.',
]

export const FOUNDER = {
  name: 'Arbaz Baloch',
  role: 'CTO · Agentic AI Developer',
  photo: '/arbaz-baloch.jpg',
  chips: ['Agentic AI', 'SaaS at scale', 'Automation', '4+ years shipping'],
  bio: [
    'Arbaz has spent 4+ years building scalable software for companies, from AI receptionists and outsourcing platforms to frontier model work.',
    'Vox is where that experience turns into a service: AI agents that do real work for real businesses, built and run end to end.',
  ],
  facts: [
    { value: '4+', label: 'Years building scalable systems' },
    { value: '5', label: 'Companies and platforms shipped' },
    { value: 'End to end', label: 'Agentic SaaS for HR, accounts, inventory' },
  ],
}

// Currently leading: Bytdesk. Screenshot is the live HR app with demo data.
export const CURRENT_VENTURE = {
  name: 'Bytdesk',
  title: 'Currently leading Bytdesk',
  text: 'An end-to-end agentic SaaS system that runs the back office: HR, accounts, inventory and more, in one place, with AI built in.',
  modules: ['HR & people', 'Payroll', 'Attendance & time off', 'Hiring', 'Accounts', 'Inventory', 'Marketing'],
  screenshot: '/work/bytdesk-hr.jpg',
  screenshotAlt: 'Bytdesk HR analytics dashboard showing people, attendance and leave, with a setup checklist',
}

// Experience: products Arbaz has worked on.
export const EXPERIENCE = [
  { name: "Let's HAB", url: 'https://letshab.com', domain: 'letshab.com', text: 'AI receptionist for home services that answers, qualifies and books calls 24/7.', image: '/work/letshab.jpg' },
  { name: 'PremierCore Solutions', url: 'https://premiercore.solutions', domain: 'premiercore.solutions', text: 'Outsourcing built for the AI era, with AI-routed omnichannel operations.', image: '/work/premiercore.jpg' },
  { name: 'IPS BPO', url: 'https://ipsbpo.com', domain: 'ipsbpo.com', text: 'BPO services and business solutions for scalable growth.', image: '/work/ipsbpo.jpg' },
  { name: 'Turing', url: 'https://turing.com', domain: 'turing.com', text: 'Worked on a frontier AI model project.', image: null },
]

// Big statement that lights up word by word as you scroll. Words in MANIFESTO_GLOW are highlighted.
export const MANIFESTO = 'Every message answered. Every lead followed up. Every customer remembered. While your team sleeps, Vox keeps your business moving.'
export const MANIFESTO_GLOW = ['answered.', 'followed', 'remembered.', 'Vox']

// The particle field's shape for each section, in page order.
// x / y: centre of the shape as a share of the screen. scale: size relative to the screen.
// mobile: optional overrides for phones (by default shapes are centred and dimmer there).
export const PARTICLE_SCENES = [
  { section: 'top', shape: 'brain', x: 0.74, y: 0.5, scale: 0.66, alpha: 1, mobile: { y: 0.3, scale: 0.62, alpha: 0.85 } },
  { section: 'manifesto', shape: 'chaos', x: 0.5, y: 0.5, scale: 0.62, alpha: 0.85 },
  { section: 'demo', shape: 'globe', x: 0.72, y: 0.55, scale: 0.5, alpha: 0.6 },
  { section: 'how-it-helps', shape: 'chaos', x: 0.5, y: 0.5, scale: 0.6, alpha: 0.4 },
  { section: 'connections', shape: 'chaos', x: 0.5, y: 0.5, scale: 0.7, alpha: 0.25 },
  { section: 'agents', shape: 'bulb', x: 0.9, y: 0.36, scale: 0.34, alpha: 0.55 },
  { section: 'use-cases', shape: 'chaos', x: 0.5, y: 0.5, scale: 0.6, alpha: 0.35 },
  { section: 'roi', shape: 'globe', x: 0.88, y: 0.3, scale: 0.34, alpha: 0.7 },
  { section: 'how', shape: 'brain', x: 0.84, y: 0.32, scale: 0.36, alpha: 0.75 },
  { section: 'control', shape: 'chaos', x: 0.5, y: 0.5, scale: 0.6, alpha: 0.3 },
  { section: 'founder', shape: 'globe', x: 0.26, y: 0.42, scale: 0.5, alpha: 0.6 },
  { section: 'faq', shape: 'chaos', x: 0.5, y: 0.5, scale: 0.6, alpha: 0.4 },
  { section: 'book', shape: 'vox', x: 0.22, y: 0.8, scale: 0.28, alpha: 0.6 },
]

// Live activity notes that cycle around Vox in the hero. icon: check | mail | chat | sales | home
export const HERO_FEED = [
  { icon: 'check', text: 'Trial booked for Thu 7pm' },
  { icon: 'mail', text: '51 emails handled overnight' },
  { icon: 'chat', text: 'New WhatsApp lead replied' },
  { icon: 'sales', text: 'Lead qualified · $2,400/mo' },
  { icon: 'home', text: 'Repair logged · Unit 4B' },
  { icon: 'check', text: 'Viewing booked · Sat 11am' },
  { icon: 'chat', text: 'Order #48213 tracked' },
  { icon: 'mail', text: 'Supplier reply drafted' },
  { icon: 'sales', text: 'Cold lead re-engaged' },
]
