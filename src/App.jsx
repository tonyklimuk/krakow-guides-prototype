import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context.jsx'
import HomePage from './pages/HomePage.jsx'
import CartPage from './pages/CartPage.jsx'
import MyGuidesPage from './pages/MyGuidesPage.jsx'
import GuidePage from './pages/GuidePage.jsx'
import AIPage from './pages/AIPage.jsx'
import AccountPage from './pages/AccountPage.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/cart' element={<CartPage />} />
        <Route path='/my-guides' element={<MyGuidesPage />} />
        <Route path='/guide/:id' element={<GuidePage />} />
        <Route path='/ai' element={<AIPage />} />
        <Route path='/account' element={<AccountPage />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </AppProvider>
  )
}
