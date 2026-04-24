import React, { useEffect, useState } from 'react'
import Link from './Link'
import UserOnboardingModal from './UserOnboardingModal'

const sections = [
  { label: 'Index', href: '#page-index' },
  { label: 'Purpose', href: '#purpose' },
  { label: 'Deep Dive Program', href: '#deep-dive-program' },
  { label: 'Practice Exercises', href: '/learnhub-agent/n8n/practice-exercises' },
  { label: 'Getting Started', href: '#getting-started' },
  { label: 'Core Concepts', href: '#core-concepts' },

  { label: 'AI Workflows', href: '#ai-workflows' },
  { label: 'Practice Scenarios', href: '#practice-scenarios' },
  { label: 'Governance', href: '#governance' },
  { label: 'Prompt Library', href: '#prompt-library' },
  { label: 'Official Links', href: '#official-links' }
]

const purposeCards = [
  [
    'What n8n is best at',
    'n8n is strongest when work happens across systems and the team needs a visible, modular workflow that can collect data, transform it, route it, and trigger actions.'
  ],
  [
    'What AI adds',
    'AI turns automation from simple routing into judgment support: summarizing, classifying, extracting, drafting, prioritizing, or deciding what branch of the workflow should happen next.'
  ],
  [
    'What to watch',
    'AI-infused automation needs stronger guardrails than basic automation. You need approval points, fallback logic, and clarity about which steps remain fully human-owned.'
  ]
]

const gettingStartedCards = [
  {
    title: 'Start with the learning path basics',
    detail:
      'The official n8n learning path starts with editor navigation, mini-workflows, real-world use cases, data structure, branching, merging, and error handling. That foundation matters before AI is added.'
  },
  {
    title: 'Think in nodes and data flow',
    detail:
      'A good n8n user learns to see a workflow as a chain of nodes where each step receives items, transforms them, and passes them on. AI becomes one specialized node in that chain, not the whole workflow.'
  },
  {
    title: 'Build small before building broad',
    detail:
      'The best onboarding pattern is a narrow workflow first: trigger, transform, decide, and notify. Once that works reliably, you can add more systems and AI stages.'
  }
]

const conceptCards = [
  {
    title: 'Triggers start the workflow',
    detail:
      'Most n8n flows begin with a trigger: webhook, schedule, form, email, CRM event, or another app signal. Example: every morning at 8 AM, trigger a workflow that reviews open support escalations and drafts a leadership summary.'
  },
  {
    title: 'Data needs shaping before it is useful',
    detail:
      'The learning path spends time on data structure, referencing previous nodes, and transforming fields because automation breaks when the data is messy. Example: normalize customer priority, region, and issue category before asking an AI node to classify urgency.'
  },
  {
    title: 'Branching and merging create workflow logic',
    detail:
      'n8n becomes powerful when workflows split based on conditions and then merge back later. Example: if an invoice exception is high value, route to finance review; otherwise auto-generate a clarification email and log it.'
  },
  {
    title: 'Errors are part of the design',
    detail:
      'The official path emphasizes error handling for a reason. A production workflow must define what happens when a system is unavailable, a model response is weak, or data arrives incomplete. Example: retry once, then alert an operations channel with the failed payload.'
  }
]



const aiWorkflowCards = [
  {
    title: 'AI-assisted meeting-to-execution workflow',
    concept:
      'Take meeting transcripts or notes, extract decisions and actions, create tasks, and notify owners automatically.',
    steps: [
      'Trigger when a transcript file or note arrives.',
      'Use AI to extract decisions, owners, deadlines, and unresolved issues.',
      'Create tasks in the project system.',
      'Send a follow-up summary to the team and flag missing owners for manual review.'
    ],
    prompt:
      'Build an n8n workflow that takes a meeting transcript, extracts decisions and action items with owners, creates tasks in a tracker, and sends a recap message to the team. Add a review checkpoint if owners are unclear.'
  },
  {
    title: 'Support triage and escalation workflow',
    concept:
      'Use AI to classify support requests by urgency, theme, and likely owner, then branch into auto-response, team queue, or escalation path.',
    steps: [
      'Receive a support request from email, form, or helpdesk.',
      'Normalize the request data and customer metadata.',
      'Use AI to classify severity and summarize the issue.',
      'Route high-risk cases to escalation and lower-risk cases to standard response flows.'
    ],
    prompt:
      'Design an n8n support workflow that ingests incoming cases, uses AI to classify severity and summarize the issue, routes high-risk items to a human escalation queue, and drafts a first response for standard cases.'
  },
  {
    title: 'Proposal and document assembly workflow',
    concept:
      'Collect client, service-line, and opportunity data from systems, use AI to produce a first draft, and send it into a review loop.',
    steps: [
      'Trigger when a new opportunity reaches the proposal stage.',
      'Pull the account, industry, and offering details from source systems.',
      'Use AI to draft the first proposal outline or executive summary.',
      'Send the draft to the proposal owner for review and revision.'
    ],
    prompt:
      'Create an n8n workflow that gathers opportunity context from CRM and internal notes, drafts a proposal outline with AI, and sends it to the proposal owner for approval before any client-facing version is produced.'
  }
]

const practiceCards = [
  {
    title: 'Leadership Weekly Brief Bot',
    concept:
      'A workflow that gathers updates from CRM, ticketing, and finance signals, then turns them into one concise weekly operating brief.',
    steps: [
      'Choose the three systems you want to pull from.',
      'Define the fields that matter and clean the payload.',
      'Ask AI to summarize changes, risks, and actions.',
      'Deliver the final note to Slack or email with a clear review trail.'
    ],
    prompt:
      'Plan an n8n workflow for a weekly leadership brief that combines data from three systems, summarizes what changed, flags risks, and shares a concise report with leadership.'
  },
  {
    title: 'HR Policy Question Router',
    concept:
      'A workflow that receives employee policy questions, retrieves approved policy content, drafts an answer, and sends uncertain cases to HR.',
    steps: [
      'Trigger from a form, Slack message, or shared inbox.',
      'Retrieve the relevant policy content.',
      'Use AI to draft a policy-grounded answer and confidence note.',
      'Route low-confidence responses to HR review before sending.'
    ],
    prompt:
      'Design an n8n workflow for employee policy questions that retrieves the right policy, drafts an answer, and routes uncertain or ambiguous questions to HR review.'
  },
  {
    title: 'Sales Call Prep Workflow',
    concept:
      'A workflow that prepares account context, risk signals, competitor notes, and meeting talking points before a sales conversation.',
    steps: [
      'Trigger from a calendar event or CRM stage change.',
      'Collect account notes, product usage, open issues, and competitor context.',
      'Use AI to assemble a meeting prep brief with talking points and likely objections.',
      'Send the brief to the account team before the meeting.'
    ],
    prompt:
      'Create an n8n workflow that prepares a sales call brief from CRM, notes, usage signals, and competitor context, then sends it to the account owner ahead of the meeting.'
  }
]

const governanceCards = [
  {
    title: 'Keep the system of record explicit',
    detail:
      'AI can classify or draft, but the workflow should make it obvious which system is authoritative. Example: AI drafts a contract risk summary, but the contract system remains the source of truth.'
  },
  {
    title: 'Design approval points around risk',
    detail:
      'Not every workflow needs approval, but anything that affects customers, employees, financial records, or compliance should pause for review before final action.'
  },
  {
    title: 'Log what the workflow did',
    detail:
      'Good automation is observable. Keep logs of inputs, outputs, branch decisions, and failures so teams can debug and improve reliably.'
  }
]

const promptLibrary = [
  'Design an n8n workflow that receives raw requests, extracts key details, enriches them with AI, and routes them based on urgency and owner.',
  'Create an n8n workflow with a human approval step after AI recommendation and before any outbound action or record update.',
  'Plan a scheduled n8n workflow that gathers signals from multiple systems and sends a daily leadership brief with risks and actions.',
  'Build an AI-infused support triage workflow in n8n with severity classification, branching, escalation, and a fallback path when confidence is low.'
]

const officialLinks = [
  { label: 'n8n learning path', href: 'https://docs.n8n.io/learning-path/' },
  { label: 'n8n quickstarts', href: 'https://docs.n8n.io/learning-path/#try-it-out' },
  { label: 'n8n text courses', href: 'https://docs.n8n.io/learning-path/#text-courses' },
  {
    label: 'First workflow tutorial (NASA node and credentials)',
    href: 'https://docs.n8n.io/try-it-out/tutorial-first-workflow/#step-three-add-the-nasa-node-and-set-up-credentials'
  }
]

const deepDiveCards = [
  {
    title: 'Structured deep-dive curriculum',
    detail:
      'The deep-dive page expands this overview into a 10-module learning path with capstone, pacing, module-by-module objectives, and progression from basics to production patterns.'
  },
  {
    title: 'Built for self-paced mastery',
    detail:
      'It is designed for learners who want more than a quick introduction and need a credible path through agents, RAG, integrations, governance, and deployment.'
  },
  {
    title: 'Best next step after this page',
    detail:
      'Use the deep-dive program when the learner is ready to commit to a 4-8 week build path rather than a single workshop or overview session.'
  }
]



function AdvancedSection({ id, eyebrow, title, lead, children }) {
  return (
    <section id={id} className="flat-section" style={{ marginBottom: '32px', borderBottom: '1px solid var(--line)', paddingBottom: '32px' }}>
      <div className="section-header-row" style={{ marginBottom: '16px' }}>
        <span className="eyebrow" style={{ background: eyebrow.bg, color: 'var(--ink)' }}>{eyebrow.text}</span>
        <h2 style={{ fontFamily: 'Archivo Expanded, sans-serif', fontSize: '1.8rem' }}>{title}</h2>
      </div>
      <p className="section-lead" style={{
        marginBottom: '24px',
        fontSize: '1.1rem',
        color: 'var(--muted)'
      }}>
        {lead}
      </p>
      <div className="animate-fade-in">
        {children}
      </div>
    </section>
  )
}

function InfoCard({ title, detail, tone = 'model-note' }) {
  return (
    <article className={`note-card static-card ${tone}`}>
      <div className="card-header">
        <strong>{title}</strong>
      </div>
      <div className="card-body">
        <span>{detail}</span>
      </div>
    </article>
  )
}

export default function N8nPage() {
  return (
    <div className="page-shell landing-page" style={{ '--accent': '#ea580c', '--accent-soft': '#fed7aa' }}>
      <div style={{ position: 'fixed', top: '24px', right: '32px', zIndex: 9999, pointerEvents: 'none' }}>
        <img src="/niit_logo.png" alt="NIIT Logo" style={{ height: '32px', opacity: 1, objectFit: 'contain' }} />
      </div>
      <UserOnboardingModal />
      {/* Navigation Bar */}
      <nav className="top-navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <Link href="/learnhub-agent" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.85rem', opacity: 0.7 }}>← Back</span>
            </Link>
            <span className="logo-badge">n8n</span>
            <strong>Mastery</strong>
          </div>
        </div>
      </nav>

      <main className="landing-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">

            <h1 className="hero-title">
              AI-Infused Workflow<br />
              <span className="text-accent">Automation with n8n</span>
            </h1>
            <p className="hero-subtitle">
              A journey-based learning experience designed for non-technical professionals. Learn workflow automation tailored to your department's needs.
            </p>
            <div className="hero-buttons">
              <Link href="/learnhub-agent/n8n/modules" className="btn primary lg-btn">Start Your Journey <span aria-hidden="true">→</span></Link>
              <Link href="/learnhub-agent/n8n/flow-playground" className="btn outline lg-btn">Flow Playground</Link>
            </div>

            <div className="hero-skills animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <span className="skills-heading">What you'll master</span>
              <div className="skills-list">
                {['AI Agents & RAG', 'Advanced Branching', 'API Integrations', 'Custom Error Handling', 'Data Transformation'].map(skill => (
                  <span key={skill} className="skill-pill">
                    <span style={{ color: '#ff4d6d', fontWeight: '900' }}>✓</span> {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-sidebar animate-fade-in">
            <div className="hero-goal-chit sticky-note">
              <div className="chit-header">
                <span className="chit-icon">🎯</span>
                <strong>Course Goal</strong>
              </div>
              <p className="chit-body">
                Help learners move from simple automations into AI-infused workflows that can classify, summarize, route, and support decisions across real business systems.
              </p>
            </div>

            <div className="hero-stats-tiles">
              <div className="hero-stat-tile">
                <div className="stat-icon-small"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg></div>
                <div className="stat-text"><strong>40 Hours</strong><small>Content</small></div>
              </div>
              <div className="hero-stat-tile">
                <div className="stat-icon-small"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg></div>
                <div className="stat-text"><strong>6 Depts</strong><small>Scenarios</small></div>
              </div>
              <div className="hero-stat-tile">
                <div className="stat-icon-small"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg></div>
                <div className="stat-text"><strong>Hands-On</strong><small>Labs</small></div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="why-choose-section">
          <h2 className="section-title">Why Choose n8n Mastery?</h2>
          <p className="section-subtitle">Learn automation the right way with our structured, department-focused approach</p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg></div>
              <h4>Journey-Based Learning</h4>
              <p>Follow a structured path from fundamentals to advanced scenarios, designed for your learning style.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg></div>
              <h4>Department-Specific</h4>
              <p>Real-world scenarios tailored for Marketing, Sales, HR, Finance, Operations, and Customer Service.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg></div>
              <h4>Hands-On Practice</h4>
              <p>Learn by doing with interactive exercises and assignments integrated into each module.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg></div>
              <h4>Self-Paced</h4>
              <p>Learn at your own speed with lifetime access to all course materials and updates.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg></div>
              <h4>Non-Technical Friendly</h4>
              <p>No coding required. Designed specifically for business professionals without technical backgrounds.</p>
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        {/* Content Sections - Dropdowns */}
        <AdvancedSection
          id="purpose"
          eyebrow={{ text: '01', bg: 'var(--teal)' }}
          title="Practical guide for AI-infused automation"
          lead="This page turns the official n8n learning path into a business-friendly playbook that connects workflow fundamentals to AI-assisted automation."
        >
          <div className="notes-grid">
            {purposeCards.map(([title, detail]) => <InfoCard key={title} title={title} detail={detail} tone="model-note" />)}
          </div>
        </AdvancedSection>

        <AdvancedSection
          id="getting-started"
          eyebrow={{ text: '02', bg: 'var(--accent-soft)' }}
          title="How to approach the learning path"
          lead="The right entry point is to understand the editor, data flow, and branching logic before trying to automate larger processes."
        >
          <div className="notes-grid">
            {gettingStartedCards.map((item) => <InfoCard key={item.title} title={item.title} detail={item.detail} tone="prompt-note" />)}
          </div>
        </AdvancedSection>

        <AdvancedSection
          id="core-concepts"
          eyebrow={{ text: '03', bg: '#e0e7ff' }}
          title="Core Concepts"
          lead="What learners need to understand before adding AI. Detailed insights into node-based logic and systems."
        >
          <div className="notes-grid">
            {conceptCards.map((item) => <InfoCard key={item.title} title={item.title} detail={item.detail} tone="model-note" />)}
          </div>
        </AdvancedSection>



        <AdvancedSection
          id="governance"
          eyebrow={{ text: '05', bg: 'var(--teal)' }}
          title="Governance"
          lead="How to keep AI-infused automation trustworthy and enterprise-ready. Guardrails for production environments."
        >
          <div className="notes-grid">
            {governanceCards.map((item) => <InfoCard key={item.title} title={item.title} detail={item.detail} tone="prompt-note" />)}
          </div>
        </AdvancedSection>

        <AdvancedSection
          id="official-links"
          eyebrow={{ text: '06', bg: 'var(--accent-soft)' }}
          title="Official Links"
          lead="Reference materials from n8n for quickstarts, documentation, tutorials and text courses."
        >
          <div className="download-grid">
            {officialLinks.map((link) => <a key={link.href} className="download-chip" href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}
          </div>
        </AdvancedSection>

        {/* CTA Footer */}
        <section className="cta-footer">
          <h2 style={{ fontFamily: 'Archivo Expanded, sans-serif' }}>Ready to Transform Your Workflow?</h2>
          <p>Join thousands of professionals who have automated their way to productivity</p>
          <Link href="/learnhub-agent/n8n/modules" className="btn primary-inverse lg-btn">Begin Your Journey <span aria-hidden="true">→</span></Link>
        </section>
      </main>
    </div>
  )
}
