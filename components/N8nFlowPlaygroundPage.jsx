import React, { useEffect, useState } from 'react'
import Link from './Link'
import workflowResources from '../data/n8n-workflow-resources.json'

// ─── sub-components ───────────────────────────────────────────────────────────

function CopyPrompt({ prompt, onHoverChange }) {
  const [copyState, setCopyState] = useState('idle')
  useEffect(() => {
    if (copyState === 'idle') return undefined
    const id = window.setTimeout(() => setCopyState('idle'), 1600)
    return () => window.clearTimeout(id)
  }, [copyState])
  async function handleCopy() {
    try { await navigator.clipboard.writeText(prompt); setCopyState('copied') }
    catch { setCopyState('failed') }
  }
  return (
    <button 
      className="prompt-copy-btn" 
      type="button" 
      onClick={handleCopy}
      onMouseEnter={() => onHoverChange && onHoverChange(true)}
      onMouseLeave={() => onHoverChange && onHoverChange(false)}
    >
      <span aria-hidden="true">📋</span>
      <span>{copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Retry' : 'Copy'}</span>
    </button>
  )
}

function getNodeIconFile(nodeName) {
  const n = nodeName.toLowerCase().trim()
  if (n.includes('webhook')) return 'Webhook.png'
  if (n === 'cron') return 'cron.png'
  if (n.includes('scheduled') || n.includes('cron')) return 'cron.png'
  if (n.includes('gmail') || n.includes('email')) return 'Gmail.png'
  if (n.includes('slack')) return 'Slack .png'
  if (n.includes('telegram') || n.includes('chat')) return 'Telegram.png'
  if (n.includes('sheets')) return 'Google Sheets.png'
  if (n.includes('drive')) return 'Google Drive.png'
  if (n.includes('forms') || n.includes('form')) return 'forms.png'
  if (n.includes('function')) return 'Function.png'
  if (n.includes('ai agent')) return 'Ai Agent .png'
  if (n.includes('openai') || n.includes('ai')) return 'open Ai model.png'
  if (n.includes('crm')) return 'CRM.png'
  if (n.includes('database') || n.includes('sql')) return 'Database.png'
  if (n.includes('notion')) return 'Notion.png'
  if (n.includes('http') || n.includes('api')) return 'HTTP request.png'
  if (n.includes('calendar')) return 'Calender.png'
  if (n.includes('docs') || n.includes('pdf')) return 'Docs.png'
  if (n.includes('if')) return 'If.png'
  if (n.includes('wait') || n.includes('delay')) return 'Scheduled trigger.png'
  if (n.includes('split')) return 'split.png'
  if (n.includes('set') || n.includes('edit fields')) return 'Edit Fields .png'
  if (n.includes('sms')) return 'sms.png'
  if (n.includes('sticky')) return 'Sticky note.png'
  if (n.includes('google ads')) return 'Google Ads.png'
  return 'node.png'
}

function NodeIcons({ nodes, size = 32, gap = 8 }) {
  if (!nodes || nodes.length === 0) return null
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: `${gap}px` }}>
      {nodes.map((node, idx) => {
        const iconFile = getNodeIconFile(node)
        const iconUrl = `/images/n8n-flow-playground/${iconFile}`
        return (
          <div 
            key={idx} 
            className="node-icon-wrapper"
            style={{ 
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: `${size + 16}px`,
              height: `${size + 16}px`,
              borderRadius: '12px',
              background: 'white',
              border: '2px solid var(--line)',
              padding: '6px',
              transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              cursor: 'help'
            }}
          >
            <img src={iconUrl} alt={node} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            <div className="node-tooltip" style={{
              position: 'absolute', bottom: 'calc(100% + 8px)', left: '50%',
              transform: 'translateX(-50%) translateY(5px)',
              background: 'var(--ink)', color: 'white', padding: '6px 12px',
              borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold',
              whiteSpace: 'nowrap', opacity: 0, visibility: 'hidden',
              transition: 'all 0.2s', zIndex: 10, pointerEvents: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}>
              {node}
              <div style={{
                position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
                borderLeft: '5px solid transparent', borderRight: '5px solid transparent',
                borderTop: '5px solid var(--ink)'
              }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}


function PromptCard({ item }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isPromptHovered, setIsPromptHovered] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const imgSrc = item.image

  return (
    <>
      {/* Card */}
      <article className="scenario-card static-card" style={{
        display: 'flex', flexDirection: 'column', height: '100%',
        background: 'white', padding: 0, borderRadius: '24px',
        border: '2px solid var(--line)', overflow: 'hidden',
      }}>
        {imgSrc && (
          <div style={{
            height: '220px', backgroundColor: '#1e293b',
            borderBottom: '2px solid var(--line)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
          }}>
            <img src={imgSrc} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
        <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          <div className="card-header">

            <h3 style={{
              fontSize: '1.4rem',
              fontFamily: 'Archivo Expanded, sans-serif',
              color: 'var(--ink)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              minHeight: '2.8rem'
            }}>
              {item.title}
            </h3>
            {item.n8n_nodes && (
              <div style={{ marginTop: '12px' }}>
                <NodeIcons nodes={item.n8n_nodes} size={28} gap={4} />
              </div>
            )}

            <p style={{
              fontSize: '1rem',
              color: 'var(--muted)',
              marginTop: '12px',
              lineHeight: '1.6',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              minHeight: '4.8em' // 3 lines * 1.6 line-height
            }}>
              {item.concept}
            </p>
          </div>
          <div className="card-body" style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
            <button
              onClick={() => setIsOpen(true)}
              style={{
                background: 'none', border: 'none', color: 'var(--accent)',
                fontWeight: 'bold', cursor: 'pointer', padding: 0,
                textAlign: 'left', fontSize: '1rem',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                marginTop: 'auto',
              }}
            >
              View More <span aria-hidden="true" style={{ fontSize: '1.2rem' }}>→</span>
            </button>
          </div>
        </div>
      </article>

      {/* Modal */}
      {isOpen && (
        <div
          className="modal-overlay animate-fade-in"
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(17,24,39,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '24px',
          }}
          onClick={() => setIsOpen(false)}
        >
          <div
            className="modal-content"
            style={{
              background: 'white', borderRadius: '24px', border: '3px solid var(--line)',
              padding: 0, maxWidth: '800px', width: '100%', position: 'relative',
              boxShadow: '8px 8px 0 rgba(24,32,43,0.95)',
              maxHeight: '90vh', overflowY: 'auto', display: 'flex', flexDirection: 'column',
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              style={{
                position: 'absolute', top: '16px', right: '16px',
                background: '#fff4f6', border: '2px solid var(--line)',
                borderRadius: '50%', width: '36px', height: '36px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', fontWeight: 'bold', color: 'var(--ink)',
                fontSize: '1.2rem', lineHeight: 1, zIndex: 10,
              }}
            >✕</button>

            {/* Hero image (only if exists) */}
            {imgSrc && (
              <div style={{ height: '300px', backgroundColor: '#1e293b', borderBottom: '2px solid var(--line)', flexShrink: 0 }}>
                <img src={imgSrc} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            )}

            {/* Body */}
            <div style={{ padding: '40px' }}>
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '2.2rem', fontFamily: 'Archivo Expanded, sans-serif', color: 'var(--ink)', marginBottom: '12px', lineHeight: '1.2' }}>
                  {item.title}
                </h3>

                <p style={{ fontSize: '1.2rem', color: 'var(--muted)', lineHeight: '1.6', margin: 0 }}>
                  {item.concept}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 280px', gap: '40px' }}>
                {/* Left Column: Logic & Steps */}
                <div>
                  {item.how_it_works && (
                    <div style={{ marginBottom: '32px' }}>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '1.4rem' }}>⚙️</span> Logic Flow
                      </h4>
                      <p style={{ fontSize: '1.05rem', color: 'var(--ink)', background: '#f8fafc', padding: '16px 20px', borderRadius: '12px', borderLeft: '4px solid var(--accent)', margin: 0 }}>
                        {item.how_it_works}
                      </p>
                    </div>
                  )}

                  {item.steps && item.steps.length > 0 && (
                    <div style={{ marginBottom: '32px' }}>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '1.4rem' }}>🛠️</span> Implementation Steps
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {item.steps.map((step, idx) => (
                          <li key={idx} style={{ display: 'flex', gap: '12px', fontSize: '1.05rem', color: 'var(--ink)' }}>
                            <span style={{ 
                              flexShrink: 0, width: '24px', height: '24px', borderRadius: '50%', 
                              background: 'var(--ink)', color: 'white', display: 'flex', 
                              alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold'
                            }}>{idx + 1}</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Right Column: Nodes & Prompt */}
                <div style={{ borderLeft: '1px solid #e2e8f0', paddingLeft: '32px' }}>
                  <div style={{ marginBottom: '24px' }}>
                    <NodeIcons nodes={item.n8n_nodes} size={32} gap={12} />
                  </div>

                  <div style={{ background: '#1e293b', padding: '24px', borderRadius: '20px', color: 'white', position: 'relative' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>
                        Workflow Prompt
                      </h4>
                      <div style={{ position: 'relative' }}>
                        <CopyPrompt prompt={item.prompt} onHoverChange={setIsPromptHovered} />
                        
                        {/* Tooltip */}
                        <div style={{
                          position: 'absolute',
                          bottom: 'calc(100% + 12px)',
                          right: '0',
                          width: '320px',
                          background: 'white',
                          color: '#1e293b',
                          padding: '20px',
                          borderRadius: '16px',
                          boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                          border: '2px solid var(--line)',
                          zIndex: 100,
                          opacity: isPromptHovered ? 1 : 0,
                          visibility: isPromptHovered ? 'visible' : 'hidden',
                          transform: isPromptHovered ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.95)',
                          transformOrigin: 'bottom right',
                          transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        }}>
                          <div style={{ fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', opacity: 0.5, marginBottom: '8px' }}>Prompt Detail</div>
                          <p style={{ 
                            fontSize: '0.95rem', 
                            lineHeight: '1.6', 
                            margin: 0, 
                            fontFamily: 'monospace', 
                            wordBreak: 'break-word'
                          }}>
                            {item.prompt}
                          </p>
                          <div style={{ 
                            position: 'absolute',
                            top: '100%',
                            right: '24px',
                            width: '0',
                            height: '0',
                            borderLeft: '10px solid transparent',
                            borderRight: '10px solid transparent',
                            borderTop: '10px solid var(--line)'
                          }} />
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ 
                      marginTop: '16px', 
                      padding: '12px', 
                      borderRadius: '12px', 
                      border: '2px dashed rgba(255,255,255,0.2)',
                      textAlign: 'center',
                      fontSize: '0.85rem',
                      color: 'rgba(255,255,255,0.6)',
                      fontWeight: '600'
                    }}>
                      Hover over "Copy" to reveal prompt detail
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </>
  )
}

// ─── main page component ──────────────────────────────────────────────────────

export default function N8nFlowPlaygroundPage() {
  // Pull config from data file — zero hardcoded strings in JSX
  const { meta, tabs } = workflowResources
  const defaultTab = tabs[0].id
  const defaultDept = Object.keys(workflowResources.practice_scenarios)[0]

  const [activeTab, setActiveTab] = useState(defaultTab)
  const [activeDepartment, setActiveDepartment] = useState(defaultDept)

  // Derive the current tab description from data
  const activeTabMeta = tabs.find(t => t.id === activeTab) || tabs[0]

  // Build the card list for the active tab
  function getCardsForTab() {
    if (activeTab === 'prompt_library') {
      return workflowResources.prompt_library.map((promptStr, i) => ({
        title: `Workflow Prompt ${i + 1}`,
        concept: 'Use this prompt directly in an AI node or LLM to build or modify your workflow.',
        steps: [],
        prompt: promptStr,
      }))
    }
    if (activeTab === 'practice_scenarios') {
      return workflowResources.practice_scenarios[activeDepartment] || []
    }
    return workflowResources[activeTab] || []
  }

  const currentCards = getCardsForTab()

  // Split heading around the highlighted phrase if JSON supplies it
  function renderHeading() {
    const full = meta.heading
    const highlight = meta.headingHighlight
    if (!highlight || !full.includes(highlight)) return <h1 style={headingStyle}>{full}</h1>
    const [before, after] = full.split(highlight)
    return (
      <h1 style={headingStyle}>
        {before}
        <span style={{ color: '#ff4d6d' }}>{highlight}</span>
        {after}
      </h1>
    )
  }

  const headingStyle = {
    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
    fontFamily: 'Archivo Expanded, sans-serif',
    lineHeight: '1.1',
    marginBottom: '24px',
    color: 'var(--ink)',
    textAlign: 'left',
  }

  return (
    <div className="page-shell landing-page" style={{ width: '100%', maxWidth: '100%', padding: '0 20px', margin: 0 }}>
      <div style={{ position: 'fixed', top: '24px', right: '24px', zIndex: 9999, pointerEvents: 'none', mixBlendMode: 'multiply' }}>
        <img src="/niit_logo.png" alt="NIIT Logo" style={{ height: '24px', opacity: 0.1, objectFit: 'contain' }} />
      </div>
      {/* Navbar */}
      <nav className="top-navbar" style={{ position: 'static', padding: '16px 0' }}>
        <div className="nav-container" style={{ maxWidth: '100%', margin: 0 }}>
          <div className="nav-logo">
            <Link href="/learnhub-agent/n8n" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: 'inherit' }}>
              <span className="logo-badge">N8N</span>
              <strong>Mastery</strong>
            </Link>
          </div>
        </div>
      </nav>

      <main className="landing-content" style={{ maxWidth: '100%', margin: 0, padding: '24px 0', textAlign: 'left' }}>
        {/* Hero */}
        <div className="hero-badge" style={{ marginBottom: '24px', justifySelf: 'start' }}>
          <span aria-hidden="true" style={{ color: '#ff4d6d' }}>{meta.badge.split(' ')[0]}</span>
          {' '}{meta.badge.split(' ').slice(1).join(' ')}
        </div>

        {renderHeading()}

        <p style={{ fontSize: '1.25rem', color: 'var(--muted)', marginBottom: '32px', maxWidth: '100%', lineHeight: '1.6', textAlign: 'left' }}>
          {activeTabMeta.description}
        </p>

        {/* Tab bar */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '40px', flexWrap: 'wrap' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '12px 24px', borderRadius: '999px',
                border: activeTab === tab.id ? '2px solid var(--accent)' : '2px solid var(--line)',
                background: activeTab === tab.id ? 'var(--accent)' : 'transparent',
                color: activeTab === tab.id ? '#fff' : 'var(--ink)',
                fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem', transition: 'all 0.2s',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Department sub-tabs (Practice Scenarios only) */}
        {activeTab === 'practice_scenarios' && workflowResources.practice_scenarios && (
          <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '40px' }}>
            <div style={{
              display: 'inline-flex', gap: '8px', flexWrap: 'wrap',
              background: '#f8fafc', padding: '6px', borderRadius: '999px',
              border: '1px solid #e2e8f0', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)',
            }}>
              {Object.keys(workflowResources.practice_scenarios).map(dept => (
                <button
                  key={dept}
                  onClick={() => setActiveDepartment(dept)}
                  style={{
                    padding: '10px 24px', borderRadius: '999px', border: 'none',
                    background: activeDepartment === dept ? '#ffffff' : 'transparent',
                    color: activeDepartment === dept ? '#ff4d6d' : '#64748b',
                    fontWeight: '700', cursor: 'pointer', fontSize: '0.95rem',
                    transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                    boxShadow: activeDepartment === dept ? '0 4px 10px rgba(0,0,0,0.08),0 1px 3px rgba(0,0,0,0.04)' : 'none',
                    transform: activeDepartment === dept ? 'translateY(-1px)' : 'translateY(0)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Cards grid */}
        <div className="scenario-list" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '24px', alignItems: 'stretch',
        }}>
          {currentCards.map((item, index) => <PromptCard key={item.title || index} item={item} />)}
        </div>

        {/* CTA footer */}
        <section className="cta-footer" style={{
          marginTop: '80px', textAlign: 'center',
          background: '#f8fafc', padding: '64px', borderRadius: '32px',
        }}>
          <h2 style={{ fontFamily: 'Archivo Expanded, sans-serif', fontSize: '2rem', marginBottom: '16px' }}>
            {meta.cta.heading}
          </h2>
          <p style={{ color: 'var(--muted)', marginBottom: '32px' }}>{meta.cta.body}</p>
          <a href={meta.cta.href} className="btn primary lg-btn">
            {meta.cta.label} <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>
    </div>
  )
}
