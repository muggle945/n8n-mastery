import React from 'react'

const URL_MAP = {
  '/learnhub-agent/n8n': '/pages/index.html',
  '/learnhub-agent/n8n/modules': '/pages/deep-dive.html',
  '/learnhub-agent/n8n/practice-exercises': '/pages/practice-exercises.html',
  '/learnhub-agent/n8n/flow-playground': '/pages/flow-playground.html',
  '/learnhub-agent': '/' 
}

export default function Link({ href, children, ...props }) {
  const mappedHref = URL_MAP[href] || href
  return (
    <a href={mappedHref} {...props}>
      {children}
    </a>
  )
}
