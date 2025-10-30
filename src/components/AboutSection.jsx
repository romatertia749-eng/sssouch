function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden px-2 sm:px-0 text-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&h=1080&fit=crop" 
          alt="Уютный интерьер с диваном" 
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/85 via-orange-900/80 to-amber-800/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"/>
      </div>
      {/* Content */}
      <div className="container mx-auto px-2 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center justify-center" style={{paddingTop: 0}}>
        {/* Main Brand */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-8 pt-0 mt-0">
          <span 
            className="font-black text-5xl sm:text-7xl lg:text-8xl"
            style={{
              background: 'linear-gradient(to right, #fde68a, #fdba74 70%, #fef9c3)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: '#facc15',
              display: 'inline-block',
              filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.08))',
            }}
          >sssouch</span>
        </h1>
        <div className="max-w-2xl flex flex-col gap-5 mx-auto items-center bg-white/80 border border-amber-100 rounded-2xl drop-shadow p-6 sm:p-8">
          <p className="text-lg sm:text-xl text-gray-900 leading-relaxed">Это больше, чем просто мебель.</p>
          <p className="text-lg sm:text-xl text-gray-900 leading-relaxed">Каждый диван создаётся вручную мастерами, которые стремятся к совершенству в каждой детали.</p>
          <p className="text-lg sm:text-xl text-gray-900 leading-relaxed">Вы выбираете форму, ткань и фурнитуру, а мы превращаем ваши идеи в уют и красоту.</p>
          <p className="text-lg sm:text-xl text-gray-900 leading-relaxed">Комфорт, долговечность и тепло человеческих рук — основа каждого изделия.</p>
          <p className="text-lg sm:text-xl text-gray-900 leading-relaxed">Мебель, которая отражает ваш характер и делает дом по-настоящему вашим.</p>
        </div>
      </div>
      {/* Decorative floating elements */}
      <div className="absolute top-10 md:top-20 left-2 md:left-10 w-40 h-40 md:w-64 md:h-64 bg-amber-400/10 rounded-full blur-3xl animate-blob pointer-events-none z-0"></div>
      <div className="absolute bottom-10 md:bottom-20 right-2 md:right-10 w-48 h-48 md:w-80 md:h-80 bg-orange-400/10 rounded-full blur-3xl animate-blob animation-delay-2000 pointer-events-none z-0"></div>
    </section>
  )
}

export default AboutSection

