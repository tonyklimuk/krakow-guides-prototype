import React from 'react'
import Header from '../ui/Header.jsx'
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold">404 — Не найдено</h2>
        <p className="mt-2 text-gray-600">Страница не найдена.</p>
      </div>
    </div>
  )
}
