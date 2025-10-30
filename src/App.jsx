import { useState } from 'react'
import { CartContext } from './contexts/CartContext'
import Header from './components/Header'
import AboutSection from './components/AboutSection'
import CatalogSection from './components/CatalogSection'
import DeliverySection from './components/DeliverySection'
import ContactSection from './components/ContactSection'
import ReviewsSection from './components/ReviewsSection'
import PartnersSection from './components/PartnersSection'
import Footer from './components/Footer'
import CartModal from './components/CartModal'
import Notification from './components/Notification'
import CustomSofaSection from './components/CustomSofaSection'
import first_pic from './assets/sofas/1.jpg'
import second_pic from './assets/sofas/2.jpg'
import third_pic from './assets/sofas/3.png'
import fourth_pic from './assets/sofas/4.png'
import fifth_pic from './assets/sofas/5.jpg'
import sixth_pic from './assets/sofas/6.jpg'
import seventh_pic from './assets/sofas/7.png'
import eighth_pic from './assets/sofas/8.jpg'
import ninth_pic from './assets/sofas/9.jpg'
import tenth_pic from './assets/sofas/10.jpg'
import eleventh_pic from './assets/sofas/11.jpg'
import twelfth_pic from './assets/sofas/12.jpg'
import thirteenth_pic from './assets/sofas/13.jpg'
import fourteenth_pic from './assets/sofas/14.jpg'
import fifteenth_pic from './assets/sofas/15.jpg'
import sixteenth_pic from './assets/sofas/16.jpg'
import seventeenth_pic from './assets/sofas/17.jpg'
import eighteenth_pic from './assets/sofas/18.jpg'

function App() {
  console.log('App: render start')
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isOrderSubmitted, setIsOrderSubmitted] = useState(false)
  const [isContactSubmitted, setIsContactSubmitted] = useState(false)
  const [isPartnerSubmitted, setIsPartnerSubmitted] = useState(false)
  const [isCustomSubmitted, setIsCustomSubmitted] = useState(false)
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Мария Иванова', text: 'Отличный диван! Очень довольна покупкой. Качество на высоте, доставка быстрая.', rating: 5, avatar: 'https://i.pravatar.cc/150?img=47', email: '' },
    { id: 2, name: 'Сергей Петров', text: 'Покупали диван для гостиной. Выглядит великолепно, сын доволен. Рекомендую!', rating: 5, avatar: 'https://i.pravatar.cc/150?img=12', email: '' },
    { id: 3, name: 'Елена Сидорова', text: 'Заказала диван "Скандинавия". Очень удобный и стильный. Спасибо компании!', rating: 5, avatar: 'https://i.pravatar.cc/150?img=20', email: '' },
    { id: 4, name: 'Александр Козлов', text: 'Премиум качество за разумные деньги. Диван прочный, красивая обивка.', rating: 5, avatar: 'https://i.pravatar.cc/150?img=33', email: '' },
    { id: 5, name: 'Ольга Новикова', text: 'Не ожидала такого качественного сервиса. Диван идеально вписался в интерьер.', rating: 5, avatar: 'https://i.pravatar.cc/150?img=45', email: '' },
    { id: 6, name: 'Дмитрий Волков', text: 'Покупка оправдала все ожидания. Удобный, красивый, долговечный диван.', rating: 5, avatar: 'https://i.pravatar.cc/150?img=51', email: '' },
  ]);
  const [reviewForm, setReviewForm] = useState({ name: '', email: '', text: '', rating: 5 });
  const [isReviewSubmitted, setIsReviewSubmitted] = useState(false);

  const handleReviewChange = (e) => {
    if (e.target) {
      setReviewForm(f => ({ ...f, [e.target.name]: e.target.value }));
    } else {
      // Rating
      setReviewForm(f => ({ ...f, rating: e.target.value }));
    }
  };
  const handleReviewSubmit = e => {
    e.preventDefault();
    setReviews([
      { ...reviewForm, id: Date.now(), avatar: `https://i.pravatar.cc/150?u=${encodeURIComponent(reviewForm.email + Date.now())}` },
      ...reviews,
    ]);
    setIsReviewSubmitted(true);
    setReviewForm({ name: '', email: '', text: '', rating: 5 });
    setTimeout(() => setIsReviewSubmitted(false), 3500);
  };

  const products = [
    { id: 1, name: 'Модульный угловой диван Nani Rosanero', price: 65000, image: first_pic },
    { id: 2, name: 'Диван Vesta Quilt MTI Furninova', price: 72000, image: second_pic },
    { id: 3, name: 'Диван Kingstone MTI Furninova', price: 61000, image: third_pic },
    { id: 4, name: 'Диван Ditmar Eichholtz 231x95x71см', price: 84000, image: fourth_pic },
    { id: 5, name: 'Диван Белавио Befame', price: 96000, image: fifth_pic },
    { id: 6, name: 'Диван Air Rosanero', price: 83000, image: sixth_pic },
    { id: 7, name: 'Модульный угловой диван MTI Furninova', price: 89999, image: seventh_pic },
    { id: 8, name: 'Диван Bullet Befame угловой 294x194x80 (102)см', price: 112000, image: eighth_pic },
    { id: 9, name: 'Frej Sits угловой диван', price: 90000, image: ninth_pic },
    { id: 10, name: 'Диван York Eichholtz 230x97x69см', price: 100000, image: tenth_pic },
    { id: 11, name: 'Модульный диван Bianca Sits', price: 98000, image: eleventh_pic },
    { id: 12, name: 'Модульный диван Ville Sits', price: 36000, image: twelfth_pic },
    { id: 13, name: 'Модульный диван Nova Sits', price: 72000, image: thirteenth_pic },
    { id: 14, name: 'Cleo Sits модульный угловой диван', price: 37000, image: fourteenth_pic },
    { id: 15, name: 'Модульный диван Sophia Sits', price: 68000, image: fifteenth_pic },
    { id: 16, name: 'Модульный диван Moa Sits', price: 30000, image: sixteenth_pic },
    { id: 17, name: 'Модульный диван Mood Rosanero', price: 64000, image: seventeenth_pic },
    { id: 18, name: 'Модульный угловой диван Grande MTI Furninova', price: 57000, image: eighteenth_pic },
  ]

  const employees = [
    { id: 1, name: 'Анна Смирнова', position: 'Менеджер по продажам', photo: 'https://i.pravatar.cc/200?img=30' },
    { id: 2, name: 'Дмитрий Козлов', position: 'Консультант', photo: 'https://i.pravatar.cc/200?img=15' },
    { id: 3, name: 'Елена Петрова', position: 'Руководитель отдела', photo: 'https://i.pravatar.cc/200?img=40' },
  ]

  const pickupPoints = [
    { id: 1, name: 'Склад 1', address: 'проспект Большевиков, д. 56, к. 4, Санкт-Петербург' },
    { id: 2, name: 'Склад 2', address: 'Волхонское шоссе, д. 111, Санкт-Петербург' },
    { id: 3, name: 'Офис компании', address: 'Торжковская ул., д. 5, БЦ "Оптима", офис 525, Санкт-Петербург' },
    { id: 4, name: 'Магазин (ТЦ Галерея)', address: 'Лиговский пр., д. 30А, ТРЦ «Галерея», Санкт-Петербург' },
  ]

  const mapMarkers = [
    { name: 'Склад 1', address: 'проспект Большевиков, д. 56, к. 4, Санкт-Петербург', lat: 59.93143, lon: 30.45031, color: 'red' },
    { name: 'Склад 2', address: 'Волхонское шоссе, д. 111, Санкт-Петербург', lat: 59.73662, lon: 30.22196, color: 'blue' },
    { name: 'Офис компании', address: 'Торжковская ул., д. 5, БЦ "Оптима", офис 525, Санкт-Петербург', lat: 59.98591, lon: 30.29611, color: 'green' },
    { name: 'Магазин (ТЦ Галерея)', address: 'Лиговский пр., д. 30А, ТРЦ «Галерея», Санкт-Петербург', lat: 59.9307, lon: 30.3551, color: 'orange' },
  ];

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart(cart.map(item => 
        item.id === productId 
          ? { ...item, quantity }
          : item
      ))
    }
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const handleOrderSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    console.log('Order:', Object.fromEntries(formData))
    setIsOrderSubmitted(true)
    setCart([])
    setIsCartOpen(false)
    setTimeout(() => setIsOrderSubmitted(false), 5000)
    e.target.reset()
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    console.log('Contact:', Object.fromEntries(formData))
    setIsContactSubmitted(true)
    setTimeout(() => setIsContactSubmitted(false), 5000)
    e.target.reset()
  }

  const handlePartnerSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    console.log('Partner:', Object.fromEntries(formData))
    setIsPartnerSubmitted(true)
    setTimeout(() => setIsPartnerSubmitted(false), 5000)
    e.target.reset()
  }

  const handleCustomSofaSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    console.log('CustomSofa:', Object.fromEntries(formData))
    setIsCustomSubmitted(true)
    setTimeout(() => setIsCustomSubmitted(false), 5000)
    e.target.reset()
  }

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity }}>
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50/40 to-amber-100 text-gray-900">
        <Header 
          cartCount={cartCount} 
          onCartClick={() => setIsCartOpen(true)}
          onNavClick={scrollToSection}
        />
        
        <main>
          <AboutSection />
          <CatalogSection products={products} addToCart={addToCart} />
          <CustomSofaSection onSubmit={handleCustomSofaSubmit} isSubmitted={isCustomSubmitted} />
          <DeliverySection pickupPoints={pickupPoints} mapMarkers={mapMarkers} />
          <ContactSection 
            employees={employees}
            onSubmit={handleContactSubmit}
            isSubmitted={isContactSubmitted}
          />
          <ReviewsSection
            reviews={reviews}
            onSubmit={handleReviewSubmit}
            reviewForm={reviewForm}
            onReviewChange={handleReviewChange}
            isSubmitted={isReviewSubmitted}
          />
          <PartnersSection onSubmit={handlePartnerSubmit} isSubmitted={isPartnerSubmitted} />
        </main>

        <Footer />

        {isCartOpen && (
          <CartModal 
            cart={cart}
            cartTotal={cartTotal}
            onClose={() => setIsCartOpen(false)}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onSubmit={handleOrderSubmit}
          />
        )}

        {isOrderSubmitted && (
          <Notification message="Заказ принят, спасибо!" />
        )}
      </div>
    </CartContext.Provider>
  )
}

export default App
