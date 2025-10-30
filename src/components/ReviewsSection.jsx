import ImageWithFallback from './ImageWithFallback'

function ReviewsSection({ reviews, onSubmit, reviewForm, onReviewChange, isSubmitted }) {
  return (
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="container mx-auto px-2 sm:px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-10 sm:mb-12">Отзывы</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8">
          {reviews.map(review => (
            <div key={review.id} className="bg-white rounded-xl shadow p-4 sm:p-6">
              <div className="flex items-center mb-4">
                <ImageWithFallback 
                  src={review.avatar} 
                  alt={review.name}
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full mr-3 sm:mr-4 object-cover"
                />
                <div>
                  <h3 className="font-bold text-gray-800 text-base sm:text-lg">{review.name}</h3>
                  <div className="flex text-yellow-400 text-lg">{'★'.repeat(review.rating)}</div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{review.text}</p>
            </div>
          ))}
        </div>
        <div className="max-w-xl mx-auto mt-10 sm:mt-12">
          <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">Оставить отзыв</h3>
          {isSubmitted ? (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-5 rounded mb-6 text-center text-base font-semibold">
              Спасибо за отзыв!
            </div>
          ) : (
          <form onSubmit={onSubmit} className="space-y-4 bg-white p-4 sm:p-6 rounded-xl shadow border border-gray-100">
            <div>
              <input
                type="text"
                name="name"
                required
                value={reviewForm.name}
                onChange={onReviewChange}
                placeholder="Имя"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                required
                value={reviewForm.email}
                onChange={onReviewChange}
                placeholder="E-mail"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <textarea
                name="text"
                required
                value={reviewForm.text}
                onChange={onReviewChange}
                rows="3"
                placeholder="Ваш отзыв"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              ></textarea>
            </div>
            <div className="flex gap-3 items-center">
              <span className="text-gray-700 font-semibold">Оценка:</span>
              {[1,2,3,4,5].map(star => (
                <button type="button" aria-label={`Оценка: ${star}`} key={star} onClick={() => onReviewChange({ target: { name: 'rating', value: star } })} className={star <= reviewForm.rating ? 'text-yellow-500 text-2xl' : 'text-gray-300 text-2xl'}>★</button>
              ))}
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg transition-colors font-semibold text-base mt-2 shadow border"
              style={{ background: 'linear-gradient(90deg, #fde68a, #fdba74 70%, #fef9c3)', color: '#1f2937', borderColor: '#f59e0b' }}
            >
              Оставить отзыв
            </button>
          </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default ReviewsSection

