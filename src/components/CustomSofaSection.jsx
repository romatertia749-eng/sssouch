function CustomSofaSection({ onSubmit, isSubmitted }) {
  return (
    <section id="custom" className="py-16 md:py-20 bg-gradient-to-b from-amber-50 via-white to-amber-50/60">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Соберите диван мечты</h2>
          <p className="text-gray-600 mt-2">Опишите желаемую конфигурацию — мы подберём решение и свяжемся с вами</p>
        </div>

        {isSubmitted ? (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-6 rounded-xl text-center text-base md:text-lg font-semibold">
            Спасибо! Ваша заявка будет рассмотрена в ближайшее время!
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 bg-white p-4 md:p-8 rounded-2xl shadow border border-gray-100">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Тип дивана</label>
              <select name="type" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option>Угловой</option>
                <option>Прямой</option>
                <option>Модульный</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Размеры (Д×Ш×В)</label>
              <input name="size" placeholder="например, 260×160×90 см" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Материал/ткань</label>
              <input name="fabric" placeholder="велюр, рогожка, экокожа…" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Цвет</label>
              <input name="color" placeholder="например, бежевый" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Спальное место</label>
              <select name="bed" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option>Не требуется</option>
                <option>Есть, ежедневное</option>
                <option>Есть, гостевое</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Бюджет</label>
              <input name="budget" placeholder="например, до 70 000 ₽" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Телефон <span className="text-red-500">*</span></label>
              <input type="tel" name="phone" required placeholder="+7 (999) 123-45-67" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email (по желанию)</label>
              <input type="email" name="email" placeholder="you@example.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 font-semibold mb-2">Комментарий</label>
              <textarea name="comment" rows="4" placeholder="Доп. пожелания: ножки, ниша для белья, угол слева/справа и т.п." className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"></textarea>
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="w-full py-3 rounded-lg transition-colors font-bold text-base mt-2 shadow border" style={{ background: 'linear-gradient(90deg, #fde68a, #fdba74 70%, #fef9c3)', color: '#1f2937', borderColor: '#f59e0b' }}>
                Отправить запрос на индивидуальный диван
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

export default CustomSofaSection


