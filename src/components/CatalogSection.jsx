import { useState, useMemo } from 'react'
import ProductCard from './ProductCard'

function CatalogSection({ products, addToCart }) {
  const itemsPerPage = 6
  const [page, setPage] = useState(1)
  const totalPages = Math.max(1, Math.ceil((products?.length || 0) / itemsPerPage))
  const currentProducts = useMemo(() => {
    const start = (page - 1) * itemsPerPage
    return (products || []).slice(start, start + itemsPerPage)
  }, [products, page])

  const goPrev = () => setPage(p => Math.max(1, p - 1))
  const goNext = () => setPage(p => Math.min(totalPages, p + 1))

  return (
    <section id="catalog" className="py-16 md:py-20 bg-gradient-to-b from-amber-50 via-orange-50 to-amber-100">
      <div className="container mx-auto max-w-6xl px-4 flex flex-col items-center">
        

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 w-full">
          {currentProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={() => addToCart(product)} />
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center gap-3 mt-8 select-none">
            <button onClick={goPrev} disabled={page === 1} className="px-4 py-2 rounded-lg border border-amber-300 text-amber-800 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-50">
              ← Предыдущая
            </button>
            <span className="text-gray-700 font-medium">{page} / {totalPages}</span>
            <button onClick={goNext} disabled={page === totalPages} className="px-4 py-2 rounded-lg border border-amber-300 text-amber-800 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-50">
              Следующая →
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default CatalogSection

