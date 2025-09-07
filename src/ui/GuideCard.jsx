import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context.jsx'

export default function GuideCard({ guide }) {
  const { addToCart } = useApp()
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col">
      <Link to={'/guide/' + guide.id}>
        <img src={guide.cover} alt={guide.title} className="h-44 w-full object-cover"/>
      </Link>
      <div className="p-4 flex-1 flex flex-col">
        <Link to={'/guide/' + guide.id} className="font-semibold text-lg">{guide.title}</Link>
        <p className="text-sm text-gray-600 flex-grow mt-2">{guide.desc}</p>
        <div className="mt-3 flex items-center justify-between text-sm text-gray-500">
          <div>{guide.hours} ч • {guide.spots} объектов</div>
          <div className="font-semibold">{guide.pricePLN} zł</div>
        </div>
        <div className="mt-3">
          <button onClick={() => addToCart(guide.id)} className="w-full bg-indigo-600 text-white py-2 rounded-lg">Купить</button>
        </div>
      </div>
    </div>
  )
}
