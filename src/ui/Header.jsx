import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, User } from 'lucide-react'
import { useApp } from '../context.jsx'

export default function Header() {
  const { user, cart } = useApp()
  const navigate = useNavigate()
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 onClick={() => navigate('/')} className="text-xl font-bold cursor-pointer">Kraków Guides</h2>
          <nav className="hidden md:flex gap-3 text-sm text-gray-600">
            <Link to="/ai" className="hover:text-black">AI Персонализатор</Link>
            <Link to="/my-guides" className="hover:text-black">Мои гайды</Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/cart')} className="flex items-center gap-2 text-gray-600">
            <ShoppingCart size={18}/> <span className="hidden sm:inline">Корзина</span> <span className="ml-1 bg-indigo-100 text-indigo-700 text-xs px-2 py-0.5 rounded-full">{cart.length}</span>
          </button>
          <button onClick={() => navigate('/account')} className="flex items-center gap-2 text-gray-600">
            <User size={18}/> <span className="hidden sm:inline">{user ? user.name : 'Аккаунт'}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
