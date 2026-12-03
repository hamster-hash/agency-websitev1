// lib/content.js
// ============================================================
// ALL SITE COPY LIVES HERE. Edit words here, not in components.
//
// Rules (from the agency CLAUDE.md):
//   - Real clients and real numbers only. No invented quotes.
//   - Never promise revenue, rankings, review removal or
//     carrier approval times.
//   - Plain, confident US tone. No slang.
// ============================================================

export const SITE_URL = 'https://reachbyraff.com'
export const BOOKING_URL = 'https://calendly.com/reachbyraff'

export const CONTACT = {
  email: 'raff@reachbyraff.com',
  phoneDisplay: '+1 (415) 813-6447',
  phoneTel: '+14158136447',
  instagram: 'https://www.instagram.com/reach_byraff/',
  hours: 'Mon–Fri, US business hours',
}

export const NAV = [
  { label: 'Results', href: '#results' },
  { label: 'How it works', href: '#how' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const HERO = {
  eyebrow: 'Built for local',
  // Rotating word after "Built for local". First one is what shows without JS.
  rotator: ['businesses', 'plumbers', 'HVAC companies', 'salons', 'clinics', 'movers', 'cleaners', 'auto shops', 'roofers', 'dentists'],
  title: ['Work on your business,', 'not in it.'],
  sub:
    'You started a business, not a call center. Missed calls, slow replies and forgotten follow-ups keep you stuck answering the phone instead of growing. I build the website, missed-call text-back and booking system that handles all of it, and I keep it running for you.',
  primaryCta: 'Book a free 30-minute call',
  secondaryCta: 'See client results',
}

// Example notifications that float in the hero. Labelled as examples on
// the page: they show what the system does, not a specific client.
export const HERO_FEED = [
  { icon: '☎', title: 'Missed call → text sent', meta: '3 seconds later' },
  { icon: '📅', title: 'New booking · Thu 9:00 AM', meta: 'booked by text' },
  { icon: '★', title: 'New 5-star Google review', meta: 'after the job' },
  { icon: '✉', title: 'Quote follow-up sent', meta: '2 days after quote' },
  { icon: '⏰', title: 'Reminder sent for tomorrow', meta: 'no-show avoided' },
]

// Headline proof. Numbers come from the Google Business Profile
// screenshots (Dallas location) Raff supplied: before work started
// in April 2026 and today.
export const FEATURED_PROOF = {
  client: 'Mother Modern Plumbing, Sewer & Drain',
  place: 'Dallas, TX',
  url: 'https://www.callmother.com/',
  before: { rating: 3.8, reviews: 47, label: 'April 2026, before we started' },
  after: { rating: 4.9, reviews: 351, label: 'Today' },
}

export const CASE_STUDIES = [
  {
    id: 'mother',
    client: 'Mother Modern Plumbing, Sewer & Drain',
    industry: 'Residential plumbing',
    place: 'Dallas–Fort Worth, TX',
    url: 'https://www.callmother.com/',
    summary:
      'A growing plumbing company that needed every call, click and past customer to turn into booked work.',
    built: [
      'New website built to book jobs, not just look good',
      'Online booking',
      'Missed-call text-back',
      'Local SEO and AI-search visibility',
      'Market research on how much they could spend to win a customer and still beat local competitors',
      'A membership plan for loyal customers, built from their own customer list',
    ],
    results: [
      { value: 37, prefix: '+', suffix: '%', label: 'more customers from July onward' },
      { value: 351, prefix: '', suffix: '', from: 47, label: 'Google reviews, up from 47' },
      { value: 4.9, prefix: '', suffix: '★', from: 3.8, decimals: 1, label: 'Google rating, up from 3.8' },
    ],
    note: 'Most loyal customers they offered the membership to signed up.',
    featured: true,
  },
  {
    id: 'law-movers',
    client: 'Law Movers',
    industry: 'Moving company',
    place: null,
    url: null,
    summary:
      'A moving company that needed more of its inbound calls and web visits to become booked moves.',
    built: [
      'New website',
      'Online booking',
      'Missed-call text-back',
      'Local SEO and AI-search visibility',
    ],
    results: [],
  },
  {
    id: 'mizanosphere',
    client: 'Mizanosphere',
    industry: 'Health startup',
    place: 'Founder-led',
    url: 'https://mizanosphere.com/',
    summary:
      'A founder who needed a site that captures every sign-up and follows up without anyone touching it.',
    built: [
      'New website',
      'Sign-up form that saves every lead to one place',
      'Automated follow-up emails',
    ],
    results: [],
  },
]

// The "Trusted by" cards under the hero. One real line per client.
export const TRUSTED = [
  {
    id: 'mother',
    initials: 'MM',
    name: 'Mother Modern Plumbing',
    trade: 'Plumbing company, Dallas, Texas',
    stat: { from: 47, to: 351, label: 'Google reviews, up from 47' },
    body: 'Since we started working together in April, their Google rating has gone from 3.8 to 4.9 stars.',
  },
  {
    id: 'law-movers',
    initials: 'LM',
    name: 'Law Movers',
    trade: 'Moving company',
    title: 'A website that books moves',
    body: 'I built their new website with online booking, missed-call text-back and local search setup, so more inquiries turn into booked jobs.',
  },
  {
    id: 'mizanosphere',
    initials: 'MZ',
    name: 'Mizanosphere',
    trade: 'Health startup',
    title: 'Sign-ups that follow up on their own',
    body: 'I built their website and a sign-up form that saves every lead and sends automated follow-up emails.',
  },
]

export const RESULTS_DISCLAIMER =
  'Results are from real clients and depend on the market, the team and how fast leads are answered. We don’t promise revenue or rankings.'

export const LEAKS = [
  {
    title: 'Calls ring out while you’re on a job',
    body: 'The caller doesn’t leave a voicemail. They call the next business on the list.',
  },
  {
    title: 'Web forms wait hours for a reply',
    body: 'By the time someone calls back, the customer has already booked somebody else.',
  },
  {
    title: 'Quotes go out and nobody follows up',
    body: 'A quote that never gets a second message is usually a job you lost.',
  },
  {
    title: 'Happy customers are never asked for a review',
    body: 'So the company with the most reviews gets the call, even when your work is better.',
  },
]

// The pinned scroll story. Business name is a labelled demo.
export const STORY = {
  demoName: 'Summit Plumbing',
  steps: [
    {
      time: '7:42 PM',
      title: 'A call comes in. Nobody can pick up.',
      body: 'You’re with a customer. The office is closed. Normally this job is gone.',
    },
    {
      time: '7:42 PM',
      title: 'They get a text within seconds.',
      body: 'The system texts the caller right away from your business number, so the conversation keeps going.',
    },
    {
      time: '7:44 PM',
      title: 'They book themselves in.',
      body: 'They reply, get a booking link, pick a time, and the job shows up on your dashboard.',
    },
    {
      time: 'Next day',
      title: 'Reminder, job, review.',
      body: 'They get a reminder before the visit. After the job, they’re asked for a Google review.',
    },
  ],
  messages: [
    { from: 'system', kind: 'call', text: 'Missed call · (214) 555-0148' },
    { from: 'biz', text: 'Hi, this is Summit Plumbing. Sorry we missed your call! What can we help with?' },
    { from: 'cust', text: 'Water heater is leaking in the garage' },
    { from: 'biz', text: 'We can come tomorrow. Pick a time that works: summit.link/book' },
    { from: 'system', kind: 'booked', text: 'Booked · Thu 9:00 AM · Water heater' },
    { from: 'biz', text: 'Thanks for choosing Summit! Mind leaving us a quick review? ⭐' },
    { from: 'cust', text: '★★★★★ Fast, honest, fixed in an hour.' },
  ],
}

export const OFFERS = [
  {
    id: 'audit',
    name: 'Lead Leak Audit',
    promise: 'See exactly where you lose jobs.',
    setup: 'from $250',
    monthly: null,
    timeline: 'Ready in 3 days',
    note: 'Credited in full if you go ahead with a system.',
    includes: [
      'After-hours call test and web form test',
      'Your Google profile compared with your top local competitor',
      'A dollar estimate of what the leaks cost you',
      '30–45 minute walkthrough call',
    ],
  },
  {
    id: 'recovery',
    name: 'Lead Recovery System',
    promise: 'Stop losing the customers you already paid for.',
    setup: 'from $1,500 setup',
    monthly: 'then from $400/month',
    timeline: 'Live in 14 days',
    highlight: true,
    includes: [
      'Website or landing page built to book jobs',
      'Missed-call text-back and instant form replies',
      'Booking dashboard with an app for your phone',
      'Appointment reminders',
      'Quote and payment follow-ups',
      'Review requests after every job',
      'One customer database for everything',
    ],
  },
  {
    id: 'acquisition',
    name: 'Customer Acquisition System',
    promise: 'Get found, get chosen, get booked.',
    setup: 'from $3,500 setup',
    monthly: 'then from $1,000/month',
    timeline: 'Live in 30 days',
    includes: [
      'Everything in Lead Recovery',
      'Google Business Profile management',
      'Review and reputation system',
      'Service pages built for Google and AI search',
      'Seasonal campaigns to your past customers',
    ],
  },
]

export const PRICING_NOTE =
  'Text-message carrier fees (usually $20–60/month) are billed at cost. Ad spend, if any, is paid by you directly.'

export const GUARANTEE = {
  title: 'Live in 14 days, or your setup fee back.',
  body: 'If your Lead Recovery System isn’t live 14 days after we have your access and details, you get your setup fee back. It’s written into the contract.',
  terms: [
    { title: 'You own it', body: 'Your website, your customer list, your phone number. If you leave, you get your data as a spreadsheet within 14 days.' },
    { title: 'Short commitment', body: 'Three months to start, then month to month with 30 days’ notice.' },
    { title: 'Clear payments', body: 'Half of setup upfront, half when it goes live. Monthly is billed in advance.' },
  ],
}

export const ABOUT = {
  title: 'Hi, I’m Raff.',
  paragraphs: [
    'I build every system myself, from the website to the texts your customers get at 9 PM. You won’t be handed off to a junior or an outsourced team.',
    'I’m based in India and work US business hours, so you get answers within one business day. Ask me anything on the call, including how that works.',
    'I take one client per service, per city, so I never build the same system for two competitors.',
  ],
  facts: [
    { label: 'Who builds it', value: 'Me, personally' },
    { label: 'Hours', value: 'US business hours' },
    { label: 'Reply time', value: 'Within 1 business day' },
  ],
}

export const NEXT_STEPS = [
  { title: 'Book a free 30-minute call', body: 'Tell me how calls and leads come in today.' },
  { title: 'Get your audit', body: 'I test your phone, forms and Google profile and show you the leaks.' },
  { title: 'Go live in 14 days', body: 'If it’s a fit, the system is built and running within two weeks.' },
]
