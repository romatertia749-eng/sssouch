function PartnersSection({ onSubmit, isSubmitted }) {
  return (
    <section id="partners" className="py-14 md:py-24 bg-gradient-to-b from-amber-50 via-white to-amber-50/80">
      <div className="container mx-auto max-w-3xl px-4 flex flex-col items-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 mb-8 sm:mb-14">Партнёрам</h2>
        <div className="bg-white p-5 sm:p-10 rounded-2xl mb-8 sm:mb-10 border border-amber-100 shadow">
          <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Открыты к сотрудничеству</h3>
          <p className="text-gray-700 mb-2 sm:mb-3 leading-relaxed text-sm sm:text-base">
            Компания <strong>sssouch</strong> заинтересована в расширении партнерской сети.
            Мы предлагаем выгодные условия для мебельных салонов, дизайнерских студий и других компаний,
            готовых работать с качественной мебелью.
          </p>
          <p className="text-gray-700 mb-5 sm:mb-6 leading-relaxed text-sm sm:text-base">
            Среди преимуществ нашего сотрудничества: оптовые цены, индивидуальные условия,
            маркетинговая поддержка, обучение персонала и многое другое.
          </p>
          <div className="bg-gradient-to-br from-white via-amber-50 to-orange-50 p-4 sm:p-5 rounded-xl border border-amber-100 text-gray-700">
            <p className="mb-2 font-semibold text-sm sm:text-base">Корпоративные контакты:</p>
            <p>Email: <a href="mailto:partners@sssouch.ru" className="text-amber-700 hover:underline font-medium">partners@sssouch.ru</a></p>
            <p>Телефон: <a href="tel:+79991234568" className="text-amber-700 hover:underline font-medium">+7 (999) 123-45-68</a></p>
          </div>
        </div>
        {/* Форма для партнёров удалена по требованию */}
      </div>
    </section>
  )
}

export default PartnersSection

