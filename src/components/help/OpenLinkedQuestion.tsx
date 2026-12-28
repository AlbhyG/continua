'use client'

import { useEffect } from 'react'

// Opens the question named in the address (/help#what-is-the-orb), so a link
// to one answer shows the answer and not just its closed heading.
export default function OpenLinkedQuestion() {
  useEffect(() => {
    const open = () => {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
      if (target instanceof HTMLDetailsElement) {
        target.open = true
        target.scrollIntoView()
      }
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [])
  return null
}
