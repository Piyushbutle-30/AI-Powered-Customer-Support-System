import { useEffect, useRef, useState } from 'react'
import { Send, Bot } from 'lucide-react'
import { api } from '../api/client'
import { AiTag, PageHead } from '../components/ui'

export default function Chatbot() {
  const [msgs, setMsgs] = useState([{ bot: true, text: 'Hi! I can explain how complaints work or check a ticket. Send a Ticket ID like TKT-2026-000123.' }])
  const [text, setText] = useState(''); const [busy, setBusy] = useState(false); const end = useRef()
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs])
  const send = async e => {
    e.preventDefault(); const t = text.trim(); if (!t || busy) return
    setMsgs(m => [...m, { text: t }]); setText(''); setBusy(true)
    try { const r = await api.chat(t); setMsgs(m => [...m, { bot: true, text: r.text }]) }
    catch { setMsgs(m => [...m, { bot: true, text: 'The assistant is unavailable right now. You can still raise a complaint.' }]) }
    finally { setBusy(false) }
  }
  return (
    <div className="mx-auto max-w-3xl">
      <PageHead title="Support chatbot" sub="Answers come from our FAQ and your own tickets." />
      <div className="card flex h-[65vh] flex-col">
        <div className="flex-1 space-y-3 overflow-y-auto p-5" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.bot ? '' : 'justify-end'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${m.bot ? 'bg-slate-100 text-slate-800 rounded-bl-md' : 'bg-gradient-to-br from-brand to-teal-600 text-white rounded-br-md shadow-md'}`}>
                {m.bot && <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-brand"><Bot size={14} />Assistant</div>}{m.text}
                {m.bot && i > 0 && <div className="mt-2"><AiTag /></div>}
              </div>
            </div>
          ))}
          {busy && <div className="text-sm text-slate-500">Assistant is typing…</div>}<div ref={end} />
        </div>
        <form onSubmit={send} className="flex gap-2 border-t border-slate-100 p-3">
          <input aria-label="Message" className="input" placeholder="Type your question…" value={text} onChange={e => setText(e.target.value)} maxLength={500} />
          <button className="btn" disabled={busy} aria-label="Send"><Send size={16} /></button>
        </form>
      </div>
    </div>
  )
}
