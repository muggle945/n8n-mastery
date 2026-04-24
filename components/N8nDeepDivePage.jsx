import React, { useState, useEffect } from 'react'
import Link from './Link'
import { moduleWorkshops, departmentAssignments } from '../data/workshopData'
import UserOnboardingModal from './UserOnboardingModal'
import '../styles/course.css'

const objectiveCards = [
  'Build and deploy complex n8n workflows.',
  'Infuse AI using LangChain-powered nodes such as AI Agents, Chains, Vector Stores, and Memory.',
  'Create autonomous AI agents that reason, use tools, retrieve knowledge with RAG, and act across hundreds of apps.',
  'Handle real-world automation with error handling, human-in-the-loop controls, and scaling patterns.',
  'Export and import workflows, use templates, and participate in the n8n community.'
]

const resourceCards = [
  {
    title: 'Official docs and learning path',
    detail:
      'Use docs.n8n.io for the structured learning path, quickstarts, integrations, and AI documentation. This should remain the source of truth while learners build.'
  },
  {
    title: 'Templates and workflow library',
    detail:
      'The n8n workflow gallery is a practical accelerator. Learners can import starter templates for RAG, AI agents, Gmail automation, and business workflows rather than beginning from an empty canvas every time.'
  },
  {
    title: 'Community and videos',
    detail:
      'The official community forum and YouTube playlists are useful once learners begin debugging, customizing, or scaling beyond a guided lab.'
  }
]

const modules13 = [
  {
    title: 'Module 1: Foundations of n8n & Workflow Automation',
    subtitle: '3-4 hours',

    body:
      'This module introduces the editor, nodes, triggers, executions, credentials, and the basic data-items mindset. Learners build a first workflow and get comfortable with the difference between manual runs and real triggers.',
    bullets: [
      'Topics: Cloud vs self-host, nodes, connections, triggers, credentials, first workflow design.',
      'Hands-on: Build a daily quote or news-to-email workflow from a starter template.',
      'Assignment: Automate one personal workflow such as Sheets to Notion sync.'
    ]
  },
  {
    title: 'Module 2: Core Concepts — Data Flow, Logic & Transformations',
    subtitle: '3 hours',

    body:
      'This module makes learners comfortable with expressions, JSON, set and list handling, branching logic, merge behavior, and basic JavaScript in the Code node.',
    bullets: [
      'Topics: Expressions, JSON, Set node, Item Lists, IF, Switch, Split In Batches, Merge, Code node, debugging.',
      'Hands-on: Build a contact form processor with validation, cleaning, and branching logic.',
      'Assignment: Add error notifications and fallback handling to the Module 1 workflow.'
    ]
  },
  {
    title: 'Module 3: Integrations, APIs & Webhooks',
    subtitle: '3 hours',

    body:
      'This module focuses on connecting real systems. Learners practice native nodes, the HTTP Request node, authentication, inbound webhooks, and API best practices like rate limiting and pagination.',
    bullets: [
      'Topics: native integrations, HTTP Request, auth, webhooks, rate limiting, real app connectivity.',
      'Hands-on: Automate Gmail labeling or CRM lead sync.',
      'Assignment: Connect two apps of your choice and document the event flow.'
    ]
  }
]

const modules46 = [
  {
    title: 'Module 4: Introduction to AI in n8n — LLMs & Chains',
    subtitle: '3 hours',

    body:
      'Learners see the distinction between plain LLM calls and agents. They start with chat models, simple chains, prompt structure, and output formatting before moving into agentic behavior.',
    bullets: [
      'Topics: LLMs vs agents, chat models, simple chains, system prompts, output formatting.',
      'Hands-on: Build a classification or summarization chain.',
      'Key concept: cluster nodes and how root plus sub-nodes work in n8n AI flows.'
    ]
  },
  {
    title: 'Module 5: Your First AI Chat Agent',
    subtitle: '4 hours',

    body:
      'This module follows the official tutorial flow closely. Learners work with Chat Trigger, AI Agent, chat models, system messages, and memory, then customize the agent into a more useful assistant.',
    bullets: [
      'Topics: Chat Trigger, AI Agent, credentials, system prompts, memory, persistence.',
      'Hands-on: Follow the official build-an-AI-chat-agent tutorial, then customize the assistant personality and memory behavior.',
      'Assignment: Turn the agent into a task or reminder assistant connected to a messaging app.'
    ]
  },
  {
    title: 'Module 6: AI Agents Deep Dive — Tools, Reasoning & Autonomy',
    subtitle: '4 hours',

    body:
      'The course now shifts from “chatting” to “acting.” Learners add tools, reasoning loops, custom workflow tools, and external actions so the agent can fetch, write, or decide inside a larger automation.',
    bullets: [
      'Topics: tool calling, built-in tools, Call n8n Workflow Tool, output parsers, multi-step reasoning.',
      'Hands-on: Build an agent that can search, send, and retrieve using connected tools.',
      'Assignment: Create an autonomous research or meeting-prep agent.'
    ]
  }
]

const modules710 = [
  {
    title: 'Module 7: Retrieval-Augmented Generation (RAG)',
    subtitle: '5 hours',

    body:
      'This module teaches how to ground agents in company data. Learners work with embeddings, document loaders, text splitters, vector stores, ingestion pipelines, and retrieval patterns.',
    bullets: [
      'Topics: vector stores, embeddings, document loaders, chunking, ingestion, querying, metadata filtering.',
      'Hands-on: Build a complete RAG flow using a starter template and connect it to PDFs or Drive.',
      'Assignment: Create a company knowledge base Q&A bot.'
    ]
  },
  {
    title: 'Module 8: Advanced Techniques & Production Patterns',
    subtitle: '4 hours',

    body:
      'This module is where workflows become enterprise-ready. It covers human-in-the-loop review, advanced memory, multi-agent coordination, retries, evaluations, and vector database tuning.',
    bullets: [
      'Topics: advanced memory, multi-agent orchestration, approvals, retries, evaluations, LangChain Code node.',
      'Hands-on: Add a human review checkpoint and build a multi-tool analysis workflow.',
      'Outcome: workflows that are more trustworthy and resilient.'
    ]
  },
  {
    title: 'Module 9: Real-World Use Cases & Capstone Projects',
    subtitle: '5+ hours',

    body:
      'Learners now choose several business-facing projects such as email processors, CRM assistants, content pipelines, or support automation and turn them into documented, tested workflows.',
    bullets: [
      'Choose 3 or more projects such as AI email processing, CRM assistants, content pipelines, or sales call analysis.',
      'Deliverable: a tested workflow plus a short demo walkthrough.',
      'Goal: prove business value, not just technical novelty.'
    ]
  },
  {
    title: 'Module 10: Deployment, Scaling, Security & Next Steps',
    subtitle: '2 hours',

    body:
      'The final module teaches what it takes to go live: production endpoints, monitoring, workers, security, credential handling, versioning, collaboration, and monetization pathways.',
    bullets: [
      'Topics: deployment, webhooks, workers, monitoring, credentials, privacy, export/import, collaboration.',
      'Final focus: how to go from workflow demo to durable operating system.',
      'Capstone preparation: define the production version of your chosen AI-infused system.'
    ]
  }
]

const capstoneCards = [
  {
    title: 'Final Capstone',
    detail:
      'Build and deploy one full AI-infused system for your role or business, such as support automation, operations coordination, marketing workflows, or an internal knowledge assistant.'
  },
  {
    title: 'Expected Deliverables',
    detail:
      'A documented workflow, a short demo, notes on error handling and approval logic, and a clear explanation of the business value created.'
  },
  {
    title: 'What good looks like',
    detail:
      'A strong capstone is reliable, scoped, and reviewable. It should solve a real problem, not just showcase many nodes.'
  }
]

const startCards = [
  {
    title: 'Step 1',
    detail: 'Sign up at n8n.io and start with Cloud if you want the fastest beginner path.'
  },
  {
    title: 'Step 2',
    detail: 'Import a starter AI template such as Build your first AI agent or a RAG starter flow.'
  },
  {
    title: 'Step 3',
    detail: 'Work through Modules 1 to 3 before trying to build production-grade agents. The automation foundation will make everything after it easier.'
  }
]

const allModules = [...modules13, ...modules46, ...modules710];

function CollapsibleSection({ id, eyebrow, title, lead, children }) {
  const [isOpen, setIsOpen] = useState(true) // Default true for workshop sections
  return (
    <section id={id} className="collapsible-card" style={{ marginBottom: '32px' }}>
      <button
        className="collapse-toggle"
        onClick={() => setIsOpen(!isOpen)}
        style={{ width: '100%', padding: '16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', borderBottom: isOpen ? 'none' : '1px solid var(--line)' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span className="eyebrow" style={{ fontSize: '0.85rem' }}>{eyebrow}</span>
          <strong style={{ fontSize: '1.2rem', fontFamily: 'Archivo Expanded, sans-serif' }}>{title}</strong>
        </div>
        <span style={{ fontSize: '1.5rem', color: 'var(--muted)' }}>{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div style={{ padding: '8px 0 24px', borderBottom: '1px solid var(--line)' }}>
          <p style={{ color: 'var(--muted)', margin: '0 0 20px', fontSize: '1.05rem' }}>{lead}</p>
          {children}
        </div>
      )}
    </section>
  )
}

function CopyPrompt({ prompt }) {
  const [copied, setCopied] = useState(false)
  async function handleCopy() {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button onClick={handleCopy} className="btn" style={{ fontSize: '0.85rem', padding: '6px 12px', background: 'var(--accent-soft)', color: 'var(--accent)', border: 'none', borderRadius: '8px', fontWeight: '800' }}>
      {copied ? 'Copied!' : 'Copy Prompt'}
    </button>
  )
}

function LabCard({ item }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isPromptVisible, setIsPromptVisible] = useState(false)

  return (
    <article style={{ marginBottom: '16px', border: '2px solid var(--line)', borderRadius: '12px', overflow: 'hidden' }}>
      <button onClick={() => setIsOpen(!isOpen)} style={{ width: '100%', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fafafa', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
          <strong>{item.title}</strong>
          {item.difficulty && (
            <span className={`difficulty-chip ${item.difficulty.toLowerCase()}`}>
              {item.difficulty}
            </span>
          )}
        </div>
        <span>{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div style={{ padding: '20px', background: 'white' }}>
          <h5 style={{ margin: '0 0 12px', color: 'var(--muted)' }}>Step-by-step build</h5>
          <ol style={{ margin: '0 0 20px', paddingLeft: '20px' }}>{item.steps.map(s => <li key={s} style={{ marginBottom: '8px' }}>{s}</li>)}</ol>
          <div style={{ background: '#f8fafc', padding: '12px 16px', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: isPromptVisible ? '12px' : '0' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '700' }}>Lab Prompt</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setIsPromptVisible(!isPromptVisible)}
                  style={{ fontSize: '0.85rem', padding: '6px 12px', background: 'white', color: 'var(--ink)', border: '2px solid var(--line)', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}
                >
                  {isPromptVisible ? 'Hide Prompt' : 'Show Prompt'}
                </button>
                <CopyPrompt prompt={item.prompt} />
              </div>
            </div>
            {isPromptVisible && (
              <div style={{ padding: '16px', background: '#ffffff', border: '2px solid var(--line)', borderRadius: '8px', fontSize: '0.95rem', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace', color: 'var(--ink)', lineHeight: '1.5' }}>
                {item.prompt}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  )
}

function QuizCard({ item, onAttempt }) {
  const [selected, setSelected] = useState(null)
  const [shuffledOptions, setShuffledOptions] = useState([])
  const [shuffledCorrectIndex, setShuffledCorrectIndex] = useState(-1)

  useEffect(() => {
    if (!item || !item.options) return

    // Create mapping to keep track of the correct answer
    const optionsWithInfo = item.options.map((option, index) => ({
      text: option,
      isCorrect: index === item.correctIndex
    }))

    // Shuffle
    for (let i = optionsWithInfo.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [optionsWithInfo[i], optionsWithInfo[j]] = [optionsWithInfo[j], optionsWithInfo[i]]
    }

    setShuffledOptions(optionsWithInfo.map(o => o.text))
    setShuffledCorrectIndex(optionsWithInfo.findIndex(o => o.isCorrect))
    setSelected(null)
  }, [item])

  return (
    <article style={{ padding: '24px', border: '2px solid var(--line)', borderRadius: '16px', marginBottom: '20px' }}>
      <h4 style={{ margin: '0 0 12px' }}>{item.title}</h4>
      <p style={{ margin: '0 0 20px', fontWeight: '600' }}>{item.question}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {shuffledOptions.map((opt, i) => (
          <button
            key={`${opt}-${i}`}
            onClick={() => {
              setSelected(i);
              if (onAttempt) onAttempt();
            }}
            style={{
              padding: '12px 20px',
              textAlign: 'left',
              borderRadius: '10px',
              border: '2px solid var(--line)',
              background: selected === i ? (i === shuffledCorrectIndex ? '#dcfce7' : '#fee2e2') : 'white',
              cursor: 'pointer',
              fontWeight: '700'
            }}
          >
            {opt}
          </button>
        ))}
      </div>
      {selected !== null && (
        <div style={{
          marginTop: '20px',
          padding: '16px',
          borderRadius: '12px',
          background: selected === shuffledCorrectIndex ? '#f0fdf4' : '#fef2f2',
          border: `2px solid ${selected === shuffledCorrectIndex ? '#bbf7d0' : '#fecaca'}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <span style={{ fontSize: '1.2rem' }}>{selected === shuffledCorrectIndex ? '✅' : '❌'}</span>
            <strong style={{
              color: selected === shuffledCorrectIndex ? '#166534' : '#991b1b',
              fontSize: '1rem'
            }}>
              {selected === shuffledCorrectIndex ? 'Correct!' : 'Not quite right'}
            </strong>
          </div>

          {selected !== shuffledCorrectIndex && (
            <p style={{ margin: '0 0 12px', fontSize: '0.95rem', color: '#991b1b', fontWeight: '600' }}>
              The correct answer: <span style={{ textDecoration: 'underline' }}>{shuffledOptions[shuffledCorrectIndex]}</span>
            </p>
          )}

          {item.explanation && (
            <div style={{
              paddingTop: '12px',
              borderTop: `1px solid ${selected === shuffledCorrectIndex ? '#dcfce7' : '#fee2e2'}`,
              fontSize: '0.92rem',
              lineHeight: '1.5',
              color: selected === shuffledCorrectIndex ? '#14532d' : '#7f1d1d',
              fontWeight: '500'
            }}>
              <p style={{ margin: 0 }}>{item.explanation}</p>
            </div>
          )}
        </div>
      )}
    </article>
  )
}

function FlatCard({ title, detail, tone = 'model-note', width }) {
  return (
    <article className={`note-card ${tone}`} style={{ 
      padding: '24px', 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '8px', 
      border: '3px solid var(--line)', 
      background: '#fff', 
      boxShadow: '4px 4px 0 rgba(0,0,0,0.05)', 
      borderRadius: '16px',
      flex: width ? `0 0 ${width}` : '1 1 300px',
      maxWidth: width || 'none'
    }}>
      <strong style={{ fontSize: '1rem', fontFamily: 'Archivo Expanded, sans-serif', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)' }}>{title}</strong>
      <span style={{ color: 'var(--ink)', lineHeight: '1.5', fontSize: '1.05rem', fontWeight: '600', textAlign: 'left', whiteSpace: 'pre-wrap' }}>{detail}</span>
    </article>
  )
}

function StepDiagram({ steps }) {
  return (
    <div className="step-diagram" style={{ display: 'flex', flexDirection: 'column', gap: '0', marginTop: '32px' }}>
      {steps.map((step, idx) => (
        <div key={idx} className="step-item" style={{ display: 'flex', gap: '24px', position: 'relative' }}>
          <div className="step-track" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '40px', flexShrink: 0 }}>
            <div className="step-dot" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', zIndex: 2, border: '3px solid var(--line)', boxShadow: '4px 4px 0 rgba(0,0,0,0.1)' }}>
              {idx + 1}
            </div>
            {idx < steps.length - 1 && (
              <div className="step-connector" style={{ width: '4px', background: 'var(--line)', flexGrow: 1, margin: '4px auto', borderRadius: '2px', opacity: 0.2 }} />
            )}
          </div>
          <div className="step-content" style={{ paddingBottom: idx < steps.length - 1 ? '40px' : '0', paddingTop: '4px' }}>
            <h4 style={{ fontFamily: 'Archivo Expanded, sans-serif', marginBottom: '8px' }}>{step.title}</h4>
            <p style={{ fontSize: '1.05rem', color: 'var(--muted)', lineHeight: '1.5' }}>{step.detail}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function CourseAboutTable({ items }) {
  return (
    <div style={{ borderRadius: '12px', overflow: 'hidden', border: '2px solid var(--line)', background: '#fff' }}>
      {items.map((item, idx) => (
        <div key={idx} style={{
          display: 'grid',
          gridTemplateColumns: 'auto 160px 1fr',
          alignItems: 'center',
          gap: '24px',
          padding: '20px 24px',
          background: idx % 2 === 1 ? '#f8fafc' : '#fff',
          borderBottom: idx < items.length - 1 ? '1px solid var(--line)' : 'none'
        }}>
          <div style={{ color: 'var(--muted)', fontSize: '1.2rem', display: 'flex' }}>{item.icon}</div>
          <strong style={{ fontSize: '0.95rem', fontFamily: 'Archivo Expanded, sans-serif', color: 'var(--ink)' }}>{item.label}</strong>
          <p style={{ margin: 0, fontSize: '1.05rem', color: 'var(--ink)', lineHeight: '1.5' }}>{item.value}</p>
        </div>
      ))}
    </div>
  )
}

function AssignmentModal({ assignment, onClose }) {
  const [activeTab, setActiveTab] = useState('tasks')
  const [activeSchemaTab, setActiveSchemaTab] = useState(0)
  const [hintsVisible, setHintsVisible] = useState(false)

  const levelColors = {
    Easy: { bg: '#dcfce7', color: '#15803d', border: '#86efac' },
    Medium: { bg: '#fef9c3', color: '#854d0e', border: '#fde047' },
    Hard: { bg: '#fee2e2', color: '#b91c1c', border: '#fca5a5' }
  }
  const lc = levelColors[assignment.level] || levelColors.Medium

  const tabs = [
    { id: 'tasks', label: '📋 Tasks' },
    { id: 'input', label: '⬇ Input Schema' },
    { id: 'output', label: '⬆ Output Schema' },
    ...(assignment.workflowSchemas ? [{ id: 'workflows', label: '⚙ Workflow Schemas' }] : []),
    { id: 'hints', label: '💡 Hints' },
  ]

  return (
    <div
      id="assignment-modal-overlay"
      style={{
        position: 'fixed', inset: 0, zIndex: 9000,
        background: 'rgba(10, 14, 26, 0.75)',
        backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
        animation: 'journeyFadeIn 0.25s ease'
      }}
      onClick={e => e.target.id === 'assignment-modal-overlay' && onClose()}
    >
      <div style={{
        background: '#fff',
        borderRadius: '20px',
        border: '3px solid var(--line)',
        width: '100%',
        maxWidth: '760px',
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 32px 64px rgba(0,0,0,0.25)',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '24px 28px 0',
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3e 100%)',
          color: 'white'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{
                  padding: '3px 10px',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: '800',
                  background: lc.bg,
                  color: lc.color,
                  border: `1.5px solid ${lc.border}`,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em'
                }}>{assignment.level}</span>
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', fontWeight: '600' }}>⏱ {assignment.duration}</span>
              </div>
              <h2 style={{ margin: 0, fontSize: '1.35rem', fontFamily: 'Archivo Expanded, sans-serif', fontWeight: '900', color: 'white' }}>
                {assignment.title}
              </h2>
            </div>
            <button
              id="close-assignment-modal"
              onClick={onClose}
              style={{ background: 'rgba(255,255,255,0.1)', border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: '10px', color: 'white', width: '36px', height: '36px', cursor: 'pointer', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginLeft: '16px', transition: 'all 0.2s' }}
              title="Close"
            >✕</button>
          </div>

          {/* Scenario */}
          <p style={{ margin: '0 0 20px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.75)', lineHeight: '1.6', fontWeight: '500' }}>
            {assignment.scenario}
          </p>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '-3px', flexWrap: 'wrap' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                id={`assignment-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '10px 10px 0 0',
                  border: '2px solid transparent',
                  borderBottom: 'none',
                  background: activeTab === tab.id ? '#fff' : 'rgba(255,255,255,0.08)',
                  color: activeTab === tab.id ? '#0f0f23' : 'rgba(255,255,255,0.7)',
                  fontWeight: '800',
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >{tab.label}</button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>

          {/* TASKS TAB */}
          {activeTab === 'tasks' && (
            <div>
              <h3 style={{ margin: '0 0 16px', fontSize: '1rem', fontFamily: 'Archivo Expanded, sans-serif', color: 'var(--ink)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Requirements</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                {assignment.requirements.map((req, i) => (
                  <div key={i} style={{
                    display: 'flex', gap: '14px', alignItems: 'flex-start',
                    padding: '14px 18px',
                    background: '#f8fafc',
                    border: '2px solid var(--line)',
                    borderRadius: '12px'
                  }}>
                    <span style={{
                      width: '26px', height: '26px', flexShrink: 0,
                      background: 'var(--ink)',
                      color: 'white',
                      borderRadius: '8px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: '900', fontSize: '0.8rem'
                    }}>{i + 1}</span>
                    <p style={{ margin: 0, fontWeight: '600', lineHeight: '1.55', fontSize: '0.95rem' }}>{req}</p>
                  </div>
                ))}
              </div>

              <h3 style={{ margin: '0 0 16px', fontSize: '1rem', fontFamily: 'Archivo Expanded, sans-serif', color: 'var(--ink)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Build Steps</h3>
              <ol style={{ margin: 0, paddingLeft: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {assignment.steps.map((step, i) => (
                  <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '12px 16px', background: '#f0f9ff', border: '1.5px solid #bae6fd', borderRadius: '10px' }}>
                    <span style={{ fontWeight: '900', color: '#0369a1', fontSize: '0.85rem', flexShrink: 0, marginTop: '1px' }}>Step {i + 1}</span>
                    <span style={{ fontWeight: '600', fontSize: '0.95rem', lineHeight: '1.5' }}>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* INPUT SCHEMA TAB */}
          {activeTab === 'input' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <h3 style={{ margin: 0, fontSize: '1rem', fontFamily: 'Archivo Expanded, sans-serif', color: 'var(--ink)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Input Schema</h3>
                <span style={{ padding: '2px 8px', background: '#e0f2fe', color: '#0369a1', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '800' }}>JSON</span>
              </div>
              <pre style={{
                margin: 0,
                padding: '20px',
                background: '#0f172a',
                borderRadius: '12px',
                border: '2px solid #1e293b',
                color: '#a5f3fc',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
                fontSize: '0.9rem',
                lineHeight: '1.6',
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}>{JSON.stringify(assignment.inputSchema, null, 2)}</pre>
              <p style={{ marginTop: '12px', fontSize: '0.85rem', color: 'var(--muted)', fontWeight: '600' }}>↑ This is what your workflow should receive as input.</p>
            </div>
          )}

          {/* OUTPUT SCHEMA TAB */}
          {activeTab === 'output' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <h3 style={{ margin: 0, fontSize: '1rem', fontFamily: 'Archivo Expanded, sans-serif', color: 'var(--ink)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Output Schema</h3>
                <span style={{ padding: '2px 8px', background: '#dcfce7', color: '#15803d', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '800' }}>Expected</span>
              </div>
              <pre style={{
                margin: 0,
                padding: '20px',
                background: '#0f2318',
                borderRadius: '12px',
                border: '2px solid #166534',
                color: '#86efac',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
                fontSize: '0.9rem',
                lineHeight: '1.6',
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}>{JSON.stringify(assignment.outputSchema, null, 2)}</pre>
              <p style={{ marginTop: '12px', fontSize: '0.85rem', color: 'var(--muted)', fontWeight: '600' }}>↑ Your workflow should produce output matching this shape.</p>
            </div>
          )}

          {/* WORKFLOW SCHEMAS TAB (Module 10 only) */}
          {activeTab === 'workflows' && assignment.workflowSchemas && (
            <div>
              <h3 style={{ margin: '0 0 16px', fontSize: '1rem', fontFamily: 'Archivo Expanded, sans-serif', color: 'var(--ink)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>n8n Workflow Schemas</h3>
              {/* Sub-tabs */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                {assignment.workflowSchemas.map((ws, i) => (
                  <button
                    key={i}
                    id={`workflow-schema-tab-${i}`}
                    onClick={() => setActiveSchemaTab(i)}
                    style={{
                      padding: '7px 16px',
                      borderRadius: '8px',
                      border: '2px solid var(--line)',
                      background: activeSchemaTab === i ? 'var(--ink)' : '#fff',
                      color: activeSchemaTab === i ? 'white' : 'var(--ink)',
                      fontWeight: '800',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      transition: 'all 0.15s'
                    }}
                  >{ws.label}</button>
                ))}
              </div>
              {assignment.workflowSchemas[activeSchemaTab] && (
                <div>
                  <p style={{ margin: '0 0 12px', fontSize: '0.875rem', color: 'var(--muted)', fontWeight: '600', fontStyle: 'italic' }}>
                    {assignment.workflowSchemas[activeSchemaTab].description}
                  </p>
                  <pre style={{
                    margin: 0,
                    padding: '20px',
                    background: '#1c1033',
                    borderRadius: '12px',
                    border: '2px solid #4c1d95',
                    color: '#c4b5fd',
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
                    fontSize: '0.82rem',
                    lineHeight: '1.6',
                    overflowX: 'auto',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    maxHeight: '380px',
                    overflowY: 'auto'
                  }}>{JSON.stringify(assignment.workflowSchemas[activeSchemaTab].schema, null, 2)}</pre>
                </div>
              )}
            </div>
          )}

          {/* HINTS TAB */}
          {activeTab === 'hints' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <h3 style={{ margin: 0, fontSize: '1rem', fontFamily: 'Archivo Expanded, sans-serif', color: 'var(--ink)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Hints</h3>
                <button
                  id="toggle-hints-visibility"
                  onClick={() => setHintsVisible(!hintsVisible)}
                  style={{
                    padding: '5px 14px',
                    borderRadius: '8px',
                    border: '2px solid #fde047',
                    background: hintsVisible ? '#fef08a' : '#fefce8',
                    color: '#713f12',
                    fontWeight: '800',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >{hintsVisible ? '🙈 Hide Hints' : '👀 Reveal Hints'}</button>
              </div>
              {!hintsVisible ? (
                <div style={{
                  padding: '32px',
                  background: '#fffbeb',
                  border: '2px dashed #fde047',
                  borderRadius: '14px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>💡</div>
                  <p style={{ margin: 0, fontWeight: '700', color: '#713f12', fontSize: '1rem' }}>Try it yourself first!</p>
                  <p style={{ margin: '8px 0 0', color: '#a16207', fontSize: '0.9rem' }}>Click &ldquo;Reveal Hints&rdquo; above when you need a nudge.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {assignment.hints.map((hint, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: '12px', alignItems: 'flex-start',
                      padding: '16px 18px',
                      background: '#fffbeb',
                      border: '2px solid #fde047',
                      borderRadius: '12px'
                    }}>
                      <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>💡</span>
                      <p style={{ margin: 0, fontWeight: '600', lineHeight: '1.6', fontSize: '0.95rem', color: '#713f12' }}>{hint}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 28px',
          borderTop: '2px solid var(--line)',
          background: '#f8fafc',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: '600' }}>Complete this before moving to the next module</span>
          <button
            id="close-assignment-modal-footer"
            onClick={onClose}
            style={{
              padding: '10px 24px',
              background: 'var(--ink)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontWeight: '800',
              fontSize: '0.9rem',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >Close</button>
        </div>
      </div>
    </div>
  )
}

export default function N8nDeepDivePage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [isCourseMaterialOpen, setIsCourseMaterialOpen] = useState(true);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [activeAssignment, setActiveAssignment] = useState(null);
  const [userFunction, setUserFunction] = useState(null);
  const [quizAttempts, setQuizAttempts] = useState({});

  // Read saved state from localStorage on mount
  useEffect(() => {
    setMounted(true);
    try {
      setActiveTab('overview');

      const userInfo = localStorage.getItem('n8n_user_info');
      if (userInfo) {
        const parsed = JSON.parse(userInfo);
        if (parsed?.function) setUserFunction(parsed.function.toLowerCase());
      }

      const progress = localStorage.getItem('n8n_user_progress');
      if (progress) {
        setQuizAttempts(JSON.parse(progress).quizAttempts || {});
      }
    } catch (_) { }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('n8n_active_tab', activeTab);
    }
  }, [activeTab, mounted]);

  const markQuizAttempted = (moduleIdx, qIdx) => {
    const currentModuleAttempts = quizAttempts[moduleIdx] || {};
    const newAttempts = {
      ...quizAttempts,
      [moduleIdx]: { ...currentModuleAttempts, [qIdx]: true }
    };
    setQuizAttempts(newAttempts);
    localStorage.setItem('n8n_user_progress', JSON.stringify({ quizAttempts: newAttempts }));
  };

  const isModuleCompleted = (idx) => {
    const quizzes = moduleWorkshops[idx]?.quiz || [];
    if (quizzes.length === 0) return true; // No quiz means auto-complete
    const attempts = quizAttempts[idx] || {};
    return Object.keys(attempts).length >= quizzes.length;
  };

  const handleResetDemo = () => {
    localStorage.removeItem('n8n_user_info');
    localStorage.removeItem('n8n_user_progress');
    localStorage.removeItem('n8n_active_tab');
    window.location.reload();
  };

  // Scroll to top whenever the active tab (module) changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const activeModuleMatch = activeTab.startsWith('module-') ? parseInt(activeTab.split('-')[1]) : null;
  const activeModuleData = activeModuleMatch !== null ? allModules[activeModuleMatch] : null;
  const workshopData = activeModuleMatch !== null ? moduleWorkshops[activeModuleMatch] : null;

  const deptLabel = userFunction
    ? userFunction.charAt(0).toUpperCase() + userFunction.slice(1)
    : null;

  return (
    <div className="course-layout" style={{ '--accent': '#ff4d6d', '--accent-soft': '#ffe4e8' }}>
      <div style={{ position: 'fixed', top: '24px', right: '24px', zIndex: 9999, pointerEvents: 'none', mixBlendMode: 'multiply' }}>
        <img src="/niit_logo.png" alt="NIIT Logo" style={{ height: '24px', opacity: 0.1, objectFit: 'contain' }} />
      </div>
      <UserOnboardingModal onSubmit={(data) => {
        if (data?.function) setUserFunction(data.function.toLowerCase());
      }} />
      {/* Assignment Modal */}
      {activeAssignment && (
        <AssignmentModal assignment={activeAssignment} onClose={() => setActiveAssignment(null)} />
      )}
      <aside className={`course-sidebar ${!isSidebarExpanded ? 'collapsed' : ''}`}>
        <div style={{ position: 'absolute', top: '16px', right: isSidebarExpanded ? '12px' : '50%', transform: isSidebarExpanded ? 'none' : 'translateX(50%)', zIndex: 1100 }}>
          <button
            onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'white',
              border: '2px solid var(--line)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '2px 2px 0 var(--line)'
            }}
            title={isSidebarExpanded ? 'Collapse' : 'Expand'}
          >
            {isSidebarExpanded ? '«' : '»'}
          </button>
        </div>

        <div className="course-sidebar-title">
          {isSidebarExpanded && <h2 style={{ fontFamily: 'Archivo Expanded, sans-serif', fontSize: '1.15rem', lineHeight: '1.3' }}>AI-Infused Automation Mastery</h2>}
          {isSidebarExpanded && activeModuleData && (
            <div style={{ marginTop: '16px', padding: '12px 16px', background: 'var(--accent-soft)', borderRadius: '14px', border: '2px solid var(--line)', borderLeft: '8px solid var(--accent)', boxShadow: '4px 4px 0 var(--line)' }}>
              <span style={{ fontSize: '0.65rem', fontWeight: '900', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px', display: 'block' }}>Active Module</span>
              <h4 style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink)', fontFamily: 'Archivo Expanded, sans-serif', lineHeight: '1.3' }}>{(activeModuleData.title.split(':')[1] || activeModuleData.title).trim()}</h4>
            </div>
          )}
          {isSidebarExpanded && <Link href="/learnhub-agent/n8n" style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: activeModuleData ? '16px' : '8px', display: 'inline-block', fontWeight: 'bold', textDecoration: 'none' }}>← Back to n8n Overview</Link>}
        </div>

        <nav className="sidebar-nav">
          <button
            className={`sidebar-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
            title="Overview & Setup"
          >
            {activeTab === 'overview' ? '🏠' : '🏚️'}
            {isSidebarExpanded && <span>Overview & Setup</span>}
          </button>

          <div className="sidebar-accordion">
            <button
              className="sidebar-accordion-header"
              onClick={() => setIsCourseMaterialOpen(!isCourseMaterialOpen)}
              style={{ background: 'transparent', border: 'none', width: '100%', fontFamily: 'inherit', display: 'flex', justifyContent: isSidebarExpanded ? 'space-between' : 'center' }}
              title="Course Material"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>📚</span>
                {isSidebarExpanded && <span>Course Material</span>}
              </div>
              {isSidebarExpanded && <span style={{ fontSize: '0.8rem' }}>{isCourseMaterialOpen ? '▲' : '▼'}</span>}
            </button>
            {isCourseMaterialOpen && (
              <div className="sidebar-journey">
                {allModules.map((mod, idx) => {
                  const titlePart = (mod.title.split(':')[1] || mod.title).trim();
                  const isActive = activeTab === `module-${idx}`;

                  // determine if past based on active tab
                  const activeModuleIndex = activeTab === 'capstone'
                    ? 999
                    : activeTab.startsWith('module-')
                      ? parseInt(activeTab.split('-')[1])
                      : -1;

                  // Module Lock Logic
                  const isLocked = false; // All modules available immediately
                  const isPast = activeModuleIndex > idx;

                  return (
                    <div
                      key={idx}
                      className={`sidebar-journey-step ${isActive ? 'active' : ''} ${isPast ? 'past' : ''}`}
                      onClick={() => setActiveTab(`module-${idx}`)}
                      style={{
                        marginBottom: '8px',
                        cursor: 'pointer'
                      }}
                    >
                      <div className="sidebar-journey-track">
                        <div className="sidebar-journey-node">
                          {isPast ? '✓' : idx + 1}
                        </div>
                        {idx < allModules.length - 1 && <div className="sidebar-journey-line" />}
                      </div>
                      {isSidebarExpanded && (
                        <div className="sidebar-journey-label" style={{ lineHeight: '1.25', fontSize: '0.88rem', paddingRight: '12px', wordBreak: 'break-word' }}>
                          {titlePart}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          <button
            className={`sidebar-item ${activeTab === 'capstone' ? 'active' : ''}`}
            onClick={() => setActiveTab('capstone')}
            style={{
              marginTop: '4px',
              cursor: 'pointer'
            }}
            title="Capstone Project"
          >
            🎓 {isSidebarExpanded && <span>Capstone Project</span>}
          </button>

          <button
            className="sidebar-item reset-demo-item"
            onClick={handleResetDemo}
            style={{
              marginTop: 'auto',
              color: '#ef4444',
              border: '2px solid rgba(239, 68, 68, 0.2)',
              background: 'rgba(239, 68, 68, 0.05)',
              borderRadius: '12px',
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: isSidebarExpanded ? 'flex-start' : 'center',
              gap: '12px',
              fontWeight: '800',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            title="Reset Demo"
          >
            🔄 {isSidebarExpanded && <span>Reset Demo</span>}
          </button>
        </nav>
      </aside>

      <main className="course-content-area">
        {activeTab === 'overview' && (
          <div className="animate-fade-in" style={{ animation: 'journeyFadeIn 0.5s ease forwards' }}>
            <header style={{ marginBottom: '48px' }}>
              <h1 style={{ marginBottom: '16px', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontFamily: 'Archivo Expanded, sans-serif', letterSpacing: '-0.02em' }}>AI-Infused Automation Mastery with <span style={{ color: 'var(--accent)' }}>N8N</span></h1>
              <p className="lead" style={{ fontSize: '1.25rem', maxWidth: '720px', lineHeight: '1.6' }}>Build Production-Ready AI Agents, RAG Systems, and Intelligent Workflows (No-Code/Low-Code).</p>
            </header>

            <section style={{ marginBottom: '64px' }}>
              <div className="section-header" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                <span className="eyebrow" style={{ background: 'var(--teal)', color: 'var(--ink)' }}>01</span>
                <h2 style={{ fontFamily: 'Archivo Expanded, sans-serif' }}>About this course</h2>
              </div>
              <CourseAboutTable items={[
                {
                  label: 'Basic Info',
                  value: '10 Modules + Capstone',
                  icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                },
                {
                  label: 'Hour Duration',
                  value: '40 hours (self-paced or instructor-led, 5–10 weeks at 4–8 hours/week)',
                  icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                },
                {
                  label: 'Pre requisites',
                  value: 'Basic computer skills; n8n Cloud account or self-hosted instance;',
                  icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                }
              ]} />
            </section>

            <section style={{ marginBottom: '64px' }}>
              <div className="section-header" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                <span className="eyebrow" style={{ background: '#e0e7ff', color: 'var(--ink)' }}>02</span>
                <h2 style={{ fontFamily: 'Archivo Expanded, sans-serif' }}>Learning Objectives</h2>
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                gap: '20px'
              }}>
                {objectiveCards.map((obj, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'flex-start',
                    padding: '20px',
                    background: '#ffffff',
                    border: '2px solid var(--line)',
                    borderRadius: '16px',
                    boxShadow: '4px 4px 0 rgba(17, 24, 39, 0.05)',
                    transition: 'all 0.2s ease'
                  }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      background: 'var(--teal)',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    </div>
                    <span style={{
                      fontSize: '1rem',
                      lineHeight: '1.5',
                      fontWeight: '700',
                      color: 'var(--ink)',
                      textAlign: 'left' // Revert to left if justify looks weird on short text
                    }}>{obj}</span>
                  </div>
                ))}
              </div>
            </section>

            <section style={{ marginBottom: '64px' }}>
              <div className="section-header" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                <span className="eyebrow" style={{ background: 'var(--accent)', color: 'white' }}>03</span>
                <h2 style={{ fontFamily: 'Archivo Expanded, sans-serif' }}>How to Start</h2>
              </div>
              <div style={{ maxWidth: '800px' }}>
                <StepDiagram steps={startCards} />
              </div>
            </section>

            <section style={{ marginBottom: '40px' }}>
              <div className="section-header" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                <span className="eyebrow" style={{ background: '#fef3c7', color: 'var(--ink)' }}>04</span>
                <h2 style={{ fontFamily: 'Archivo Expanded, sans-serif' }}>Core Resources</h2>
              </div>
              <div className="notes-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {resourceCards.map((item) => <FlatCard key={item.title} title={item.title} detail={item.detail} tone="model-note" />)}
              </div>
            </section>
          </div>
        )}

        {activeModuleData && (
          <div className="animate-fade-in" style={{ animation: 'journeyFadeIn 0.5s ease forwards' }}>
            <div style={{ marginBottom: '48px', paddingBottom: '40px', borderBottom: '2px solid var(--line)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <span className="eyebrow" style={{ padding: '6px 16px', border: '2px solid var(--line)', borderRadius: '20px', display: 'inline-block', fontWeight: '900' }}>{activeModuleData.title.split(':')[0].toUpperCase()}</span>
                {deptLabel && (
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    background: 'linear-gradient(135deg,#ff4d6d15,#ea580c15)',
                    border: '2px solid #ff4d6d55', borderRadius: '999px',
                    padding: '6px 16px',
                    fontSize: '0.82rem', fontWeight: '800', color: '#ea580c',
                    boxShadow: '0 4px 12px rgba(255, 77, 109, 0.1)'
                  }}>
                    <span>🏷️</span>
                    <span>{deptLabel} track</span>
                  </div>
                )}
              </div>
              <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', margin: '0 0 20px', fontFamily: 'Archivo Expanded, sans-serif' }}>{(activeModuleData.title.split(':')[1] || activeModuleData.title).trim()}</h1>
              <p className="lead" style={{ fontSize: '1.5rem', color: 'var(--accent)', fontWeight: '800', marginTop: 0, textAlign: 'justify' }}>{activeModuleData.subtitle}</p>
              <p style={{ fontSize: '1.2rem', lineHeight: '1.7', marginTop: '32px', maxWidth: '1000px', textAlign: 'justify', color: 'var(--muted)' }}>{activeModuleData.body}</p>
            </div>

            {/* Workshop content for all modules */}
            {workshopData && (
              <div className="workshop-content animate-fade-in">
                {workshopData.overview && workshopData.overview.length > 0 && (
                  <CollapsibleSection id={`m${activeModuleMatch}-overview`} eyebrow="Overview" title="Module Objectives" lead="What this module is designed to achieve">
                    <div className="notes-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                      {workshopData.overview.map(([t, d, w]) => <FlatCard key={t} title={t} detail={d} width={w} />)}
                    </div>
                  </CollapsibleSection>
                )}

                {workshopData.prerequisites && workshopData.prerequisites.length > 0 && (
                  <CollapsibleSection id={`m${activeModuleMatch}-pre`} eyebrow="Setup" title="Prerequisites" lead="Remove blockers before starting the labs">
                    <div style={{ background: 'var(--surface-strong)', padding: '24px', borderRadius: '12px' }}>
                      <ol style={{ margin: 0, paddingLeft: '24px', display: 'grid', gap: '12px', fontWeight: '600' }}>
                        {workshopData.prerequisites.map(s => <li key={s}>{s}</li>)}
                      </ol>
                    </div>
                  </CollapsibleSection>
                )}

                {workshopData.concepts && workshopData.concepts.length > 0 && (
                  <CollapsibleSection id={`m${activeModuleMatch}-concepts`} eyebrow="Concepts" title="Core Concepts" lead="Concepts every learner should understand">
                    <div className="notes-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                      {workshopData.concepts.map(item => <FlatCard key={item.title} title={item.title} detail={item.detail} tone="prompt-note" />)}
                    </div>
                  </CollapsibleSection>
                )}

                {workshopData.labs && workshopData.labs.length > 0 && (
                  <CollapsibleSection id={`m${activeModuleMatch}-labs`} eyebrow="Practice" title="Hands-On Labs" lead="Build first, then inspect and explain">
                    <div>{workshopData.labs.map(item => <LabCard key={item.title} item={item} />)}</div>
                  </CollapsibleSection>
                )}

                {workshopData.templates && workshopData.templates.length > 0 && (
                  <CollapsibleSection id={`m${activeModuleMatch}-templates`} eyebrow="Templates" title="Recommended templates and direct links" lead="Useful shortcuts for guided exploration and reinforcement">
                    <div className="download-grid" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                      {workshopData.templates.map(item => (
                        <a key={item.href} className="download-chip" href={item.href} target="_blank" rel="noreferrer" style={{ padding: '12px 16px', background: 'var(--accent-soft)', color: 'var(--accent)', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>{item.label}</a>
                      ))}
                    </div>
                  </CollapsibleSection>
                )}

                {workshopData.quiz && workshopData.quiz.length > 0 && (
                  <CollapsibleSection id={`m${activeModuleMatch}-quiz`} eyebrow="Check" title="Knowledge Check" lead="Confirm your understanding">
                    <div>{workshopData.quiz.map((item, qIdx) => <QuizCard key={qIdx} item={item} onAttempt={() => markQuizAttempted(activeModuleMatch, qIdx)} />)}</div>
                  </CollapsibleSection>
                )}

                {workshopData.assignments && workshopData.assignments.length > 0 && (() => {
                  // Pick department-specific assignments if the user chose a function
                  const moduleKey = `module-${activeModuleMatch + 1}`
                  const deptList = userFunction
                    ? (departmentAssignments?.[userFunction]?.[moduleKey] ?? null)
                    : null
                  const activeAssigns = deptList ?? workshopData.assignments

                  return (
                    <CollapsibleSection
                      id={`m${activeModuleMatch}-assignment`}
                      eyebrow="Tasks"
                      title={deptLabel ? `${deptLabel} Assignments` : 'Assignments'}
                      lead="Transfer patterns into new workflows"
                    >
                      {deptLabel && (
                        <div style={{
                          display: 'inline-flex', alignItems: 'center', gap: '8px',
                          background: 'linear-gradient(135deg,#ff4d6d15,#ea580c15)',
                          border: '2px solid #ff4d6d55', borderRadius: '10px',
                          padding: '5px 14px', marginBottom: '16px',
                          fontSize: '0.82rem', fontWeight: '800', color: '#ea580c'
                        }}>
                          <span>🏷️</span>
                          <span>{deptLabel} track</span>
                        </div>
                      )}
                      <div style={{ background: '#f1f5f9', padding: '24px', borderRadius: '12px' }}>
                        <ul style={{ margin: 0, paddingLeft: '24px', display: 'grid', gap: '12px', fontWeight: '700' }}>
                          {activeAssigns.map(s => <li key={s}>{s}</li>)}
                        </ul>
                      </div>
                      {/* Practice Assignment CTA for Modules 3, 6, 10 */}
                      {workshopData.practiceAssignment && (
                        <div style={{
                          marginTop: '20px',
                          padding: '20px 24px',
                          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3e 100%)',
                          borderRadius: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '16px',
                          flexWrap: 'wrap'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                            <span style={{ fontSize: '1.8rem' }}>🎯</span>
                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                <span style={{
                                  padding: '2px 9px',
                                  borderRadius: '20px',
                                  fontSize: '0.72rem',
                                  fontWeight: '900',
                                  background: workshopData.practiceAssignment.level === 'Easy' ? '#dcfce7' : workshopData.practiceAssignment.level === 'Medium' ? '#fef9c3' : '#fee2e2',
                                  color: workshopData.practiceAssignment.level === 'Easy' ? '#15803d' : workshopData.practiceAssignment.level === 'Medium' ? '#854d0e' : '#b91c1c',
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.06em'
                                }}>{workshopData.practiceAssignment.level}</span>
                                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)', fontWeight: '600' }}>⏱ {workshopData.practiceAssignment.duration}</span>
                              </div>
                              <p style={{ margin: 0, color: 'white', fontWeight: '800', fontSize: '1rem', fontFamily: 'Archivo Expanded, sans-serif' }}>
                                Practice Assignment
                              </p>
                              <p style={{ margin: '3px 0 0', color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', fontWeight: '600' }}>
                                {workshopData.practiceAssignment.title}
                              </p>
                            </div>
                          </div>
                          <button
                            id={`open-practice-assignment-m${activeModuleMatch}`}
                            onClick={() => setActiveAssignment(workshopData.practiceAssignment)}
                            style={{
                              padding: '12px 24px',
                              background: 'var(--accent)',
                              color: 'white',
                              border: 'none',
                              borderRadius: '12px',
                              fontWeight: '900',
                              fontSize: '0.95rem',
                              cursor: 'pointer',
                              boxShadow: '0 4px 24px rgba(255, 77, 109, 0.4)',
                              transition: 'all 0.2s',
                              whiteSpace: 'nowrap'
                            }}
                          >Open Assignment →</button>
                        </div>
                      )}
                    </CollapsibleSection>
                  )
                })()}

                {workshopData.tips && workshopData.tips.length > 0 && (
                  <CollapsibleSection id={`m${activeModuleMatch}-tips`} eyebrow="💡 Tips" title="Tips for this module" lead="Coaching notes to keep you moving">
                    <div className="tips-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                      {workshopData.tips.map(tip => (
                        <article key={tip} className="tip-card" style={{ padding: '16px', background: '#fef9c3', border: '1px solid #fde047', borderRadius: '8px', fontWeight: '500' }}>
                          <p style={{ margin: 0 }}>{tip}</p>
                        </article>
                      ))}
                    </div>
                  </CollapsibleSection>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'capstone' && (
          <div className="animate-fade-in" style={{ animation: 'journeyFadeIn 0.5s ease forwards' }}>
            <h1 style={{ marginBottom: '24px', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontFamily: 'Archivo Expanded, sans-serif' }}>Capstone Project</h1>
            <p className="lead" style={{ marginBottom: '40px', fontSize: '1.1rem' }}>The capstone is where learners turn the course into a real business or role-specific system.</p>
            <div className="notes-grid">
              {capstoneCards.map((item) => <FlatCard key={item.title} title={item.title} detail={item.detail} tone="prompt-note" />)}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
