function CartModal({ cart, cartTotal, onClose, onRemove, onUpdateQuantity, onSubmit }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white/95 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-100 shadow-2xl mx-auto">
        <div className="p-4 sm:p-8 md:p-10">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-snug">Корзина</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-orange-600 text-3xl font-bold px-2 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              ×
            </button>
          </div>
          {cart.length === 0 ? (
            <p className="text-gray-500 text-center py-16 md:py-20 text-base md:text-xl">Корзина пуста</p>
          ) : (
            <>
              <div className="space-y-4 mb-6 md:mb-7">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center space-x-3 md:space-x-4 bg-gray-50 p-2 md:p-4 rounded-2xl border border-gray-100">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-xl bg-white border border-gray-200"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 leading-tight text-sm md:text-lg line-clamp-2">{item.name}</h3>
                      <p className="text-base md:text-lg text-amber-700 font-bold mt-1">{item.price.toLocaleString()}₽</p>
                    </div>
                    <div className="flex flex-col gap-1 justify-center md:flex-row md:items-center md:gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="bg-gray-200 text-gray-700 w-8 h-8 rounded-full hover:bg-gray-300 transition text-xl md:text-base"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-base md:text-lg font-medium">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="bg-gray-200 text-gray-700 w-8 h-8 rounded-full hover:bg-gray-300 transition text-xl md:text-base"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-red-400 hover:text-red-700 ml-2 md:ml-4 px-2 font-medium text-xs md:text-base"
                    >
                      Удалить
                    </button>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 md:pt-5 mb-5 md:mb-6">
                <div className="flex justify-between items-center mb-2 md:mb-4">
                  <span className="text-base md:text-xl font-bold text-gray-800">Итого:</span>
                  <span className="text-xl md:text-3xl font-extrabold text-amber-700">{cartTotal.toLocaleString()}₽</span>
                </div>
              </div>
              <form onSubmit={onSubmit} className="space-y-3 md:space-y-5">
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
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-base"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-base">Адрес <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="address"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-base"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-base">Комментарий</label>
                  <textarea
                    name="comment"
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-base"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg shadow-lg transition-colors font-bold text-base md:text-lg mt-2 border"
                  style={{ background: 'linear-gradient(90deg, #fde68a, #fdba74 70%, #fef9c3)', color: '#1f2937', borderColor: '#f59e0b' }}
                >
                  Оформить заказ
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default CartModal

