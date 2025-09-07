export const MOCK_GUIDES = [
  { id: 'set-krk-classics', title: 'Краков: Классический уикенд', type: 'set', cover: 'https://images.unsplash.com/photo-1544986581-efac024faf62?q=80&w=1600&auto=format&fit=crop', desc: '3 маршрута: Старый город, Казимеж, Вавель', hours: 10, spots: 35, pricePLN: 139, priceEUR: 32 },
  { id: 'set-foodie', title: 'Foodie Pack: гастро-Краков', type: 'set', cover: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop', desc: 'Кофейни, пекарни, бары', hours: 8, spots: 24, pricePLN: 119, priceEUR: 27 },
  { id: 'g-old-town', title: 'Старый город за 1 день', type: 'single', cover: 'https://images.unsplash.com/photo-1568127188593-433dfb8f0b14?q=80&w=1600&auto=format&fit=crop', desc: 'Маршрут по Рынку', hours: 4, spots: 14, pricePLN: 59, priceEUR: 14 },
  { id: 'g-kazimierz', title: 'Казимеж: еврейский квартал', type: 'single', cover: 'https://images.unsplash.com/photo-1601897397330-d67309e36259?q=80&w=1600&auto=format&fit=crop', desc: 'Синагоги и улочки', hours: 3, spots: 11, pricePLN: 49, priceEUR: 11 }
]

export const MOCK_GUIDES_MAP = MOCK_GUIDES.reduce((acc, g) => { acc[g.id] = g; return acc }, {})
