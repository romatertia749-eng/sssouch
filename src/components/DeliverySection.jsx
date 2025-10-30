import YandexMap from './YandexMap'

function DeliverySection({ pickupPoints, mapMarkers = [] }) {
  return (
    <section id="delivery" className="py-16 md:py-24 bg-gradient-to-b from-amber-50 via-white to-amber-50/80">
      <div className="container mx-auto max-w-5xl px-4 flex flex-col items-center">
        <div className="text-center mb-10 md:mb-20"></div>
        <div className="grid gap-8 md:gap-16 mb-10 md:mb-16 md:grid-cols-2 w-full">
          <div>
            <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-xl h-60 sm:h-80 md:h-96 border border-gray-200 bg-white"><YandexMap markers={mapMarkers} /></div>
          </div>
          <div>
            
            <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
              {pickupPoints.map(point => (
                <div key={point.id} className="bg-white p-4 md:p-6 rounded-2xl shadow border border-gray-100 hover:border-orange-400 hover:shadow-lg transition-all select-text pointer:md:hover:shadow-lg">
                  <h4 className="font-semibold text-gray-900 mb-1 md:mb-2 text-base md:text-lg">{point.name}</h4>
                  <p className="text-gray-600 text-xs md:text-sm leading-snug">{point.address}</p>
                </div>
              ))}
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 md:p-6 rounded-2xl border border-amber-100">
              <h4 className="font-semibold text-gray-900 mb-2 md:mb-4">Зоны доставки на дом</h4>
              <ul className="space-y-1 md:space-y-2 text-gray-700 text-xs md:text-base">
                <li>✓ Центральные районы — бесплатно (Адмиралтейский, Василеостровский, Центральный)</li>
                <li>✓ Северные районы — 500₽ (Приморский, Калининский, Выборгский)</li>
                <li>✓ Южные районы — 700₽ (Невский, Фрунзенский, Московский)</li>
                <li>✓ Остальные районы — 1000₽ (Колпинский, Красносельский, Петродворцовый и др.)</li>
                <li>✓ Загородная доставка (ЛО) — от 1500₽</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl shadow-lg border border-gray-100 w-full">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Условия доставки</h3>
          <ul className="space-y-2 md:space-y-3 text-gray-700 leading-relaxed text-sm md:text-base">
            <li>• Доставка осуществляется в течение 3-5 рабочих дней после оформления заказа</li>
            <li>• Стоимость доставки рассчитывается индивидуально в зависимости от адреса</li>
            <li>• При заказе от 50 000₽ доставка по городу бесплатная</li>
            <li>• Оплата принимается наличными или банковской картой при получении</li>
            <li>• Возможна сборка мебели нашими специалистами (от 2000₽)</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default DeliverySection

