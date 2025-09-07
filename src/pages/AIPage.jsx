import React, { useState } from 'react'
import Header from '../ui/Header.jsx'
import { useApp } from '../context.jsx'

export default function AIPage() {
  const { aiPass, aiQuota, setAiQuota } = useApp()
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')

  const send = () => {
    if (!text.trim()) return
    if (!aiPass) {
      alert('У вас нет доступа к AI персонализатору. Купите доступ в аккаунте.')
      return
    }
    if (aiQuota <= 0) {
      alert('Лимит запросов исчерпан.')
      return
    }
    setMessages(m => [...m, { id: Date.now(), role: 'user', text }])
    setMessages(m => [...m, { id: Date.now()+1, role: 'assistant', text: 'Это пример ответа AI (mock).' }])
    setText('')
    setAiQuota(q => q - 1)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-1">
        <h2 className="text-2xl font-semibold mb-4">AI Персонализатор</h2>
        <div className="bg-white rounded-lg shadow p-4 flex flex-col">
          <div className="mb-3 text-sm text-gray-500">Статус доступа: {aiPass ? 'Активен' : 'Не куплен'} — Осталось запросов: {aiPass ? aiQuota : 0}</div>
          <div className="flex-1 min-h-[200px] border rounded p-3 overflow-auto mb-3">
            {messages.length === 0 ? <div className="text-gray-500">Нет сообщений — начните диалог</div> : messages.map(m => (
              <div key={m.id} className={'mb-2 ' + (m.role === 'user' ? 'text-right' : 'text-left')}>
                <div className={m.role === 'user' ? 'inline-block bg-indigo-50 p-2 rounded' : 'inline-block bg-gray-100 p-2 rounded'}>{m.text}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={text} onChange={e=>setText(e.target.value)} className="flex-1 border rounded p-2" placeholder="Напишите запрос..." />
            <button onClick={send} className="px-4 py-2 bg-indigo-600 text-white rounded">Отправить</button>
          </div>
          <div className="mt-3 text-xs text-gray-500">AI учится на запросах пользователей (mock) — в реальной системе обучение настраивается на бэкенде.</div>
        </div>
      </main>
      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">© 2025 Kraków Guides</footer>
    </div>
  )
}
