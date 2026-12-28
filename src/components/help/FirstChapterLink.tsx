'use client'

import { useEffect, useState } from 'react'
import {
  ContactSuccessDialog,
  FirstChapterPopover,
  emptyContactForm,
  useSignedInEmail,
} from '@/components/layout/FirstChapterRequest'

// "Get the First Chapter" as words in a sentence, opening the same panel as
// the button in the header.
export default function FirstChapterLink() {
  const [portalReady, setPortalReady] = useState(false)
  const [state, setState] = useState(emptyContactForm)
  const [message, setMessage] = useState<string | null>(null)
  const signedInEmail = useSignedInEmail()
  useEffect(() => setPortalReady(true), [])
  return (
    <>
      <FirstChapterPopover
        inline
        buttonClassName="cursor-pointer font-semibold underline underline-offset-4"
        portalReady={portalReady}
        signedInEmail={signedInEmail}
        state={state}
        setState={setState}
        onSuccess={setMessage}
      />
      <ContactSuccessDialog message={message} onClose={() => setMessage(null)} />
    </>
  )
}
