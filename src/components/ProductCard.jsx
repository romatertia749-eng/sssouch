import ImageWithFallback from './ImageWithFallback'

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col min-h-0 lg:min-h-[430px]">
      <ImageWithFallback 
        src={product.image} 
        alt={product.name}
        className="w-full h-56 sm:h-64 object-cover bg-gray-50 mb-0"
        style={{ aspectRatio: '4/3' }}
      />
      <div className="flex flex-col flex-1 p-4 sm:p-6 justify-between">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 leading-tight">{product.name}</h3>
          <p className="text-xl sm:text-2xl font-extrabold text-amber-700 mb-4 sm:mb-6">{product.price.toLocaleString()}₽</p>
        </div>
        <button
          onClick={onAddToCart}
          className="w-full py-3 rounded-lg transition-colors font-semibold text-base shadow mt-auto border"
          style={{ background: 'linear-gradient(90deg, #fde68a, #fdba74 70%, #fef9c3)', color: '#1f2937', borderColor: '#f59e0b' }}
        >
          В корзину
        </button>
      </div>
    </div>
  )
}

export default ProductCard

