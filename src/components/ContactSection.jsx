import ImageWithFallback from './ImageWithFallback'

function ContactSection({ employees, onSubmit, isSubmitted }) {
  return (
    <section id="contact" className="py-14 md:py-24 bg-gradient-to-b from-white via-amber-50 to-white">
      <div className="container mx-auto max-w-6xl px-4 flex flex-col items-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 mb-8 sm:mb-14">Связаться с нами</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8 mb-8 sm:mb-12">
          {employees.map(employee => (
            <div key={employee.id} className="bg-white rounded-2xl shadow border border-gray-100 p-4 sm:p-6 flex flex-col items-center text-center">
              <ImageWithFallback 
                src={employee.photo} 
                alt={employee.name}
                className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full mb-4 object-cover border-4 border-amber-100 shadow-sm"
              />
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{employee.name}</h3>
              <p className="text-gray-500 text-sm sm:text-base">{employee.position}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 w-full">
          <div>
            <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-6">Контактная информация</h3>
            <div className="space-y-3 sm:space-y-4 text-gray-700 text-base">
              <p><strong>Адрес:</strong> Торжковская ул., д. 5, БЦ "Оптима", офис 525</p>
              <p><strong>Телефон:</strong> <a href="tel:+79991234567" className="text-amber-700 hover:underline font-medium">+7 (999) 123-45-67</a></p>
              <p><strong>Email:</strong> <a href="mailto:info@sssouch.ru" className="text-amber-700 hover:underline font-medium">info@sssouch.ru</a></p>
              <p><strong>Режим работы:</strong> Пн-Пт: 9:00-20:00, Сб-Вс: 10:00-18:00</p>
            </div>
          </div>
          <div>
            <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-6">Форма обратной связи</h3>
            {isSubmitted ? (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-4 sm:py-6 rounded-xl text-center text-base sm:text-lg font-semibold mb-4 sm:mb-6">
                Спасибо! Ваша заявка будет рассмотрена в ближайшее время!
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-3 sm:space-y-4 bg-white p-3 sm:p-6 rounded-2xl shadow border border-gray-100">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-base">Имя <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-base"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-base">Телефон <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    name="phone"
                    inputMode="tel"
                    required
                    placeholder="+7 (999) 123-45-67"
                    pattern="^\\+?\n?\d[\n\r\t\f\v\d\s()\-]{9,}$"
                    title="Введите корректный номер: минимум 10 цифр, допускаются +, пробелы, скобки и дефисы"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-base"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-base">Email <span className="text-gray-400 font-normal">(по желанию)</span></label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-base"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-base">Сообщение <span className="text-red-500">*</span></label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-base"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg transition-colors font-bold text-base mt-2 shadow border"
                  style={{ background: 'linear-gradient(90deg, #fde68a, #fdba74 70%, #fef9c3)', color: '#1f2937', borderColor: '#f59e0b' }}
                >
                  Отправить
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection

